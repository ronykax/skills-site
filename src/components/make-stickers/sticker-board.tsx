import {
  MotionConfig,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useVelocity,
} from "motion/react";
import type { CSSProperties } from "react";
import { useCallback, useState } from "react";
import { track } from "../../track";
import type { HeroSticker, MarginSticker, Sticker } from "./stickers";
import { HERO_STICKERS, MARGIN_STICKERS } from "./stickers";

const VISIBILITY: Record<HeroSticker["from"], string> = {
  all: "block",
  tablet: "hidden md:block",
  desktop: "hidden lg:block",
};

const RETURN_HOME = { bounceStiffness: 150, bounceDamping: 26 };
const LIFT_TRANSITION = { duration: 0.2, ease: "easeOut" } as const;
const LEAN_SPRING = { stiffness: 300, damping: 40 };
const MAX_LEAN = 14;
const LEAN_AT_SPEED = 1500;

const draggedStickers = new Set<string>();

const RESTING = {
  scale: 1,
  filter: "drop-shadow(0px 0px 0px rgb(0 0 0 / 0))",
};
const LIFTED = {
  scale: 1.12,
  filter: "drop-shadow(0px 10px 14px rgb(0 0 0 / 0.12))",
};

function DraggableSticker({
  sticker,
  className,
  placement,
  order,
  liftedZ,
  loading,
}: {
  sticker: Sticker;
  className: string;
  placement: CSSProperties;
  order: number;
  liftedZ: number;
  loading: "eager" | "lazy";
}) {
  const [lifted, setLifted] = useState(false);
  const lift = useCallback(() => {
    setLifted(true);
    if (!draggedStickers.has(sticker.name)) {
      draggedStickers.add(sticker.name);
      track("sticker_dragged", { sticker: sticker.name });
    }
  }, [sticker.name]);
  const settle = useCallback(() => setLifted(false), []);
  const x = useMotionValue(0);
  const lean = useSpring(
    useTransform(
      useVelocity(x),
      [-LEAN_AT_SPEED, LEAN_AT_SPEED],
      [-MAX_LEAN, MAX_LEAN],
      { clamp: true }
    ),
    LEAN_SPRING
  );
  const rotate = useTransform(lean, (degrees) => sticker.tilt + degrees);
  const size = {
    "--size": sticker.size,
    "--aspect": sticker.image.height / sticker.image.width,
  } as CSSProperties;

  return (
    <motion.div
      className={`sticker select-none ${className}`}
      drag
      dragSnapToOrigin
      dragTransition={RETURN_HOME}
      initial={RESTING}
      onDragStart={lift}
      onDragTransitionEnd={settle}
      style={{
        ...size,
        ...placement,
        x,
        rotate,
        zIndex: lifted ? liftedZ : order,
      }}
      transition={LIFT_TRANSITION}
      whileDrag={LIFTED}
    >
      <img
        alt=""
        className="block h-auto w-full"
        draggable={false}
        height={sticker.image.height}
        loading={loading}
        src={sticker.image.src}
        width={sticker.image.width}
      />
    </motion.div>
  );
}

function heroPlacement(sticker: HeroSticker, order: number) {
  return {
    "--x": `${sticker.x}%`,
    "--y": `${sticker.y}%`,
    "--mobile-x": sticker.mobile && `${sticker.mobile.x}%`,
    "--mobile-y": sticker.mobile && `${sticker.mobile.y}%`,
    "--order": order,
  } as CSSProperties;
}

function marginPlacement(sticker: MarginSticker) {
  return {
    "--side": sticker.side === "left" ? -1 : 1,
    "--into-margin": sticker.intoMargin,
    "--y": `${sticker.y}%`,
  } as CSSProperties;
}

export function HeroStickerBoard() {
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        {HERO_STICKERS.map((sticker, order) => (
          <DraggableSticker
            className={`hero-sticker ${VISIBILITY[sticker.from]}`}
            key={sticker.name}
            liftedZ={HERO_STICKERS.length + 1}
            loading="eager"
            order={order}
            placement={heroPlacement(sticker, order)}
            sticker={sticker}
          />
        ))}
      </div>
    </MotionConfig>
  );
}

export function MarginStickerBoard() {
  return (
    <MotionConfig reducedMotion="user">
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 hidden overflow-hidden lg:block"
      >
        {MARGIN_STICKERS.map((sticker, order) => (
          <DraggableSticker
            className="margin-sticker"
            key={sticker.name}
            liftedZ={MARGIN_STICKERS.length + 1}
            loading="lazy"
            order={order}
            placement={marginPlacement(sticker)}
            sticker={sticker}
          />
        ))}
      </div>
    </MotionConfig>
  );
}

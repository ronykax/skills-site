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
import type { StickerPlacement } from "./stickers";
import { STICKERS } from "./stickers";

const VISIBILITY: Record<StickerPlacement["from"], string> = {
  all: "block",
  tablet: "hidden md:block",
  desktop: "hidden lg:block",
};

const RETURN_HOME = { bounceStiffness: 150, bounceDamping: 26 };
const LIFT_TRANSITION = { duration: 0.2, ease: "easeOut" } as const;
const LEAN_SPRING = { stiffness: 300, damping: 40 };
const MAX_LEAN = 14;
const LEAN_AT_SPEED = 1500;
const LIFTED_Z = STICKERS.length + 1;

const draggedStickers = new Set<string>();

const RESTING = {
  scale: 1,
  filter: "drop-shadow(0px 0px 0px rgb(0 0 0 / 0))",
};
const LIFTED = {
  scale: 1.12,
  filter: "drop-shadow(0px 10px 14px rgb(0 0 0 / 0.12))",
};

function Sticker({
  sticker,
  order,
}: {
  sticker: StickerPlacement;
  order: number;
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

  const placement = {
    "--x": `${sticker.x}%`,
    "--y": `${sticker.y}%`,
    "--mobile-x": sticker.mobile && `${sticker.mobile.x}%`,
    "--mobile-y": sticker.mobile && `${sticker.mobile.y}%`,
    "--size": sticker.size,
    "--aspect": sticker.image.height / sticker.image.width,
    "--order": order,
  } as CSSProperties;

  return (
    <motion.div
      className={`sticker select-none ${VISIBILITY[sticker.from]}`}
      drag
      dragSnapToOrigin
      dragTransition={RETURN_HOME}
      initial={RESTING}
      onDragStart={lift}
      onDragTransitionEnd={settle}
      style={{ ...placement, x, rotate, zIndex: lifted ? LIFTED_Z : order }}
      transition={LIFT_TRANSITION}
      whileDrag={LIFTED}
    >
      <img
        alt=""
        className="block h-auto w-full"
        draggable={false}
        height={sticker.image.height}
        src={sticker.image.src}
        width={sticker.image.width}
      />
    </motion.div>
  );
}

export function StickerBoard() {
  return (
    <MotionConfig reducedMotion="user">
      <div aria-hidden="true" className="absolute inset-0 z-0 overflow-hidden">
        {STICKERS.map((sticker, order) => (
          <Sticker key={sticker.name} order={order} sticker={sticker} />
        ))}
      </div>
    </MotionConfig>
  );
}

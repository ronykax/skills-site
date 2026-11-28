import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { gsap } from "gsap";
import posthog from "posthog-js";
import type { ComponentType, SVGProps } from "react";
import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import * as Duotone from "./icons/duotone-icons";
import * as Notdog from "./icons/notdog-icons";
import * as Pixel from "./icons/pixel-icons";
import * as Slab from "./icons/slab-icons";
import * as Vellum from "./icons/vellum-icons";
import * as Whiteboard from "./icons/whiteboard-icons";

type Icon = ComponentType<SVGProps<SVGSVGElement>>;

interface ShowcaseIcon {
  color: string;
  icon: Icon;
}

interface IconStyle {
  icons: Record<SlotName, ShowcaseIcon>;
  name: string;
}

type SlotName = (typeof SLOTS)[number]["name"];

const SLOTS = [
  { name: "large", className: "top-[8%] left-[2%] w-[48%]", delay: "" },
  {
    name: "small",
    className: "top-[10%] right-[4%] w-[34%]",
    delay: "data-active:delay-80",
  },
  {
    name: "medium",
    className: "top-[50%] right-[6%] w-[40%]",
    delay: "data-active:delay-160",
  },
] as const;

const STYLES: IconStyle[] = [
  {
    name: "pixel",
    icons: {
      large: { icon: Pixel.PixelStarIcon, color: "#f59e0b" },
      small: { icon: Pixel.PixelHeartIcon, color: "#d946ef" },
      medium: { icon: Pixel.PixelHouseIcon, color: "#e11d48" },
    },
  },
  {
    name: "duotone",
    icons: {
      large: { icon: Duotone.DuotoneFolderIcon, color: "#f97316" },
      small: { icon: Duotone.DuotoneChatIcon, color: "#6366f1" },
      medium: { icon: Duotone.DuotoneLockIcon, color: "#0d9488" },
    },
  },
  {
    name: "notdog",
    icons: {
      large: { icon: Notdog.NotdogGhostIcon, color: "#8b5cf6" },
      small: { icon: Notdog.NotdogCalendarIcon, color: "#ec4899" },
      medium: { icon: Notdog.NotdogBellIcon, color: "#f59e0b" },
    },
  },
  {
    name: "whiteboard",
    icons: {
      large: { icon: Whiteboard.WhiteboardBulbIcon, color: "#2563eb" },
      small: { icon: Whiteboard.WhiteboardSmileyIcon, color: "#16a34a" },
      medium: { icon: Whiteboard.WhiteboardPlaneIcon, color: "#dc2626" },
    },
  },
  {
    name: "slab",
    icons: {
      large: { icon: Slab.SlabGamepadIcon, color: "#16a34a" },
      small: { icon: Slab.SlabEnvelopeIcon, color: "#7c3aed" },
      medium: { icon: Slab.SlabCameraIcon, color: "#0ea5e9" },
    },
  },
  {
    name: "vellum",
    icons: {
      large: { icon: Vellum.VellumPhotoIcon, color: "#0891b2" },
      small: { icon: Vellum.VellumLayersIcon, color: "#2563eb" },
      medium: { icon: Vellum.VellumChatIcon, color: "#e11d48" },
    },
  },
];

const CYCLE_MS = 2800;
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

function drift(target: Element) {
  gsap.to(target, {
    x: gsap.utils.random(-10, 10),
    y: gsap.utils.random(-10, 10),
    rotation: gsap.utils.random(-4, 4),
    duration: gsap.utils.random(2, 3.5),
    ease: "sine.inOut",
    onComplete: () => drift(target),
  });
}

function indicatorBoxFor(toggles: HTMLElement, index: number) {
  const toggle = toggles.querySelectorAll("button")[index];
  if (!toggle) {
    return null;
  }
  return {
    x: toggle.offsetLeft,
    y: toggle.offsetTop,
    width: toggle.offsetWidth,
    height: toggle.offsetHeight,
    opacity: 1,
  };
}

export function StyleShowcase() {
  const [active, setActive] = useState(0);
  const artRef = useRef<HTMLDivElement>(null);
  const togglesRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const indicatorIndex = useRef(active);

  useEffect(() => {
    const media = gsap.matchMedia();
    media.add(`not ${REDUCED_MOTION}`, () => {
      for (const slot of artRef.current?.children ?? []) {
        drift(slot);
      }
    });
    return () => media.revert();
  }, []);

  // ResizeObserver also fires once when observation starts, which places the
  // indicator on first render. It must live outside the [active] effect, or
  // that first callback snaps the indicator to the end of every slide.
  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    const toggles = togglesRef.current;
    if (!(indicator && toggles)) {
      return;
    }
    const observer = new ResizeObserver(() => {
      const box = indicatorBoxFor(toggles, indicatorIndex.current);
      if (box) {
        gsap.killTweensOf(indicator);
        gsap.set(indicator, box);
      }
    });
    observer.observe(toggles);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    const indicator = indicatorRef.current;
    const toggles = togglesRef.current;
    const box = toggles && indicatorBoxFor(toggles, active);
    if (!(indicator && box) || indicatorIndex.current === active) {
      return;
    }
    indicatorIndex.current = active;
    if (window.matchMedia(REDUCED_MOTION).matches) {
      gsap.set(indicator, box);
    } else {
      gsap.to(indicator, {
        ...box,
        duration: 0.45,
        ease: "power3.out",
        overwrite: true,
      });
    }
  }, [active]);

  useEffect(() => {
    const timeout = setTimeout(
      () => setActive((active + 1) % STYLES.length),
      CYCLE_MS
    );
    return () => clearTimeout(timeout);
  }, [active]);

  const selectStyle = useCallback(([name]: string[]) => {
    const index = STYLES.findIndex((style) => style.name === name);
    if (index !== -1) {
      setActive(index);
      posthog.capture("style_previewed", { style: name });
    }
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col items-center gap-8 lg:max-w-none">
      <div aria-hidden className="relative aspect-square w-full" ref={artRef}>
        {SLOTS.map(({ name, className, delay }) => (
          <div className={`absolute grid ${className}`} key={name}>
            {STYLES.map((style, index) => {
              const { icon: SlotIcon, color } = style.icons[name];
              return (
                <SlotIcon
                  className={`col-start-1 row-start-1 h-auto w-full scale-90 opacity-0 transition-[opacity,scale] duration-[0.45s,0.6s] ease-[ease,cubic-bezier(0.2,0.9,0.25,1.15)] data-active:scale-100 data-active:opacity-100 motion-reduce:scale-100 motion-reduce:transition-opacity motion-reduce:duration-300 motion-reduce:ease-[ease] ${delay}`}
                  data-active={index === active || undefined}
                  key={style.name}
                  style={{ color }}
                />
              );
            })}
          </div>
        ))}
      </div>
      <div className="relative" ref={togglesRef}>
        <span
          aria-hidden
          className="bg-foreground absolute top-0 left-0 rounded-full opacity-0"
          ref={indicatorRef}
        />
        <ToggleGroup
          aria-label="Icon style"
          className="flex flex-wrap justify-center gap-1"
          onValueChange={selectStyle}
          value={[STYLES[active].name]}
        >
          {STYLES.map((style) => (
            <Toggle
              className="not-data-pressed:hover:bg-surface data-pressed:text-background relative cursor-pointer rounded-full px-3 py-1 text-sm font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-zinc-400"
              key={style.name}
              value={style.name}
            >
              {style.name}
            </Toggle>
          ))}
        </ToggleGroup>
      </div>
    </div>
  );
}

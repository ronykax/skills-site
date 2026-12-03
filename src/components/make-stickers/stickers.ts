import type { ImageMetadata } from "astro";
import bee from "../../assets/make-stickers/stickers/bee.svg";
import cactus from "../../assets/make-stickers/stickers/cactus.svg";
import cloud from "../../assets/make-stickers/stickers/cloud.svg";
import frog from "../../assets/make-stickers/stickers/frog.svg";
import ladybug from "../../assets/make-stickers/stickers/ladybug.svg";
import lemon from "../../assets/make-stickers/stickers/lemon.svg";
import mushroom from "../../assets/make-stickers/stickers/mushroom.svg";
import snail from "../../assets/make-stickers/stickers/snail.svg";
import strawberry from "../../assets/make-stickers/stickers/strawberry.svg";
import teapot from "../../assets/make-stickers/stickers/teapot.svg";
import toast from "../../assets/make-stickers/stickers/toast.svg";
import tulip from "../../assets/make-stickers/stickers/tulip.svg";

type Breakpoint = "all" | "tablet" | "desktop";

export interface StickerPlacement {
  from: Breakpoint;
  image: ImageMetadata;
  mobile?: { x: number; y: number };
  name: string;
  size: number;
  tilt: number;
  x: number;
  y: number;
}

export const STICKERS: StickerPlacement[] = [
  {
    name: "bee",
    image: bee,
    x: 12,
    y: 18,
    size: 8.5,
    tilt: -4,
    from: "all",
    mobile: { x: 18, y: 20 },
  },
  {
    name: "cloud",
    image: cloud,
    x: 36,
    y: 11,
    size: 8,
    tilt: 3,
    from: "tablet",
  },
  {
    name: "tulip",
    image: tulip,
    x: 63,
    y: 12,
    size: 5,
    tilt: -3,
    from: "all",
    mobile: { x: 52, y: 17 },
  },
  {
    name: "ladybug",
    image: ladybug,
    x: 88,
    y: 18,
    size: 7,
    tilt: 5,
    from: "all",
    mobile: { x: 84, y: 22 },
  },
  {
    name: "mushroom",
    image: mushroom,
    x: 77,
    y: 42,
    size: 7,
    tilt: -5,
    from: "desktop",
  },
  {
    name: "frog",
    image: frog,
    x: 91,
    y: 62,
    size: 7.5,
    tilt: 4,
    from: "desktop",
  },
  {
    name: "teapot",
    image: teapot,
    x: 79,
    y: 85,
    size: 8.5,
    tilt: -3,
    from: "all",
    mobile: { x: 82, y: 86 },
  },
  {
    name: "strawberry",
    image: strawberry,
    x: 59,
    y: 89,
    size: 5.5,
    tilt: 6,
    from: "all",
    mobile: { x: 52, y: 90 },
  },
  {
    name: "toast",
    image: toast,
    x: 38,
    y: 87,
    size: 6.5,
    tilt: -4,
    from: "tablet",
  },
  {
    name: "snail",
    image: snail,
    x: 14,
    y: 84,
    size: 9,
    tilt: 3,
    from: "all",
    mobile: { x: 20, y: 87 },
  },
  {
    name: "lemon",
    image: lemon,
    x: 7,
    y: 58,
    size: 7,
    tilt: -6,
    from: "desktop",
  },
  {
    name: "cactus",
    image: cactus,
    x: 24,
    y: 44,
    size: 6,
    tilt: 4,
    from: "desktop",
  },
];

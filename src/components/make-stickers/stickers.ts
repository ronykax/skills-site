import type { ImageMetadata } from "astro";
import bee from "../../assets/make-stickers/stickers/bee.svg";
import bird from "../../assets/make-stickers/stickers/bird.svg";
import butterfly from "../../assets/make-stickers/stickers/butterfly.svg";
import cactus from "../../assets/make-stickers/stickers/cactus.svg";
import cherries from "../../assets/make-stickers/stickers/cherries.svg";
import cloud from "../../assets/make-stickers/stickers/cloud.svg";
import crayon from "../../assets/make-stickers/stickers/crayon.svg";
import cupcake from "../../assets/make-stickers/stickers/cupcake.svg";
import duck from "../../assets/make-stickers/stickers/duck.svg";
import frog from "../../assets/make-stickers/stickers/frog.svg";
import hedgehog from "../../assets/make-stickers/stickers/hedgehog.svg";
import honeyJar from "../../assets/make-stickers/stickers/honey-jar.svg";
import ladybug from "../../assets/make-stickers/stickers/ladybug.svg";
import leaf from "../../assets/make-stickers/stickers/leaf.svg";
import lemon from "../../assets/make-stickers/stickers/lemon.svg";
import mushroom from "../../assets/make-stickers/stickers/mushroom.svg";
import pear from "../../assets/make-stickers/stickers/pear.svg";
import snail from "../../assets/make-stickers/stickers/snail.svg";
import strawberry from "../../assets/make-stickers/stickers/strawberry.svg";
import teapot from "../../assets/make-stickers/stickers/teapot.svg";
import toast from "../../assets/make-stickers/stickers/toast.svg";
import tulip from "../../assets/make-stickers/stickers/tulip.svg";
import wateringCan from "../../assets/make-stickers/stickers/watering-can.svg";

type Breakpoint = "all" | "tablet" | "desktop";

export interface Sticker {
  image: ImageMetadata;
  name: string;
  size: number;
  tilt: number;
}

export interface HeroSticker extends Sticker {
  from: Breakpoint;
  mobile?: { x: number; y: number };
  x: number;
  y: number;
}

export interface MarginSticker extends Sticker {
  intoMargin: number;
  side: "left" | "right";
  y: number;
}

export const HERO_STICKERS: HeroSticker[] = [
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

export const MARGIN_STICKERS: MarginSticker[] = [
  {
    name: "crayon",
    image: crayon,
    side: "left",
    intoMargin: 0.5,
    y: 6,
    size: 6.5,
    tilt: -4,
  },
  {
    name: "bird",
    image: bird,
    side: "right",
    intoMargin: 0.45,
    y: 11.5,
    size: 8.5,
    tilt: 3,
  },
  {
    name: "leaf",
    image: leaf,
    side: "left",
    intoMargin: 0.7,
    y: 20.5,
    size: 5.5,
    tilt: 4,
  },
  {
    name: "duck",
    image: duck,
    side: "right",
    intoMargin: 0.62,
    y: 26.5,
    size: 7,
    tilt: -3,
  },
  {
    name: "hedgehog",
    image: hedgehog,
    side: "left",
    intoMargin: 0.4,
    y: 35,
    size: 9,
    tilt: -3,
  },
  {
    name: "honey-jar",
    image: honeyJar,
    side: "left",
    intoMargin: 0.6,
    y: 50.5,
    size: 8,
    tilt: 4,
  },
  {
    name: "watering-can",
    image: wateringCan,
    side: "right",
    intoMargin: 0.45,
    y: 57.5,
    size: 9,
    tilt: 3,
  },
  {
    name: "cherries",
    image: cherries,
    side: "left",
    intoMargin: 0.42,
    y: 66,
    size: 7,
    tilt: -4,
  },
  {
    name: "butterfly",
    image: butterfly,
    side: "right",
    intoMargin: 0.62,
    y: 74,
    size: 7.5,
    tilt: -5,
  },
  {
    name: "cupcake",
    image: cupcake,
    side: "left",
    intoMargin: 0.62,
    y: 81.5,
    size: 6.5,
    tilt: 3,
  },
  {
    name: "pear",
    image: pear,
    side: "right",
    intoMargin: 0.45,
    y: 91.5,
    size: 6.5,
    tilt: 4,
  },
];

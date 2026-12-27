import type { Arrangement } from "./device";

export interface Pose extends Arrangement {
  rx: number;
  ry: number;
  rz: number;
  size: number;
  x: number;
  y: number;
}

export const SCENES = [
  "hero",
  "board",
  "case",
  "code",
  "play",
  "build",
  "faq",
  "outro",
] as const;

export type SceneName = (typeof SCENES)[number];
export type DeviceName = "handheld" | "musicPlayer" | "starPet" | "tinyCamera";
type Track = Partial<Record<SceneName, Partial<Pose>>>;

const REST: Pose = {
  x: 0,
  y: 0,
  size: 0.5,
  rx: 0,
  ry: 0,
  rz: 0,
  burst: 0,
  away: 0,
  kit: 0,
};

const OFF_LEFT: Partial<Pose> = { x: -2.4, y: 0.2, ry: -0.6, rz: 0.2 };
const OFF_RIGHT: Partial<Pose> = { x: 2.4, y: 0.2, ry: 0.6, rz: -0.2 };
const OFF_BOTTOM: Partial<Pose> = { x: 0, y: -2.8, rx: -0.6 };

const LANDSCAPE: Record<DeviceName, Track> = {
  handheld: {
    hero: { x: -0.2, y: -0.2, size: 0.33, rx: -0.3, ry: 0.16, rz: 0.13 },
    board: { x: 0, y: 0.04, size: 0.6, rx: -0.45, ry: 0.2, rz: 0.06, away: 1 },
    case: {
      x: 0,
      y: -0.05,
      size: 0.38,
      rx: -1.02,
      ry: 0,
      rz: 0.32,
      burst: 0.95,
    },
    code: { x: 0, y: 0.08, size: 0.62, rx: -0.12, ry: 0.2 },
    play: { x: 0, y: 0.1, size: 0.66, rx: -0.18 },
    build: { x: 0, y: 0.17, size: 0.36, rx: -0.16, ry: 0.1, kit: 1 },
    faq: OFF_BOTTOM,
  },
  starPet: {
    hero: { x: -0.7, y: 0.4, size: 0.18, rx: -0.2, ry: 0.3, rz: 0.24 },
    board: OFF_LEFT,
    build: OFF_LEFT,
    outro: { x: -0.62, y: 0.36, size: 0.17, rx: -0.2, ry: 0.3, rz: 0.22 },
  },
  musicPlayer: {
    hero: { x: 0.22, y: 0.42, size: 0.13, rx: -0.2, ry: -0.24, rz: -0.2 },
    board: { ...OFF_RIGHT, y: 1 },
    outro: { x: 0.62, y: 0.34, size: 0.13, rx: -0.2, ry: -0.24, rz: -0.18 },
  },
  tinyCamera: {
    hero: { x: 0.7, y: -0.06, size: 0.21, rx: -0.16, ry: -0.34, rz: -0.1 },
    board: { ...OFF_RIGHT, y: -0.4 },
    outro: { x: 0, y: 0.16, size: 0.23, rx: -0.14, ry: -0.2, rz: 0.08 },
  },
};

const PORTRAIT: Record<DeviceName, Track> = {
  handheld: {
    hero: { x: -0.08, y: 0.12, size: 0.76 },
    board: { size: 0.92, rz: 0.5 },
    case: { size: 0.6, rz: 0.55 },
    code: { size: 0.94, ry: 0.16 },
    play: { size: 0.98, y: 0.14 },
    build: { size: 0.5, y: 0.12 },
  },
  starPet: {
    hero: { x: -0.52, y: 0.56, size: 0.4 },
    outro: { x: -0.5, y: 0.64, size: 0.34 },
  },
  musicPlayer: {
    hero: { x: 0.56, y: 0.44, size: 0.27 },
    outro: { x: 0.52, y: 0.56, size: 0.25 },
  },
  tinyCamera: {
    hero: { x: 0.36, y: -0.24, size: 0.46 },
    outro: { x: -0.06, y: 0, size: 0.52 },
  },
};

function poseIn(device: DeviceName, scene: number, isPortrait: boolean): Pose {
  let landscape: Partial<Pose> = {};
  let portrait: Partial<Pose> = {};
  for (const name of SCENES.slice(0, scene + 1)) {
    landscape = LANDSCAPE[device][name] ?? landscape;
    portrait = LANDSCAPE[device][name]
      ? (PORTRAIT[device][name] ?? {})
      : portrait;
  }
  return { ...REST, ...landscape, ...(isPortrait ? portrait : {}) };
}

export function poseAt(
  device: DeviceName,
  position: number,
  isPortrait: boolean
): Pose {
  const from = Math.floor(position);
  const amount = position - from;
  const start = poseIn(device, from, isPortrait);
  const end = poseIn(device, Math.min(from + 1, SCENES.length - 1), isPortrait);
  const keys = Object.keys(REST) as (keyof Pose)[];
  return Object.fromEntries(
    keys.map((key) => [key, start[key] + (end[key] - start[key]) * amount])
  ) as unknown as Pose;
}

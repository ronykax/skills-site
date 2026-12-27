import handheldUrl from "../../../assets/make-hardware/handheld.glb?url";
import musicPlayerUrl from "../../../assets/make-hardware/music-player.glb?url";
import starPetUrl from "../../../assets/make-hardware/star-pet.glb?url";
import tinyCameraUrl from "../../../assets/make-hardware/tiny-camera.glb?url";

export type Vector = [x: number, y: number, z: number];

export interface PartSpec {
  burst: number;
  isScrew?: boolean;
  kit?: Vector;
  name: string;
}

export interface ScreenSpec {
  height: number;
  part: string;
  resolution: [width: number, height: number];
  width: number;
  y?: number;
  z: number;
}

export interface FlashSpec {
  color: string;
  part: string;
}

export interface DeviceSpec {
  flash?: FlashSpec;
  parts: PartSpec[];
  screen?: ScreenSpec;
  url: string;
  width: number;
}

function screws(names: string[], burst: number, kit?: Vector[]): PartSpec[] {
  return names.map((name, index) => ({
    name,
    burst,
    isScrew: true,
    kit: kit?.[index],
  }));
}

const numbered = (prefix: string) =>
  [1, 2, 3, 4].map((number) => `${prefix}${number}`);

export const HANDHELD = {
  url: handheldUrl,
  width: 149,
  screen: {
    part: "LCD1",
    width: 73.44,
    height: 48.96,
    z: 10.05,
    resolution: [480, 320],
  },
  parts: [
    { name: "stick_cap", burst: 88, kit: [112, -44, 0] },
    { name: "case_front", burst: 62, kit: [-52, 69, 0] },
    { name: "direction_pad", burst: 44, kit: [86, -44, 0] },
    { name: "menu_button", burst: 44, kit: [131, -44, 0] },
    { name: "LCD1", burst: 26, kit: [83, 72, 0] },
    { name: "battery", burst: 14, kit: [50, -58, 0] },
    { name: "screen_frame", burst: 9, kit: [83, 5, 0] },
    { name: "board", burst: 0, kit: [-52, 0, 0] },
    { name: "case_back", burst: -34, kit: [-52, -69, 0] },
    ...screws(numbered("screw_"), -72, [
      [82, -76, 0],
      [96, -76, 0],
      [110, -76, 0],
      [124, -76, 0],
    ]),
  ],
} satisfies DeviceSpec;

export const MUSIC_PLAYER = {
  url: musicPlayerUrl,
  width: 70,
  screen: {
    part: "DISPLAY",
    width: 40.8,
    height: 30.6,
    y: 24,
    z: 3.95,
    resolution: [320, 240],
  },
  parts: [
    { name: "play_button", burst: 74 },
    { name: "wheel", burst: 58 },
    { name: "wheel_marks", burst: 58 },
    { name: "case_front", burst: 40 },
    { name: "DISPLAY", burst: 14 },
    { name: "board", burst: 0 },
    { name: "battery", burst: -14 },
    { name: "case_back", burst: -34 },
    ...screws(numbered("screw_"), -58),
  ],
} satisfies DeviceSpec;

export const STAR_PET = {
  url: starPetUrl,
  width: 84,
  screen: {
    part: "DS1",
    width: 21.74,
    height: 11.18,
    z: 3.2,
    resolution: [128, 66],
  },
  parts: [
    { name: "front_shell", burst: 42 },
    { name: "button_left", burst: 24 },
    { name: "button_middle", burst: 24 },
    { name: "button_right", burst: 24 },
    { name: "DS1", burst: 12 },
    { name: "board", burst: 0 },
    { name: "power_slider", burst: -8 },
    { name: "battery", burst: -16 },
    { name: "back_cover", burst: -34 },
    ...screws(numbered("screw_"), -58),
  ],
} satisfies DeviceSpec;

export const TINY_CAMERA = {
  url: tinyCameraUrl,
  width: 80,
  flash: { part: "flash", color: "#fff6d6" },
  parts: [
    { name: "lens_ring", burst: 62 },
    { name: "lens_glass", burst: 50 },
    { name: "lens_barrel", burst: 46 },
    { name: "grip", burst: 32 },
    { name: "case_front", burst: 30 },
    { name: "flash", burst: 22 },
    { name: "viewfinder", burst: 22 },
    { name: "shutter", burst: 14 },
    { name: "board", burst: 0 },
    { name: "battery", burst: -12 },
    { name: "case_back", burst: -28 },
  ],
} satisfies DeviceSpec;

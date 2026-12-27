import type { Object3D } from "three";
import {
  Box3,
  CanvasTexture,
  Group,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  NearestFilter,
  PlaneGeometry,
  SRGBColorSpace,
  Vector3,
} from "three";
import type { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import type { DeviceSpec, PartSpec, ScreenSpec } from "./device-specs";
import { Spring } from "./spring";

const BURST_SECONDS = 1.3;
const SCREW_TURNS = Math.PI * 10;
const AWAY_DISTANCE = 460;
const HALO_SIZE = 90;
const HALO_DISTANCE = 8;

// tscircuit exports a board point (x, y, z) as (-x, z, y).
const FILE_TO_DEVICE = new Matrix4().set(
  -1,
  0,
  0,
  0,
  0,
  0,
  1,
  0,
  0,
  1,
  0,
  0,
  0,
  0,
  0,
  1
);

interface Part {
  away: Vector3;
  home: Vector3;
  pivot: Group;
  spec: PartSpec;
  tilt: number;
}

export interface Arrangement {
  away: number;
  burst: number;
  kit: number;
}

export type DrawScreen = (
  context: CanvasRenderingContext2D,
  seconds: number
) => void;

const LYING_DOWN = Math.PI / 2;

function createScreen({ width, height, y = 0, z, resolution }: ScreenSpec) {
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = resolution;
  const context = canvas.getContext("2d") as CanvasRenderingContext2D;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.magFilter = NearestFilter;
  const mesh = new Mesh(
    new PlaneGeometry(width, height),
    new MeshBasicMaterial({ map: texture, toneMapped: false })
  );
  mesh.position.set(0, y, z);
  return { context, mesh, texture };
}

function createHalo(color: string) {
  const canvas = document.createElement("canvas");
  [canvas.width, canvas.height] = [256, 256];
  const context = canvas.getContext("2d") as CanvasRenderingContext2D;
  const light = context.createRadialGradient(128, 128, 0, 128, 128, 128);
  light.addColorStop(0, `${color}ff`);
  light.addColorStop(0.45, `${color}99`);
  light.addColorStop(1, `${color}00`);
  context.fillStyle = light;
  context.fillRect(0, 0, 256, 256);
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  const halo = new Mesh(
    new PlaneGeometry(HALO_SIZE, HALO_SIZE),
    new MeshBasicMaterial({
      map,
      transparent: true,
      depthWrite: false,
      toneMapped: false,
    })
  );
  halo.raycast = () => undefined;
  return halo;
}

function preparePlastic(object: Object3D) {
  object.traverse((child) => {
    if (child instanceof Mesh) {
      child.castShadow = true;
      child.receiveShadow = true;
      if (child.material instanceof MeshStandardMaterial) {
        child.material.roughness = 0.8;
        child.material.metalness = 0;
        if (child.material.map) {
          child.material.map.anisotropy = 8;
        }
      }
    }
  });
}

function arrange(
  { pivot, spec, home, away, tilt }: Part,
  { burst, away: awayAmount, kit }: Arrangement
) {
  pivot.position.copy(home);
  pivot.position.z += spec.burst * burst;
  pivot.position.addScaledVector(away, awayAmount);
  if (spec.kit) {
    pivot.position.lerp(new Vector3(...spec.kit), kit);
  }
  pivot.rotation.set(0, tilt, 0);
  if (spec.isScrew) {
    pivot.rotation.z = SCREW_TURNS * burst * (1 - kit);
    pivot.rotation.x = LYING_DOWN * kit;
  }
}

export class Device {
  readonly root = new Group();
  readonly width: number;
  readonly tumble = new Spring(0, 40, 9);
  private readonly body = new Group();
  private readonly burst = new Spring(0, 130, 13);
  private burstSecondsLeft = 0;
  private readonly flash = new Spring(0, 60, 16);
  private readonly halo?: ReturnType<typeof createHalo>;
  private readonly parts = new Map<string, Part>();
  private readonly screen?: ReturnType<typeof createScreen>;

  static async load(loader: GLTFLoader, spec: DeviceSpec) {
    const { scene } = await loader.loadAsync(spec.url);
    return new Device(scene, spec);
  }

  private constructor(file: Group, spec: DeviceSpec) {
    this.width = spec.width;
    preparePlastic(file);
    file.applyMatrix4(FILE_TO_DEVICE);
    this.root.add(this.body);
    this.body.add(file);
    this.body.updateMatrixWorld(true);

    for (const part of spec.parts) {
      this.addPart(file, part);
    }
    if (spec.screen) {
      this.screen = createScreen(spec.screen);
      this.body.add(this.screen.mesh);
      this.part(spec.screen.part).pivot.attach(this.screen.mesh);
    }
    if (spec.flash) {
      const { home, pivot } = this.part(spec.flash.part);
      this.halo = createHalo(spec.flash.color);
      this.halo.position.copy(home);
      this.halo.position.z += HALO_DISTANCE;
      this.body.add(this.halo);
      pivot.attach(this.halo);
    }
  }

  get isBursting() {
    return this.burstSecondsLeft > 0;
  }

  part(name: string) {
    const part = this.parts.get(name);
    if (!part) {
      throw new Error(`The 3D model has no part named ${name}.`);
    }
    return part;
  }

  add(object: Object3D, partName: string) {
    this.body.add(object);
    this.part(partName).pivot.attach(object);
  }

  partNameOf(object: Object3D) {
    for (const [name, { pivot }] of this.parts) {
      if (pivot === object || pivot.getObjectById(object.id)) {
        return name;
      }
    }
    return null;
  }

  poke() {
    this.burstSecondsLeft = BURST_SECONDS;
    this.tumble.kick(5);
    this.flash.value = 1;
  }

  draw(draw: DrawScreen, seconds: number) {
    if (this.screen) {
      draw(this.screen.context, seconds);
      this.screen.texture.needsUpdate = true;
    }
  }

  update(seconds: number, arrangement: Arrangement) {
    this.burstSecondsLeft -= seconds;
    this.burst.target = this.isBursting ? 1 : 0;
    this.burst.update(seconds);
    this.tumble.update(seconds);
    this.flash.update(seconds);
    if (this.halo) {
      this.halo.material.opacity = Math.max(this.flash.value, 0);
    }

    const burst = Math.max(arrangement.burst + this.burst.value, 0);
    for (const part of this.parts.values()) {
      arrange(part, { ...arrangement, burst });
    }
  }

  private addPart(file: Group, spec: PartSpec) {
    const object = file.getObjectByName(spec.name);
    if (!object) {
      throw new Error(`The 3D model has no part named ${spec.name}.`);
    }
    const home = new Box3().setFromObject(object).getCenter(new Vector3());
    const pivot = new Group();
    pivot.position.copy(home);
    this.body.add(pivot);
    pivot.updateMatrixWorld(true);
    pivot.attach(object);

    const side = spec.burst > 0 ? 1 : -1;
    const away =
      spec.name === "board"
        ? new Vector3()
        : new Vector3(side * AWAY_DISTANCE, 0, spec.burst);
    this.parts.set(spec.name, { spec, pivot, home, away, tilt: 0 });
  }
}

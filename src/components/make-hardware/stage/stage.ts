import type { Object3D } from "three";
import {
  DirectionalLight,
  MathUtils,
  Mesh,
  NeutralToneMapping,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  Raycaster,
  Scene,
  ShadowMaterial,
  Vector2,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { track } from "../../../track";
import type { DrawScreen } from "./device";
import { Device } from "./device";
import type { DeviceSpec } from "./device-specs";
import { HANDHELD, MUSIC_PLAYER, STAR_PET, TINY_CAMERA } from "./device-specs";
import type { DeviceName, SceneName } from "./poses";
import { poseAt, SCENES } from "./poses";
import { drawFirmware, drawOff, drawPetFace, drawSong } from "./screens";
import { Spring } from "./spring";
import type { Direction } from "./star-catcher";
import { StarCatcher } from "./star-catcher";

const FIELD_OF_VIEW = 24;
const PORTRAIT_BELOW = 0.8;
const LONGEST_FRAME = 0.05;
const GAZE_PITCH = 0.04;
const GAZE_YAW = 0.06;
const PAD_TILT = 0.13;
const STICK_TILT = 0.3;
const CONTROLS = "a, button, [role='dialog']";
const ARROW_DIRECTIONS: Record<string, Direction> = {
  ArrowLeft: -1,
  ArrowRight: 1,
};

const SPECS: Record<DeviceName, DeviceSpec> = {
  handheld: HANDHELD,
  starPet: STAR_PET,
  musicPlayer: MUSIC_PLAYER,
  tinyCamera: TINY_CAMERA,
};
const DEVICE_NAMES = Object.keys(SPECS) as DeviceName[];

interface StagedDevice {
  device: Device;
  entrance: Spring;
  name: DeviceName;
}

export class Stage {
  private readonly camera = new PerspectiveCamera(FIELD_OF_VIEW);
  private firmwareSeconds = 0;
  private readonly game = new StarCatcher();
  private readonly gaze = new Vector2(0, 0);
  private readonly isStill = matchMedia("(prefers-reduced-motion: reduce)");
  private lastTime = 0;
  private readonly pointer = new Vector2(0, 0);
  private position = 0;
  private readonly raycaster = new Raycaster();
  private readonly renderer: WebGLRenderer;
  private readonly scene = new Scene();
  private sectionStarts: number[] = [];
  private readonly sections: HTMLElement[];
  private readonly staged: StagedDevice[] = [];
  private steering: Direction = 0;
  private readonly sun = new DirectionalLight("#fff", 2.4);
  private readonly wall = new Mesh(
    new PlaneGeometry(1, 1),
    new ShadowMaterial({ opacity: 0.14 })
  );

  constructor(canvas: HTMLCanvasElement) {
    this.renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true });
    this.renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    this.renderer.toneMapping = NeutralToneMapping;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = PCFShadowMap;

    this.sections = SCENES.map(
      (name) => document.querySelector(`[data-scene="${name}"]`) as HTMLElement
    );

    this.scene.environment = new PMREMGenerator(this.renderer).fromScene(
      new RoomEnvironment()
    ).texture;
    this.scene.environmentIntensity = 0.55;
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.radius = 7;
    this.sun.shadow.normalBias = 2;
    this.wall.receiveShadow = true;
    this.scene.add(this.sun, this.wall);

    this.resize();
    this.position = this.scrollPosition();
    this.listen();
  }

  async start() {
    this.renderer.setAnimationLoop((time) => this.render(time));
    const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
    await Promise.all(
      DEVICE_NAMES.map(async (name) => {
        const device = await Device.load(loader, SPECS[name]);
        const entrance = new Spring(0, 90, 17);
        entrance.target = 1;
        this.staged.push({ name, device, entrance });
        this.scene.add(device.root);
      })
    );
  }

  private get currentScene(): SceneName {
    return SCENES[Math.round(this.position)];
  }

  private listen() {
    addEventListener("resize", () => this.resize());
    new ResizeObserver(() => this.measureSections()).observe(document.body);

    addEventListener("pointermove", (event) => {
      this.aim(event);
      if (event.pointerType === "mouse") {
        this.updateHover();
      }
    });
    addEventListener("pointerdown", (event) => this.press(event));
    addEventListener("click", (event) => this.poke(event));
    for (const type of ["pointerup", "pointercancel", "blur"]) {
      addEventListener(type, () => this.steer(0));
    }

    addEventListener("keydown", (event) => {
      const direction = ARROW_DIRECTIONS[event.key];
      if (direction && !event.repeat && this.currentScene === "play") {
        this.steer(direction);
      }
    });
    addEventListener("keyup", (event) => {
      if (ARROW_DIRECTIONS[event.key] === this.steering) {
        this.steer(0);
      }
    });
  }

  private aim({ clientX, clientY }: PointerEvent | MouseEvent) {
    this.pointer.set(
      (clientX / innerWidth) * 2 - 1,
      1 - (clientY / innerHeight) * 2
    );
  }

  private hit(): { staged: StagedDevice; object: Object3D } | null {
    this.raycaster.setFromCamera(this.pointer, this.camera);
    const [first] = this.raycaster.intersectObjects(
      this.staged
        .map(({ device }) => device.root)
        .filter((root) => root.visible)
    );
    if (!first) {
      return null;
    }
    const staged = this.staged.find(({ device }) =>
      device.root.getObjectById(first.object.id)
    );
    return staged ? { staged, object: first.object } : null;
  }

  private press(event: PointerEvent) {
    const target = event.target as Element;
    const steerButton = target.closest<HTMLElement>("[data-steer]");
    if (steerButton) {
      this.steer(Number(steerButton.dataset.steer) as Direction);
      return;
    }
    if (this.currentScene !== "play" || target.closest(CONTROLS)) {
      return;
    }
    this.aim(event);
    const hit = this.hit();
    const partName = hit?.staged.device.partNameOf(hit.object);
    if (hit && (partName === "direction_pad" || partName === "stick_cap")) {
      const { pivot } = hit.staged.device.part(partName);
      const center = pivot.getWorldPosition(pivot.position.clone());
      center.project(this.camera);
      this.steer(this.pointer.x < center.x ? -1 : 1);
    }
  }

  private poke(event: MouseEvent) {
    const isGame = this.currentScene === "play";
    if (isGame || (event.target as Element).closest(CONTROLS)) {
      return;
    }
    this.aim(event);
    const hit = this.hit();
    if (hit) {
      hit.staged.device.poke();
      track("device_poked", { device: hit.staged.name });
    }
  }

  private steer(direction: Direction) {
    if (direction === this.steering) {
      return;
    }
    if (direction !== 0 && this.game.isDemo) {
      track("game_started");
    }
    this.steering = direction;
    this.game.steer(direction);
  }

  private resize() {
    const [width, height] = [innerWidth, innerHeight];
    const reach = Math.max(width, height);
    this.renderer.setSize(width, height, false);

    const distance =
      height / 2 / Math.tan(MathUtils.degToRad(FIELD_OF_VIEW) / 2);
    this.camera.aspect = width / height;
    this.camera.position.z = distance;
    this.camera.near = distance * 0.2;
    this.camera.far = distance * 2;
    this.camera.updateProjectionMatrix();

    this.wall.scale.set(width * 2, height * 2, 1);
    this.wall.position.z = -reach * 0.16;

    this.sun.position.set(-0.35 * reach, 0.55 * reach, reach);
    const shadowCamera = this.sun.shadow.camera;
    shadowCamera.left = -reach * 0.8;
    shadowCamera.right = reach * 0.8;
    shadowCamera.top = reach * 0.8;
    shadowCamera.bottom = -reach * 0.8;
    shadowCamera.near = reach * 0.1;
    shadowCamera.far = reach * 3;
    shadowCamera.updateProjectionMatrix();
    this.measureSections();
  }

  private measureSections() {
    this.sectionStarts = this.sections.map(
      (section) => section.getBoundingClientRect().top + scrollY
    );
  }

  private scrollPosition() {
    return this.sectionStarts.slice(1).reduce((position, start) => {
      const entered = (scrollY + innerHeight - start) / innerHeight;
      return position + MathUtils.smoothstep(entered, 0.08, 0.95);
    }, 0);
  }

  private updateHover() {
    const hit = this.hit();
    const partName = hit?.staged.device.partNameOf(hit.object);
    const isControl = partName === "direction_pad" || partName === "stick_cap";
    const isClickable = this.currentScene === "play" ? isControl : hit !== null;
    document.documentElement.style.cursor = isClickable ? "pointer" : "";
  }

  private render(time: number) {
    const seconds = Math.min((time - this.lastTime) / 1000, LONGEST_FRAME);
    this.lastTime = time;
    const target = this.scrollPosition();
    const follow = this.isStill.matches ? 1 : 1 - Math.exp(-seconds * 9);
    this.position += (target - this.position) * follow;
    if (!this.isStill.matches) {
      this.gaze.lerp(this.pointer, 1 - Math.exp(-seconds * 4));
    }

    this.updateScreens(seconds, time / 1000);
    for (const staged of this.staged) {
      this.place(staged, seconds);
    }
    this.renderer.render(this.scene, this.camera);
  }

  private place({ device, entrance, name }: StagedDevice, seconds: number) {
    const isPortrait = innerWidth / innerHeight < PORTRAIT_BELOW;
    const pose = poseAt(name, this.position, isPortrait);
    const fit = isPortrait
      ? innerWidth
      : Math.min(innerWidth, innerHeight * 1.7);

    entrance.update(seconds);
    device.update(seconds, pose);

    const { root } = device;
    root.scale.setScalar(
      Math.max(((pose.size * fit) / device.width) * entrance.value, 0.001)
    );
    root.position.set((pose.x * innerWidth) / 2, (pose.y * innerHeight) / 2, 0);
    root.rotation.set(
      pose.rx - this.gaze.y * GAZE_PITCH,
      pose.ry + this.gaze.x * GAZE_YAW + device.tumble.value,
      pose.rz
    );
    root.visible = Math.abs(pose.x) < 2.2 && Math.abs(pose.y) < 2.6;
  }

  private updateScreens(seconds: number, now: number) {
    const scene = this.currentScene;
    if (scene === "play") {
      this.game.update(seconds);
    }
    this.firmwareSeconds =
      scene === "code" ? this.firmwareSeconds + seconds : 0;

    const drawHandheld: DrawScreen = (context) => {
      if (scene === "case" || scene === "build") {
        drawOff(context);
      } else if (scene === "code") {
        drawFirmware(context, this.firmwareSeconds);
      } else {
        this.game.draw(context);
      }
    };

    for (const { name, device } of this.staged) {
      if (name === "handheld") {
        device.draw(drawHandheld, now);
        device.part("direction_pad").tilt = this.steering * PAD_TILT;
        device.part("stick_cap").tilt = this.steering * STICK_TILT;
      } else if (name === "starPet") {
        device.draw(
          (context) => drawPetFace(context, now, device.isBursting),
          now
        );
      } else if (name === "musicPlayer") {
        device.draw(drawSong, now);
      }
    }
  }
}

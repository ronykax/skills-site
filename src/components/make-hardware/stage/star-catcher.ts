import { MONOSPACE } from "./screens";

const WIDTH = 240;
const HEIGHT = 160;
const SHIP_WIDTH = 16;
const SHIP_Y = 140;
const SHIP_SPEED = 130;
const FIRST_STAR_SPEED = 50;
const DEMO_RESUMES_AFTER = 6;

const SHIP = ["...ww...", "..wccw..", ".wwccww.", "wwwwwwww"];
const SHIP_COLORS: Record<string, string> = { w: "#ffffff", c: "#35c6e8" };

export type Direction = -1 | 0 | 1;

export class StarCatcher {
  private direction: Direction = 0;
  private idleSeconds = DEMO_RESUMES_AFTER;
  private score = 0;
  private shipX = (WIDTH - SHIP_WIDTH) / 2;
  private starSpeed = FIRST_STAR_SPEED;
  private starX = WIDTH / 2;
  private starY = 60;

  get isDemo() {
    return this.idleSeconds >= DEMO_RESUMES_AFTER;
  }

  steer(direction: Direction) {
    if (this.isDemo && direction !== 0) {
      this.score = 0;
      this.starSpeed = FIRST_STAR_SPEED;
      this.dropStar();
    }
    this.direction = direction;
    this.idleSeconds = 0;
  }

  update(seconds: number) {
    if (this.direction === 0) {
      this.idleSeconds += seconds;
    }
    const direction = this.isDemo ? this.demoDirection() : this.direction;
    this.shipX = Math.max(
      0,
      Math.min(
        WIDTH - SHIP_WIDTH,
        this.shipX + direction * SHIP_SPEED * seconds
      )
    );

    this.starY += this.starSpeed * seconds;
    const isCaught =
      this.starY > SHIP_Y &&
      Math.abs(this.starX - this.shipX - SHIP_WIDTH / 2) < 14;
    if (isCaught) {
      this.score += 1;
      this.starSpeed += 4;
      this.dropStar();
    } else if (this.starY > HEIGHT) {
      this.score = 0;
      this.starSpeed = FIRST_STAR_SPEED;
      this.dropStar();
    }
  }

  draw(context: CanvasRenderingContext2D) {
    context.save();
    context.scale(context.canvas.width / WIDTH, context.canvas.height / HEIGHT);
    context.fillStyle = "#0b1022";
    context.fillRect(0, 0, WIDTH, HEIGHT);

    const [starX, starY] = [Math.round(this.starX), Math.round(this.starY)];
    context.fillStyle = "#ffcb3d";
    context.fillRect(starX - 5, starY - 2, 11, 5);
    context.fillRect(starX - 2, starY - 5, 5, 11);
    context.fillRect(starX - 4, starY - 4, 9, 9);

    for (const [row, pixels] of SHIP.entries()) {
      for (const [column, pixel] of [...pixels].entries()) {
        const color = SHIP_COLORS[pixel];
        if (color) {
          context.fillStyle = color;
          context.fillRect(
            Math.round(this.shipX) + column * 2,
            SHIP_Y + row * 2,
            2,
            2
          );
        }
      }
    }

    context.fillStyle = "#ffffff";
    context.font = `600 10px ${MONOSPACE}, monospace`;
    context.fillText(`Stars: ${this.score}`, 8, 16);
    context.restore();
  }

  private demoDirection(): Direction {
    const distance = this.starX - this.shipX - SHIP_WIDTH / 2;
    if (Math.abs(distance) < 4) {
      return 0;
    }
    return distance > 0 ? 1 : -1;
  }

  private dropStar() {
    this.starX = 8 + Math.random() * (WIDTH - 16);
    this.starY = 0;
  }
}

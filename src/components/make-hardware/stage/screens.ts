export const MONOSPACE = getComputedStyle(
  document.documentElement
).getPropertyValue("--font-geist-mono");

const FIRMWARE_SOURCE = `void loop() {
  controls::update();
  power::update();
  sound::update();

  if (card::update()) {
    selected = firstRow = 0;
    if (mode != PLAYING) showList();
  }

  if (mode == PLAYING) updateGame();
  else if (mode == STOPPED) {
    if (controls::pressed(MENU)) showList();
  } else updateList();`.split("\n");

const LETTERS_PER_SECOND = 90;
const LINE_HEIGHT = 20;

export function drawOff(context: CanvasRenderingContext2D) {
  context.fillStyle = "#0a0b10";
  context.fillRect(0, 0, context.canvas.width, context.canvas.height);
}

export function drawFirmware(
  context: CanvasRenderingContext2D,
  seconds: number
) {
  drawOff(context);
  context.font = `500 16px ${MONOSPACE}, monospace`;
  let lettersLeft = Math.floor(seconds * LETTERS_PER_SECOND);
  for (const [index, line] of FIRMWARE_SOURCE.entries()) {
    if (lettersLeft <= 0) {
      break;
    }
    const visible = line.slice(0, lettersLeft);
    const y = 26 + index * LINE_HEIGHT;
    context.fillStyle = line.includes("::") ? "#ffb35c" : "#ffffff";
    context.fillText(visible, 20, y);
    lettersLeft -= line.length + 1;
    if (lettersLeft <= 0) {
      context.fillRect(24 + context.measureText(visible).width, y - 13, 9, 17);
    }
  }
}

export function drawPetFace(
  context: CanvasRenderingContext2D,
  seconds: number,
  isSurprised: boolean
) {
  const { width, height } = context.canvas;
  context.fillStyle = "#05070d";
  context.fillRect(0, 0, width, height);
  context.fillStyle = "#8fe9ff";

  const isBlinking = !isSurprised && seconds % 5 < 0.14;
  const eyeHeight = isBlinking ? 4 : 24;
  const eyeTop = 24 - eyeHeight / 2;
  context.fillRect(36, eyeTop, 12, eyeHeight);
  context.fillRect(80, eyeTop, 12, eyeHeight);

  if (isSurprised) {
    context.fillRect(56, 42, 16, 16);
    return;
  }
  context.fillRect(52, 44, 4, 4);
  context.fillRect(56, 48, 16, 4);
  context.fillRect(72, 44, 4, 4);
}

const SONG_SECONDS = 214;
const SONG_START = 71;

function clock(seconds: number) {
  const rest = String(Math.floor(seconds % 60)).padStart(2, "0");
  return `${Math.floor(seconds / 60)}:${rest}`;
}

export function drawSong(context: CanvasRenderingContext2D, seconds: number) {
  const { width, height } = context.canvas;
  context.fillStyle = "#14172b";
  context.fillRect(0, 0, width, height);

  context.fillStyle = "#ff8fb8";
  context.fillRect(24, 30, 112, 112);
  context.fillStyle = "#ffcf33";
  context.beginPath();
  context.arc(80, 86, 34, 0, Math.PI * 2);
  context.fill();
  context.fillStyle = "#14172b";
  context.beginPath();
  context.arc(80, 86, 9, 0, Math.PI * 2);
  context.fill();

  context.fillStyle = "#ffffff";
  context.font = `700 24px ${MONOSPACE}, monospace`;
  context.fillText("Slow", 158, 66);
  context.fillText("Sunday", 158, 96);
  context.fillStyle = "#9aa3d1";
  context.font = `500 17px ${MONOSPACE}, monospace`;
  context.fillText("4 of 11", 158, 134);

  const played = (SONG_START + seconds) % SONG_SECONDS;
  context.fillStyle = "#343a63";
  context.fillRect(24, 176, width - 48, 8);
  context.fillStyle = "#ffffff";
  context.fillRect(24, 176, ((width - 48) * played) / SONG_SECONDS, 8);
  context.fillText(clock(played), 24, 212);
}

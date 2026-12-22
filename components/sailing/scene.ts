import { boatX, OBSTACLES, type Game, type Obstacle } from "./engine";

/** Draws the bay: thin off-white lines on black, with one orange-red sail. */

export type Sky = {
  isDay: boolean;
  cloudy: boolean;
  /** Too grey to see the sun or moon. */
  overcast: boolean;
  foggy: boolean;
  falling: "rain" | "snow" | null;
};

export const SCENE_HEIGHT = 220;
const WATER = 158;
const ACCENT = "#ff4b2b";
const line = (alpha: number) => `rgba(232, 230, 224, ${alpha})`;

/** Turns an Open-Meteo weather code into what the scene should show. */
export function skyFor(code: number, isDay: boolean): Sky {
  const snowy = (code >= 71 && code <= 77) || code === 85 || code === 86;
  return {
    isDay,
    cloudy: code >= 2,
    overcast: code >= 3,
    foggy: code === 45 || code === 48,
    falling: snowy ? "snow" : code >= 51 ? "rain" : null,
  };
}

const wrap = (value: number, size: number) => ((value % size) + size) % size;
/** Steady pseudo-random number in 0..1, so stars and rain need no stored state. */
const scatter = (seed: number) => wrap(Math.sin(seed * 127.1) * 43758.5453, 1);

type Ctx = CanvasRenderingContext2D;

function path(ctx: Ctx, points: number[][], close = false) {
  ctx.beginPath();
  points.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  if (close) ctx.closePath();
}

function shape(ctx: Ctx, points: number[][], fill = "#000") {
  path(ctx, points, true);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.stroke();
}

export function drawScene(
  ctx: Ctx,
  game: Game,
  sky: Sky,
  width: number,
  time: number,
) {
  const swell = sky.falling === "rain" ? 4.5 : 2;
  const surface = (x: number) =>
    WATER +
    swell * Math.sin((x + game.scroll) * 0.021 + time * 1.3) +
    swell * 0.5 * Math.sin((x + game.scroll) * 0.047 - time * 0.9);

  ctx.clearRect(0, 0, width, SCENE_HEIGHT);
  ctx.lineWidth = 1.2;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  drawSky(ctx, sky, width, game.scroll, time);
  drawHills(ctx, width, game.scroll);
  drawBridge(ctx, width, game.scroll);

  for (const obstacle of game.obstacles) {
    const centre = obstacle.x + OBSTACLES[obstacle.kind].width / 2;
    drawObstacle(ctx, obstacle, surface(centre), time);
  }
  drawBoat(ctx, game, boatX(width), surface);
  drawWater(ctx, width, surface, game.scroll);

  if (sky.falling) drawFalling(ctx, sky.falling, width, game.scroll, time);
  if (sky.foggy) drawFog(ctx, width, time);
}

function drawSky(ctx: Ctx, sky: Sky, width: number, scroll: number, time: number) {
  const x = width * 0.82;
  const y = 42;
  if (!sky.isDay && !sky.cloudy) {
    for (let i = 0; i < width / 22; i++) {
      ctx.fillStyle = line(0.18 + 0.2 * Math.abs(Math.sin(time * 0.7 + i)));
      ctx.fillRect(scatter(i + 1) * width, 8 + scatter(i + 500) * 80, 1.3, 1.3);
    }
  }
  ctx.strokeStyle = line(0.5);
  ctx.beginPath();
  if (sky.overcast) {
    // Nothing to draw: the clouds below cover it.
  } else if (sky.isDay) {
    ctx.arc(x, y, 12, 0, Math.PI * 2);
    for (let i = 0; i < 8; i++) {
      const angle = (i * Math.PI) / 4 + time * 0.05;
      ctx.moveTo(x + Math.cos(angle) * 17, y + Math.sin(angle) * 17);
      ctx.lineTo(x + Math.cos(angle) * 21, y + Math.sin(angle) * 21);
    }
  } else {
    // Crescent: the outer edge, then a shallower arc back along the inside.
    ctx.arc(x, y, 13, Math.PI * 0.35, Math.PI * 1.65);
    ctx.quadraticCurveTo(x - 9, y, x + 13 * Math.cos(Math.PI * 0.35), y + 13 * Math.sin(Math.PI * 0.35));
  }
  ctx.stroke();

  if (!sky.cloudy) return;
  const span = width + 160;
  for (let i = 0; i < 4; i++) {
    const cx = wrap((i * span) / 4 - scroll * 0.04, span) - 80;
    const cy = 34 + scatter(i + 9) * 30;
    ctx.beginPath();
    ctx.arc(cx - 16, cy - 2, 9, Math.PI, Math.PI * 1.65);
    ctx.arc(cx, cy - 8, 13, Math.PI * 1.1, Math.PI * 1.85);
    ctx.arc(cx + 18, cy - 2, 9, Math.PI * 1.4, 0);
    ctx.closePath();
    ctx.fillStyle = "#000";
    ctx.fill();
    ctx.strokeStyle = line(0.32);
    ctx.stroke();
  }
}

function drawHills(ctx: Ctx, width: number, scroll: number) {
  ctx.strokeStyle = line(0.14);
  ctx.beginPath();
  for (let x = 0; x <= width + 8; x += 8) {
    const at = x + scroll * 0.06;
    const y = WATER - 20 - 11 * Math.sin(at * 0.011) - 6 * Math.sin(at * 0.027);
    if (x) ctx.lineTo(x, y);
    else ctx.moveTo(x, y);
  }
  ctx.stroke();
}

function drawBridge(ctx: Ctx, width: number, scroll: number) {
  const span = width + 700;
  const left = width * 0.45 - wrap(scroll * 0.12, span);
  const x = left < -520 ? left + span : left;
  const deck = WATER - 26;
  const top = WATER - 98;
  const towers = [x + 110, x + 350];

  ctx.strokeStyle = line(0.26);
  path(ctx, [[x, deck], [x + 460, deck]]);
  ctx.stroke();
  for (const tower of towers) {
    path(ctx, [[tower - 4, WATER], [tower - 4, top], [tower + 4, top], [tower + 4, WATER]]);
    for (let y = top + 16; y < deck; y += 18) {
      ctx.moveTo(tower - 4, y);
      ctx.lineTo(tower + 4, y);
    }
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.moveTo(x, deck);
  ctx.quadraticCurveTo(x + 75, deck - 8, towers[0], top);
  ctx.quadraticCurveTo(x + 230, deck + 58, towers[1], top);
  ctx.quadraticCurveTo(x + 385, deck - 8, x + 460, deck);
  ctx.stroke();
  ctx.strokeStyle = line(0.13);
  ctx.beginPath();
  for (let i = 1; i < 16; i++) {
    const t = i / 16;
    const cableY = (1 - t) ** 2 * top + 2 * t * (1 - t) * (deck + 58) + t ** 2 * top;
    ctx.moveTo(towers[0] + 240 * t, cableY);
    ctx.lineTo(towers[0] + 240 * t, deck);
  }
  ctx.stroke();
}

function drawObstacle(ctx: Ctx, { kind, x }: Obstacle, y: number, time: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.strokeStyle = line(0.88);
  if (kind === "buoy") {
    ctx.translate(8, 0);
    ctx.rotate(Math.sin(time * 2.4 + x * 0.01) * 0.08);
    shape(ctx, [[-8, 6], [-7, -6], [7, -6], [8, 6]]);
    shape(ctx, [[-5, -6], [-2, -23], [2, -23], [5, -6]]);
    path(ctx, [[-4, -12], [4, -12]]);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, -26, 2.5, 0, Math.PI * 2);
    ctx.fillStyle = line(0.88);
    ctx.fill();
  } else if (kind === "seaLion") {
    ctx.beginPath();
    ctx.moveTo(34, 6);
    ctx.quadraticCurveTo(28, -8, 16, -10);
    ctx.quadraticCurveTo(13, -21, 6, -22);
    ctx.quadraticCurveTo(0, -21, -1, -16);
    ctx.quadraticCurveTo(5, -13, 5, -7);
    ctx.quadraticCurveTo(4, 0, 6, 6);
    ctx.fillStyle = "#000";
    ctx.fill();
    ctx.stroke();
    path(ctx, [[2, -14.5], [-3, -12]]);
    ctx.stroke();
    ctx.fillStyle = line(0.88);
    ctx.fillRect(4.5, -18.5, 1.8, 1.8);
  } else {
    for (let i = 0; i < 4; i++) {
      const rows = i === 1 ? 2 : 1;
      for (let row = 0; row < rows; row++) {
        const cx = 8 + i * 14;
        const cy = -10 - row * 8;
        shape(ctx, [[cx, cy], [cx + 13, cy], [cx + 13, cy - 7], [cx, cy - 7]]);
      }
    }
    shape(ctx, [[66, -10], [66, -28], [77, -28], [77, -10]]);
    path(ctx, [[69, -23], [74, -23]]);
    ctx.stroke();
    shape(ctx, [[0, -10], [84, -10], [80, 7], [7, 7]]);
  }
  ctx.restore();
}

function drawBoat(ctx: Ctx, game: Game, x: number, surface: (x: number) => number) {
  const slope = (surface(x + 14) - surface(x - 14)) / 28;
  const airborne = game.altitude > 0;
  let tilt = airborne ? -game.velocity * 0.0006 : slope;
  let y = surface(x) - game.altitude;
  if (game.phase === "over") {
    // Roll over and slip under, falling to the water first if hit mid-hop.
    const t = Math.min(1, game.phaseTime / 1.1);
    tilt += t * 1.5;
    y = surface(x) - game.altitude * Math.max(0, 1 - t * 3) + t * t * 52;
  }
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(tilt);
  ctx.strokeStyle = line(0.95);
  path(ctx, [[1, -5], [1, -46]]);
  ctx.stroke();
  ctx.fillStyle = ACCENT;
  ctx.beginPath();
  ctx.moveTo(-2, -45);
  ctx.quadraticCurveTo(-11, -24, -17, -10);
  ctx.lineTo(-2, -10);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(4, -40);
  ctx.quadraticCurveTo(13, -23, 17, -10);
  ctx.lineTo(4, -10);
  ctx.closePath();
  ctx.stroke();
  shape(ctx, [[-20, -5], [21, -5], [13, 6], [-15, 6]]);
  ctx.restore();
}

function drawWater(ctx: Ctx, width: number, surface: (x: number) => number, scroll: number) {
  ctx.beginPath();
  for (let x = 0; x <= width + 6; x += 6) ctx.lineTo(x, surface(x));
  ctx.strokeStyle = line(0.6);
  // Black below the surface hides hulls and the sinking boat.
  ctx.save();
  ctx.lineTo(width + 6, SCENE_HEIGHT);
  ctx.lineTo(0, SCENE_HEIGHT);
  ctx.closePath();
  ctx.fillStyle = "#000";
  ctx.fill();
  ctx.restore();
  ctx.beginPath();
  for (let x = 0; x <= width + 6; x += 6) ctx.lineTo(x, surface(x));
  ctx.stroke();

  ctx.strokeStyle = line(0.2);
  ctx.beginPath();
  for (let i = 0; i < width / 26; i++) {
    const depth = 10 + scatter(i + 3) * 44;
    const x = wrap(scatter(i + 77) * (width + 60) - scroll * (0.8 + depth / 90), width + 60) - 30;
    const length = 8 + scatter(i + 31) * 20;
    ctx.moveTo(x, WATER + depth);
    ctx.lineTo(x + length, WATER + depth);
  }
  ctx.stroke();
}

function drawFalling(ctx: Ctx, kind: "rain" | "snow", width: number, scroll: number, time: number) {
  const rain = kind === "rain";
  const fall = rain ? 420 : 45;
  ctx.strokeStyle = line(rain ? 0.2 : 0.5);
  ctx.lineWidth = rain ? 1 : 2;
  ctx.beginPath();
  for (let i = 0; i < width / (rain ? 11 : 16); i++) {
    const y = wrap(scatter(i + 200) * SCENE_HEIGHT + time * fall * (0.8 + scatter(i) * 0.4), SCENE_HEIGHT);
    const x = wrap(scatter(i + 900) * width - scroll * 0.3 - y * 0.25, width);
    ctx.moveTo(x, y);
    ctx.lineTo(x - (rain ? 2.5 : 0), y + (rain ? 10 : 0.1));
  }
  ctx.stroke();
}

function drawFog(ctx: Ctx, width: number, time: number) {
  const clearUntil = boatX(width) + (width - boatX(width)) * 0.5;
  const drift = Math.sin(time * 0.4) * 14;
  const fog = ctx.createLinearGradient(clearUntil + drift, 0, width, 0);
  fog.addColorStop(0, "rgba(58, 58, 56, 0)");
  fog.addColorStop(0.55, "rgba(58, 58, 56, 0.86)");
  fog.addColorStop(1, "rgba(58, 58, 56, 0.98)");
  ctx.fillStyle = fog;
  ctx.fillRect(0, 0, width, SCENE_HEIGHT);
}

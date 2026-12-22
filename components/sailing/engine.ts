/** Game rules for the sailing game. No drawing or DOM here. Units are CSS pixels and seconds. */

export type ObstacleKind = "buoy" | "seaLion" | "ship";
export type Obstacle = { kind: ObstacleKind; x: number };
export type Phase = "ready" | "playing" | "over";

export type Game = {
  phase: Phase;
  /** Seconds since the current phase began. */
  phaseTime: number;
  /** Pixels sailed, which also drives the scenery. */
  scroll: number;
  runStart: number;
  /** Height of the boat above the water, and its upward velocity. */
  altitude: number;
  velocity: number;
  jumpBuffer: number;
  obstacles: Obstacle[];
  nextObstacleIn: number;
};

export const OBSTACLES: Record<ObstacleKind, { width: number; height: number }> = {
  buoy: { width: 16, height: 30 },
  seaLion: { width: 34, height: 22 },
  ship: { width: 84, height: 28 },
};

export const BOAT_WIDTH = 40;
const GRAVITY = 1300;
const JUMP_VELOCITY = 460;
const AIR_TIME = (2 * JUMP_VELOCITY) / GRAVITY;
const JUMP_BUFFER = 0.12;
const START_SPEED = 240;
const TOP_SPEED = 520;
const ACCELERATION = 5;
/** Ships are too wide to clear at the starting speed. */
const SHIP_SPEED = 300;
/** Collisions are a little smaller than the drawings, so near misses count as misses. */
const FORGIVENESS = 5;
const RESTART_DELAY = 0.5;
const PIXELS_PER_METRE = 10;

export function createGame(scroll = 0): Game {
  return {
    phase: "ready",
    phaseTime: 0,
    scroll,
    runStart: scroll,
    altitude: 0,
    velocity: 0,
    jumpBuffer: 0,
    obstacles: [],
    nextObstacleIn: 0,
  };
}

export const boatX = (width: number) => Math.min(150, width * 0.2);

export const metres = (game: Game) =>
  Math.floor((game.scroll - game.runStart) / PIXELS_PER_METRE);

export function currentSpeed(game: Game, width: number, foggy: boolean) {
  if (game.phase !== "playing") return START_SPEED / 3;
  // Narrow or foggy screens show less of what's ahead, so the boat tops out slower.
  const reactionTime = foggy ? 1.1 : 0.85;
  const top = Math.min(
    TOP_SPEED,
    Math.max(SHIP_SPEED + 20, (width - boatX(width)) / reactionTime),
  );
  return Math.min(top, START_SPEED + game.phaseTime * ACCELERATION);
}

/** One button does everything: start, hop, and go again. */
export function press(game: Game): Game {
  if (game.phase === "over") {
    return game.phaseTime < RESTART_DELAY ? game : startRun(createGame(game.scroll));
  }
  if (game.phase === "ready") return startRun(game);
  return { ...game, jumpBuffer: JUMP_BUFFER };
}

function startRun(game: Game): Game {
  return {
    ...game,
    phase: "playing",
    phaseTime: 0,
    runStart: game.scroll,
    nextObstacleIn: START_SPEED * 0.8,
  };
}

export function step(
  previous: Game,
  dt: number,
  width: number,
  foggy: boolean,
  random: () => number = Math.random,
): Game {
  const game = { ...previous, phaseTime: previous.phaseTime + dt };
  if (game.phase === "over") return game;

  const speed = currentSpeed(game, width, foggy);
  const travelled = speed * dt;
  game.scroll += travelled;
  if (game.phase === "ready") return game;

  if (game.jumpBuffer > 0 && game.altitude === 0) {
    game.velocity = JUMP_VELOCITY;
    game.jumpBuffer = 0;
  }
  game.jumpBuffer = Math.max(0, game.jumpBuffer - dt);
  game.velocity -= GRAVITY * dt;
  game.altitude = Math.max(0, game.altitude + game.velocity * dt);
  if (game.altitude === 0) game.velocity = 0;

  game.obstacles = game.obstacles
    .map((obstacle) => ({ ...obstacle, x: obstacle.x - travelled }))
    .filter((obstacle) => obstacle.x > -120);

  game.nextObstacleIn -= travelled;
  if (game.nextObstacleIn <= 0) {
    const kinds: ObstacleKind[] =
      speed >= SHIP_SPEED ? ["buoy", "seaLion", "ship"] : ["buoy", "seaLion"];
    const kind = kinds[Math.floor(random() * kinds.length)];
    game.obstacles.push({ kind, x: width + 20 });
    // Always leave room to land and hop again.
    game.nextObstacleIn =
      OBSTACLES[kind].width + speed * (AIR_TIME + 0.5 + random() * 0.9);
  }

  if (game.obstacles.some((obstacle) => hits(obstacle, game.altitude, width))) {
    return { ...game, phase: "over", phaseTime: 0 };
  }
  return game;
}

function hits({ kind, x }: Obstacle, altitude: number, width: number) {
  const size = OBSTACLES[kind];
  const left = boatX(width) - BOAT_WIDTH / 2 + FORGIVENESS;
  const right = boatX(width) + BOAT_WIDTH / 2 - FORGIVENESS;
  return (
    x + FORGIVENESS < right &&
    x + size.width - FORGIVENESS > left &&
    altitude < size.height - FORGIVENESS
  );
}

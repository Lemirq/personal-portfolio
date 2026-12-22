"use client";

import { useEffect, useRef, useState } from "react";
import { createGame, metres, press, step, type Phase } from "./engine";
import { drawScene, SCENE_HEIGHT, skyFor } from "./scene";
import styles from "./SailingGame.module.css";

const BEST_KEY = "sailing-best";
const TICK = 1 / 120;

function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest(best: number) {
  try {
    localStorage.setItem(BEST_KEY, String(best));
  } catch {
    // Private browsing can block storage. The score still shows for this visit.
  }
}

type SailingGameProps = {
  weatherCode: number;
  isDay: boolean;
  onClose: () => void;
};

export default function SailingGame({ weatherCode, isDay, onClose }: SailingGameProps) {
  const surfaceRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const scoreRef = useRef<HTMLSpanElement>(null);
  const gameRef = useRef(createGame());
  const skyRef = useRef(skyFor(weatherCode, isDay));
  const [phase, setPhase] = useState<Phase>("ready");
  const [result, setResult] = useState({ score: 0, best: 0, isRecord: false });

  useEffect(() => {
    skyRef.current = skyFor(weatherCode, isDay);
  }, [weatherCode, isDay]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    let best = loadBest();
    setResult({ score: 0, best, isRecord: false });
    surfaceRef.current?.focus({ preventScroll: true });

    let width = 0;
    const resize = () => {
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      canvas.width = Math.round(width * scale);
      canvas.height = Math.round(SCENE_HEIGHT * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);

    let shownPhase: Phase = gameRef.current.phase;
    let last = performance.now();
    let owed = 0;
    let frame = requestAnimationFrame(function loop(now) {
      // A hidden tab pauses the game instead of catching up all at once.
      owed += Math.min(0.05, Math.max(0, (now - last) / 1000));
      last = now;
      const sky = skyRef.current;
      while (owed >= TICK) {
        gameRef.current = step(gameRef.current, TICK, width, sky.foggy);
        owed -= TICK;
      }
      const game = gameRef.current;
      drawScene(ctx, game, sky, width, now / 1000);

      if (scoreRef.current && game.phase !== "ready") {
        scoreRef.current.textContent = `${metres(game)} m`;
      }
      if (game.phase !== shownPhase) {
        shownPhase = game.phase;
        setPhase(game.phase);
        if (game.phase === "over") {
          const score = metres(game);
          const isRecord = score > best;
          if (isRecord) {
            best = score;
            saveBest(best);
          }
          setResult({ score, best, isRecord });
        }
      }
      frame = requestAnimationFrame(loop);
    });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== " " && event.key !== "ArrowUp") return;
      // Leave Space alone on the page's own buttons, links and fields.
      if (event.target instanceof Element && event.target.closest("button, a, input, textarea, select")) return;
      event.preventDefault();
      if (!event.repeat) gameRef.current = press(gameRef.current);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  return (
    <div
      ref={surfaceRef}
      className={styles.game}
      role="application"
      aria-label="Sailing game. Press space to hop over obstacles, Escape to close."
      tabIndex={0}
      onPointerDown={(event) => {
        if (event.button === 0) gameRef.current = press(gameRef.current);
      }}
    >
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
      <p className={styles.score} aria-hidden="true">
        <span ref={scoreRef}>0 m</span>
        {result.best > 0 && <small>best {result.best} m</small>}
      </p>
      <p className={styles.message} role="status">
        {phase === "ready" && "tap or press space to hop"}
        {phase === "over" && (
          <>
            {result.isRecord ? "new best" : "sunk"} at {result.score} m
            <small>tap or press space to sail again</small>
          </>
        )}
      </p>
    </div>
  );
}

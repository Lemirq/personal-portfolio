"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  LuCloud,
  LuCloudDrizzle,
  LuCloudFog,
  LuCloudLightning,
  LuCloudMoon,
  LuCloudRain,
  LuCloudSnow,
  LuCloudSun,
  LuMoon,
  LuSailboat,
  LuSun,
  LuX,
} from "react-icons/lu";
import styles from "./SanFranciscoShelf.module.css";

// Only downloaded when someone opens the game.
const SailingGame = dynamic(() => import("./sailing/SailingGame"), { ssr: false });

const WEATHER_URL =
  "https://api.open-meteo.com/v1/forecast?latitude=37.7749&longitude=-122.4194&current=temperature_2m,weather_code,is_day";
const WEATHER_REFRESH_MS = 15 * 60 * 1000;

const timeFormat = new Intl.DateTimeFormat("en-US", {
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
  timeZone: "America/Los_Angeles",
});

type Weather = { celsius: number; code: number; isDay: boolean };

/** Maps the WMO weather codes Open-Meteo returns to an icon and label. */
function describeWeather({ code, isDay }: Weather) {
  if (code === 0) return { Icon: isDay ? LuSun : LuMoon, label: "Clear" };
  if (code <= 2)
    return { Icon: isDay ? LuCloudSun : LuCloudMoon, label: "Partly cloudy" };
  if (code === 3) return { Icon: LuCloud, label: "Overcast" };
  if (code <= 48) return { Icon: LuCloudFog, label: "Foggy" };
  if (code <= 57) return { Icon: LuCloudDrizzle, label: "Drizzle" };
  if (code <= 67) return { Icon: LuCloudRain, label: "Rain" };
  if (code <= 77) return { Icon: LuCloudSnow, label: "Snow" };
  if (code <= 82) return { Icon: LuCloudRain, label: "Showers" };
  if (code <= 86) return { Icon: LuCloudSnow, label: "Snow showers" };
  return { Icon: LuCloudLightning, label: "Thunderstorms" };
}

function WeatherReading({ weather }: { weather: Weather }) {
  const { Icon, label } = describeWeather(weather);
  return (
    <span className={styles.weather}>
      <Icon role="img" aria-label={label} />
      {weather.celsius}°C
    </span>
  );
}

export default function SanFranciscoShelf() {
  const [time, setTime] = useState<string | null>(null);
  const [weather, setWeather] = useState<Weather | null>(null);
  const [isSailing, setIsSailing] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const stopSailing = useCallback(() => {
    setIsSailing(false);
    toggleRef.current?.focus({ preventScroll: true });
  }, []);

  useEffect(() => {
    const tick = () => setTime(timeFormat.format(new Date()));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    const load = async () => {
      try {
        const response = await fetch(WEATHER_URL, { signal: controller.signal });
        if (!response.ok) return;
        const { current } = await response.json();
        setWeather({
          celsius: Math.round(current.temperature_2m),
          code: current.weather_code,
          isDay: current.is_day === 1,
        });
      } catch {
        // Weather is optional: the shelf still shows the city and time.
      }
    };
    load();
    const timer = setInterval(load, WEATHER_REFRESH_MS);
    return () => {
      controller.abort();
      clearInterval(timer);
    };
  }, []);

  // The time is only known in the browser, so nothing renders on the server.
  if (!time) return null;

  // Without weather data, guess day or night from the clock.
  const hour = Number(time.slice(0, 2));
  const isDay = weather?.isDay ?? (hour >= 7 && hour < 18);

  return (
    <aside className={styles.dock} aria-label="San Francisco right now">
      <div className={styles.shelf}>
        <span>San Francisco</span>
        {weather && <WeatherReading weather={weather} />}
        <time>{time}</time>
        <button
          ref={toggleRef}
          type="button"
          className={styles.sail}
          aria-expanded={isSailing}
          aria-label={isSailing ? "Close the sailing game" : "Play a sailing game"}
          onClick={() => setIsSailing((sailing) => !sailing)}
        >
          {isSailing ? <LuX aria-hidden="true" /> : <LuSailboat aria-hidden="true" />}
        </button>
      </div>
      {isSailing && (
        <div className={styles.bay}>
          <SailingGame weatherCode={weather?.code ?? 0} isDay={isDay} onClose={stopSailing} />
        </div>
      )}
    </aside>
  );
}

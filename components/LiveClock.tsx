"use client";

import { useEffect, useState } from "react";
import { SITE } from "@/content/site";

type ClockSnapshot = {
  time: string;
  day: string;
  greeting: string;
};

function getSydneySnapshot(): ClockSnapshot {
  const now = new Date();
  const time = new Intl.DateTimeFormat("en-AU", {
    timeZone: SITE.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  })
    .format(now)
    .toUpperCase();

  const day = new Intl.DateTimeFormat("en-AU", {
    timeZone: SITE.timeZone,
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(now);

  const hour = Number(
    new Intl.DateTimeFormat("en-AU", {
      timeZone: SITE.timeZone,
      hour: "numeric",
      hour12: false,
    }).format(now)
  );

  let greeting = "Working in Sydney";
  if (hour >= 5 && hour < 12) greeting = "Good morning from Sydney";
  else if (hour >= 12 && hour < 17) greeting = "Good afternoon from Sydney";
  else if (hour >= 17 && hour < 22) greeting = "Good evening from Sydney";
  else greeting = "Late night in Sydney";

  return { time, day, greeting };
}

export function LiveClock({ compact = false }: { compact?: boolean }) {
  const [snap, setSnap] = useState<ClockSnapshot | null>(null);

  useEffect(() => {
    setSnap(getSydneySnapshot());
    const id = window.setInterval(() => setSnap(getSydneySnapshot()), 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!snap) {
    return (
      <span className="mono" aria-hidden>
        {compact ? "SYDNEY, AU" : "SYDNEY, NSW · AUSTRALIA"}
      </span>
    );
  }

  if (compact) {
    return (
      <span className="mono">
        SYDNEY {snap.time} · {snap.greeting.toUpperCase()}
      </span>
    );
  }

  return (
    <span className="mono">
      {snap.day.toUpperCase()} · {snap.time} · {snap.greeting.toUpperCase()}
    </span>
  );
}

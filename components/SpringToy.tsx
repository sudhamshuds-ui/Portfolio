"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useEffect, useRef, useState } from "react";

type PresetId = "snappy" | "silk" | "bouncy";

const PRESETS: Record<
  PresetId,
  { label: string; stiffness: number; damping: number; mass: number }
> = {
  snappy: { label: "Snappy", stiffness: 420, damping: 28, mass: 0.8 },
  silk: { label: "Silk", stiffness: 150, damping: 22, mass: 1.1 },
  bouncy: { label: "Bouncy", stiffness: 320, damping: 12, mass: 0.9 },
};

export function SpringToy() {
  const [preset, setPreset] = useState<PresetId>("snappy");
  const [tether, setTether] = useState({ x: 0, y: 0 });
  const arenaRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const cfg = PRESETS[preset];
  const springX = useSpring(rawX, cfg);
  const springY = useSpring(rawY, cfg);

  useEffect(() => {
    const unsubX = springX.on("change", (vx) =>
      setTether((prev) => ({ x: vx, y: prev.y }))
    );
    const unsubY = springY.on("change", (vy) =>
      setTether((prev) => ({ x: prev.x, y: vy }))
    );
    return () => {
      unsubX();
      unsubY();
    };
  }, [springX, springY]);

  function triggerImpulse(clientX?: number, clientY?: number) {
    if (reduceMotion) return;
    const arena = arenaRef.current;
    if (!arena) return;
    const rect = arena.getBoundingClientRect();
    let dx = 56;
    let dy = -22;
    if (typeof clientX === "number" && typeof clientY === "number") {
      dx = Math.max(-96, Math.min(96, clientX - (rect.left + rect.width / 2)));
      dy = Math.max(-40, Math.min(40, clientY - (rect.top + rect.height / 2)));
    }
    rawX.set(dx);
    rawY.set(dy);
    window.setTimeout(() => {
      rawX.set(0);
      rawY.set(0);
    }, 90);
  }

  return (
    <div className="spring-toy" aria-label="Interactive spring physics playground">
      <div className="spring-toy-head">
        <span className="spring-toy-label">Spring Physics · Drag or tap</span>
        <div className="spring-presets" role="group" aria-label="Spring curve presets">
          {(Object.keys(PRESETS) as PresetId[]).map((key) => (
            <button
              key={key}
              type="button"
              className="spring-preset-btn"
              data-active={preset === key}
              onClick={() => {
                setPreset(key);
                triggerImpulse();
              }}
            >
              {PRESETS[key].label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={arenaRef}
        className="spring-arena"
        onPointerDown={(e) => {
          if (e.target === arenaRef.current) {
            triggerImpulse(e.clientX, e.clientY);
          }
        }}
      >
        <span className="spring-crosshair-x" aria-hidden />
        <span className="spring-crosshair-y" aria-hidden />

        <svg
          width="100%"
          height="100%"
          viewBox="-160 -66 320 132"
          style={{ position: "absolute", inset: 0, pointerEvents: "none" }}
          aria-hidden
        >
          <line
            x1="0"
            y1="0"
            x2={tether.x}
            y2={tether.y}
            stroke="rgba(200, 90, 50, 0.75)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="0" cy="0" r="2.5" fill="rgba(244, 243, 242, 0.35)" />
        </svg>

        <motion.div
          className="spring-puck"
          drag={!reduceMotion}
          dragConstraints={arenaRef}
          dragElastic={0.45}
          dragSnapToOrigin
          dragTransition={{
            bounceStiffness: cfg.stiffness,
            bounceDamping: cfg.damping,
          }}
          style={{ x: springX, y: springY }}
          whileTap={{ scale: 0.94 }}
          onDrag={(_, info) => {
            rawX.set(Math.max(-110, Math.min(110, info.offset.x)));
            rawY.set(Math.max(-44, Math.min(44, info.offset.y)));
          }}
          onDragEnd={() => {
            rawX.set(0);
            rawY.set(0);
          }}
          onDoubleClick={() => triggerImpulse()}
          role="slider"
          aria-label="Draggable spring physics puck"
          aria-valuetext={`${cfg.label} spring: stiffness ${cfg.stiffness}, damping ${cfg.damping}`}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              triggerImpulse();
            }
          }}
        >
          <span className="spring-puck-core" aria-hidden />
        </motion.div>
      </div>

      <div className="spring-toy-foot">
        <span>
          stiffness {cfg.stiffness} · damping {cfg.damping} · mass {cfg.mass}
        </span>
        <span>
          {Math.round(tether.x)}, {Math.round(tether.y)}
        </span>
      </div>
    </div>
  );
}

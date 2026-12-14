"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useState } from "react";
import { NIKE_SOCIALS } from "@/content/site";
import { ArrowUpRightIcon } from "./Icons";

export function NikeCycleCard() {
  const [index, setIndex] = useState(0);
  const reduceMotion = useReducedMotion();
  const slides = NIKE_SOCIALS.slides;
  const current = slides[index];

  function handleNext() {
    setIndex((prev) => (prev + 1) % slides.length);
  }

  const hasVideo = Boolean(current.videoWebm || current.videoMp4);

  return (
    <article className="work-card work-card--featured work-card-cycle">
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))",
          gap: "clamp(18px, 3vw, 32px)",
          alignItems: "center",
          padding: "clamp(16px, 2.5vw, 24px)",
          borderRadius: "var(--radius-lg)",
          border: "1px solid var(--hairline)",
          background: "var(--bg-elevated)",
        }}
      >
        <button
          type="button"
          className="cycle-trigger"
          onClick={handleNext}
          aria-label={`Cycle Nike India animation (${index + 1} of ${slides.length}): ${current.label}`}
        >
          <div className="work-stage work-stage--card">
            <span className="stage-corner-badge">
              <span>
                [{index + 1}/{slides.length}]
              </span>
              <span>· Cycle</span>
            </span>

            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={current.id}
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(3px)", scale: 0.985 }
                }
                animate={{ opacity: 1, filter: "blur(0px)", scale: 1 }}
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, filter: "blur(3px)", scale: 1.01 }
                }
                transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
                style={{ position: "absolute", inset: 0 }}
              >
                {hasVideo ? (
                  <video
                    className="work-stage-media"
                    autoPlay={!reduceMotion}
                    loop
                    muted
                    playsInline
                    poster={current.poster}
                    aria-label={current.label}
                  >
                    {current.videoWebm && (
                      <source src={current.videoWebm} type="video/webm" />
                    )}
                    {current.videoMp4 && (
                      <source src={current.videoMp4} type="video/mp4" />
                    )}
                  </video>
                ) : (
                  <div className="stage-placeholder">
                    <div className="stage-placeholder-top">
                      <span>Nike India</span>
                    </div>
                    <div className="stage-placeholder-center">
                      <span className="stage-placeholder-title">{current.label}</span>
                      <span className="stage-placeholder-sub">{current.caption}</span>
                    </div>
                    <div className="stage-placeholder-foot">
                      <span>slot: {current.id}</span>
                      <span>Tap for next →</span>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </button>

        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <div className="work-card-meta">
            <h3 className="work-card-title">{NIKE_SOCIALS.title}</h3>
            <span className="work-card-year">{NIKE_SOCIALS.years}</span>
          </div>

          <p className="work-card-desc" style={{ margin: 0 }}>
            {NIKE_SOCIALS.subtitle}
          </p>

          <p
            className="mono"
            style={{
              margin: "4px 0 0",
              fontSize: "0.76rem",
              color: "var(--ink)",
            }}
          >
            NOW SHOWING: {current.label} ({current.year})
          </p>

          <div className="work-card-tags" style={{ marginTop: 0 }}>
            {NIKE_SOCIALS.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>

          <div
            className="cycle-controls-row"
            style={{
              marginTop: "8px",
              paddingTop: "12px",
              borderTop: "1px solid var(--hairline)",
            }}
          >
            <button
              type="button"
              className="pill-button pill-button--secondary"
              style={{ minHeight: "38px", padding: "6px 14px", fontSize: "0.78rem", whiteSpace: "nowrap" }}
              onClick={handleNext}
            >
              <span>Next reel [{index + 1}/{slides.length}]</span>
            </button>

            <div className="cycle-dots" aria-hidden>
              {slides.map((slide, i) => (
                <span
                  key={slide.id}
                  className="cycle-dot"
                  data-active={i === index}
                />
              ))}
            </div>

            <a
              href={NIKE_SOCIALS.artifactsHref}
              className="inline-action-link"
              style={{ whiteSpace: "nowrap" }}
            >
              <span>All in Artifacts</span>
              <ArrowUpRightIcon size={12} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

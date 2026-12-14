"use client";

import { useState } from "react";
import type { PrototypeTab } from "@/content/projects";
import { ArrowUpRightIcon } from "./Icons";

export function LivePrototypeFrame({
  title,
  tabs,
}: {
  title: string;
  tabs: PrototypeTab[];
}) {
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const [interactive, setInteractive] = useState(false);

  const active = tabs.find((t) => t.id === activeId) ?? tabs[0];
  if (!active) return null;

  const canvasHref = active.canvasFocusId
    ? `/artifacts?focus=${active.canvasFocusId}`
    : "/artifacts";

  return (
    <div className="proto-card">
      <div className="proto-bar">
        {tabs.length > 1 ? (
          <div className="proto-tabs" role="tablist" aria-label={title}>
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={tab.id === active.id}
                data-active={tab.id === active.id}
                className="proto-tab"
                onClick={() => {
                  setActiveId(tab.id);
                  setInteractive(false);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        ) : (
          <span className="mono" style={{ fontSize: "0.74rem", color: "var(--ink-2)" }}>
            {active.label}
          </span>
        )}

        <div className="proto-actions">
          {interactive && (
            <button
              type="button"
              className="inline-action-link"
              style={{ border: 0, background: "transparent", cursor: "pointer" }}
              onClick={() => setInteractive(false)}
            >
              Pause scroll lock
            </button>
          )}
          <a href={canvasHref} className="inline-action-link">
            <span>Artifacts Canvas</span>
            <ArrowUpRightIcon size={12} />
          </a>
          <a
            href={active.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span>Open live</span>
            <ArrowUpRightIcon size={12} />
          </a>
        </div>
      </div>

      <div className="proto-viewport">
        <iframe
          key={active.url}
          src={active.url}
          title={`${title} — ${active.label}`}
          className="proto-iframe"
          style={{ pointerEvents: interactive ? "auto" : "none" }}
          loading="lazy"
          allow="clipboard-write; fullscreen"
        />

        {!interactive && (
          <div
            className="proto-guard"
            role="button"
            tabIndex={0}
            aria-label={`Interact with ${active.label}`}
            onClick={() => setInteractive(true)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                setInteractive(true);
              }
            }}
          >
            <span className="proto-guard-pill">Click to interact with live build</span>
          </div>
        )}
      </div>
    </div>
  );
}

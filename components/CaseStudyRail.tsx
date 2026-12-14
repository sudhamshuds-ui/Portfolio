"use client";

import { useEffect, useState } from "react";
import { ArrowUpIcon, ArrowUpRightIcon } from "./Icons";

export type RailChapter = {
  id: string;
  number: string;
  title: string;
};

export function CaseStudyRail({
  title,
  subtitle,
  chapters,
  liveUrl,
  repoUrl,
  canvasFocusId,
}: {
  title: string;
  subtitle: string;
  chapters: RailChapter[];
  liveUrl?: string;
  repoUrl?: string;
  canvasFocusId?: string;
}) {
  const [activeId, setActiveId] = useState(chapters[0]?.id ?? "");

  useEffect(() => {
    const ids = chapters.map((c) => c.id);
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-15% 0px -65% 0px", threshold: 0 }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, [chapters]);

  return (
    <aside className="case-rail" aria-label="Case study sections">
      <div>
        <h2 className="case-rail-title">{title}</h2>
        <p className="case-rail-sub">{subtitle}</p>
      </div>

      <nav aria-label="Chapters">
        <ul className="case-chapters">
          {chapters.map((chapter) => (
            <li key={chapter.id}>
              <a
                href={`#${chapter.id}`}
                className="chapter-link"
                data-active={activeId === chapter.id}
              >
                <span className="chapter-dot" aria-hidden />
                <span>
                  {chapter.number} {chapter.title}
                </span>
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="case-rail-actions">
        {liveUrl && (
          <a
            href={liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span>Open live build</span>
            <ArrowUpRightIcon size={12} />
          </a>
        )}
        {canvasFocusId && (
          <a
            href={`/artifacts?focus=${canvasFocusId}`}
            className="inline-action-link"
          >
            <span>View on Canvas</span>
            <ArrowUpRightIcon size={12} />
          </a>
        )}
        {repoUrl && (
          <a
            href={repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-action-link"
          >
            <span>GitHub repo</span>
            <ArrowUpRightIcon size={12} />
          </a>
        )}
        <button
          type="button"
          className="inline-action-link"
          style={{ border: 0, background: "transparent", cursor: "pointer" }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <ArrowUpIcon size={12} />
          <span>Back to top</span>
        </button>
      </div>
    </aside>
  );
}

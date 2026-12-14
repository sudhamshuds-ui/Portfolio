import { ARTIFACT_HIGHLIGHTS, SITE } from "@/content/site";
import { ArrowUpRightIcon } from "./Icons";

export function ArtifactsBridge() {
  return (
    <section
      className="section-block"
      style={{ paddingTop: 0 }}
      aria-labelledby="artifacts-bridge-heading"
    >
      <div className="container">
        <div className="artifacts-bridge">
          <div className="artifacts-bridge-head">
            <div className="artifacts-bridge-copy">
              <span className="section-index">Playground · Infinite Canvas</span>
              <h2 id="artifacts-bridge-heading" style={{ marginTop: "8px" }}>
                Artifacts, Prototypes &amp; Motion Studies
              </h2>
              <p>
                An interactive infinite canvas housing my live web builds,
                interaction experiments, Nike social animations, and curated
                highlights from 50 Days of Motion. Pan, zoom, and click any
                frame to play with it live.
              </p>
            </div>

            <a href={SITE.links.artifacts} className="pill-button">
              <span>Open infinite canvas</span>
              <ArrowUpRightIcon size={14} />
            </a>
          </div>

          <div className="artifacts-strip">
            {ARTIFACT_HIGHLIGHTS.map((item) => (
              <a key={item.id} href={item.href} className="artifact-chip-card">
                <div className="artifact-chip-top">
                  <span>{item.tag}</span>
                  <ArrowUpRightIcon size={12} />
                </div>
                <div>
                  <h3 className="artifact-chip-title">{item.title}</h3>
                  <p className="artifact-chip-sub">{item.summary}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

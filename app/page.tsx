import { ArtifactsBridge } from "@/components/ArtifactsBridge";
import { LiveClock } from "@/components/LiveClock";
import { WorkGrid } from "@/components/WorkGrid";
import { SITE } from "@/content/site";

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <div className="hero-measure">
            <h1 className="hero-headline reveal-lead">
              Creating motion systems,{" "}
              <span style={{ whiteSpace: "nowrap" }}>
                <a href={SITE.links.artifacts} className="hero-inline-link">
                  visual craft
                </a>
                ,
              </span>{" "}
              and interactive builds.
            </h1>

            <p className="hero-bio reveal-support">
              Motion designer moving into design engineering — caring deeply
              about how interfaces move, respond, and feel. Currently studying{" "}
              <strong>Master of Design at the University of Sydney (2028)</strong>{" "}
              and interning as a designer at <strong>Apparent</strong>. Previously
              at <strong>Reliance Jio</strong>.
            </p>

            <div className="hero-meta-row reveal-meta">
              <LiveClock compact />
              <span className="meta-sep" aria-hidden>
                /
              </span>
              <span>MOTION · INTERACTION · CODE</span>
            </div>
          </div>
        </div>
      </section>

      <div className="container">
        <hr className="hairline" />
      </div>

      <WorkGrid />
      <ArtifactsBridge />
    </>
  );
}

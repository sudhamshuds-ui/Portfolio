import clsx from "clsx";
import Link from "next/link";
import { PROJECTS, type Project } from "@/content/projects";
import { LockIcon } from "./Icons";
import { NikeCycleCard } from "./NikeCycleCard";

function ProjectCard({ project }: { project: Project }) {
  const isLight = project.stageTone === "light";
  const hasVideo = Boolean(
    project.cardMedia.videoWebm || project.cardMedia.videoMp4
  );
  const hasImage = Boolean(project.cardMedia.imageSrc);

  return (
    <article
      className={clsx("work-card", project.featured && "work-card--featured")}
    >
      <Link href={`/work/${project.slug}`} className="work-card-link">
        <div
          className={clsx(
            "work-stage",
            project.featured ? "work-stage--wide" : "work-stage--card",
            isLight && "work-stage--light"
          )}
        >
          {project.protected && (
            <span className="stage-corner-badge">
              <LockIcon size={11} />
              <span>Protected</span>
            </span>
          )}

          {!project.protected && project.badge && (
            <span
              className={clsx(
                "stage-corner-badge",
                isLight && "stage-corner-badge--light"
              )}
            >
              <span>{project.badge}</span>
            </span>
          )}

          {hasVideo ? (
            <video
              className="work-stage-media"
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              poster={project.cardMedia.imageSrc}
              aria-label={project.cardMedia.alt}
            >
              {project.cardMedia.videoWebm && (
                <source src={project.cardMedia.videoWebm} type="video/webm" />
              )}
              {project.cardMedia.videoMp4 && (
                <source src={project.cardMedia.videoMp4} type="video/mp4" />
              )}
            </video>
          ) : hasImage ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={project.cardMedia.imageSrc}
              alt={project.cardMedia.alt}
              className="work-stage-media"
              loading={project.featured ? "eager" : "lazy"}
            />
          ) : (
            <div
              className={clsx(
                "stage-placeholder",
                isLight && "stage-placeholder--light"
              )}
            >
              <div className="stage-placeholder-top">
                <span>{project.index} · Selected Work</span>
                {!project.protected && !project.badge && <span>{project.year}</span>}
              </div>
              <div className="stage-placeholder-center">
                <span className="stage-placeholder-title">{project.title}</span>
                <span className="stage-placeholder-sub">{project.tagline}</span>
              </div>
              <div className="stage-placeholder-foot">
                <span>{project.stack}</span>
                <span>
                  {project.protected ? "Password protected →" : "View case study →"}
                </span>
              </div>
            </div>
          )}
        </div>

        <div>
          <div className="work-card-meta">
            <h3 className="work-card-title">
              <span>{project.title}</span>
              {project.protected && (
                <LockIcon size={13} style={{ color: "var(--ink-3)" }} />
              )}
            </h3>
            <span className="work-card-year">{project.year}</span>
          </div>
          <p className="work-card-desc">{project.summary}</p>
          <div className="work-card-tags">
            {project.tags.map((tag) => (
              <span key={tag}>{tag}</span>
            ))}
          </div>
        </div>
      </Link>
    </article>
  );
}

export function WorkGrid() {
  return (
    <section className="section-block" aria-labelledby="selected-work-heading">
      <div className="container">
        <div className="section-header">
          <h2 id="selected-work-heading" className="section-title">
            Selected Work
          </h2>
          <span className="section-index">01 — 05 · + Social Reels</span>
        </div>

        <div className="work-grid">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
          <NikeCycleCard />
        </div>
      </div>
    </section>
  );
}

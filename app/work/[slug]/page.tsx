import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaseStudyRail } from "@/components/CaseStudyRail";
import { ArrowLeftIcon, ArrowRightIcon, LockIcon } from "@/components/Icons";
import { LivePrototypeFrame } from "@/components/LivePrototypeFrame";
import { MediaFrame } from "@/components/MediaFrame";
import { PasswordGate } from "@/components/PasswordGate";
import {
  getNextProject,
  getProjectBySlug,
} from "@/content/projects";
import { isProjectUnlocked, type ProtectedSlug } from "@/lib/nda";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function WorkCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);

  // Server-side NDA gate: when locked, private sections and media URLs
  // are never serialized into the HTML or React Server payload.
  if (project.protected) {
    const unlocked = await isProjectUnlocked(project.slug as ProtectedSlug);
    if (!unlocked) {
      return (
        <div className="container case-shell">
          <Link href="/" className="case-breadcrumb">
            <ArrowLeftIcon size={13} />
            <span>WORK / {project.shortTitle.toUpperCase()}</span>
          </Link>

          <PasswordGate
            slug={project.slug as ProtectedSlug}
            projectTitle={project.title}
            summary={project.summary}
          />
        </div>
      );
    }
  }

  const chapters = project.sections.map((section) => ({
    id: section.id,
    number: section.number,
    title: section.title,
  }));

  return (
    <div className="container case-shell">
      <Link href="/" className="case-breadcrumb">
        <ArrowLeftIcon size={13} />
        <span>WORK / {project.shortTitle.toUpperCase()}</span>
      </Link>

      <div className="case-grid">
        <CaseStudyRail
          title={project.title}
          subtitle={project.tagline}
          chapters={chapters}
          liveUrl={project.liveUrl}
          repoUrl={project.repoUrl}
          canvasFocusId={project.canvasFocusId}
        />

        <article className="case-main">
          <header>
            <h1 className="case-hero-title reveal-lead">{project.tagline}</h1>
            <p className="case-hero-lead reveal-support">{project.summary}</p>

            <dl className="case-meta-grid reveal-meta">
              <div>
                <dt className="case-meta-label">Role</dt>
                <dd className="case-meta-value">{project.role}</dd>
              </div>
              <div>
                <dt className="case-meta-label">Team</dt>
                <dd className="case-meta-value">{project.team}</dd>
              </div>
              <div>
                <dt className="case-meta-label">Timeline</dt>
                <dd className="case-meta-value">{project.timeline}</dd>
              </div>
              <div>
                <dt className="case-meta-label">Tools &amp; Stack</dt>
                <dd className="case-meta-value">{project.stack}</dd>
              </div>
            </dl>
          </header>

          {project.heroMedia && <MediaFrame asset={project.heroMedia} priority />}

          {project.sections.map((section) => (
            <section
              key={section.id}
              id={section.id}
              className="case-section"
              aria-labelledby={`${section.id}-heading`}
            >
              <div className="case-section-head">
                <span className="case-section-num">{section.number}</span>
                <h2 id={`${section.id}-heading`} className="case-section-title">
                  {section.title}
                </h2>
              </div>

              {section.paragraphs.map((paragraph, idx) => (
                <p key={idx} className="case-prose">
                  {paragraph}
                </p>
              ))}

              {section.callout && (
                <div className="case-callout">
                  <strong>{section.callout.label}:</strong> {section.callout.body}
                </div>
              )}

              {section.metrics && (
                <div className="case-metrics-row">
                  {section.metrics.map((metric) => (
                    <div key={metric.value} className="metric-card">
                      <div className="metric-value">{metric.value}</div>
                      <div className="metric-label">{metric.label}</div>
                    </div>
                  ))}
                </div>
              )}

              {section.prototype && (
                <LivePrototypeFrame
                  title={section.prototype.title}
                  tabs={section.prototype.tabs}
                />
              )}

              {section.media?.map((asset) => (
                <MediaFrame key={asset.id} asset={asset} />
              ))}
            </section>
          ))}

          <div className="next-project">
            <Link href="/" className="inline-action-link">
              <ArrowLeftIcon size={13} />
              <span>All selected work</span>
            </Link>

            <Link
              href={`/work/${nextProject.slug}`}
              className="next-project-link"
            >
              <div>
                <div
                  className="mono"
                  style={{ fontSize: "0.68rem", color: "var(--ink-3)" }}
                >
                  NEXT PROJECT
                </div>
                <div
                  style={{
                    fontSize: "0.95rem",
                    fontWeight: 500,
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    marginTop: "2px",
                  }}
                >
                  <span>{nextProject.title}</span>
                  {nextProject.protected && (
                    <LockIcon size={12} style={{ color: "var(--ink-3)" }} />
                  )}
                </div>
              </div>
              <ArrowRightIcon size={15} />
            </Link>
          </div>
        </article>
      </div>
    </div>
  );
}

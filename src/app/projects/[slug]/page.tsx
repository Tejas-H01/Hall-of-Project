import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { getPublishedProjectBySlug, getPublishedProjects } from "@/lib/db/queries";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    return {
      title: "Exhibit Not Found | Hall of Project",
    };
  }

  return {
    title: `${project.title} — Hall of Project`,
    description: project.shortDescription,
    openGraph: {
      title: `${project.title} — Hall of Project`,
      description: project.shortDescription,
      type: "article",
    },
  };
}

export const revalidate = 60;

export default async function ProjectMonographPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = await getPublishedProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = await getPublishedProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : null;
  const nextProject =
    currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : null;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#140E0A",
        color: "#E8DDC9",
        padding: "3rem 1.5rem 6rem",
        position: "relative",
      }}
    >
      {/* Background ambient gradient */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 10%, rgba(178,138,74,0.09) 0%, transparent 65%)",
          pointerEvents: "none",
        }}
      />

      <article
        style={{
          maxWidth: "880px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Navigation Breadcrumb */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(178,138,74,0.25)",
            paddingBottom: "1.25rem",
            marginBottom: "3rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div style={{ display: "flex", gap: "1.5rem" }}>
            <Link
              href="/projects"
              style={{
                color: "#C9A05A",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontFamily: "Inter, sans-serif",
              }}
            >
              ← Exhibition Directory
            </Link>
            <Link
              href="/"
              style={{
                color: "#8A7968",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Enter 3D Museum 🏛
            </Link>
          </div>

          <div
            style={{
              fontSize: "0.8rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#B28A4A",
              fontFamily: "Inter, sans-serif",
            }}
          >
            MONOGRAPH #{project.id.toString().padStart(4, "0")}
          </div>
        </div>

        {/* Monograph Header */}
        <header style={{ marginBottom: "3.5rem" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              color: "#B28A4A",
              fontSize: "0.8rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontFamily: "Inter, sans-serif",
              marginBottom: "1rem",
            }}
          >
            <span>{project.category ?? "ENGINEERING"}</span>
            <span>•</span>
            <span>{project.completedAt ?? "MMXXIV"}</span>
            {project.featured && (
              <>
                <span>•</span>
                <span
                  style={{
                    background: "rgba(178,138,74,0.15)",
                    padding: "0.15rem 0.6rem",
                    borderRadius: "2px",
                    border: "1px solid rgba(178,138,74,0.4)",
                  }}
                >
                  SALLE D&apos;HONNEUR
                </span>
              </>
            )}
          </div>

          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "clamp(2.8rem, 6vw, 4.5rem)",
              fontWeight: 400,
              color: "#F5EAD4",
              lineHeight: 1.1,
              margin: "0 0 1.25rem 0",
            }}
          >
            {project.title}
          </h1>

          <p
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.35rem",
              fontStyle: "italic",
              color: "#C9B48A",
              lineHeight: 1.5,
              margin: "0 0 2rem 0",
            }}
          >
            {project.shortDescription}
          </p>

          {/* Action Links */}
          <div style={{ display: "flex", gap: "1rem", flexWrap: "wrap" }}>
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
                style={{
                  fontSize: "0.9rem",
                  padding: "0.75rem 1.75rem",
                }}
              >
                Experience Live Demo ↗
              </a>
            )}
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.75rem 1.5rem",
                  border: "1px solid rgba(178,138,74,0.4)",
                  borderRadius: "4px",
                  color: "#C9A05A",
                  textDecoration: "none",
                  fontSize: "0.9rem",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Inspect Source Code (GitHub) ↗
              </a>
            )}
          </div>
        </header>

        {/* Monograph Body Sections */}
        <div style={{ display: "flex", flexDirection: "column", gap: "3rem" }}>
          {/* Full Curatorial Statement */}
          {project.fullDescription && (
            <section>
              <h2
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontSize: "1.75rem",
                  color: "#B28A4A",
                  marginBottom: "1rem",
                  borderBottom: "1px solid rgba(178,138,74,0.2)",
                  paddingBottom: "0.5rem",
                }}
              >
                Curatorial Statement
              </h2>
              <div
                style={{
                  color: "#D4C5B0",
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                  whiteSpace: "pre-line",
                }}
              >
                {project.fullDescription}
              </div>
            </section>
          )}

          {/* Problem Statement */}
          {project.problemStatement && (
            <section
              style={{
                background: "rgba(178,138,74,0.06)",
                borderLeft: "4px solid #B28A4A",
                padding: "1.5rem 2rem",
                borderRadius: "0 6px 6px 0",
              }}
            >
              <h3
                style={{
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.85rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  margin: "0 0 0.75rem 0",
                }}
              >
                The Architectural Challenge &amp; Impetus
              </h3>
              <p
                style={{
                  margin: 0,
                  color: "#F5EAD4",
                  fontSize: "1.05rem",
                  lineHeight: 1.7,
                }}
              >
                {project.problemStatement}
              </p>
            </section>
          )}

          {/* Technical Approach & Implementation */}
          {project.technicalApproach && (
            <section>
              <h2
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontSize: "1.75rem",
                  color: "#B28A4A",
                  marginBottom: "1rem",
                  borderBottom: "1px solid rgba(178,138,74,0.2)",
                  paddingBottom: "0.5rem",
                }}
              >
                Technical Approach &amp; Implementation
              </h2>
              <div
                style={{
                  color: "#D4C5B0",
                  fontSize: "1.05rem",
                  lineHeight: 1.8,
                  whiteSpace: "pre-line",
                }}
              >
                {project.technicalApproach}
              </div>
            </section>
          )}

          {/* Personal Contribution */}
          {project.personalContribution && (
            <section
              style={{
                background: "rgba(232,221,201,0.04)",
                border: "1px solid rgba(178,138,74,0.25)",
                borderRadius: "6px",
                padding: "1.75rem 2rem",
              }}
            >
              <h3
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontSize: "1.45rem",
                  color: "#C9A05A",
                  margin: "0 0 0.75rem 0",
                }}
              >
                Curator&apos;s Personal Contribution
              </h3>
              <p
                style={{
                  margin: 0,
                  color: "#E8DDC9",
                  fontSize: "1.025rem",
                  lineHeight: 1.7,
                }}
              >
                {project.personalContribution}
              </p>
            </section>
          )}

          {/* Artisan Tech Stack */}
          {project.techStack && project.techStack.length > 0 && (
            <section>
              <h2
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontSize: "1.75rem",
                  color: "#B28A4A",
                  marginBottom: "1rem",
                  borderBottom: "1px solid rgba(178,138,74,0.2)",
                  paddingBottom: "0.5rem",
                }}
              >
                Artisan Technologies &amp; Tooling
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem" }}>
                {project.techStack.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      background: "rgba(232,221,201,0.06)",
                      border: "1px solid rgba(178,138,74,0.35)",
                      color: "#F5EAD4",
                      fontSize: "0.85rem",
                      padding: "0.45rem 1rem",
                      borderRadius: "4px",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>
          )}

          {/* Screenshot Plates */}
          {project.screenshots && project.screenshots.length > 0 && (
            <section>
              <h2
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontSize: "1.75rem",
                  color: "#B28A4A",
                  marginBottom: "1.5rem",
                  borderBottom: "1px solid rgba(178,138,74,0.2)",
                  paddingBottom: "0.5rem",
                }}
              >
                Photographic Plates &amp; Visual Artifacts
              </h2>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fill, minmax(360px, 1fr))",
                  gap: "1.5rem",
                }}
              >
                {project.screenshots.map((s, idx) => (
                  <figure
                    key={idx}
                    style={{
                      margin: 0,
                      background: "#1C140E",
                      border: "1px solid rgba(178,138,74,0.3)",
                      borderRadius: "6px",
                      overflow: "hidden",
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={s.url}
                      alt={s.alt}
                      style={{
                        width: "100%",
                        height: "auto",
                        display: "block",
                        aspectRatio: "16/10",
                        objectFit: "cover",
                      }}
                    />
                    <figcaption
                      style={{
                        padding: "0.75rem 1rem",
                        fontSize: "0.8rem",
                        color: "#C9A05A",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      Plate {idx + 1}: {s.alt}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Next / Previous Project Footer */}
        <footer
          style={{
            marginTop: "5rem",
            paddingTop: "2rem",
            borderTop: "1px solid rgba(178,138,74,0.25)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          {prevProject ? (
            <Link
              href={`/projects/${prevProject.slug}`}
              style={{
                color: "#C9A05A",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontFamily: "Inter, sans-serif",
              }}
            >
              ← Previous: {prevProject.title}
            </Link>
          ) : (
            <div />
          )}

          <Link
            href="/"
            style={{
              color: "#E8DDC9",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontFamily: "Inter, sans-serif",
              border: "1px solid rgba(178,138,74,0.4)",
              padding: "0.5rem 1.25rem",
              borderRadius: "4px",
            }}
          >
            Return to 3D Museum 🏛
          </Link>

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              style={{
                color: "#C9A05A",
                textDecoration: "none",
                fontSize: "0.9rem",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Next: {nextProject.title} →
            </Link>
          ) : (
            <div />
          )}
        </footer>
      </article>
    </div>
  );
}

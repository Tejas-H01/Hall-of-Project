import Link from "next/link";
import { getPublishedProjects } from "@/lib/db/queries";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exhibition Directory — Hall of Project",
  description:
    "Explore the complete catalog of software engineering exhibits preserved as classical works of art.",
};

export const revalidate = 60;

export default async function ProjectsDirectoryPage() {
  const projects = await getPublishedProjects();

  const categories = Array.from(
    new Set(projects.map((p) => p.category).filter(Boolean))
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#140E0A",
        color: "#E8DDC9",
        padding: "3rem 1.5rem 5rem",
        position: "relative",
      }}
    >
      {/* Background radial glow */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 0%, rgba(178,138,74,0.08) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
        {/* Navigation Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(178,138,74,0.25)",
            paddingBottom: "1.5rem",
            marginBottom: "3rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <Link
            href="/"
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.5rem",
              color: "#C9A05A",
              textDecoration: "none",
              fontSize: "0.9rem",
              fontFamily: "Inter, sans-serif",
            }}
          >
            ← Enter 3D Museum
          </Link>

          <div
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.1rem",
              fontStyle: "italic",
              color: "#B28A4A",
            }}
          >
            Hall of Project • Complete Collection
          </div>

          <Link
            href="/admin/login"
            style={{
              fontSize: "0.8rem",
              color: "#6E5E50",
              textDecoration: "none",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Curator Portal 🔒
          </Link>
        </div>

        {/* Directory Header */}
        <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
          <div
            style={{
              color: "#B28A4A",
              fontSize: "0.8rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontFamily: "Inter, sans-serif",
              marginBottom: "0.75rem",
            }}
          >
            ✦ The Permanent Collection ✦
          </div>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "clamp(2.5rem, 5vw, 4.2rem)",
              fontWeight: 300,
              color: "#F5EAD4",
              margin: "0 0 1rem 0",
              lineHeight: 1.1,
            }}
          >
            Exhibition Directory
          </h1>
          <p
            style={{
              maxWidth: "640px",
              margin: "0 auto",
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.25rem",
              fontStyle: "italic",
              color: "#C9B48A",
              lineHeight: 1.5,
            }}
          >
            A curated anthology of distributed systems, mobile architectures, security
            analyzers, and creative computational works preserved as classical art.
          </p>
        </div>

        {/* Projects Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: "2rem",
          }}
        >
          {projects.map((project) => (
            <div
              key={project.id}
              style={{
                background: "linear-gradient(175deg, #1D150F 0%, #17110C 100%)",
                border: "1px solid rgba(178,138,74,0.3)",
                borderRadius: "6px",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                position: "relative",
                transition: "border-color 0.2s, transform 0.2s",
                boxShadow: "0 10px 30px rgba(0,0,0,0.5)",
              }}
            >
              {project.featured && (
                <div
                  style={{
                    position: "absolute",
                    top: "1rem",
                    right: "1rem",
                    background: "rgba(178,138,74,0.15)",
                    border: "1px solid #B28A4A",
                    color: "#B28A4A",
                    fontSize: "0.65rem",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    padding: "0.2rem 0.5rem",
                    borderRadius: "3px",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  Salle d&apos;Honneur
                </div>
              )}

              {/* Category & accession */}
              <div
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.5rem",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {project.category ?? "ENGINEERING"} • {project.completedAt ?? "2024"}
              </div>

              {/* Project Title */}
              <h2
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontSize: "1.85rem",
                  fontWeight: 500,
                  color: "#F5EAD4",
                  margin: "0 0 0.75rem 0",
                  lineHeight: 1.2,
                }}
              >
                {project.title}
              </h2>

              {/* Short summary */}
              <p
                style={{
                  color: "#D4C5B0",
                  fontSize: "0.925rem",
                  lineHeight: 1.6,
                  marginBottom: "1.5rem",
                  flex: 1,
                }}
              >
                {project.shortDescription}
              </p>

              {/* Tech Stack Pills */}
              {project.techStack && project.techStack.length > 0 && (
                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "0.4rem",
                    marginBottom: "1.5rem",
                  }}
                >
                  {project.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      style={{
                        background: "rgba(232,221,201,0.05)",
                        border: "1px solid rgba(178,138,74,0.25)",
                        color: "#C9A05A",
                        fontSize: "0.725rem",
                        padding: "0.2rem 0.5rem",
                        borderRadius: "3px",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                  {project.techStack.length > 4 && (
                    <span
                      style={{
                        color: "#8A7968",
                        fontSize: "0.725rem",
                        padding: "0.2rem 0.3rem",
                        fontFamily: "Inter, sans-serif",
                      }}
                    >
                      +{project.techStack.length - 4} more
                    </span>
                  )}
                </div>
              )}

              {/* Action Links */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  borderTop: "1px solid rgba(178,138,74,0.2)",
                  paddingTop: "1rem",
                }}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  style={{
                    color: "#F5EAD4",
                    fontSize: "0.85rem",
                    textDecoration: "none",
                    fontFamily: "Inter, sans-serif",
                    fontWeight: 500,
                  }}
                >
                  Inspect Monograph →
                </Link>

                <div style={{ display: "flex", gap: "0.75rem" }}>
                  {project.liveDemoUrl && (
                    <a
                      href={project.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="Experience Live Demo"
                      style={{
                        color: "#C9A05A",
                        fontSize: "0.8rem",
                        textDecoration: "none",
                      }}
                    >
                      Demo ↗
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title="GitHub Repository"
                      style={{
                        color: "#C9A05A",
                        fontSize: "0.8rem",
                        textDecoration: "none",
                      }}
                    >
                      Code ↗
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

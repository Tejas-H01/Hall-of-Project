"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { Project } from "@/lib/db/schema";
import { museumAudio } from "./AudioController";

interface ExhibitModalProps {
  project: Project | null;
  onClose: () => void;
}

export function ExhibitModal({ project, onClose }: ExhibitModalProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "architecture" | "gallery">("overview");
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  useEffect(() => {
    if (project) {
      museumAudio.playInspectChime();
    }
  }, [project]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (selectedImage) {
          setSelectedImage(null);
        } else {
          museumAudio.playClick();
          onClose();
        }
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, selectedImage]);

  if (!project) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        background: "rgba(14, 10, 7, 0.88)",
        backdropFilter: "blur(12px)",
        animation: "fadeIn 0.25s ease-out",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          museumAudio.playClick();
          onClose();
        }
      }}
    >
      {/* Museum Exhibition Monograph Container */}
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "880px",
          maxHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          background: "linear-gradient(175deg, #1F1710 0%, #17110C 100%)",
          border: "2px solid #B28A4A",
          boxShadow: "0 25px 60px rgba(0,0,0,0.85), inset 0 0 40px rgba(178,138,74,0.06)",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        {/* Ornate Gold Filigree Corners */}
        <div
          style={{
            position: "absolute",
            top: "8px",
            left: "8px",
            color: "#B28A4A",
            fontSize: "1rem",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          ╔
        </div>
        <div
          style={{
            position: "absolute",
            top: "8px",
            right: "8px",
            color: "#B28A4A",
            fontSize: "1rem",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          ╗
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "8px",
            left: "8px",
            color: "#B28A4A",
            fontSize: "1rem",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          ╚
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "8px",
            right: "8px",
            color: "#B28A4A",
            fontSize: "1rem",
            lineHeight: 1,
            pointerEvents: "none",
          }}
        >
          ╝
        </div>

        {/* Modal Header */}
        <div
          style={{
            padding: "1.75rem 2.25rem 1rem",
            borderBottom: "1px solid rgba(178,138,74,0.25)",
            position: "relative",
          }}
        >
          {/* Close button */}
          <button
            onClick={() => {
              museumAudio.playClick();
              onClose();
            }}
            style={{
              position: "absolute",
              top: "1.25rem",
              right: "1.5rem",
              background: "transparent",
              border: "1px solid rgba(178,138,74,0.3)",
              color: "#C9A05A",
              width: "36px",
              height: "36px",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              fontSize: "1rem",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.borderColor = "#E8DDC9";
              e.currentTarget.style.color = "#E8DDC9";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.borderColor = "rgba(178,138,74,0.3)";
              e.currentTarget.style.color = "#C9A05A";
            }}
            aria-label="Close exhibit details"
          >
            ✕
          </button>

          {/* Catalog accession number & category */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              color: "#B28A4A",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontFamily: "Inter, sans-serif",
              marginBottom: "0.5rem",
            }}
          >
            <span>CAT. NO. #{project.id.toString().padStart(4, "0")}</span>
            <span>•</span>
            <span>{project.category ?? "EXHIBITION"}</span>
            {project.featured && (
              <>
                <span>•</span>
                <span
                  style={{
                    background: "rgba(178,138,74,0.15)",
                    padding: "0.15rem 0.5rem",
                    borderRadius: "2px",
                    border: "1px solid rgba(178,138,74,0.4)",
                  }}
                >
                  SALLE D&apos;HONNEUR
                </span>
              </>
            )}
          </div>

          {/* Exhibition Title */}
          <h2
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "clamp(1.8rem, 4vw, 2.6rem)",
              color: "#F5EAD4",
              fontWeight: 400,
              lineHeight: 1.15,
              margin: "0 0 0.5rem 0",
            }}
          >
            {project.title}
          </h2>

          {/* Inscription line */}
          <p
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.1rem",
              fontStyle: "italic",
              color: "#C9B48A",
              margin: 0,
            }}
          >
            {project.shortDescription}
          </p>

          {/* Navigation Tabs */}
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              marginTop: "1.25rem",
            }}
          >
            {(
              [
                { id: "overview", label: "Catalog Monograph" },
                { id: "architecture", label: "Architecture & Craft" },
                {
                  id: "gallery",
                  label: `Gallery (${project.screenshots?.length ?? 0})`,
                },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                onClick={() => {
                  museumAudio.playClick();
                  setActiveTab(tab.id);
                }}
                style={{
                  background: "none",
                  border: "none",
                  padding: "0.4rem 0",
                  cursor: "pointer",
                  fontFamily: "Inter, sans-serif",
                  fontSize: "0.825rem",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  color: activeTab === tab.id ? "#E8DDC9" : "#8A7968",
                  borderBottom:
                    activeTab === tab.id
                      ? "2px solid #B28A4A"
                      : "2px solid transparent",
                  transition: "all 0.2s",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Body (Scrollable) */}
        <div
          style={{
            padding: "1.75rem 2.25rem",
            overflowY: "auto",
            flex: 1,
            display: "flex",
            flexDirection: "column",
            gap: "1.5rem",
          }}
        >
          {activeTab === "overview" && (
            <>
              {/* Full Curatorial Statement */}
              {project.fullDescription && (
                <div style={{ lineHeight: 1.7, color: "#D4C5B0", fontSize: "0.95rem" }}>
                  <h4
                    style={{
                      fontFamily: "Cormorant Garamond, Georgia, serif",
                      color: "#C9A05A",
                      fontSize: "1.25rem",
                      marginBottom: "0.5rem",
                      fontWeight: 600,
                    }}
                  >
                    Exhibition Statement
                  </h4>
                  <p style={{ margin: 0, whiteSpace: "pre-line" }}>
                    {project.fullDescription}
                  </p>
                </div>
              )}

              {/* Problem Statement */}
              {project.problemStatement && (
                <div
                  style={{
                    background: "rgba(178,138,74,0.05)",
                    borderLeft: "3px solid #B28A4A",
                    padding: "1rem 1.25rem",
                    borderRadius: "0 4px 4px 0",
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.75rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#B28A4A",
                      marginBottom: "0.25rem",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    The Problem & Impetus
                  </div>
                  <p
                    style={{
                      margin: 0,
                      color: "#E8DDC9",
                      fontSize: "0.925rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {project.problemStatement}
                  </p>
                </div>
              )}

              {/* Technologies */}
              {project.techStack && project.techStack.length > 0 && (
                <div>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#B28A4A",
                      marginBottom: "0.6rem",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    Artisan Tooling & Technologies
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        style={{
                          background: "rgba(232,221,201,0.06)",
                          border: "1px solid rgba(178,138,74,0.3)",
                          color: "#E8DDC9",
                          fontSize: "0.775rem",
                          padding: "0.3rem 0.75rem",
                          borderRadius: "3px",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}

          {activeTab === "architecture" && (
            <>
              {/* Technical Approach */}
              {project.technicalApproach && (
                <div>
                  <h4
                    style={{
                      fontFamily: "Cormorant Garamond, Georgia, serif",
                      color: "#C9A05A",
                      fontSize: "1.25rem",
                      marginBottom: "0.5rem",
                      fontWeight: 600,
                    }}
                  >
                    Technical Approach & Architecture
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      color: "#D4C5B0",
                      fontSize: "0.95rem",
                      lineHeight: 1.7,
                      whiteSpace: "pre-line",
                    }}
                  >
                    {project.technicalApproach}
                  </p>
                </div>
              )}

              {/* Personal Contribution */}
              {project.personalContribution && (
                <div
                  style={{
                    background: "rgba(232,221,201,0.04)",
                    border: "1px solid rgba(178,138,74,0.2)",
                    borderRadius: "4px",
                    padding: "1rem 1.25rem",
                  }}
                >
                  <h4
                    style={{
                      fontFamily: "Cormorant Garamond, Georgia, serif",
                      color: "#C9A05A",
                      fontSize: "1.15rem",
                      margin: "0 0 0.5rem 0",
                    }}
                  >
                    Curator&apos;s Personal Contribution
                  </h4>
                  <p
                    style={{
                      margin: 0,
                      color: "#E8DDC9",
                      fontSize: "0.925rem",
                      lineHeight: 1.6,
                    }}
                  >
                    {project.personalContribution}
                  </p>
                </div>
              )}
            </>
          )}

          {activeTab === "gallery" && (
            <div>
              {(!project.screenshots || project.screenshots.length === 0) ? (
                <div
                  style={{
                    textAlign: "center",
                    padding: "3rem 1rem",
                    color: "#8A7968",
                    fontStyle: "italic",
                    fontFamily: "Cormorant Garamond, Georgia, serif",
                    fontSize: "1.2rem",
                  }}
                >
                  No visual plates currently cataloged for this exhibit.
                </div>
              ) : (
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                    gap: "1rem",
                  }}
                >
                  {project.screenshots.map((s, idx) => (
                    <div
                      key={idx}
                      onClick={() => setSelectedImage(s.url)}
                      style={{
                        position: "relative",
                        borderRadius: "4px",
                        overflow: "hidden",
                        border: "1px solid rgba(178,138,74,0.3)",
                        cursor: "pointer",
                        aspectRatio: "16/10",
                      }}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={s.url}
                        alt={s.alt}
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                          transition: "transform 0.3s",
                        }}
                        onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
                        onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1.0)")}
                      />
                      <div
                        style={{
                          position: "absolute",
                          bottom: 0,
                          left: 0,
                          right: 0,
                          background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)",
                          padding: "0.5rem",
                          fontSize: "0.75rem",
                          color: "#E8DDC9",
                          fontFamily: "Inter, sans-serif",
                        }}
                      >
                        {s.alt}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Modal Footer / Curator Actions */}
        <div
          style={{
            padding: "1.25rem 2.25rem",
            borderTop: "1px solid rgba(178,138,74,0.25)",
            background: "rgba(10, 7, 5, 0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          {/* External Links */}
          <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap" }}>
            {project.liveDemoUrl && (
              <a
                href={project.liveDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
                style={{
                  fontSize: "0.8rem",
                  padding: "0.5rem 1.25rem",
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
                  gap: "0.4rem",
                  padding: "0.5rem 1rem",
                  border: "1px solid rgba(178,138,74,0.4)",
                  borderRadius: "4px",
                  color: "#C9A05A",
                  textDecoration: "none",
                  fontSize: "0.8rem",
                  fontFamily: "Inter, sans-serif",
                  transition: "background 0.2s",
                }}
              >
                GitHub Source ↗
              </a>
            )}
          </div>

          {/* Deep Exhibition Page */}
          <Link
            href={`/projects/${project.slug}`}
            style={{
              color: "#E8DDC9",
              fontSize: "0.85rem",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.04em",
              textDecoration: "none",
              borderBottom: "1px solid #B28A4A",
              paddingBottom: "2px",
            }}
          >
            Read Dedicated Monograph Page →
          </Link>
        </div>
      </div>

      {/* Lightbox Zoom Modal for Images */}
      {selectedImage && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 60,
            background: "rgba(0,0,0,0.95)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
          onClick={() => setSelectedImage(null)}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={selectedImage}
            alt="Exhibit Artwork Large"
            style={{
              maxWidth: "90vw",
              maxHeight: "90vh",
              objectFit: "contain",
              border: "2px solid #B28A4A",
              boxShadow: "0 0 50px rgba(0,0,0,0.8)",
            }}
          />
        </div>
      )}
    </div>
  );
}

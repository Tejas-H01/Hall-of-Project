"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import type { Project, ProjectScreenshot } from "@/lib/db/schema";
import { generateSlug } from "@/lib/validations";

interface ProjectFormProps {
  initialData?: Project;
  isEditing?: boolean;
}

export function ProjectForm({ initialData, isEditing = false }: ProjectFormProps) {
  const router = useRouter();

  const [title, setTitle] = useState(initialData?.title ?? "");
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [autoSlug, setAutoSlug] = useState(!isEditing);
  const [shortDescription, setShortDescription] = useState(
    initialData?.shortDescription ?? ""
  );
  const [fullDescription, setFullDescription] = useState(
    initialData?.fullDescription ?? ""
  );
  const [problemStatement, setProblemStatement] = useState(
    initialData?.problemStatement ?? ""
  );
  const [technicalApproach, setTechnicalApproach] = useState(
    initialData?.technicalApproach ?? ""
  );
  const [personalContribution, setPersonalContribution] = useState(
    initialData?.personalContribution ?? ""
  );
  const [category, setCategory] = useState(initialData?.category ?? "");
  const [completedAt, setCompletedAt] = useState(initialData?.completedAt ?? "");
  const [githubUrl, setGithubUrl] = useState(initialData?.githubUrl ?? "");
  const [liveDemoUrl, setLiveDemoUrl] = useState(initialData?.liveDemoUrl ?? "");
  const [featured, setFeatured] = useState(initialData?.featured ?? false);
  const [status, setStatus] = useState<"draft" | "published">(
    initialData?.status ?? "draft"
  );

  // Tech stack tags
  const [techStack, setTechStack] = useState<string[]>(
    initialData?.techStack ?? []
  );
  const [techInput, setTechInput] = useState("");

  // Screenshots
  const [screenshots, setScreenshots] = useState<ProjectScreenshot[]>(
    initialData?.screenshots ?? []
  );
  const [newImageUrl, setNewImageUrl] = useState("");
  const [newImageAlt, setNewImageAlt] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setTitle(val);
    if (autoSlug) {
      setSlug(generateSlug(val));
    }
  };

  const handleAddTech = () => {
    const trimmed = techInput.trim();
    if (trimmed && !techStack.includes(trimmed)) {
      setTechStack([...techStack, trimmed]);
      setTechInput("");
    }
  };

  const handleRemoveTech = (item: string) => {
    setTechStack(techStack.filter((t) => t !== item));
  };

  const handleAddScreenshot = () => {
    if (newImageUrl.trim()) {
      setScreenshots([
        ...screenshots,
        {
          key: `img-${Date.now()}`,
          url: newImageUrl.trim(),
          alt: newImageAlt.trim() || `${title} screenshot plate`,
        },
      ]);
      setNewImageUrl("");
      setNewImageAlt("");
    }
  };

  const handleRemoveScreenshot = (index: number) => {
    setScreenshots(screenshots.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const payload = {
      title: title.trim(),
      slug: slug.trim(),
      shortDescription: shortDescription.trim(),
      fullDescription: fullDescription.trim() || undefined,
      problemStatement: problemStatement.trim() || undefined,
      technicalApproach: technicalApproach.trim() || undefined,
      personalContribution: personalContribution.trim() || undefined,
      category: category.trim() || undefined,
      completedAt: completedAt.trim() || undefined,
      githubUrl: githubUrl.trim() || undefined,
      liveDemoUrl: liveDemoUrl.trim() || undefined,
      featured,
      status,
      techStack,
      screenshots,
    };

    try {
      const url = isEditing
        ? `/api/admin/projects/${initialData!.id}`
        : "/api/admin/projects";
      const method = isEditing ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error ?? "Failed to preserve exhibit");
      }

      router.push("/admin");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error saving project");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ maxWidth: "860px", margin: "0 auto" }}>
      {/* Top Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid rgba(178,138,74,0.25)",
          paddingBottom: "1.25rem",
          marginBottom: "2.5rem",
        }}
      >
        <Link
          href="/admin"
          style={{
            color: "#C9A05A",
            textDecoration: "none",
            fontSize: "0.875rem",
            fontFamily: "Inter, sans-serif",
          }}
        >
          ← Return to Registry
        </Link>

        <div style={{ display: "flex", gap: "1rem" }}>
          <button
            type="button"
            onClick={() => router.push("/admin")}
            style={{
              background: "transparent",
              border: "1px solid rgba(178,138,74,0.3)",
              color: "#A08A78",
              padding: "0.5rem 1.25rem",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-gold"
            style={{
              padding: "0.5rem 1.5rem",
              fontSize: "0.85rem",
            }}
          >
            {loading
              ? "Cataloging..."
              : isEditing
              ? "Preserve Modifications"
              : "Inscribe in Permanent Collection"}
          </button>
        </div>
      </div>

      {error && (
        <div
          style={{
            background: "rgba(180, 40, 40, 0.15)",
            border: "1px solid rgba(220, 60, 60, 0.4)",
            color: "#FFB0B0",
            padding: "1rem",
            borderRadius: "4px",
            marginBottom: "2rem",
            fontSize: "0.9rem",
          }}
        >
          {error}
        </div>
      )}

      <div style={{ display: "flex", flexDirection: "column", gap: "2rem" }}>
        {/* Section 1: Identity & Plaque Inscription */}
        <div
          style={{
            background: "#1C140E",
            border: "1px solid rgba(178,138,74,0.25)",
            borderRadius: "6px",
            padding: "1.75rem",
          }}
        >
          <h3
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.4rem",
              color: "#F5EAD4",
              margin: "0 0 1.25rem 0",
              borderBottom: "1px solid rgba(178,138,74,0.2)",
              paddingBottom: "0.5rem",
            }}
          >
            1. Exhibit Nomenclature &amp; Brass Plaque Inscription
          </h3>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
            {/* Title */}
            <div style={{ gridColumn: "1 / -1" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                Exhibit Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={handleTitleChange}
                required
                placeholder="e.g. MedAid, Distributed Cache Engine"
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Slug */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                URL Slug *
              </label>
              <input
                type="text"
                value={slug}
                onChange={(e) => {
                  setSlug(e.target.value);
                  setAutoSlug(false);
                }}
                required
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Category */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                Taxonomy / Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="e.g. Systems & Infrastructure, Mobile, 3D Graphics"
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Completion Date */}
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                Date of Realization (YYYY-MM or YYYY)
              </label>
              <input
                type="text"
                value={completedAt}
                onChange={(e) => setCompletedAt(e.target.value)}
                placeholder="2024-04"
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            {/* Status & Featured */}
            <div style={{ display: "flex", gap: "2rem", alignItems: "center", paddingTop: "1rem" }}>
              <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={status === "published"}
                  onChange={(e) => setStatus(e.target.checked ? "published" : "draft")}
                  style={{ accentColor: "#B28A4A", width: "18px", height: "18px" }}
                />
                <span style={{ fontSize: "0.9rem", color: "#F5EAD4" }}>
                  Publish on Public View
                </span>
              </label>

              <label style={{ display: "flex", alignItems: "center", gap: "0.5rem", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={featured}
                  onChange={(e) => setFeatured(e.target.checked)}
                  style={{ accentColor: "#B28A4A", width: "18px", height: "18px" }}
                />
                <span style={{ fontSize: "0.9rem", color: "#FFD54F" }}>
                  ★ Salle d&apos;Honneur Centerpiece
                </span>
              </label>
            </div>

            {/* Short description */}
            <div style={{ gridColumn: "1 / -1" }}>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                Brass Plaque Synopsis (Short Description) *
              </label>
              <textarea
                value={shortDescription}
                onChange={(e) => setShortDescription(e.target.value)}
                required
                rows={3}
                placeholder="Concise 1-2 sentence overview engraved beneath the artwork frame."
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 2: Curatorial Statement & Engineering Breakdown */}
        <div
          style={{
            background: "#1C140E",
            border: "1px solid rgba(178,138,74,0.25)",
            borderRadius: "6px",
            padding: "1.75rem",
          }}
        >
          <h3
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.4rem",
              color: "#F5EAD4",
              margin: "0 0 1.25rem 0",
              borderBottom: "1px solid rgba(178,138,74,0.2)",
              paddingBottom: "0.5rem",
            }}
          >
            2. Curatorial Statement &amp; Architectural Breakdown
          </h3>

          <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                Full Curatorial Monograph
              </label>
              <textarea
                value={fullDescription}
                onChange={(e) => setFullDescription(e.target.value)}
                rows={5}
                placeholder="Comprehensive exhibition prose detailing the purpose, scope, and character of the work."
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                The Architectural Challenge &amp; Impetus
              </label>
              <textarea
                value={problemStatement}
                onChange={(e) => setProblemStatement(e.target.value)}
                rows={3}
                placeholder="What failure mode, latency bottleneck, or engineering void necessitated this solution?"
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                Technical Approach &amp; Implementation
              </label>
              <textarea
                value={technicalApproach}
                onChange={(e) => setTechnicalApproach(e.target.value)}
                rows={4}
                placeholder="Concurrency paradigms, protocol design, cache coherency, algorithmic complexity."
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                Curator&apos;s Personal Contribution
              </label>
              <textarea
                value={personalContribution}
                onChange={(e) => setPersonalContribution(e.target.value)}
                rows={3}
                placeholder="Specific subsystems, algorithms, or modules directly authored."
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 3: Artisan Tech Stack */}
        <div
          style={{
            background: "#1C140E",
            border: "1px solid rgba(178,138,74,0.25)",
            borderRadius: "6px",
            padding: "1.75rem",
          }}
        >
          <h3
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.4rem",
              color: "#F5EAD4",
              margin: "0 0 1.25rem 0",
              borderBottom: "1px solid rgba(178,138,74,0.2)",
              paddingBottom: "0.5rem",
            }}
          >
            3. Artisan Tooling &amp; Technologies
          </h3>

          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1rem" }}>
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddTech();
                }
              }}
              placeholder="e.g. Go, Three.js, PostgreSQL"
              style={{
                flex: 1,
                background: "rgba(232, 221, 201, 0.05)",
                border: "1px solid rgba(178,138,74,0.3)",
                color: "#F5EAD4",
                padding: "0.6rem 1rem",
                borderRadius: "4px",
                fontSize: "0.9rem",
              }}
            />
            <button
              type="button"
              onClick={handleAddTech}
              style={{
                background: "rgba(178,138,74,0.2)",
                border: "1px solid rgba(178,138,74,0.4)",
                color: "#F5EAD4",
                padding: "0.6rem 1.25rem",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Add Technology
            </button>
          </div>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {techStack.map((tech) => (
              <span
                key={tech}
                style={{
                  background: "rgba(232,221,201,0.08)",
                  border: "1px solid rgba(178,138,74,0.35)",
                  color: "#E8DDC9",
                  padding: "0.3rem 0.75rem",
                  borderRadius: "3px",
                  fontSize: "0.8rem",
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                {tech}
                <button
                  type="button"
                  onClick={() => handleRemoveTech(tech)}
                  style={{
                    background: "none",
                    border: "none",
                    color: "#A08A78",
                    cursor: "pointer",
                    fontSize: "0.9rem",
                    padding: 0,
                  }}
                >
                  ✕
                </button>
              </span>
            ))}
          </div>
        </div>

        {/* Section 4: External Links */}
        <div
          style={{
            background: "#1C140E",
            border: "1px solid rgba(178,138,74,0.25)",
            borderRadius: "6px",
            padding: "1.75rem",
          }}
        >
          <h3
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.4rem",
              color: "#F5EAD4",
              margin: "0 0 1.25rem 0",
              borderBottom: "1px solid rgba(178,138,74,0.2)",
              paddingBottom: "0.5rem",
            }}
          >
            4. External Portals &amp; Repositories
          </h3>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" }}>
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                GitHub Repository URL
              </label>
              <input
                type="url"
                value={githubUrl}
                onChange={(e) => setGithubUrl(e.target.value)}
                placeholder="https://github.com/..."
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "0.75rem",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  marginBottom: "0.4rem",
                }}
              >
                Live Interactive Demo URL
              </label>
              <input
                type="url"
                value={liveDemoUrl}
                onChange={(e) => setLiveDemoUrl(e.target.value)}
                placeholder="https://..."
                style={{
                  width: "100%",
                  background: "rgba(232, 221, 201, 0.05)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#F5EAD4",
                  padding: "0.75rem 1rem",
                  borderRadius: "4px",
                  fontSize: "0.95rem",
                  boxSizing: "border-box",
                }}
              />
            </div>
          </div>
        </div>

        {/* Section 5: Photographic Plates */}
        <div
          style={{
            background: "#1C140E",
            border: "1px solid rgba(178,138,74,0.25)",
            borderRadius: "6px",
            padding: "1.75rem",
          }}
        >
          <h3
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.4rem",
              color: "#F5EAD4",
              margin: "0 0 1.25rem 0",
              borderBottom: "1px solid rgba(178,138,74,0.2)",
              paddingBottom: "0.5rem",
            }}
          >
            5. Photographic Plates &amp; Visual Artifacts
          </h3>

          <div style={{ display: "flex", gap: "0.75rem", marginBottom: "1.25rem", flexWrap: "wrap" }}>
            <input
              type="url"
              value={newImageUrl}
              onChange={(e) => setNewImageUrl(e.target.value)}
              placeholder="Image Plate URL (e.g. Cloudflare R2 or Unsplash)"
              style={{
                flex: 2,
                minWidth: "240px",
                background: "rgba(232, 221, 201, 0.05)",
                border: "1px solid rgba(178,138,74,0.3)",
                color: "#F5EAD4",
                padding: "0.6rem 1rem",
                borderRadius: "4px",
                fontSize: "0.9rem",
              }}
            />
            <input
              type="text"
              value={newImageAlt}
              onChange={(e) => setNewImageAlt(e.target.value)}
              placeholder="Plate Description / Caption"
              style={{
                flex: 1,
                minWidth: "180px",
                background: "rgba(232, 221, 201, 0.05)",
                border: "1px solid rgba(178,138,74,0.3)",
                color: "#F5EAD4",
                padding: "0.6rem 1rem",
                borderRadius: "4px",
                fontSize: "0.9rem",
              }}
            />
            <button
              type="button"
              onClick={handleAddScreenshot}
              style={{
                background: "rgba(178,138,74,0.2)",
                border: "1px solid rgba(178,138,74,0.4)",
                color: "#F5EAD4",
                padding: "0.6rem 1.25rem",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              Add Plate
            </button>
          </div>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
              gap: "1rem",
            }}
          >
            {screenshots.map((s, idx) => (
              <div
                key={idx}
                style={{
                  position: "relative",
                  border: "1px solid rgba(178,138,74,0.3)",
                  borderRadius: "4px",
                  overflow: "hidden",
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={s.url}
                  alt={s.alt}
                  style={{ width: "100%", height: "120px", objectFit: "cover", display: "block" }}
                />
                <div
                  style={{
                    padding: "0.5rem",
                    fontSize: "0.75rem",
                    color: "#D4C5B0",
                    background: "rgba(10, 7, 5, 0.9)",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {s.alt}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleRemoveScreenshot(idx)}
                    style={{
                      background: "none",
                      border: "none",
                      color: "#FF9E9E",
                      cursor: "pointer",
                    }}
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Submit bottom bar */}
        <div style={{ display: "flex", justifyContent: "flex-end", gap: "1rem" }}>
          <button
            type="submit"
            disabled={loading}
            className="btn btn-gold"
            style={{
              padding: "0.85rem 2.5rem",
              fontSize: "1rem",
              letterSpacing: "0.1em",
            }}
          >
            {loading
              ? "Cataloging..."
              : isEditing
              ? "Preserve Modifications"
              : "Inscribe in Permanent Collection"}
          </button>
        </div>
      </div>
    </form>
  );
}

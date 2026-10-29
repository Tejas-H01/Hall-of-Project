"use client";

import { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { signOut } from "next-auth/react";
import type { Project } from "@/lib/db/schema";

interface DashboardStats {
  total: number;
  published: number;
  drafts: number;
  featured: number;
}

export default function AdminDashboardPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [stats, setStats] = useState<DashboardStats>({
    total: 0,
    published: 0,
    drafts: 0,
    featured: 0,
  });
  const [loading, setLoading] = useState(true);
  const [actionMessage, setActionMessage] = useState<string | null>(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/projects");
      if (res.ok) {
        const data = await res.json();
        const projs: Project[] = data.projects ?? [];
        setProjects(projs);
        setStats({
          total: projs.length,
          published: projs.filter((p) => p.status === "published").length,
          drafts: projs.filter((p) => p.status === "draft").length,
          featured: projs.filter((p) => p.featured && p.status === "published").length,
        });
      }
    } catch {
      // Ignore
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const showNotification = (msg: string) => {
    setActionMessage(msg);
    setTimeout(() => setActionMessage(null), 3000);
  };

  // Toggle publish / draft status
  const handleToggleStatus = async (project: Project) => {
    const nextStatus = project.status === "published" ? "draft" : "published";
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res.ok) {
        showNotification(`Exhibit "${project.title}" set to ${nextStatus}.`);
        loadData();
      }
    } catch {
      showNotification("Failed to update exhibit status.");
    }
  };

  // Toggle featured status
  const handleToggleFeatured = async (project: Project) => {
    try {
      const res = await fetch(`/api/admin/projects/${project.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ featured: !project.featured }),
      });
      if (res.ok) {
        showNotification(
          `Exhibit "${project.title}" ${!project.featured ? "promoted to Salle d'Honneur" : "unfeatured"}.`
        );
        loadData();
      }
    } catch {
      showNotification("Failed to update featured status.");
    }
  };

  // Reorder exhibits
  const handleMove = async (index: number, direction: "up" | "down") => {
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= projects.length) return;

    const newProjects = [...projects];
    const temp = newProjects[index];
    newProjects[index] = newProjects[targetIndex];
    newProjects[targetIndex] = temp;

    // Send updated order to server
    const orders = newProjects.map((p, idx) => ({ id: p.id, displayOrder: idx }));
    setProjects(newProjects);

    try {
      await fetch("/api/admin/projects/reorder", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orders }),
      });
      showNotification("Gallery order updated.");
    } catch {
      loadData();
    }
  };

  // Delete project
  const handleDelete = async (id: number, title: string) => {
    if (!confirm(`Are you certain you wish to deaccession "${title}" permanently?`)) {
      return;
    }

    try {
      const res = await fetch(`/api/admin/projects/${id}`, {
        method: "DELETE",
      });
      if (res.ok) {
        showNotification(`Exhibit "${title}" has been deaccessioned.`);
        loadData();
      }
    } catch {
      showNotification("Failed to delete project.");
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#140E0A",
        color: "#E8DDC9",
        padding: "2.5rem 1.5rem 5rem",
        position: "relative",
      }}
    >
      <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
        {/* Navigation & Header */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderBottom: "1px solid rgba(178,138,74,0.25)",
            paddingBottom: "1.5rem",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
            gap: "1rem",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "0.75rem",
                letterSpacing: "0.2em",
                textTransform: "uppercase",
                color: "#B28A4A",
                fontFamily: "Inter, sans-serif",
                marginBottom: "0.25rem",
              }}
            >
              ✦ Curatorial Administration ✦
            </div>
            <h1
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontSize: "2.4rem",
                fontWeight: 400,
                color: "#F5EAD4",
                margin: 0,
              }}
            >
              Museum Collection Registry
            </h1>
          </div>

          <div style={{ display: "flex", gap: "1rem", alignItems: "center" }}>
            <Link
              href="/"
              target="_blank"
              style={{
                color: "#C9A05A",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontFamily: "Inter, sans-serif",
                border: "1px solid rgba(178,138,74,0.3)",
                padding: "0.5rem 1rem",
                borderRadius: "4px",
              }}
            >
              Inspect Public Museum ↗
            </Link>

            <Link
              href="/admin/projects/new"
              className="btn btn-gold"
              style={{
                fontSize: "0.85rem",
                padding: "0.5rem 1.25rem",
              }}
            >
              + Acquire New Exhibit
            </Link>

            <button
              onClick={() => signOut({ callbackUrl: "/" })}
              style={{
                background: "transparent",
                border: "none",
                color: "#8A7968",
                fontSize: "0.85rem",
                cursor: "pointer",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Lock Vault 🚪
            </button>
          </div>
        </div>

        {/* Floating Notification */}
        {actionMessage && (
          <div
            style={{
              position: "fixed",
              bottom: "2rem",
              right: "2rem",
              background: "#1E150F",
              border: "1.5px solid #B28A4A",
              color: "#F5EAD4",
              padding: "0.85rem 1.5rem",
              borderRadius: "4px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.8)",
              zIndex: 100,
              fontFamily: "Inter, sans-serif",
              fontSize: "0.9rem",
              animation: "fadeIn 0.2s ease-out",
            }}
          >
            ✦ {actionMessage}
          </div>
        )}

        {/* Stats Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "1.25rem",
            marginBottom: "3rem",
          }}
        >
          {[
            { label: "Total Cataloged", val: stats.total, desc: "Total works in registry" },
            {
              label: "On Public View",
              val: stats.published,
              desc: "Displayed in 3D Gallery",
            },
            {
              label: "In Restoration",
              val: stats.drafts,
              desc: "Drafts awaiting display",
            },
            {
              label: "Salle d'Honneur",
              val: stats.featured,
              desc: "Centerpiece spotlights",
            },
          ].map((item, idx) => (
            <div
              key={idx}
              style={{
                background: "#1C140E",
                border: "1px solid rgba(178,138,74,0.25)",
                borderRadius: "6px",
                padding: "1.25rem 1.5rem",
              }}
            >
              <div
                style={{
                  fontSize: "0.75rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  fontFamily: "Inter, sans-serif",
                  marginBottom: "0.4rem",
                }}
              >
                {item.label}
              </div>
              <div
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontSize: "2.6rem",
                  fontWeight: 600,
                  color: "#F5EAD4",
                  lineHeight: 1,
                  marginBottom: "0.3rem",
                }}
              >
                {item.val}
              </div>
              <div
                style={{
                  fontSize: "0.75rem",
                  color: "#8A7968",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {item.desc}
              </div>
            </div>
          ))}
        </div>

        {/* Registry Table */}
        <div
          style={{
            background: "#1C140E",
            border: "1px solid rgba(178,138,74,0.3)",
            borderRadius: "6px",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              padding: "1.25rem 1.5rem",
              borderBottom: "1px solid rgba(178,138,74,0.25)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <h3
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontSize: "1.4rem",
                color: "#F5EAD4",
                margin: 0,
              }}
            >
              Exhibits In Collection
            </h3>
            <span style={{ fontSize: "0.8rem", color: "#8A7968" }}>
              {projects.length} Works Registered
            </span>
          </div>

          {loading ? (
            <div style={{ padding: "3rem", textAlign: "center", color: "#B28A4A" }}>
              Examining archival rolls...
            </div>
          ) : projects.length === 0 ? (
            <div style={{ padding: "3rem", textAlign: "center", color: "#8A7968" }}>
              No exhibits registered. Click &ldquo;+ Acquire New Exhibit&rdquo; to begin.
            </div>
          ) : (
            <div style={{ overflowX: "auto" }}>
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                  fontSize: "0.875rem",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                <thead>
                  <tr
                    style={{
                      background: "rgba(10, 7, 5, 0.4)",
                      borderBottom: "1px solid rgba(178,138,74,0.2)",
                      color: "#B28A4A",
                      fontSize: "0.75rem",
                      letterSpacing: "0.1em",
                      textTransform: "uppercase",
                    }}
                  >
                    <th style={{ padding: "1rem" }}>Gallery Order</th>
                    <th style={{ padding: "1rem" }}>Title &amp; Monograph</th>
                    <th style={{ padding: "1rem" }}>Category</th>
                    <th style={{ padding: "1rem" }}>Status</th>
                    <th style={{ padding: "1rem" }}>Centerpiece</th>
                    <th style={{ padding: "1rem", textAlign: "right" }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {projects.map((p, idx) => (
                    <tr
                      key={p.id}
                      style={{
                        borderBottom: "1px solid rgba(178,138,74,0.12)",
                        transition: "background 0.15s",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "rgba(232,221,201,0.03)")
                      }
                      onMouseLeave={(e) => (e.currentTarget.style.background = "none")}
                    >
                      {/* Order Controls */}
                      <td style={{ padding: "1rem", whiteSpace: "nowrap" }}>
                        <div style={{ display: "flex", alignItems: "center", gap: "0.4rem" }}>
                          <button
                            onClick={() => handleMove(idx, "up")}
                            disabled={idx === 0}
                            style={{
                              background: "rgba(178,138,74,0.1)",
                              border: "1px solid rgba(178,138,74,0.3)",
                              color: idx === 0 ? "#4A3B2F" : "#C9A05A",
                              cursor: idx === 0 ? "not-allowed" : "pointer",
                              borderRadius: "3px",
                              padding: "0.2rem 0.4rem",
                            }}
                          >
                            ▲
                          </button>
                          <span style={{ color: "#B28A4A", fontWeight: 600 }}>{idx + 1}</span>
                          <button
                            onClick={() => handleMove(idx, "down")}
                            disabled={idx === projects.length - 1}
                            style={{
                              background: "rgba(178,138,74,0.1)",
                              border: "1px solid rgba(178,138,74,0.3)",
                              color: idx === projects.length - 1 ? "#4A3B2F" : "#C9A05A",
                              cursor: idx === projects.length - 1 ? "not-allowed" : "pointer",
                              borderRadius: "3px",
                              padding: "0.2rem 0.4rem",
                            }}
                          >
                            ▼
                          </button>
                        </div>
                      </td>

                      {/* Title & Slug */}
                      <td style={{ padding: "1rem" }}>
                        <div style={{ fontWeight: 600, color: "#F5EAD4", fontSize: "0.95rem" }}>
                          {p.title}
                        </div>
                        <div style={{ fontSize: "0.75rem", color: "#8A7968" }}>
                          /projects/{p.slug}
                        </div>
                      </td>

                      {/* Category */}
                      <td style={{ padding: "1rem", color: "#C9A05A" }}>
                        {p.category ?? "General"}
                      </td>

                      {/* Status Toggle */}
                      <td style={{ padding: "1rem" }}>
                        <button
                          onClick={() => handleToggleStatus(p)}
                          style={{
                            background:
                              p.status === "published"
                                ? "rgba(40, 140, 60, 0.15)"
                                : "rgba(140, 100, 30, 0.15)",
                            border: `1px solid ${
                              p.status === "published"
                                ? "rgba(60, 180, 80, 0.4)"
                                : "rgba(180, 140, 40, 0.4)"
                            }`,
                            color: p.status === "published" ? "#8CE8A0" : "#E8D080",
                            padding: "0.25rem 0.65rem",
                            borderRadius: "12px",
                            fontSize: "0.75rem",
                            cursor: "pointer",
                            textTransform: "uppercase",
                            letterSpacing: "0.05em",
                          }}
                        >
                          {p.status === "published" ? "● On View" : "○ Draft"}
                        </button>
                      </td>

                      {/* Featured Centerpiece */}
                      <td style={{ padding: "1rem" }}>
                        <button
                          onClick={() => handleToggleFeatured(p)}
                          style={{
                            background: "none",
                            border: "none",
                            cursor: "pointer",
                            fontSize: "1.2rem",
                            color: p.featured ? "#FFD54F" : "#4A3B2F",
                          }}
                          title={p.featured ? "Featured in Salle d'Honneur" : "Make Featured"}
                        >
                          ★
                        </button>
                      </td>

                      {/* Actions */}
                      <td style={{ padding: "1rem", textAlign: "right" }}>
                        <div
                          style={{
                            display: "inline-flex",
                            gap: "0.5rem",
                            alignItems: "center",
                          }}
                        >
                          <Link
                            href={`/admin/projects/${p.id}/edit`}
                            style={{
                              background: "rgba(178,138,74,0.15)",
                              border: "1px solid rgba(178,138,74,0.35)",
                              color: "#E8DDC9",
                              padding: "0.3rem 0.75rem",
                              borderRadius: "4px",
                              textDecoration: "none",
                              fontSize: "0.8rem",
                            }}
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(p.id, p.title)}
                            style={{
                              background: "rgba(180, 40, 40, 0.1)",
                              border: "1px solid rgba(200, 50, 50, 0.3)",
                              color: "#FF9E9E",
                              padding: "0.3rem 0.75rem",
                              borderRadius: "4px",
                              cursor: "pointer",
                              fontSize: "0.8rem",
                            }}
                          >
                            Deaccession
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

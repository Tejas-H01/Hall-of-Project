"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import type { Project } from "@/lib/db/schema";

// ─── Types ─────────────────────────────────────────────────────────────────

export type CharacterType = "male" | "female";

type AppState =
  | "entrance"
  | "character-select"
  | "loading"
  | "museum"
  | "no-webgl";

// ─── Dynamic import of the 3D museum (client-only, heavy) ──────────────────

const MuseumScene = dynamic(() => import("@/components/museum/MuseumScene"), {
  ssr: false,
  loading: () => null,
});

// ─── Utility ───────────────────────────────────────────────────────────────

function detectWebGL(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return !!(
      window.WebGLRenderingContext &&
      (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

// ─── Entrance Screen ────────────────────────────────────────────────────────

function EntranceScreen({ onEnter }: { onEnter: () => void }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loadingProjects, setLoadingProjects] = useState(false);

  async function loadProjects() {
    setLoadingProjects(true);
    try {
      const res = await fetch("/api/projects");
      if (res.ok) {
        const data = await res.json();
        setProjects(data.projects ?? []);
      }
    } catch {
      // silently ignore — projects section will be empty
    } finally {
      setLoadingProjects(false);
    }
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(160deg, #2A1A0E 0%, #3D2714 40%, #1F2E26 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background pattern */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            radial-gradient(circle at 20% 20%, rgba(178,138,74,0.08) 0%, transparent 50%),
            radial-gradient(circle at 80% 80%, rgba(178,138,74,0.06) 0%, transparent 50%),
            url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23B28A4A' fill-opacity='0.03'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")
          `,
          opacity: 0.8,
          pointerEvents: "none",
        }}
      />

      {/* Ornamental top line */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "4px",
          background: "linear-gradient(to right, transparent, #B28A4A, #E8DDC9, #B28A4A, transparent)",
        }}
      />

      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          maxWidth: "800px",
          width: "100%",
        }}
        className="animate-fade-in-up"
      >
        {/* Museum number plate */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.5rem",
            color: "#B28A4A",
            fontSize: "0.8125rem",
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            fontFamily: "Inter, sans-serif",
            marginBottom: "1.5rem",
            opacity: 0.8,
          }}
        >
          <span>✦</span>
          <span>Est. MMXXIV</span>
          <span>✦</span>
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "clamp(3rem, 8vw, 6rem)",
            fontWeight: 300,
            color: "#E8DDC9",
            lineHeight: 1,
            letterSpacing: "-0.02em",
            marginBottom: "0.5rem",
          }}
        >
          Hall of Project
        </h1>

        {/* Ornament line */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "1rem",
            justifyContent: "center",
            margin: "1.5rem auto",
          }}
        >
          <div style={{ flex: 1, maxWidth: "120px", height: "1px", background: "linear-gradient(to right, transparent, #B28A4A)" }} />
          <span style={{ color: "#B28A4A", fontSize: "1.2rem" }}>❧</span>
          <div style={{ flex: 1, maxWidth: "120px", height: "1px", background: "linear-gradient(to left, transparent, #B28A4A)" }} />
        </div>

        {/* Tagline */}
        <p
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "clamp(1.1rem, 2.5vw, 1.5rem)",
            fontStyle: "italic",
            color: "#C9B48A",
            marginBottom: "3rem",
            letterSpacing: "0.02em",
          }}
        >
          Engineering, preserved as art.
        </p>

        {/* Enter button */}
        <button
          onClick={onEnter}
          className="btn btn-gold btn-lg"
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "1.125rem",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            padding: "1rem 3rem",
            marginBottom: "1.5rem",
          }}
          id="enter-museum-btn"
        >
          Enter the Museum
        </button>

        {/* Browse without 3D */}
        <div>
          <Link
            href="/projects"
            style={{
              color: "#9A8A7E",
              fontSize: "0.875rem",
              fontFamily: "Inter, sans-serif",
              letterSpacing: "0.04em",
              textDecoration: "none",
              borderBottom: "1px solid rgba(154,138,126,0.3)",
              paddingBottom: "2px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#C9A05A")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#9A8A7E")}
          >
            Browse Projects Without 3D →
          </Link>
        </div>

        {/* Preview of projects */}
        {projects.length > 0 && (
          <div
            style={{
              marginTop: "4rem",
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1rem",
              textAlign: "left",
            }}
          >
            {projects.slice(0, 3).map((p) => (
              <Link
                key={p.id}
                href={`/projects/${p.slug}`}
                style={{
                  background: "rgba(232,221,201,0.06)",
                  border: "1px solid rgba(178,138,74,0.2)",
                  borderRadius: "8px",
                  padding: "1rem",
                  textDecoration: "none",
                  transition: "background 0.2s, border-color 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "rgba(232,221,201,0.1)";
                  e.currentTarget.style.borderColor = "rgba(178,138,74,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(232,221,201,0.06)";
                  e.currentTarget.style.borderColor = "rgba(178,138,74,0.2)";
                }}
              >
                <div
                  style={{
                    fontSize: "0.7rem",
                    color: "#B28A4A",
                    letterSpacing: "0.15em",
                    textTransform: "uppercase",
                    marginBottom: "0.4rem",
                    fontFamily: "Inter, sans-serif",
                  }}
                >
                  {p.category ?? "Project"}
                </div>
                <div
                  style={{
                    fontFamily: "Cormorant Garamond, Georgia, serif",
                    fontSize: "1.05rem",
                    color: "#E8DDC9",
                    marginBottom: "0.4rem",
                  }}
                >
                  {p.title}
                </div>
                <div
                  style={{
                    fontSize: "0.8rem",
                    color: "#9A8A7E",
                    fontFamily: "Inter, sans-serif",
                    lineHeight: 1.5,
                  }}
                >
                  {p.shortDescription.substring(0, 80)}
                  {p.shortDescription.length > 80 ? "…" : ""}
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      {/* Bottom credits */}
      <div
        style={{
          position: "absolute",
          bottom: "1.5rem",
          left: 0,
          right: 0,
          textAlign: "center",
          color: "rgba(154,138,126,0.5)",
          fontSize: "0.75rem",
          fontFamily: "Inter, sans-serif",
          letterSpacing: "0.08em",
        }}
      >
        HALL OF PROJECT · {new Date().getFullYear()}
      </div>
    </div>
  );
}

// ─── Character Selection Screen ─────────────────────────────────────────────

function CharacterSelectScreen({
  onSelect,
  onBack,
}: {
  onSelect: (c: CharacterType) => void;
  onBack: () => void;
}) {
  const [hovered, setHovered] = useState<CharacterType | null>(null);

  const characters: { type: CharacterType; label: string; description: string; icon: string }[] = [
    {
      type: "male",
      label: "Gentleman",
      description: "A refined gentleman curator in Victorian attire",
      icon: "🎩",
    },
    {
      type: "female",
      label: "Lady",
      description: "An elegant lady art historian in period dress",
      icon: "👒",
    },
  ];

  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(160deg, #2A1A0E 0%, #3D2714 40%, #1F2E26 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
      }}
      className="animate-fade-in"
    >
      <button
        onClick={onBack}
        style={{
          position: "absolute",
          top: "1.5rem",
          left: "1.5rem",
          color: "#9A8A7E",
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: "0.875rem",
          fontFamily: "Inter, sans-serif",
          letterSpacing: "0.04em",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
        }}
        id="back-to-entrance-btn"
      >
        ← Back
      </button>

      <div style={{ textAlign: "center", marginBottom: "3rem" }}>
        <h2
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
            fontWeight: 400,
            color: "#E8DDC9",
            marginBottom: "0.75rem",
          }}
        >
          Choose Your Character
        </h2>
        <p style={{ color: "#9A8A7E", fontFamily: "Inter, sans-serif", fontSize: "0.9rem" }}>
          Select who will accompany you through the museum
        </p>
      </div>

      <div style={{ display: "flex", gap: "2rem", flexWrap: "wrap", justifyContent: "center" }}>
        {characters.map((char) => (
          <button
            key={char.type}
            id={`select-${char.type}-btn`}
            onClick={() => onSelect(char.type)}
            onMouseEnter={() => setHovered(char.type)}
            onMouseLeave={() => setHovered(null)}
            style={{
              width: "220px",
              padding: "2.5rem 1.5rem",
              background: hovered === char.type
                ? "rgba(178,138,74,0.15)"
                : "rgba(232,221,201,0.06)",
              border: `2px solid ${hovered === char.type ? "#B28A4A" : "rgba(178,138,74,0.25)"}`,
              borderRadius: "12px",
              cursor: "pointer",
              transition: "all 0.25s ease",
              textAlign: "center",
              transform: hovered === char.type ? "translateY(-4px)" : "none",
              boxShadow: hovered === char.type
                ? "0 12px 32px rgba(178,138,74,0.2)"
                : "0 4px 12px rgba(0,0,0,0.3)",
            }}
          >
            <div style={{ fontSize: "3rem", marginBottom: "1rem" }}>{char.icon}</div>
            <div
              style={{
                fontFamily: "Cormorant Garamond, Georgia, serif",
                fontSize: "1.5rem",
                color: "#E8DDC9",
                marginBottom: "0.5rem",
              }}
            >
              {char.label}
            </div>
            <div
              style={{
                fontSize: "0.8rem",
                color: "#9A8A7E",
                fontFamily: "Inter, sans-serif",
                lineHeight: 1.5,
              }}
            >
              {char.description}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ─── Loading Screen ─────────────────────────────────────────────────────────

function LoadingScreen({ progress }: { progress: number }) {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        background: "#1a120a",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
      }}
    >
      <div style={{ textAlign: "center" }} className="animate-fade-in">
        <div
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "2rem",
            color: "#E8DDC9",
            marginBottom: "0.5rem",
          }}
        >
          Hall of Project
        </div>
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.8rem",
            color: "#9A8A7E",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: "2rem",
          }}
        >
          Preparing the Gallery
        </div>

        {/* Progress bar */}
        <div
          style={{
            width: "280px",
            height: "2px",
            background: "rgba(178,138,74,0.2)",
            borderRadius: "9999px",
            overflow: "hidden",
            margin: "0 auto 1rem",
          }}
        >
          <div
            style={{
              height: "100%",
              width: `${progress}%`,
              background: "linear-gradient(to right, #8A6830, #B28A4A, #C9A05A)",
              borderRadius: "9999px",
              transition: "width 0.3s ease",
            }}
          />
        </div>
        <div
          style={{
            fontFamily: "Inter, sans-serif",
            fontSize: "0.75rem",
            color: "#6B5A4E",
            letterSpacing: "0.08em",
          }}
        >
          {progress < 100 ? `${Math.round(progress)}%` : "Opening doors…"}
        </div>
      </div>
    </div>
  );
}

// ─── No WebGL Screen ─────────────────────────────────────────────────────────

function NoWebGLScreen() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: `linear-gradient(160deg, #2A1A0E 0%, #3D2714 40%, #1F2E26 100%)`,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <h1
        style={{
          fontFamily: "Cormorant Garamond, Georgia, serif",
          color: "#E8DDC9",
          marginBottom: "1rem",
        }}
      >
        Hall of Project
      </h1>
      <p
        style={{
          color: "#9A8A7E",
          fontFamily: "Inter, sans-serif",
          fontSize: "0.95rem",
          maxWidth: "420px",
          marginBottom: "2rem",
          lineHeight: 1.75,
        }}
      >
        Your browser does not support WebGL, which is required for the 3D museum
        experience. Please try a modern browser such as Chrome, Firefox, or Edge.
      </p>
      <p
        style={{
          color: "#9A8A7E",
          fontFamily: "Inter, sans-serif",
          fontSize: "0.875rem",
          marginBottom: "1.5rem",
        }}
      >
        You can still browse all projects without the 3D view:
      </p>
      <Link href="/projects" className="btn btn-gold">
        Browse Projects
      </Link>
    </div>
  );
}

// ─── Controls Hint HUD ───────────────────────────────────────────────────────

function ControlsHUD() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 8000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "2rem",
        left: "50%",
        transform: "translateX(-50%)",
        background: "rgba(30,18,10,0.85)",
        backdropFilter: "blur(8px)",
        border: "1px solid rgba(178,138,74,0.3)",
        borderRadius: "8px",
        padding: "0.75rem 1.5rem",
        display: "flex",
        gap: "1.5rem",
        alignItems: "center",
        zIndex: 20,
        animation: "fadeIn 0.5s ease forwards",
      }}
    >
      {[
        { key: "WASD", desc: "Move" },
        { key: "Mouse", desc: "Look" },
        { key: "E", desc: "Inspect" },
        { key: "M", desc: "Directory" },
        { key: "Esc", desc: "Close" },
      ].map(({ key, desc }) => (
        <div
          key={key}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "0.25rem",
          }}
        >
          <kbd
            style={{
              background: "rgba(178,138,74,0.2)",
              border: "1px solid rgba(178,138,74,0.4)",
              borderRadius: "4px",
              padding: "0.2rem 0.5rem",
              fontSize: "0.7rem",
              color: "#C9A05A",
              fontFamily: "Inter, sans-serif",
              fontWeight: 600,
              letterSpacing: "0.05em",
            }}
          >
            {key}
          </kbd>
          <span
            style={{
              fontSize: "0.65rem",
              color: "#6B5A4E",
              fontFamily: "Inter, sans-serif",
            }}
          >
            {desc}
          </span>
        </div>
      ))}
    </div>
  );
}

// ─── Main Page Component ─────────────────────────────────────────────────────

export default function HomePage() {
  const [appState, setAppState] = useState<AppState>("entrance");
  const [character, setCharacter] = useState<CharacterType>("male");
  const [loadProgress, setLoadProgress] = useState(0);
  const [museumReady, setMuseumReady] = useState(false);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Pre-load projects on entrance screen mount
  useEffect(() => {
    // Quietly pre-fetch projects
    fetch("/api/projects").catch(() => {});
    return () => {
      if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
    };
  }, []);

  const handleEnter = useCallback(() => {
    if (!detectWebGL()) {
      setAppState("no-webgl");
      return;
    }
    setAppState("character-select");
  }, []);

  const handleMuseumReady = useCallback(() => {
    if (progressIntervalRef.current) {
      clearInterval(progressIntervalRef.current);
    }
    setLoadProgress(100);
    setTimeout(() => {
      setMuseumReady(true);
      setAppState("museum");
    }, 400);
  }, []);

  const handleCharacterSelect = useCallback((c: CharacterType) => {
    setCharacter(c);
    setAppState("loading");
    setLoadProgress(15);

    let prog = 15;
    progressIntervalRef.current = setInterval(() => {
      prog += 15;
      if (prog >= 90) {
        if (progressIntervalRef.current) clearInterval(progressIntervalRef.current);
        setLoadProgress(90);
      } else {
        setLoadProgress(prog);
      }
    }, 150);
  }, []);

  return (
    <>
      {/* Entrance */}
      {appState === "entrance" && (
        <EntranceScreen onEnter={handleEnter} />
      )}

      {/* Character select */}
      {appState === "character-select" && (
        <CharacterSelectScreen
          onSelect={handleCharacterSelect}
          onBack={() => setAppState("entrance")}
        />
      )}

      {/* No WebGL */}
      {appState === "no-webgl" && <NoWebGLScreen />}

      {/* Loading + Museum (museum renders in background while loading shows) */}
      {(appState === "loading" || appState === "museum") && (
        <>
          {appState === "loading" && (
            <LoadingScreen progress={loadProgress} />
          )}
          <div
            style={{
              position: "fixed",
              inset: 0,
              visibility: museumReady ? "visible" : "hidden",
            }}
          >
            <MuseumScene
              character={character}
              onReady={handleMuseumReady}
            />
            {museumReady && <ControlsHUD />}
          </div>
        </>
      )}
    </>
  );
}

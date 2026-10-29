"use client";

import { useEffect, useState, useCallback, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import type { Project } from "@/lib/db/schema";
import { DEMO_PROJECTS } from "@/lib/demo-data";
import { MuseumEnvironment } from "./MuseumEnvironment";
import { CharacterController } from "./CharacterController";
import { ExhibitFrame } from "./ExhibitFrame";
import { ExhibitModal } from "./ExhibitModal";
import { CuratorModal } from "./CuratorModal";
import { Minimap } from "./Minimap";
import { MobileControls } from "./MobileControls";
import { museumAudio } from "./AudioController";

interface MuseumSceneProps {
  character?: "male" | "female";
  characterId?: string;
  onReady: () => void;
}

interface PlacedExhibit {
  project: Project;
  position: [number, number, number];
  rotation: [number, number, number];
  isFeatured?: boolean;
}

export default function MuseumScene({
  character = "male",
  characterId = "lord-ashford",
  onReady,
}: MuseumSceneProps) {
  const [projects, setProjects] = useState<Project[]>(DEMO_PROJECTS);
  const [inspectedProject, setInspectedProject] = useState<Project | null>(null);
  const [isCuratorModalOpen, setIsCuratorModalOpen] = useState(false);
  const [playerPosition, setPlayerPosition] = useState<[number, number, number]>([0, 0, 2.5]);
  const [playerRotationY, setPlayerRotationY] = useState<number>(Math.PI);
  const [activeNearExhibit, setActiveNearExhibit] = useState<Project | null>(null);
  const [isNearCuratorDesk, setIsNearCuratorDesk] = useState<boolean>(false);
  const [isDirectoryOpen, setIsDirectoryOpen] = useState<boolean>(false);

  // Fetch projects from database API
  useEffect(() => {
    fetch("/api/projects")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data?.projects && data.projects.length > 0) {
          setProjects(data.projects);
        }
      })
      .catch(() => {
        // Keeps fallback DEMO_PROJECTS
      });
  }, []);

  // Guaranteed onReady trigger fallback
  useEffect(() => {
    const timer = setTimeout(() => {
      onReady();
    }, 350);
    return () => clearTimeout(timer);
  }, [onReady]);

  // Compute 3D gallery layout coordinates for all projects
  const placedExhibits = useMemo<PlacedExhibit[]>(() => {
    const list: PlacedExhibit[] = [];
    const featuredProjects = projects.filter((p) => p.featured);
    const standardProjects = projects.filter((p) => !p.featured);

    // Pick top featured project for the centerpiece of Salle d'Honneur
    const centerFeatured = featuredProjects[0] ?? projects[0];

    if (centerFeatured) {
      list.push({
        project: centerFeatured,
        position: [0, 2.8, -58.8],
        rotation: [0, 0, 0],
        isFeatured: true,
      });
    }

    // Remaining projects alternate along left and right walls of Grand Central Gallery
    const galleryProjects = projects.filter((p) => p.id !== centerFeatured?.id);

    galleryProjects.forEach((proj, idx) => {
      const isLeftWall = idx % 2 === 0;
      const bayIndex = Math.floor(idx / 2);
      const zPos = -8.0 - bayIndex * 8.0;

      list.push({
        project: proj,
        position: [isLeftWall ? -7.85 : 7.85, 2.3, zPos],
        rotation: [0, isLeftWall ? Math.PI / 2 : -Math.PI / 2, 0],
        isFeatured: false,
      });
    });

    return list;
  }, [projects]);

  // Handle character position updates & check proximity to exhibits or curator desk
  const handlePositionUpdate = useCallback(
    (pos: [number, number, number], rotY: number) => {
      setPlayerPosition(pos);
      setPlayerRotationY(rotY);

      // Check proximity to exhibits
      let nearest: Project | null = null;
      let minDistance = 3.8;

      for (const exhibit of placedExhibits) {
        const dist = Math.hypot(
          pos[0] - exhibit.position[0],
          pos[2] - exhibit.position[2]
        );
        if (dist < minDistance) {
          minDistance = dist;
          nearest = exhibit.project;
        }
      }

      setActiveNearExhibit(nearest);

      // Check proximity to Curator's Desk at [16, -55]
      const distToCuratorDesk = Math.hypot(pos[0] - 16, pos[2] - (-55));
      setIsNearCuratorDesk(distToCuratorDesk < 3.4);
    },
    [placedExhibits]
  );

  // Interaction trigger (E key or tap)
  const handleInteract = useCallback(() => {
    if (activeNearExhibit) {
      setInspectedProject(activeNearExhibit);
    } else if (isNearCuratorDesk) {
      setIsCuratorModalOpen(true);
    }
  }, [activeNearExhibit, isNearCuratorDesk]);

  // Shortcut for Directory ('M' key)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === "m" &&
        !inspectedProject &&
        !isCuratorModalOpen
      ) {
        setIsDirectoryOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [inspectedProject, isCuratorModalOpen]);

  // Start audio on first user touch/click
  useEffect(() => {
    const handleFirstTouch = () => {
      museumAudio.startAmbience();
      window.removeEventListener("click", handleFirstTouch);
      window.removeEventListener("keydown", handleFirstTouch);
    };
    window.addEventListener("click", handleFirstTouch);
    window.addEventListener("keydown", handleFirstTouch);
    return () => {
      window.removeEventListener("click", handleFirstTouch);
      window.removeEventListener("keydown", handleFirstTouch);
    };
  }, []);

  // Exhibit positions for minimap
  const minimapExhibitPositions = useMemo(() => {
    return placedExhibits.map((ex) => ({
      id: ex.project.id,
      title: ex.project.title,
      x: ex.position[0],
      z: ex.position[2],
    }));
  }, [placedExhibits]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        background: "#0F0B08",
        overflow: "hidden",
      }}
    >
      {/* 3D Canvas */}
      <Canvas
        shadows
        camera={{ position: [0, 2.2, 6.0], fov: 62 }}
        onCreated={() => {
          onReady();
        }}
      >
        <MuseumEnvironment />

        {/* Character Controller & Camera Follow */}
        <CharacterController
          characterType={character}
          characterId={characterId}
          onPositionUpdate={handlePositionUpdate}
          onInteract={handleInteract}
          isInspecting={!!inspectedProject || isCuratorModalOpen || isDirectoryOpen}
        />

        {/* Exhibit Frames hung on gallery walls */}
        {placedExhibits.map((exhibit) => {
          const isNear = activeNearExhibit?.id === exhibit.project.id;
          return (
            <ExhibitFrame
              key={exhibit.project.id}
              project={exhibit.project}
              position={exhibit.position}
              rotation={exhibit.rotation}
              isNear={isNear}
              onInspect={(p) => setInspectedProject(p)}
              isFeatured={exhibit.isFeatured}
            />
          );
        })}
      </Canvas>

      {/* ─── Top Proximity Interaction Prompt ────────────────────────────── */}
      {(activeNearExhibit || isNearCuratorDesk) && !inspectedProject && !isCuratorModalOpen && (
        <div
          onClick={handleInteract}
          style={{
            position: "fixed",
            top: "2.5rem",
            left: "50%",
            transform: "translateX(-50%)",
            background: "rgba(22, 16, 12, 0.9)",
            border: "1.5px solid #B28A4A",
            borderRadius: "50px",
            padding: "0.75rem 2rem",
            color: "#F5EAD4",
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "1.2rem",
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            cursor: "pointer",
            boxShadow: "0 10px 30px rgba(0,0,0,0.8)",
            zIndex: 35,
            animation: "pulse 2s infinite ease-in-out",
          }}
        >
          <span style={{ color: "#B28A4A" }}>✦</span>
          <span>
            {activeNearExhibit
              ? `Press [E] or Click to Inspect: ${activeNearExhibit.title}`
              : "Press [E] to Inspect Curator's Study Desk"}
          </span>
          <span style={{ color: "#B28A4A" }}>✦</span>
        </div>
      )}

      {/* ─── Minimap HUD ─────────────────────────────────────────────────── */}
      <Minimap
        playerPosition={playerPosition}
        playerRotationY={playerRotationY}
        exhibitPositions={minimapExhibitPositions}
        onOpenDirectory={() => setIsDirectoryOpen(true)}
      />

      {/* ─── Mobile Touch D-pad & Inspect Button ─────────────────────────── */}
      <MobileControls
        onMove={(dx, dz) => {
          // Synthetic key events for character movement
          window.dispatchEvent(
            new KeyboardEvent(dz < 0 ? "keydown" : "keyup", { key: "w" })
          );
          window.dispatchEvent(
            new KeyboardEvent(dz > 0 ? "keydown" : "keyup", { key: "s" })
          );
          window.dispatchEvent(
            new KeyboardEvent(dx < 0 ? "keydown" : "keyup", { key: "a" })
          );
          window.dispatchEvent(
            new KeyboardEvent(dx > 0 ? "keydown" : "keyup", { key: "d" })
          );
        }}
        onInteract={handleInteract}
        canInteract={!!activeNearExhibit || isNearCuratorDesk}
        interactLabel={
          activeNearExhibit
            ? `INSPECT: ${activeNearExhibit.title.slice(0, 16)}`
            : "CURATOR STUDY"
        }
      />

      {/* ─── Exhibit Inspection Modal ────────────────────────────────────── */}
      <ExhibitModal
        project={inspectedProject}
        onClose={() => setInspectedProject(null)}
      />

      {/* ─── Curator Study Dossier Modal ──────────────────────────────────── */}
      <CuratorModal
        isOpen={isCuratorModalOpen}
        onClose={() => setIsCuratorModalOpen(false)}
      />

      {/* ─── In-Museum 2D Directory Overlay ──────────────────────────────── */}
      {isDirectoryOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 55,
            background: "rgba(16, 12, 9, 0.92)",
            backdropFilter: "blur(12px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem",
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsDirectoryOpen(false);
          }}
        >
          <div
            style={{
              width: "100%",
              maxWidth: "840px",
              maxHeight: "85vh",
              background: "#1C140E",
              border: "2px solid #B28A4A",
              borderRadius: "6px",
              padding: "2rem",
              display: "flex",
              flexDirection: "column",
              gap: "1.5rem",
              overflowY: "auto",
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                borderBottom: "1px solid rgba(178,138,74,0.3)",
                paddingBottom: "1rem",
              }}
            >
              <div>
                <h3
                  style={{
                    fontFamily: "Cormorant Garamond, Georgia, serif",
                    fontSize: "2rem",
                    color: "#F5EAD4",
                    margin: 0,
                  }}
                >
                  Museum Catalog Directory
                </h3>
                <p
                  style={{
                    color: "#C9B48A",
                    fontSize: "0.9rem",
                    fontStyle: "italic",
                    margin: 0,
                  }}
                >
                  Index of all preserved engineering exhibits
                </p>
              </div>
              <button
                onClick={() => setIsDirectoryOpen(false)}
                style={{
                  background: "none",
                  border: "1px solid #B28A4A",
                  color: "#B28A4A",
                  borderRadius: "50%",
                  width: "32px",
                  height: "32px",
                  cursor: "pointer",
                }}
              >
                ✕
              </button>
            </div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
                gap: "1rem",
              }}
            >
              {projects.map((p) => (
                <div
                  key={p.id}
                  onClick={() => {
                    setIsDirectoryOpen(false);
                    setInspectedProject(p);
                  }}
                  style={{
                    background: "rgba(232,221,201,0.05)",
                    border: "1px solid rgba(178,138,74,0.25)",
                    borderRadius: "4px",
                    padding: "1rem",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#B28A4A";
                    e.currentTarget.style.background = "rgba(232,221,201,0.1)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "rgba(178,138,74,0.25)";
                    e.currentTarget.style.background = "rgba(232,221,201,0.05)";
                  }}
                >
                  <div
                    style={{
                      fontSize: "0.7rem",
                      letterSpacing: "0.15em",
                      textTransform: "uppercase",
                      color: "#B28A4A",
                      marginBottom: "0.25rem",
                    }}
                  >
                    {p.category ?? "ENGINEERING"}
                  </div>
                  <h4
                    style={{
                      fontFamily: "Cormorant Garamond, Georgia, serif",
                      color: "#F5EAD4",
                      fontSize: "1.25rem",
                      margin: "0 0 0.5rem 0",
                    }}
                  >
                    {p.title}
                  </h4>
                  <p
                    style={{
                      fontSize: "0.8rem",
                      color: "#D4C5B0",
                      lineHeight: 1.4,
                      margin: "0 0 0.75rem 0",
                    }}
                  >
                    {p.shortDescription.slice(0, 95)}...
                  </p>
                  <div
                    style={{
                      fontSize: "0.75rem",
                      color: "#C9A05A",
                      fontFamily: "Inter, sans-serif",
                    }}
                  >
                    ✦ Inspect Exhibit →
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

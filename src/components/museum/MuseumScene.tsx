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

  // Compute 3D gallery layout coordinates across the 5 Beaux-Arts palace galleries
  const placedExhibits = useMemo<PlacedExhibit[]>(() => {
    const list: PlacedExhibit[] = [];
    if (!projects || projects.length === 0) return list;

    // Defined architectural wall bays across the palace:
    // 1. Prime Centerpiece in Salle d'Honneur (back wall rotunda)
    const primeCenterpieceBay: PlacedExhibit = {
      project: projects[0],
      position: [0, 2.6, -60.8],
      rotation: [0, 0, 0],
      isFeatured: true,
    };

    // 2. East Wing Bays (Systems, Architecture & Infrastructure)
    const eastWingBays: { position: [number, number, number]; rotation: [number, number, number] }[] = [
      { position: [23.85, 2.3, -14.0], rotation: [0, -Math.PI / 2, 0] },
      { position: [23.85, 2.3, -24.0], rotation: [0, -Math.PI / 2, 0] },
      { position: [16.0, 2.3, -27.85], rotation: [0, Math.PI, 0] },
      { position: [16.0, 2.3, -10.15], rotation: [0, 0, 0] },
    ];

    // 3. West Wing Bays (Innovation, Creative Tech & Interfaces)
    const westWingBays: { position: [number, number, number]; rotation: [number, number, number] }[] = [
      { position: [-23.85, 2.3, -14.0], rotation: [0, Math.PI / 2, 0] },
      { position: [-23.85, 2.3, -24.0], rotation: [0, Math.PI / 2, 0] },
      { position: [-16.0, 2.3, -27.85], rotation: [0, Math.PI, 0] },
      { position: [-16.0, 2.3, -10.15], rotation: [0, 0, 0] },
    ];

    // 4. Grande Galerie Bays (Grand Central Gallery)
    const grandeGalerieBays: { position: [number, number, number]; rotation: [number, number, number] }[] = [
      { position: [-7.85, 2.3, -7.0], rotation: [0, Math.PI / 2, 0] },
      { position: [7.85, 2.3, -7.0], rotation: [0, -Math.PI / 2, 0] },
      { position: [-7.85, 2.3, -33.0], rotation: [0, Math.PI / 2, 0] },
      { position: [7.85, 2.3, -33.0], rotation: [0, -Math.PI / 2, 0] },
    ];

    // 5. Salle d'Honneur Secondary Flank Bays
    const salleFlankBays: { position: [number, number, number]; rotation: [number, number, number] }[] = [
      { position: [-7.5, 2.5, -60.8], rotation: [0, 0, 0] },
      { position: [7.5, 2.5, -60.8], rotation: [0, 0, 0] },
      { position: [-11.85, 2.5, -51.0], rotation: [0, Math.PI / 2, 0] },
    ];

    // Identify featured projects and general projects
    const featuredProjects = projects.filter((p) => p.featured);
    const standardProjects = projects.filter((p) => !p.featured);

    // Centerpiece project: first featured project, or first project
    const centerpieceProject = featuredProjects[0] ?? projects[0];
    if (centerpieceProject) {
      list.push({
        project: centerpieceProject,
        position: primeCenterpieceBay.position,
        rotation: primeCenterpieceBay.rotation,
        isFeatured: true,
      });
    }

    // Remaining projects to place
    const remainingProjects = projects.filter((p) => p.id !== centerpieceProject?.id);

    // Categorize remaining projects by gallery wing affinity
    const eastWingQueue: Project[] = [];
    const westWingQueue: Project[] = [];
    const mainGalleryQueue: Project[] = [];

    for (const proj of remainingProjects) {
      const cat = (proj.category ?? "").toLowerCase();
      if (
        cat.includes("system") ||
        cat.includes("data") ||
        cat.includes("infra") ||
        cat.includes("storage") ||
        cat.includes("security") ||
        cat.includes("devtool")
      ) {
        eastWingQueue.push(proj);
      } else if (
        cat.includes("3d") ||
        cat.includes("creative") ||
        cat.includes("audio") ||
        cat.includes("dsp") ||
        cat.includes("mobile") ||
        cat.includes("health")
      ) {
        westWingQueue.push(proj);
      } else {
        mainGalleryQueue.push(proj);
      }
    }

    // Index tracking for each bay cluster
    let eastIdx = 0;
    let westIdx = 0;
    let mainIdx = 0;
    let flankIdx = 0;

    // Helper to assign a project to the next available bay with fallbacks
    const assignProject = (proj: Project, preferred: "east" | "west" | "main") => {
      if (preferred === "east" && eastIdx < eastWingBays.length) {
        const bay = eastWingBays[eastIdx++];
        list.push({ project: proj, position: bay.position, rotation: bay.rotation });
        return;
      }
      if (preferred === "west" && westIdx < westWingBays.length) {
        const bay = westWingBays[westIdx++];
        list.push({ project: proj, position: bay.position, rotation: bay.rotation });
        return;
      }
      if (mainIdx < grandeGalerieBays.length) {
        const bay = grandeGalerieBays[mainIdx++];
        list.push({ project: proj, position: bay.position, rotation: bay.rotation });
        return;
      }
      if (flankIdx < salleFlankBays.length) {
        const bay = salleFlankBays[flankIdx++];
        list.push({ project: proj, position: bay.position, rotation: bay.rotation });
        return;
      }
      // If all initial bays are exhausted, append along Grande Galerie safe offsets
      const extraStep = list.length - 12;
      const isLeft = extraStep % 2 === 0;
      const zOffset = -10.0 - extraStep * 4.0;
      list.push({
        project: proj,
        position: [isLeft ? -7.85 : 7.85, 2.3, zOffset],
        rotation: [0, isLeft ? Math.PI / 2 : -Math.PI / 2, 0],
      });
    };

    // Assign queued projects
    for (const p of eastWingQueue) assignProject(p, "east");
    for (const p of westWingQueue) assignProject(p, "west");
    for (const p of mainGalleryQueue) assignProject(p, "main");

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

      // Check proximity to Curator's Desk at [18, -55]
      const distToCuratorDesk = Math.hypot(pos[0] - 18, pos[2] - (-55));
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
        gl={{
          antialias: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.15,
        }}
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

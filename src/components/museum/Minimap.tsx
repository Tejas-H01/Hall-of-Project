"use client";

import { useState } from "react";
import { museumAudio } from "./AudioController";

interface MinimapProps {
  playerPosition: [number, number, number];
  playerRotationY: number;
  exhibitPositions: { id: number; title: string; x: number; z: number }[];
  onOpenDirectory: () => void;
}

export function Minimap({
  playerPosition,
  playerRotationY,
  exhibitPositions,
  onOpenDirectory,
}: MinimapProps) {
  const [isMuted, setIsMuted] = useState(false);
  const [isExpanded, setIsExpanded] = useState(true);

  const toggleAudio = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    museumAudio.setMuted(nextMuted);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  // Map coordinate conversion for 5-gallery Beaux-Arts Palace:
  // World coordinates:
  // X: -26 to +26 (total width 52m)
  // Z: +6 to -62 (total length 68m)
  const mapW = 196;
  const mapH = 252;

  // Scale factors
  const mapX = (x: number) => ((x + 25) / 50) * (mapW - 20) + 10;
  const mapZ = (z: number) => ((5.5 - z) / 67) * (mapH - 28) + 16;

  const playerDotX = mapX(playerPosition[0]);
  const playerDotY = mapZ(playerPosition[2]);

  return (
    <div
      style={{
        position: "fixed",
        top: "1.5rem",
        right: "1.5rem",
        zIndex: 30,
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-end",
        gap: "0.75rem",
      }}
    >
      {/* Top HUD Controls: Audio, Fullscreen, Directory */}
      <div
        style={{
          display: "flex",
          gap: "0.5rem",
          background: "rgba(20, 14, 10, 0.85)",
          backdropFilter: "blur(8px)",
          border: "1px solid rgba(178,138,74,0.35)",
          borderRadius: "6px",
          padding: "0.35rem 0.5rem",
        }}
      >
        {/* Audio Toggle */}
        <button
          onClick={toggleAudio}
          title={isMuted ? "Unmute Museum Ambience" : "Mute Soundscape"}
          style={{
            background: "none",
            border: "none",
            color: isMuted ? "#8A7968" : "#C9A05A",
            cursor: "pointer",
            fontSize: "1rem",
            padding: "0.25rem 0.5rem",
            borderRadius: "4px",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#E8DDC9")}
          onMouseLeave={(e) =>
            (e.currentTarget.style.color = isMuted ? "#8A7968" : "#C9A05A")
          }
        >
          {isMuted ? "🔇" : "🔊"}
        </button>

        {/* Fullscreen Toggle */}
        <button
          onClick={toggleFullscreen}
          title="Toggle Fullscreen"
          style={{
            background: "none",
            border: "none",
            color: "#C9A05A",
            cursor: "pointer",
            fontSize: "0.95rem",
            padding: "0.25rem 0.5rem",
            borderRadius: "4px",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#E8DDC9")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#C9A05A")}
        >
          ⛶
        </button>

        {/* Directory shortcut */}
        <button
          onClick={onOpenDirectory}
          title="Open Project Directory (M)"
          style={{
            background: "rgba(178,138,74,0.15)",
            border: "1px solid rgba(178,138,74,0.4)",
            color: "#E8DDC9",
            cursor: "pointer",
            fontSize: "0.75rem",
            padding: "0.25rem 0.6rem",
            borderRadius: "4px",
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.05em",
            textTransform: "uppercase",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.background = "rgba(178,138,74,0.3)")}
          onMouseLeave={(e) => (e.currentTarget.style.background = "rgba(178,138,74,0.15)")}
        >
          Directory 📜
        </button>

        {/* Minimap Collapse Toggle */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          title={isExpanded ? "Collapse Minimap" : "Expand Minimap"}
          style={{
            background: "none",
            border: "none",
            color: "#B28A4A",
            cursor: "pointer",
            fontSize: "0.85rem",
            padding: "0.25rem 0.4rem",
          }}
        >
          {isExpanded ? "▲" : "▼"}
        </button>
      </div>

      {/* Minimap Canvas Container */}
      {isExpanded && (
        <div
          style={{
            width: `${mapW}px`,
            height: `${mapH}px`,
            background: "rgba(22, 16, 12, 0.92)",
            backdropFilter: "blur(10px)",
            border: "1.5px solid #B28A4A",
            borderRadius: "6px",
            boxShadow: "0 10px 30px rgba(0,0,0,0.7), inset 0 0 15px rgba(178,138,74,0.1)",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Header text */}
          <div
            style={{
              position: "absolute",
              top: "6px",
              left: 0,
              right: 0,
              textAlign: "center",
              fontSize: "0.6rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: "#B28A4A",
              fontFamily: "Inter, sans-serif",
              pointerEvents: "none",
            }}
          >
            Palais Plan • MMXXIV
          </div>

          <svg
            width={mapW}
            height={mapH}
            style={{ width: "100%", height: "100%", display: "block" }}
          >
            {/* 1. Grand Entrance Vestibule (x: -4.5 to +4.5, z: 0 to +5.0) */}
            <rect
              x={mapX(-4.5)}
              y={mapZ(5.0)}
              width={mapX(4.5) - mapX(-4.5)}
              height={mapZ(0) - mapZ(5.0)}
              fill="rgba(178, 138, 74, 0.08)"
              stroke="rgba(178, 138, 74, 0.4)"
              strokeWidth="1"
            />

            {/* 2. Grande Galerie (x: -7.5 to 7.5, z: 0 to -40) */}
            <rect
              x={mapX(-7.5)}
              y={mapZ(0)}
              width={mapX(7.5) - mapX(-7.5)}
              height={mapZ(-40) - mapZ(0)}
              fill="rgba(178, 138, 74, 0.06)"
              stroke="rgba(178, 138, 74, 0.35)"
              strokeWidth="1"
            />

            {/* Central Carpet Runner */}
            <rect
              x={mapX(-1.2)}
              y={mapZ(5.0)}
              width={mapX(1.2) - mapX(-1.2)}
              height={mapZ(-40) - mapZ(5.0)}
              fill="rgba(88, 29, 39, 0.55)"
            />

            {/* 3. West Wing — Innovation & Interfaces (x: -23.5 to -7.5, z: -10.5 to -27.5) */}
            <rect
              x={mapX(-23.5)}
              y={mapZ(-10.5)}
              width={mapX(-7.5) - mapX(-23.5)}
              height={mapZ(-27.5) - mapZ(-10.5)}
              fill="rgba(88, 29, 39, 0.15)"
              stroke="rgba(178, 138, 74, 0.4)"
              strokeWidth="1"
            />
            <text
              x={mapX(-15.5)}
              y={mapZ(-19.0)}
              fill="#C9A05A"
              fontSize="5"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
              opacity="0.8"
            >
              WEST WING
            </text>

            {/* 4. East Wing — Systems & Infrastructure (x: 7.5 to 23.5, z: -10.5 to -27.5) */}
            <rect
              x={mapX(7.5)}
              y={mapZ(-10.5)}
              width={mapX(23.5) - mapX(7.5)}
              height={mapZ(-27.5) - mapZ(-10.5)}
              fill="rgba(35, 53, 41, 0.35)"
              stroke="rgba(178, 138, 74, 0.4)"
              strokeWidth="1"
            />
            <text
              x={mapX(15.5)}
              y={mapZ(-19.0)}
              fill="#C9A05A"
              fontSize="5"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
              opacity="0.8"
            >
              EAST WING
            </text>

            {/* 5. North Salle d'Honneur (z: -40 to -60.5, x: -11.5 to 11.5) */}
            <rect
              x={mapX(-11.5)}
              y={mapZ(-40)}
              width={mapX(11.5) - mapX(-11.5)}
              height={mapZ(-60.5) - mapZ(-40)}
              fill="rgba(178, 138, 74, 0.09)"
              stroke="rgba(178, 138, 74, 0.5)"
              strokeWidth="1"
            />
            {/* Center Pedestal Marker */}
            <circle
              cx={mapX(0)}
              cy={mapZ(-53)}
              r="6"
              fill="none"
              stroke="#B28A4A"
              strokeWidth="1"
              strokeDasharray="2,2"
            />
            <text
              x={mapX(0)}
              y={mapZ(-47)}
              fill="#C9A05A"
              fontSize="5"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
              opacity="0.85"
            >
              SALLE D&apos;HONNEUR
            </text>

            {/* 6. Curator Study Wing (x: 11.5 to 23.5, z: -49.5 to -60.5) */}
            <rect
              x={mapX(11.5)}
              y={mapZ(-49.5)}
              width={mapX(23.5) - mapX(11.5)}
              height={mapZ(-60.5) - mapZ(-49.5)}
              fill="rgba(46, 24, 14, 0.45)"
              stroke="rgba(178, 138, 74, 0.4)"
              strokeWidth="1"
            />
            <text
              x={mapX(17.5)}
              y={mapZ(-55)}
              fill="#C9A05A"
              fontSize="5"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
              opacity="0.85"
            >
              STUDY
            </text>

            {/* Exhibit Location Markers */}
            {exhibitPositions.map((ex) => (
              <circle
                key={ex.id}
                cx={mapX(ex.x)}
                cy={mapZ(ex.z)}
                r="3"
                fill="#C9A05A"
                stroke="#FFE082"
                strokeWidth="1"
              >
                <title>{ex.title}</title>
              </circle>
            ))}

            {/* Player Marker (Dot with Direction Cone) */}
            <g transform={`translate(${playerDotX}, ${playerDotY})`}>
              {/* Orientation pointer */}
              <polygon
                points="0,-8 4,4 -4,4"
                fill="#FFD54F"
                transform={`rotate(${(-playerRotationY * 180) / Math.PI + 180})`}
              />
              {/* Center player circle */}
              <circle cx="0" cy="0" r="3.5" fill="#FFF" stroke="#FFB300" strokeWidth="1.5" />
            </g>
          </svg>

          {/* Compass Rose Inset */}
          <div
            style={{
              position: "absolute",
              bottom: "6px",
              left: "8px",
              color: "#B28A4A",
              fontSize: "0.6rem",
              fontFamily: "Inter, sans-serif",
              opacity: 0.7,
              pointerEvents: "none",
            }}
          >
            N ↑
          </div>
        </div>
      )}
    </div>
  );
}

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

  // Map coordinate conversion:
  // World coordinates:
  // X: -12 to 24 (total width ~36)
  // Z: +5 to -65 (total length ~70)
  // Minimap canvas size: 160px wide, 240px high
  const mapW = 160;
  const mapH = 240;

  // Scale factors
  const mapX = (x: number) => ((x + 12) / 34) * (mapW - 20) + 10;
  const mapZ = (z: number) => ((5 - z) / 70) * (mapH - 24) + 12;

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
            background: "rgba(22, 16, 12, 0.9)",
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
            Floor Plan • MMXXIV
          </div>

          <svg
            width={mapW}
            height={mapH}
            style={{ width: "100%", height: "100%", display: "block" }}
          >
            {/* Gallery Hall Walls */}
            {/* Grand Gallery corridor (x: -8 to 8, z: 0 to -42) */}
            <rect
              x={mapX(-8)}
              y={mapZ(0)}
              width={mapX(8) - mapX(-8)}
              height={mapZ(-42) - mapZ(0)}
              fill="rgba(178, 138, 74, 0.06)"
              stroke="rgba(178, 138, 74, 0.35)"
              strokeWidth="1"
            />

            {/* Central Carpet Runner */}
            <rect
              x={mapX(-1.5)}
              y={mapZ(0)}
              width={mapX(1.5) - mapX(-1.5)}
              height={mapZ(-42) - mapZ(0)}
              fill="rgba(102, 20, 29, 0.4)"
            />

            {/* Featured Alcove (z: -42 to -60, x: -11 to 11) */}
            <rect
              x={mapX(-11)}
              y={mapZ(-42)}
              width={mapX(11) - mapX(-11)}
              height={mapZ(-60) - mapZ(-42)}
              fill="rgba(178, 138, 74, 0.08)"
              stroke="rgba(178, 138, 74, 0.45)"
              strokeWidth="1"
            />

            {/* Featured Center Pedestal */}
            <circle
              cx={mapX(0)}
              cy={mapZ(-53)}
              r="6"
              fill="none"
              stroke="#B28A4A"
              strokeWidth="1"
              strokeDasharray="2,2"
            />

            {/* Curator Study Wing (x: 8 to 21, z: -48 to -62) */}
            <rect
              x={mapX(8)}
              y={mapZ(-48)}
              width={mapX(21) - mapX(8)}
              height={mapZ(-62) - mapZ(-48)}
              fill="rgba(46, 24, 14, 0.4)"
              stroke="rgba(178, 138, 74, 0.35)"
              strokeWidth="1"
            />
            {/* Curator study label */}
            <text
              x={mapX(14.5)}
              y={mapZ(-55)}
              fill="#B28A4A"
              fontSize="6"
              fontFamily="Inter, sans-serif"
              textAnchor="middle"
              opacity="0.8"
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

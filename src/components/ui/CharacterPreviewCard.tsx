"use client";

import { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { type CharacterConfig } from "@/config/characters";
import { FBXCharacterModel } from "@/components/museum/FBXCharacterModel";

interface CharacterPreviewCardProps {
  config: CharacterConfig;
  isSelected: boolean;
  onSelect: (config: CharacterConfig) => void;
}

function PreviewStage({ config }: { config: CharacterConfig }) {
  return (
    <>
      <ambientLight color="#FFF6EA" intensity={0.85} />
      <directionalLight
        position={[2.5, 4.5, 3.5]}
        color="#FFE8C8"
        intensity={1.4}
        castShadow={false}
      />
      <directionalLight
        position={[-2.5, 2.5, -2.5]}
        color="#A0B5D0"
        intensity={0.6}
        castShadow={false}
      />
      {/* Soft rim light */}
      <pointLight position={[0, 3, -2]} color="#C9A05A" intensity={1.2} />

      {/* Antique Marble & Gold Pedestal beneath character */}
      <group position={[0, -0.05, 0]}>
        <mesh position={[0, -0.06, 0]}>
          <cylinderGeometry args={[0.7, 0.76, 0.12, 32]} />
          <meshStandardMaterial color="#2B1F17" roughness={0.5} />
        </mesh>
        <mesh position={[0, 0.005, 0]}>
          <cylinderGeometry args={[0.66, 0.68, 0.02, 32]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.25} />
        </mesh>
      </group>

      {/* The 3D Character Model with automatic gentle turntable */}
      <FBXCharacterModel config={config} autoRotate rotationSpeed={0.5} />

      {/* Interactive OrbitControls for user rotation */}
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2}
        rotateSpeed={0.7}
      />
    </>
  );
}

export function CharacterPreviewCard({
  config,
  isSelected,
  onSelect,
}: CharacterPreviewCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      onClick={() => onSelect(config)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        background: isSelected
          ? "linear-gradient(175deg, #241A12 0%, #1A120B 100%)"
          : "linear-gradient(175deg, #1A130D 0%, #140E0A 100%)",
        border: isSelected
          ? "2px solid #C9A05A"
          : isHovered
          ? "1.5px solid rgba(178,138,74,0.6)"
          : "1.5px solid rgba(178,138,74,0.25)",
        boxShadow: isSelected
          ? "0 12px 35px rgba(178,138,74,0.22), 0 0 20px rgba(178,138,74,0.15)"
          : isHovered
          ? "0 10px 25px rgba(0,0,0,0.6)"
          : "0 6px 18px rgba(0,0,0,0.4)",
        borderRadius: "8px",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        cursor: "pointer",
        position: "relative",
        transition: "all 0.25s ease-out",
        transform: isSelected ? "translateY(-4px)" : isHovered ? "translateY(-2px)" : "none",
      }}
    >
      {/* Selected Ribbon Badge */}
      {isSelected && (
        <div
          style={{
            position: "absolute",
            top: "12px",
            right: "12px",
            background: "linear-gradient(135deg, #B28A4A 0%, #8A6B32 100%)",
            color: "#16100B",
            fontSize: "0.65rem",
            letterSpacing: "0.15em",
            textTransform: "uppercase",
            fontWeight: 700,
            padding: "0.25rem 0.65rem",
            borderRadius: "3px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.4)",
            zIndex: 10,
            fontFamily: "Inter, sans-serif",
          }}
        >
          ✦ Selected Guide
        </div>
      )}

      {/* 3D Real-Time Turntable Preview Stage */}
      <div
        style={{
          width: "100%",
          height: "260px",
          position: "relative",
          background: "radial-gradient(circle at 50% 60%, #2A1F16 0%, #120C08 85%)",
          borderBottom: "1px solid rgba(178,138,74,0.2)",
        }}
      >
        <Canvas
          camera={{ position: [0, 1.1, 2.7], fov: 45 }}
          gl={{ antialias: true, alpha: true }}
          style={{ pointerEvents: "auto" }}
        >
          <Suspense fallback={null}>
            <PreviewStage config={config} />
          </Suspense>
        </Canvas>

        {/* Subtle rotate hint icon */}
        <div
          style={{
            position: "absolute",
            bottom: "8px",
            left: "12px",
            fontSize: "0.65rem",
            color: "#8A7968",
            fontFamily: "Inter, sans-serif",
            letterSpacing: "0.08em",
            pointerEvents: "none",
          }}
        >
          ↻ Drag to Inspect
        </div>
      </div>

      {/* Character Information Header & Bio */}
      <div
        style={{
          padding: "1.25rem 1.4rem 1.4rem",
          display: "flex",
          flexDirection: "column",
          flex: 1,
        }}
      >
        <div
          style={{
            fontSize: "0.7rem",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            color: "#B28A4A",
            fontFamily: "Inter, sans-serif",
            marginBottom: "0.25rem",
          }}
        >
          {config.categoryLabel}
        </div>

        <h3
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "1.6rem",
            fontWeight: 500,
            color: isSelected ? "#FFEECF" : "#F5EAD4",
            margin: "0 0 0.35rem 0",
            lineHeight: 1.15,
          }}
        >
          {config.name}
        </h3>

        <div
          style={{
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "1.05rem",
            fontStyle: "italic",
            color: "#C9A05A",
            marginBottom: "0.75rem",
          }}
        >
          {config.tagline}
        </div>

        <p
          style={{
            fontSize: "0.825rem",
            color: "#C5B6A5",
            lineHeight: 1.5,
            margin: "0 0 1rem 0",
            flex: 1,
            fontFamily: "Inter, sans-serif",
          }}
        >
          {config.description}
        </p>

        {/* Selection Button Indicator */}
        <div
          style={{
            padding: "0.55rem",
            borderRadius: "4px",
            textAlign: "center",
            fontSize: "0.775rem",
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            fontFamily: "Inter, sans-serif",
            fontWeight: 600,
            background: isSelected
              ? "rgba(178,138,74,0.25)"
              : "rgba(232,221,201,0.05)",
            border: isSelected
              ? "1px solid #B28A4A"
              : "1px solid rgba(178,138,74,0.25)",
            color: isSelected ? "#F5EAD4" : "#9A8A7E",
            transition: "all 0.2s",
          }}
        >
          {isSelected ? "Selected ✓" : "Choose Guide"}
        </div>
      </div>
    </div>
  );
}

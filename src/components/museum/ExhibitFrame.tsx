"use client";

import { useMemo, useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Text } from "@react-three/drei";
import type { Project } from "@/lib/db/schema";

interface ExhibitFrameProps {
  project: Project;
  position: [number, number, number];
  rotation: [number, number, number];
  isNear: boolean;
  onInspect: (project: Project) => void;
  isFeatured?: boolean;
}

// Generate aesthetic procedural classical oil-canvas texture for each project
function createProjectCanvasTexture(project: Project): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");

  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Background deep museum oil canvas gradient
  const grad = ctx.createLinearGradient(0, 0, 1024, 768);
  if (project.category?.includes("Health") || project.category?.includes("Mobile")) {
    grad.addColorStop(0, "#1A2E26");
    grad.addColorStop(0.5, "#2A453A");
    grad.addColorStop(1, "#121F1A");
  } else if (project.category?.includes("Systems") || project.category?.includes("Data")) {
    grad.addColorStop(0, "#192436");
    grad.addColorStop(0.5, "#243754");
    grad.addColorStop(1, "#0F1824");
  } else if (project.category?.includes("Security")) {
    grad.addColorStop(0, "#2E1B1B");
    grad.addColorStop(0.5, "#482626");
    grad.addColorStop(1, "#1A0F0F");
  } else {
    grad.addColorStop(0, "#2B1E12");
    grad.addColorStop(0.5, "#4A3620");
    grad.addColorStop(1, "#1A120A");
  }
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 768);

  // Subtle oil texture & canvas weave simulation
  ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
  for (let i = 0; i < 60; i++) {
    ctx.fillRect(
      Math.random() * 1024,
      Math.random() * 768,
      Math.random() * 200 + 50,
      1
    );
  }

  // Classical Ornamental Gold Frame Border on Canvas
  ctx.strokeStyle = "rgba(178, 138, 74, 0.4)";
  ctx.lineWidth = 4;
  ctx.strokeRect(40, 40, 944, 688);
  ctx.strokeStyle = "rgba(178, 138, 74, 0.2)";
  ctx.lineWidth = 1;
  ctx.strokeRect(52, 52, 920, 664);

  // Category Banner
  ctx.font = "italic 28px 'Times New Roman', serif";
  ctx.fillStyle = "#C9A05A";
  ctx.textAlign = "center";
  ctx.letterSpacing = "4px";
  ctx.fillText(
    (project.category ?? "Software Engineering").toUpperCase(),
    512,
    140
  );

  // Project Title
  ctx.font = "bold 64px 'Times New Roman', Georgia, serif";
  ctx.fillStyle = "#F5EAD4";
  ctx.fillText(project.title, 512, 240);

  // Decorative filigree
  ctx.font = "32px serif";
  ctx.fillStyle = "#B28A4A";
  ctx.fillText("❦  ✦  ❦", 512, 290);

  // Summary / Description snippet
  ctx.font = "24px Georgia, serif";
  ctx.fillStyle = "#D4C5B0";
  const words = project.shortDescription.split(" ");
  let line = "";
  let y = 360;
  for (let n = 0; n < words.length && y < 540; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 780 && n > 0) {
      ctx.fillText(line.trim(), 512, y);
      line = words[n] + " ";
      y += 36;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), 512, y);

  // Tech stack pills at the bottom
  if (project.techStack && project.techStack.length > 0) {
    const tags = project.techStack.slice(0, 5).join("  •  ");
    ctx.font = "20px 'Courier New', monospace";
    ctx.fillStyle = "#B28A4A";
    ctx.fillText(tags, 512, 650);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

export function ExhibitFrame({
  project,
  position,
  rotation,
  isNear,
  onInspect,
  isFeatured = false,
}: ExhibitFrameProps) {
  const spotlightRef = useRef<THREE.SpotLight>(null);
  const plaqueGlowRef = useRef<THREE.Mesh>(null);

  // Dimensions
  const frameWidth = isFeatured ? 3.6 : 2.6;
  const frameHeight = isFeatured ? 2.5 : 1.8;
  const frameDepth = 0.14;

  const canvasTexture = useMemo(() => {
    return createProjectCanvasTexture(project);
  }, [project]);

  // Dynamic light glow when player approaches
  useFrame((state, delta) => {
    if (spotlightRef.current) {
      const targetIntensity = isNear ? (isFeatured ? 4.5 : 3.2) : (isFeatured ? 2.0 : 1.2);
      spotlightRef.current.intensity = THREE.MathUtils.lerp(
        spotlightRef.current.intensity,
        targetIntensity,
        delta * 5
      );
    }
  });

  return (
    <group
      position={position}
      rotation={rotation}
      onClick={(e) => {
        e.stopPropagation();
        onInspect(project);
      }}
      onPointerOver={() => {
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        document.body.style.cursor = "default";
      }}
    >
      {/* ─── Ornate Gold Picture Frame ────────────────────────────────────── */}
      {/* Outer Molded Baroque Gold Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[frameWidth, frameHeight, frameDepth]} />
        <meshStandardMaterial
          color="#B28A4A"
          metalness={0.85}
          roughness={0.25}
        />
      </mesh>

      {/* Frame Inner Bevel / Fillet */}
      <mesh position={[0, 0, 0.02]} castShadow>
        <boxGeometry args={[frameWidth - 0.22, frameHeight - 0.22, frameDepth]} />
        <meshStandardMaterial
          color="#8A6B32"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Velvet / Linen Matte Liner */}
      <mesh position={[0, 0, 0.04]} receiveShadow>
        <boxGeometry args={[frameWidth - 0.38, frameHeight - 0.38, 0.06]} />
        <meshStandardMaterial
          color="#16120E"
          roughness={0.95}
        />
      </mesh>

      {/* Stretched Oil Artwork Canvas */}
      <mesh position={[0, 0, 0.075]} receiveShadow>
        <planeGeometry args={[frameWidth - 0.5, frameHeight - 0.5]} />
        <meshStandardMaterial
          map={canvasTexture}
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>

      {/* ─── Picture Light Sconce Above Frame ──────────────────────────────── */}
      <group position={[0, frameHeight / 2 + 0.35, 0.35]}>
        {/* Brass wall bracket */}
        <mesh position={[0, -0.2, -0.3]}>
          <cylinderGeometry args={[0.04, 0.04, 0.3, 8]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Curved rod */}
        <mesh rotation={[0.4, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.45, 8]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Cylindrical brass lamp shade */}
        <mesh position={[0, 0.1, 0.05]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.06, 0.06, frameWidth * 0.45, 12]} />
          <meshStandardMaterial color="#C5A059" metalness={0.9} roughness={0.2} />
        </mesh>

        {/* Spot Light Aimed at Artwork */}
        <spotLight
          ref={spotlightRef}
          position={[0, 0, 0.1]}
          target-position={[0, -1, -0.3]}
          angle={0.65}
          penumbra={0.5}
          intensity={1.5}
          color="#FFE7BA"
          distance={6}
          castShadow={false}
        />
      </group>

      {/* ─── Engraved Brass Plaque Beneath Frame ────────────────────────────── */}
      <group position={[0, -frameHeight / 2 - 0.38, 0.04]}>
        {/* Brass Plaque Plate */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.6, 0.44, 0.03]} />
          <meshStandardMaterial
            color="#C9A05A"
            metalness={0.88}
            roughness={0.28}
          />
        </mesh>

        {/* Plaque Screws (Decorative brass studs) */}
        {[
          [-0.72, 0.15],
          [0.72, 0.15],
          [-0.72, -0.15],
          [0.72, -0.15],
        ].map(([sx, sy], i) => (
          <mesh key={i} position={[sx, sy, 0.02]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial color="#8A6B32" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}

        {/* Plaque Inscribed Title */}
        <Text
          position={[0, 0.09, 0.025]}
          fontSize={0.095}
          color="#1A1208"
          anchorX="center"
          anchorY="middle"
          font="https://fonts.gstatic.com/s/cormorantgaramond/v16/co3bmX5slCNuHLi8bLeU9MK7whWMhyjYpHtK.woff"
        >
          {project.title}
        </Text>

        {/* Plaque Inscribed Category & Year */}
        <Text
          position={[0, -0.04, 0.025]}
          fontSize={0.055}
          color="#42301B"
          anchorX="center"
          anchorY="middle"
        >
          {`${project.category ?? "Engineering"} • ${project.completedAt?.slice(0, 4) ?? "MMXXIV"}`}
        </Text>

        {/* Proximity Interaction Hint */}
        {isNear && (
          <Text
            ref={plaqueGlowRef}
            position={[0, -0.13, 0.025]}
            fontSize={0.048}
            color="#8A5A1A"
            anchorX="center"
            anchorY="middle"
          >
            ✦ Click or Press [E] to Inspect ✦
          </Text>
        )}
      </group>

      {/* ─── Velvet Barrier Stanchion Post in front ─────────────────────────── */}
      <group position={[0, -frameHeight / 2 - 0.6, 1.4]}>
        {/* Brass base */}
        <mesh position={[0, -0.7, 0]} castShadow>
          <cylinderGeometry args={[0.2, 0.24, 0.06, 16]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Brass pole */}
        <mesh position={[0, -0.25, 0]} castShadow>
          <cylinderGeometry args={[0.03, 0.03, 0.85, 12]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
        </mesh>
        {/* Brass finial ring */}
        <mesh position={[0, 0.2, 0]}>
          <torusGeometry args={[0.05, 0.015, 8, 16]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

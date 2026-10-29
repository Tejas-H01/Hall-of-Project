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

/**
 * Generates an authentic European classical museum oil painting canvas
 * with deterministic architectural & engineering artwork tailored to the project.
 */
function createProjectCanvasTexture(project: Project): THREE.CanvasTexture {
  if (typeof document === "undefined") {
    return new THREE.CanvasTexture({} as HTMLCanvasElement);
  }

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  const cat = (project.category ?? "").toLowerCase();
  const title = project.title;

  // 1. Curated Palette Determination
  let bgGradStart = "#2B1E12";
  let bgGradMid = "#422E1A";
  let bgGradEnd = "#1A120A";
  let artAccent = "#C9A05A";

  if (cat.includes("system") || cat.includes("data") || cat.includes("storage")) {
    // Prussian Blue / Deep Slate & Antique Bronze
    bgGradStart = "#162335";
    bgGradMid = "#243750";
    bgGradEnd = "#0E1724";
    artAccent = "#7FB5D8";
  } else if (cat.includes("security") || cat.includes("devtool")) {
    // Heritage Crimson / Deep Burgundy & Gold
    bgGradStart = "#2E1619";
    bgGradMid = "#4A2228";
    bgGradEnd = "#1A0C0E";
    artAccent = "#E5A96E";
  } else if (cat.includes("health") || cat.includes("mobile")) {
    // Verdigris / Deep Malachite & Pale Gold
    bgGradStart = "#182C24";
    bgGradMid = "#264538";
    bgGradEnd = "#0F1C16";
    artAccent = "#88C5A8";
  } else if (cat.includes("3d") || cat.includes("creative") || cat.includes("audio")) {
    // Royal Venetian Ochre & Deep Amber
    bgGradStart = "#322212";
    bgGradMid = "#52371D";
    bgGradEnd = "#1F140A";
    artAccent = "#F0C878";
  }

  // 2. Oil Canvas Background Gradient
  const grad = ctx.createRadialGradient(512, 384, 50, 512, 384, 580);
  grad.addColorStop(0, bgGradMid);
  grad.addColorStop(0.7, bgGradStart);
  grad.addColorStop(1, bgGradEnd);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 1024, 768);

  // 3. Classical Canvas Weave & Craquelure simulation
  ctx.fillStyle = "rgba(255, 255, 255, 0.02)";
  for (let i = 0; i < 80; i++) {
    ctx.fillRect(Math.random() * 1024, Math.random() * 768, Math.random() * 180 + 30, 1);
  }
  ctx.fillStyle = "rgba(0, 0, 0, 0.03)";
  for (let i = 0; i < 80; i++) {
    ctx.fillRect(Math.random() * 1024, Math.random() * 768, 1, Math.random() * 180 + 30);
  }

  // 4. Double Gilded French Filigree Border
  ctx.strokeStyle = "rgba(201, 160, 90, 0.45)";
  ctx.lineWidth = 3;
  ctx.strokeRect(36, 36, 952, 696);
  ctx.strokeStyle = "rgba(178, 138, 74, 0.2)";
  ctx.lineWidth = 1;
  ctx.strokeRect(48, 48, 928, 672);

  // Corner Rosette Accents
  const cornerPoints = [
    [48, 48],
    [976, 48],
    [48, 720],
    [976, 720],
  ];
  ctx.fillStyle = "#C9A05A";
  for (const [cx, cy] of cornerPoints) {
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // 5. Deterministic Architectural & Engineering Diagrammatic Artwork
  ctx.save();
  ctx.translate(512, 370);

  if (cat.includes("system") || cat.includes("storage") || cat.includes("data")) {
    // Ring Topology & Consistent Hashing Lattices
    ctx.strokeStyle = "rgba(201, 160, 90, 0.25)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 130, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 80, 0, Math.PI * 2);
    ctx.stroke();

    // Virtual Node arcs & Data Stream Vectors
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI * 2) / 12;
      const nx = Math.cos(angle) * 130;
      const ny = Math.sin(angle) * 130;
      ctx.fillStyle = i % 2 === 0 ? artAccent : "#C9A05A";
      ctx.beginPath();
      ctx.arc(nx, ny, 6, 0, Math.PI * 2);
      ctx.fill();

      // Connecting chords
      const targetAngle = ((i + 5) * Math.PI * 2) / 12;
      ctx.strokeStyle = "rgba(127, 181, 216, 0.15)";
      ctx.beginPath();
      ctx.moveTo(nx, ny);
      ctx.lineTo(Math.cos(targetAngle) * 80, Math.sin(targetAngle) * 80);
      ctx.stroke();
    }
  } else if (cat.includes("security") || cat.includes("devtool")) {
    // Abstract Syntax Tree & Shield Geometry
    ctx.strokeStyle = "rgba(229, 169, 110, 0.3)";
    ctx.lineWidth = 1.5;

    // Outer Heraldic Diamond
    ctx.beginPath();
    ctx.moveTo(0, -125);
    ctx.lineTo(110, 0);
    ctx.lineTo(0, 125);
    ctx.lineTo(-110, 0);
    ctx.closePath();
    ctx.stroke();

    // AST Branching Lines
    const nodes = [
      [0, -80],
      [-60, -20],
      [60, -20],
      [-90, 50],
      [-30, 50],
      [30, 50],
      [90, 50],
    ];
    ctx.strokeStyle = "rgba(201, 160, 90, 0.4)";
    ctx.beginPath();
    ctx.moveTo(0, -80);
    ctx.lineTo(-60, -20);
    ctx.moveTo(0, -80);
    ctx.lineTo(60, -20);
    ctx.moveTo(-60, -20);
    ctx.lineTo(-90, 50);
    ctx.moveTo(-60, -20);
    ctx.lineTo(-30, 50);
    ctx.moveTo(60, -20);
    ctx.lineTo(30, 50);
    ctx.moveTo(60, -20);
    ctx.lineTo(90, 50);
    ctx.stroke();

    for (const [nx, ny] of nodes) {
      ctx.fillStyle = artAccent;
      ctx.beginPath();
      ctx.arc(nx, ny, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (cat.includes("health") || cat.includes("mobile")) {
    // Proximity Radar Circles & Geospatial Matrix
    for (let r = 35; r <= 140; r += 35) {
      ctx.strokeStyle = "rgba(136, 197, 168, 0.22)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Crosshair axes
    ctx.strokeStyle = "rgba(201, 160, 90, 0.35)";
    ctx.beginPath();
    ctx.moveTo(-150, 0);
    ctx.lineTo(150, 0);
    ctx.moveTo(0, -150);
    ctx.lineTo(0, 150);
    ctx.stroke();

    // Dispatch beacon nodes
    const coords = [
      [45, -35],
      [-55, 65],
      [80, 50],
      [-70, -60],
      [0, 0],
    ];
    for (const [bx, by] of coords) {
      ctx.fillStyle = bx === 0 ? "#FFD57A" : artAccent;
      ctx.beginPath();
      ctx.arc(bx, by, bx === 0 ? 7 : 5, 0, Math.PI * 2);
      ctx.fill();
    }
  } else {
    // Architectural Golden Ratio & Harmonic Waves (3D, Creative, DSP)
    ctx.strokeStyle = "rgba(240, 200, 120, 0.3)";
    ctx.lineWidth = 1.5;

    // Harmonic wave oscillations
    ctx.beginPath();
    for (let x = -150; x <= 150; x += 3) {
      const y = Math.sin(x * 0.05) * 35 + Math.cos(x * 0.02) * 20;
      if (x === -150) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Concentric celestial rings
    ctx.strokeStyle = "rgba(201, 160, 90, 0.2)";
    ctx.beginPath();
    ctx.arc(0, 0, 120, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(0, 0, 70, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // 6. Refined Classical Typography & Inscriptions
  // Category Cartouche
  ctx.font = "italic 24px 'Georgia', serif";
  ctx.fillStyle = "#C9A05A";
  ctx.textAlign = "center";
  ctx.fillText(`— ${(project.category ?? "Software Engineering").toUpperCase()} —`, 512, 110);

  // Project Title
  ctx.font = "bold 56px 'Times New Roman', Georgia, serif";
  ctx.fillStyle = "#F8EEDC";
  ctx.fillText(title, 512, 175);

  // Decorative Filigree Divider
  ctx.font = "26px serif";
  ctx.fillStyle = "#B28A4A";
  ctx.fillText("❦   ✦   ❦", 512, 215);

  // Short Description Excerpt
  ctx.font = "22px 'Georgia', serif";
  ctx.fillStyle = "#D6C8AF";
  const words = project.shortDescription.split(" ");
  let line = "";
  let y = 560;
  for (let n = 0; n < words.length && y < 670; n++) {
    const testLine = line + words[n] + " ";
    const metrics = ctx.measureText(testLine);
    if (metrics.width > 780 && n > 0) {
      ctx.fillText(line.trim(), 512, y);
      line = words[n] + " ";
      y += 32;
    } else {
      line = testLine;
    }
  }
  ctx.fillText(line.trim(), 512, y);

  // Tech Stack pills at bottom
  if (project.techStack && project.techStack.length > 0) {
    const tags = project.techStack.slice(0, 5).join("  •  ");
    ctx.font = "18px 'Courier New', monospace";
    ctx.fillStyle = "#C9A05A";
    ctx.fillText(tags, 512, 690);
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

  // Frame Dimensions
  const frameWidth = isFeatured ? 3.8 : 2.8;
  const frameHeight = isFeatured ? 2.6 : 1.9;
  const frameDepth = 0.16;

  const canvasTexture = useMemo(() => {
    return createProjectCanvasTexture(project);
  }, [project]);

  // Dynamic light glow when player approaches exhibit
  useFrame((state, delta) => {
    if (spotlightRef.current) {
      const targetIntensity = isNear ? (isFeatured ? 4.8 : 3.6) : (isFeatured ? 2.2 : 1.5);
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
      {/* ─── Ornate Baroque Gold Picture Frame ────────────────────────────── */}
      {/* Outer Molded Baroque Gold Frame */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[frameWidth, frameHeight, frameDepth]} />
        <meshStandardMaterial
          color="#B28A4A"
          metalness={0.88}
          roughness={0.24}
        />
      </mesh>

      {/* Frame Inner Bevel / Fillet */}
      <mesh position={[0, 0, 0.025]} castShadow>
        <boxGeometry args={[frameWidth - 0.24, frameHeight - 0.24, frameDepth]} />
        <meshStandardMaterial
          color="#8A682E"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Deep Velvet / Linen Matte Liner */}
      <mesh position={[0, 0, 0.05]} receiveShadow>
        <boxGeometry args={[frameWidth - 0.42, frameHeight - 0.42, 0.07]} />
        <meshStandardMaterial
          color="#16110D"
          roughness={0.95}
        />
      </mesh>

      {/* Stretched Oil Artwork Canvas */}
      <mesh position={[0, 0, 0.09]} receiveShadow>
        <planeGeometry args={[frameWidth - 0.54, frameHeight - 0.54]} />
        <meshStandardMaterial
          map={canvasTexture}
          roughness={0.4}
          metalness={0.05}
        />
      </mesh>

      {/* ─── Picture Light Sconce Above Frame ──────────────────────────────── */}
      <group position={[0, frameHeight / 2 + 0.38, 0.38]}>
        {/* Brass wall bracket */}
        <mesh position={[0, -0.2, -0.32]}>
          <cylinderGeometry args={[0.04, 0.04, 0.3, 8]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Curved rod */}
        <mesh rotation={[0.42, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.48, 8]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.92} roughness={0.18} />
        </mesh>
        {/* Cylindrical brass lamp shade */}
        <mesh position={[0, 0.12, 0.06]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.065, 0.065, frameWidth * 0.48, 14]} />
          <meshStandardMaterial color="#C5A059" metalness={0.92} roughness={0.18} />
        </mesh>

        {/* Spot Light Aimed at Artwork */}
        <spotLight
          ref={spotlightRef}
          position={[0, 0, 0.1]}
          target-position={[0, -1, -0.3]}
          angle={0.65}
          penumbra={0.5}
          intensity={1.8}
          color="#FFE9C2"
          distance={7}
          castShadow={false}
        />
      </group>

      {/* ─── Engraved Brass Plaque Beneath Frame ────────────────────────────── */}
      <group position={[0, -frameHeight / 2 - 0.42, 0.04]}>
        {/* Brass Plaque Plate */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.7, 0.46, 0.03]} />
          <meshStandardMaterial
            color="#C9A05A"
            metalness={0.88}
            roughness={0.26}
          />
        </mesh>

        {/* Plaque Screws (Decorative brass studs) */}
        {[
          [-0.76, 0.16],
          [0.76, 0.16],
          [-0.76, -0.16],
          [0.76, -0.16],
        ].map(([sx, sy], i) => (
          <mesh key={i} position={[sx, sy, 0.02]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial color="#8A682E" metalness={0.9} roughness={0.2} />
          </mesh>
        ))}

        {/* Plaque Inscribed Title */}
        <Text
          position={[0, 0.1, 0.025]}
          fontSize={0.095}
          color="#1A1208"
          anchorX="center"
          anchorY="middle"
        >
          {project.title}
        </Text>

        {/* Plaque Inscribed Category & Year */}
        <Text
          position={[0, -0.04, 0.025]}
          fontSize={0.056}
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
            position={[0, -0.14, 0.025]}
            fontSize={0.05}
            color="#8A5A1A"
            anchorX="center"
            anchorY="middle"
          >
            ✦ Click or Press [E] to Inspect ✦
          </Text>
        )}
      </group>

      {/* ─── Velvet Barrier Stanchion Post in front of exhibit ──────────────── */}
      <group position={[0, -frameHeight / 2 - 0.65, 1.3]}>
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

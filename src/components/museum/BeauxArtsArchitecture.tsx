"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { Text } from "@react-three/drei";

// ─── Procedural Texture Generators ──────────────────────────────────────────

/**
 * Generates an authentic herringbone parquet floor texture with rich wood grain,
 * alternating slat angles, and subtle bevel highlights.
 */
export function createParquetFloorTexture(): THREE.CanvasTexture {
  if (typeof document === "undefined") {
    return new THREE.CanvasTexture({} as HTMLCanvasElement);
  }

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Base warm French oak tone
  ctx.fillStyle = "#4A3222";
  ctx.fillRect(0, 0, 1024, 1024);

  const slatW = 128;
  const slatH = 32;

  for (let y = 0; y < 1024; y += slatH) {
    for (let x = 0; x < 1024; x += slatW) {
      const isAlt = ((x / slatW) + (y / slatH)) % 2 === 0;
      // Natural wood plank tone variations
      const toneVariation = Math.sin(x * 0.05 + y * 0.08) * 14 + Math.cos(x * 0.09) * 8;
      const r = Math.min(255, Math.max(0, Math.floor(78 + toneVariation)));
      const g = Math.min(255, Math.max(0, Math.floor(52 + toneVariation * 0.8)));
      const b = Math.min(255, Math.max(0, Math.floor(34 + toneVariation * 0.6)));

      ctx.fillStyle = isAlt
        ? `rgb(${r + 14}, ${g + 10}, ${b + 6})`
        : `rgb(${r}, ${g}, ${b})`;
      ctx.fillRect(x + 1, y + 1, slatW - 2, slatH - 2);

      // Fine wood grain lines
      ctx.fillStyle = "rgba(25, 14, 8, 0.18)";
      for (let gStep = 4; gStep < slatH - 4; gStep += 6) {
        ctx.fillRect(x + 2, y + gStep, slatW - 4, 1);
      }

      // Plank bevel highlights & shadow seams
      ctx.fillStyle = "rgba(255, 230, 190, 0.07)";
      ctx.fillRect(x + 1, y + 1, slatW - 2, 1);
      ctx.fillStyle = "rgba(0, 0, 0, 0.35)";
      ctx.fillRect(x, y + slatH - 1, slatW, 1);
      ctx.fillRect(x + slatW - 1, y, 1, slatH);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(12, 12);
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates an antique Italian rosette / plaster ceiling relief texture for coffers.
 */
export function createCeilingRosetteTexture(): THREE.CanvasTexture {
  if (typeof document === "undefined") {
    return new THREE.CanvasTexture({} as HTMLCanvasElement);
  }

  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  ctx.fillStyle = "#E8DDC9";
  ctx.fillRect(0, 0, 256, 256);

  // Recessed moulding gradient
  const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 120);
  grad.addColorStop(0, "#F5EFE4");
  grad.addColorStop(0.6, "#E8DDC9");
  grad.addColorStop(0.85, "#D8CBB5");
  grad.addColorStop(1, "#B8A992");
  ctx.fillStyle = grad;
  ctx.fillRect(16, 16, 224, 224);

  // Outer gold filigree ring
  ctx.strokeStyle = "rgba(178, 138, 74, 0.6)";
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 208, 208);

  // Rosette acanthus petals
  ctx.save();
  ctx.translate(128, 128);
  for (let i = 0; i < 8; i++) {
    ctx.rotate((Math.PI * 2) / 8);
    ctx.fillStyle = "rgba(178, 138, 74, 0.4)";
    ctx.beginPath();
    ctx.ellipse(0, 42, 14, 30, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(118, 83, 45, 0.5)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  // Central gold boss
  ctx.fillStyle = "#C9A05A";
  ctx.beginPath();
  ctx.arc(0, 0, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

// ─── Beaux-Arts Classical Elements ──────────────────────────────────────────

/**
 * Monumental Classical Corinthian Column
 * Features: Multi-stepped plinth, torus base, fluted shaft, acanthus capital, abacus.
 */
export function CorinthianColumn({
  position,
  height = 7.0,
  radius = 0.38,
}: {
  position: [number, number, number];
  height?: number;
  radius?: number;
}) {
  const shaftHeight = height - 1.4;

  return (
    <group position={position}>
      {/* 1. Square Plinth Base */}
      <mesh position={[0, 0.18, 0]} castShadow receiveShadow>
        <boxGeometry args={[radius * 2.8, 0.36, radius * 2.8]} />
        <meshStandardMaterial color="#DFCDB3" roughness={0.4} metalness={0.05} />
      </mesh>

      {/* 2. Secondary Stepped Plinth */}
      <mesh position={[0, 0.42, 0]} castShadow>
        <boxGeometry args={[radius * 2.4, 0.14, radius * 2.4]} />
        <meshStandardMaterial color="#E8DDC9" roughness={0.35} />
      </mesh>

      {/* 3. Classical Torus-Scotia Base Moulding */}
      <mesh position={[0, 0.56, 0]} castShadow>
        <cylinderGeometry args={[radius * 1.15, radius * 1.3, 0.16, 24]} />
        <meshStandardMaterial color="#D8C8AF" roughness={0.4} />
      </mesh>
      <mesh position={[0, 0.67, 0]} castShadow>
        <torusGeometry args={[radius * 1.08, 0.045, 12, 24]} />
        <meshStandardMaterial color="#B28A4A" roughness={0.35} metalness={0.7} />
      </mesh>

      {/* 4. Fluted Shaft */}
      <mesh position={[0, 0.7 + shaftHeight / 2, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[radius * 0.92, radius, shaftHeight, 28]} />
        <meshStandardMaterial color="#F5EFE4" roughness={0.32} metalness={0.02} />
      </mesh>

      {/* Decorative Brass Necking Ring */}
      <mesh position={[0, 0.7 + shaftHeight - 0.15, 0]} castShadow>
        <torusGeometry args={[radius * 0.95, 0.035, 12, 24]} />
        <meshStandardMaterial color="#B28A4A" roughness={0.3} metalness={0.85} />
      </mesh>

      {/* 5. Corinthian Capital with Acanthus Carvings & Volutes */}
      <group position={[0, 0.7 + shaftHeight, 0]}>
        {/* Bell of Capital */}
        <mesh position={[0, 0.22, 0]} castShadow>
          <cylinderGeometry args={[radius * 1.45, radius * 0.95, 0.44, 24]} />
          <meshStandardMaterial color="#E8DDC9" roughness={0.35} />
        </mesh>

        {/* Gilded Acanthus Fronds */}
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
          const rad = (deg * Math.PI) / 180;
          const x = Math.cos(rad) * (radius * 1.12);
          const z = Math.sin(rad) * (radius * 1.12);
          return (
            <mesh
              key={i}
              position={[x, 0.2, z]}
              rotation={[0, -rad, 0.2]}
              castShadow
            >
              <boxGeometry args={[0.12, 0.32, 0.06]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#C9A05A" : "#DFCDB3"}
                metalness={i % 2 === 0 ? 0.8 : 0.1}
                roughness={0.3}
              />
            </mesh>
          );
        })}

        {/* 6. Molded Abacus (Top Slab supporting Entablature) */}
        <mesh position={[0, 0.48, 0]} castShadow>
          <boxGeometry args={[radius * 2.8, 0.14, radius * 2.8]} />
          <meshStandardMaterial color="#E8DDC9" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.54, 0]}>
          <boxGeometry args={[radius * 2.9, 0.04, radius * 2.9]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </group>
  );
}

/**
 * Classical Fluted Pilaster embedded against walls
 */
export function FlutedPilaster({
  position,
  rotation = [0, 0, 0],
  height = 7.0,
  width = 0.75,
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  height?: number;
  width?: number;
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Plinth Base */}
      <mesh position={[0, 0.25, 0.12]} castShadow receiveShadow>
        <boxGeometry args={[width, 0.5, 0.24]} />
        <meshStandardMaterial color="#DFCDB3" roughness={0.4} />
      </mesh>
      {/* Torus Moulding */}
      <mesh position={[0, 0.54, 0.1]}>
        <boxGeometry args={[width - 0.06, 0.08, 0.22]} />
        <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.3} />
      </mesh>
      {/* Fluted Shaft */}
      <mesh position={[0, height / 2 + 0.1, 0.08]} castShadow receiveShadow>
        <boxGeometry args={[width - 0.1, height - 1.2, 0.16]} />
        <meshStandardMaterial color="#F5EFE4" roughness={0.32} />
      </mesh>
      {/* Fluting grooves */}
      {[-0.18, 0, 0.18].map((fx, i) => (
        <mesh key={i} position={[fx, height / 2 + 0.1, 0.165]}>
          <boxGeometry args={[0.06, height - 1.4, 0.02]} />
          <meshStandardMaterial color="#D8CBB5" roughness={0.45} />
        </mesh>
      ))}
      {/* Capital */}
      <mesh position={[0, height - 0.35, 0.12]} castShadow>
        <boxGeometry args={[width + 0.1, 0.3, 0.26]} />
        <meshStandardMaterial color="#E8DDC9" roughness={0.35} />
      </mesh>
      <mesh position={[0, height - 0.15, 0.13]}>
        <boxGeometry args={[width + 0.16, 0.08, 0.28]} />
        <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.3} />
      </mesh>
    </group>
  );
}

/**
 * Architectural Layered Wall Section with Wainscoting, Chair Rail, Boiserie, and Cornice
 */
export function BeauxArtsWall({
  position,
  rotation = [0, 0, 0],
  width,
  height = 7.0,
  panelColor = "#E8DDC9",
  dadoColor = "#3E2B1E",
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  width: number;
  height?: number;
  panelColor?: string;
  dadoColor?: string;
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Main Wall Plaster (Light Warm Ivory) */}
      <mesh position={[0, height / 2, 0]} receiveShadow>
        <planeGeometry args={[width, height]} />
        <meshStandardMaterial color={panelColor} roughness={0.45} metalness={0.02} />
      </mesh>

      {/* Skirting Board Base Moulding (Stone / Dark Walnut) */}
      <mesh position={[0, 0.2, 0.025]}>
        <boxGeometry args={[width, 0.4, 0.05]} />
        <meshStandardMaterial color="#2B1A12" roughness={0.5} />
      </mesh>

      {/* Lower Dado / Wainscoting Panel */}
      <mesh position={[0, 0.9, 0.02]}>
        <planeGeometry args={[width, 1.0]} />
        <meshStandardMaterial color={dadoColor} roughness={0.6} />
      </mesh>

      {/* Chair Rail / Cimaise with Muted Antique Gold Trim */}
      <mesh position={[0, 1.42, 0.035]}>
        <boxGeometry args={[width, 0.08, 0.07]} />
        <meshStandardMaterial color="#B28A4A" metalness={0.82} roughness={0.28} />
      </mesh>

      {/* Upper Architrave & Dentil Cornice below Ceiling */}
      <mesh position={[0, height - 0.45, 0.04]}>
        <boxGeometry args={[width, 0.25, 0.08]} />
        <meshStandardMaterial color="#DFCDB3" roughness={0.35} />
      </mesh>
      {/* Gilded Top Entablature Band */}
      <mesh position={[0, height - 0.25, 0.05]}>
        <boxGeometry args={[width, 0.1, 0.1]} />
        <meshStandardMaterial color="#C9A05A" metalness={0.85} roughness={0.25} />
      </mesh>
      {/* Crown Moulding */}
      <mesh position={[0, height - 0.08, 0.08]}>
        <boxGeometry args={[width, 0.16, 0.16]} />
        <meshStandardMaterial color="#E8DDC9" roughness={0.4} />
      </mesh>
    </group>
  );
}

/**
 * Monumental Triumphal Archway Portal connecting galleries
 */
export function TriumphalArch({
  position,
  rotation = [0, 0, 0],
  openingWidth = 5.0,
  openingHeight = 5.2,
  wallHeight = 7.0,
  totalWidth = 10.0,
  depth = 0.8,
  inscription = "✦ SALLE D'EXPOSITION ✦",
  themeAccent = "#B28A4A",
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
  openingWidth?: number;
  openingHeight?: number;
  wallHeight?: number;
  totalWidth?: number;
  depth?: number;
  inscription?: string;
  themeAccent?: string;
}) {
  const sideWidth = (totalWidth - openingWidth) / 2;

  return (
    <group position={position} rotation={rotation}>
      {/* Left Pier */}
      <mesh position={[-openingWidth / 2 - sideWidth / 2, wallHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[sideWidth, wallHeight, depth]} />
        <meshStandardMaterial color="#E8DDC9" roughness={0.4} />
      </mesh>
      {/* Right Pier */}
      <mesh position={[openingWidth / 2 + sideWidth / 2, wallHeight / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[sideWidth, wallHeight, depth]} />
        <meshStandardMaterial color="#E8DDC9" roughness={0.4} />
      </mesh>

      {/* Decorative Classical Pilasters flanking the arch opening */}
      <FlutedPilaster
        position={[-openingWidth / 2 - 0.25, 0, depth / 2 + 0.05]}
        height={openingHeight}
        width={0.6}
      />
      <FlutedPilaster
        position={[openingWidth / 2 + 0.25, 0, depth / 2 + 0.05]}
        height={openingHeight}
        width={0.6}
      />
      <FlutedPilaster
        position={[-openingWidth / 2 - 0.25, 0, -depth / 2 - 0.05]}
        rotation={[0, Math.PI, 0]}
        height={openingHeight}
        width={0.6}
      />
      <FlutedPilaster
        position={[openingWidth / 2 + 0.25, 0, -depth / 2 - 0.05]}
        rotation={[0, Math.PI, 0]}
        height={openingHeight}
        width={0.6}
      />

      {/* Arch Spandrel & Lintel Beam above opening */}
      <mesh
        position={[0, openingHeight + (wallHeight - openingHeight) / 2, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[totalWidth, wallHeight - openingHeight, depth]} />
        <meshStandardMaterial color="#E8DDC9" roughness={0.4} />
      </mesh>

      {/* Impost moulding trims on piers */}
      {[-openingWidth / 2 - sideWidth / 2, openingWidth / 2 + sideWidth / 2].map((px, i) => (
        <mesh key={i} position={[px, openingHeight, 0]}>
          <boxGeometry args={[sideWidth + 0.1, 0.15, depth + 0.1]} />
          <meshStandardMaterial color="#C9A05A" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* Keystone above archway center */}
      <mesh position={[0, openingHeight + 0.35, depth / 2 + 0.08]} castShadow>
        <boxGeometry args={[0.65, 0.75, 0.22]} />
        <meshStandardMaterial color="#C9A05A" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, openingHeight + 0.35, -depth / 2 - 0.08]} castShadow>
        <boxGeometry args={[0.65, 0.75, 0.22]} />
        <meshStandardMaterial color="#C9A05A" metalness={0.85} roughness={0.25} />
      </mesh>

      {/* Inscription Cartouche on Front Face */}
      <group position={[0, wallHeight - 0.65, depth / 2 + 0.02]}>
        <mesh>
          <planeGeometry args={[openingWidth * 0.85, 0.6]} />
          <meshStandardMaterial color="#2B1A12" roughness={0.6} />
        </mesh>
        <Text
          position={[0, 0, 0.02]}
          fontSize={0.24}
          color={themeAccent}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          {inscription}
        </Text>
      </group>

      {/* Inscription Cartouche on Back Face */}
      <group position={[0, wallHeight - 0.65, -depth / 2 - 0.02]} rotation={[0, Math.PI, 0]}>
        <mesh>
          <planeGeometry args={[openingWidth * 0.85, 0.6]} />
          <meshStandardMaterial color="#2B1A12" roughness={0.6} />
        </mesh>
        <Text
          position={[0, 0, 0.02]}
          fontSize={0.24}
          color={themeAccent}
          anchorX="center"
          anchorY="middle"
          letterSpacing={0.12}
        >
          {inscription}
        </Text>
      </group>
    </group>
  );
}

/**
 * Grand Beaux-Arts Coffered Vaulted Ceiling with Integrated Clerestory Skylights
 */
export function CofferedVaultCeiling({
  position,
  width,
  length,
  height = 7.2,
  skylightZPositions = [],
}: {
  position: [number, number, number];
  width: number;
  length: number;
  height?: number;
  skylightZPositions?: number[];
}) {
  const rosetteTexture = useMemo(() => createCeilingRosetteTexture(), []);

  // Structural cross beam spacing every 6 meters
  const beamCount = Math.floor(length / 6);
  const beams = useMemo(() => {
    const list: number[] = [];
    const step = length / (beamCount + 1);
    for (let i = 1; i <= beamCount; i++) {
      list.push(-length / 2 + i * step);
    }
    return list;
  }, [length, beamCount]);

  return (
    <group position={position}>
      {/* 1. Main Vault Ceiling Plaster (Ivory) */}
      <mesh position={[0, height, 0]} rotation={[Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[width, length]} />
        <meshStandardMaterial
          color="#EFE6D6"
          roughness={0.5}
          metalness={0.02}
        />
      </mesh>

      {/* 2. Longitudinal Architectural Ridge Beams */}
      {[-width * 0.35, 0, width * 0.35].map((bx, i) => (
        <mesh key={i} position={[bx, height - 0.12, 0]} castShadow>
          <boxGeometry args={[0.4, 0.24, length]} />
          <meshStandardMaterial color="#DFCDB3" roughness={0.35} />
        </mesh>
      ))}

      {/* 3. Transverse Coffered Rib Beams */}
      {beams.map((bz, idx) => (
        <group key={idx} position={[0, height - 0.15, bz]}>
          <mesh castShadow>
            <boxGeometry args={[width, 0.3, 0.45]} />
            <meshStandardMaterial color="#D8C8AF" roughness={0.4} />
          </mesh>
          {/* Gilded moulding trim underneath beam */}
          <mesh position={[0, -0.16, 0]}>
            <boxGeometry args={[width, 0.04, 0.25]} />
            <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* 4. Coffered Panels with Gilded Rosettes */}
      {beams.slice(0, -1).map((bz, idx) => {
        const nextBz = beams[idx + 1];
        const centerZ = (bz + nextBz) / 2;
        // Don't place solid panel where a skylight exists
        const hasSkylight = skylightZPositions.some((sz) => Math.abs(sz - (position[2] + centerZ)) < 2.5);
        if (hasSkylight) return null;

        return (
          <group key={idx} position={[0, height - 0.05, centerZ]}>
            {[-width * 0.2, width * 0.2].map((cx, cIdx) => (
              <mesh
                key={cIdx}
                position={[cx, 0, 0]}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <planeGeometry args={[width * 0.28, 3.2]} />
                <meshStandardMaterial
                  map={rosetteTexture}
                  roughness={0.45}
                  metalness={0.1}
                />
              </mesh>
            ))}
          </group>
        );
      })}

      {/* 5. Translucent Luminous Clerestory Glass Skylights */}
      {skylightZPositions.map((globalZ, idx) => {
        const localZ = globalZ - position[2];
        return (
          <group key={idx} position={[0, height - 0.02, localZ]}>
            {/* Soft luminous celestial skylight pane */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[width * 0.45, 4.0]} />
              <meshStandardMaterial
                color="#F5F9FF"
                emissive="#DCEBFF"
                emissiveIntensity={0.65}
                roughness={0.15}
                transparent
                opacity={0.92}
              />
            </mesh>
            {/* Iron mullion / glazing bars */}
            <mesh position={[0, -0.04, 0]}>
              <boxGeometry args={[width * 0.46, 0.06, 0.08]} />
              <meshStandardMaterial color="#221B14" roughness={0.7} />
            </mesh>
            <mesh position={[0, -0.04, 0]}>
              <boxGeometry args={[0.08, 0.06, 4.02]} />
              <meshStandardMaterial color="#221B14" roughness={0.7} />
            </mesh>
            {/* Skylight Brass Outer Surround Frame */}
            {[-width * 0.23, width * 0.23].map((sx, sIdx) => (
              <mesh key={sIdx} position={[sx, -0.05, 0]}>
                <boxGeometry args={[0.1, 0.08, 4.1]} />
                <meshStandardMaterial color="#B28A4A" metalness={0.85} roughness={0.25} />
              </mesh>
            ))}
          </group>
        );
      })}
    </group>
  );
}

/**
 * Magnificent Multi-Tiered French Beaux-Arts Palace Chandelier
 */
export function PalaceChandelier({
  position,
  lightIntensity = 3.5,
}: {
  position: [number, number, number];
  lightIntensity?: number;
}) {
  return (
    <group position={position}>
      {/* Hanging Gilded Brass Chain & Canopy */}
      <mesh position={[0, 1.3, 0]}>
        <cylinderGeometry args={[0.025, 0.025, 2.6, 8]} />
        <meshStandardMaterial color="#B28A4A" metalness={0.92} roughness={0.18} />
      </mesh>
      {/* Ceiling Medallion Canopy */}
      <mesh position={[0, 2.6, 0]}>
        <cylinderGeometry args={[0.35, 0.2, 0.1, 16]} />
        <meshStandardMaterial color="#C9A05A" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Tier 1: Upper Corona Ring */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <torusGeometry args={[0.45, 0.035, 12, 24]} />
        <meshStandardMaterial color="#C5A059" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Upper Crystal Strands */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * 0.45;
        const z = Math.sin(rad) * 0.45;
        return (
          <mesh key={i} position={[x, 0.45, z]}>
            <cylinderGeometry args={[0.015, 0.035, 0.25, 6]} />
            <meshStandardMaterial
              color="#F0F8FF"
              roughness={0.1}
              metalness={0.1}
              transparent
              opacity={0.85}
            />
          </mesh>
        );
      })}

      {/* Tier 2: Main Ornate Brass Torus Ring */}
      <mesh position={[0, 0, 0]} castShadow>
        <torusGeometry args={[1.05, 0.065, 14, 32]} />
        <meshStandardMaterial color="#C9A05A" metalness={0.92} roughness={0.2} />
      </mesh>

      {/* 8 Curved S-Scroll Candle Arms */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * 1.05;
        const z = Math.sin(rad) * 1.05;
        return (
          <group key={i} position={[x, 0.12, z]}>
            {/* Candle Cup Bobeche */}
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.08, 0.04, 0.04, 12]} />
              <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Wax Candle Taper */}
            <mesh position={[0, 0.16, 0]}>
              <cylinderGeometry args={[0.03, 0.03, 0.24, 8]} />
              <meshStandardMaterial color="#FFF9E6" roughness={0.3} />
            </mesh>
            {/* Candle Flame Light Glow */}
            <mesh position={[0, 0.32, 0]}>
              <sphereGeometry args={[0.04, 8, 8]} />
              <meshBasicMaterial color="#FFDF85" />
            </mesh>
            {/* Crystal Pendant Droplet */}
            <mesh position={[0, -0.15, 0]}>
              <octahedronGeometry args={[0.06, 0]} />
              <meshStandardMaterial
                color="#FFFFFF"
                roughness={0.1}
                transparent
                opacity={0.88}
              />
            </mesh>
          </group>
        );
      })}

      {/* Central Crystal Finial Pendant */}
      <mesh position={[0, -0.4, 0]}>
        <octahedronGeometry args={[0.18, 0]} />
        <meshStandardMaterial
          color="#FFF"
          roughness={0.1}
          metalness={0.1}
          transparent
          opacity={0.9}
        />
      </mesh>

      {/* Warm Illumination Point Light */}
      <pointLight
        position={[0, -0.1, 0]}
        color="#FFE5B4"
        intensity={lightIntensity}
        distance={20}
        decay={2}
      />
    </group>
  );
}

/**
 * Antique Mahogany & Leather Museum Bench
 */
export function BeauxArtsBench({
  position,
  rotation = [0, 0, 0],
}: {
  position: [number, number, number];
  rotation?: [number, number, number];
}) {
  return (
    <group position={position} rotation={rotation}>
      {/* Turned Mahogany Legs with Brass Ferrules */}
      {[
        [-1.05, -0.36],
        [1.05, -0.36],
        [-1.05, 0.36],
        [1.05, 0.36],
      ].map(([x, z], i) => (
        <group key={i} position={[x, 0.22, z]}>
          <mesh castShadow>
            <cylinderGeometry args={[0.045, 0.03, 0.44, 12]} />
            <meshStandardMaterial color="#26140A" roughness={0.5} />
          </mesh>
          {/* Brass Ferrule Tip */}
          <mesh position={[0, -0.18, 0]}>
            <cylinderGeometry args={[0.032, 0.035, 0.08, 12]} />
            <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.25} />
          </mesh>
        </group>
      ))}

      {/* Carved Walnut Apron Rail */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.3, 0.09, 0.9]} />
        <meshStandardMaterial color="#361B0E" roughness={0.45} />
      </mesh>
      {/* Gold Beaded Border on Apron */}
      <mesh position={[0, 0.42, 0]}>
        <boxGeometry args={[2.34, 0.025, 0.94]} />
        <meshStandardMaterial color="#B28A4A" metalness={0.85} roughness={0.3} />
      </mesh>

      {/* Button-Tufted Deep Burgundy Velvet Cushion */}
      <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.2, 0.14, 0.82]} />
        <meshStandardMaterial color="#581D27" roughness={0.85} />
      </mesh>
    </group>
  );
}

"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { Text } from "@react-three/drei";

// Generate rich parquet wood herringbone texture for museum floor
function createParquetFloorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");
  if (!ctx) return new THREE.CanvasTexture(canvas);

  // Base warm polished wood tone
  ctx.fillStyle = "#3D2714";
  ctx.fillRect(0, 0, 512, 512);

  // Draw herringbone parquet slats
  const slatW = 64;
  const slatH = 24;

  for (let y = 0; y < 512; y += slatH) {
    for (let x = 0; x < 512; x += slatW) {
      const isAlt = ((x / slatW) + (y / slatH)) % 2 === 0;
      // Slight shade variations per slat
      const shade = 18 + Math.floor(Math.sin(x * 0.1 + y * 0.2) * 6);
      ctx.fillStyle = isAlt
        ? `rgb(${shade + 38}, ${shade + 20}, ${shade + 6})`
        : `rgb(${shade + 30}, ${shade + 16}, ${shade + 4})`;

      ctx.fillRect(x + 1, y + 1, slatW - 2, slatH - 2);

      // Slat grain lines
      ctx.fillStyle = "rgba(0,0,0,0.15)";
      ctx.fillRect(x, y, slatW, 1);
      ctx.fillRect(x, y, 1, slatH);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  texture.repeat.set(12, 40);
  texture.needsUpdate = true;
  return texture;
}

// Classical Marble Column (Pedestal + Fluted Shaft + Capital)
function ClassicalColumn({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Plinth Base */}
      <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.5, 0.9]} />
        <meshStandardMaterial color="#E8DDC9" roughness={0.4} />
      </mesh>
      {/* Torus Molding above Plinth */}
      <mesh position={[0, 0.55, 0]} castShadow>
        <cylinderGeometry args={[0.38, 0.44, 0.12, 16]} />
        <meshStandardMaterial color="#DFCDB3" roughness={0.45} />
      </mesh>
      {/* Fluted Column Shaft */}
      <mesh position={[0, 3.4, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.32, 0.36, 5.6, 20]} />
        <meshStandardMaterial color="#F2E8D8" roughness={0.35} />
      </mesh>
      {/* Capital / Abacus */}
      <mesh position={[0, 6.3, 0]} castShadow>
        <cylinderGeometry args={[0.48, 0.34, 0.25, 16]} />
        <meshStandardMaterial color="#DFCDB3" roughness={0.4} />
      </mesh>
      <mesh position={[0, 6.5, 0]} castShadow>
        <boxGeometry args={[1.0, 0.2, 1.0]} />
        <meshStandardMaterial color="#E8DDC9" roughness={0.4} />
      </mesh>
    </group>
  );
}

// Grand Classical Chandelier with Warm Point Light
function MuseumChandelier({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Hanging Brass Chain */}
      <mesh position={[0, 1.2, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 2.4, 8]} />
        <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Central Brass Ring */}
      <mesh position={[0, 0, 0]} castShadow>
        <torusGeometry args={[0.9, 0.05, 12, 24]} />
        <meshStandardMaterial color="#C5A059" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Radiating Candle Arms */}
      {[0, 60, 120, 180, 240, 300].map((deg, i) => {
        const rad = (deg * Math.PI) / 180;
        const x = Math.cos(rad) * 0.9;
        const z = Math.sin(rad) * 0.9;
        return (
          <group key={i} position={[x, 0.1, z]}>
            <mesh>
              <cylinderGeometry args={[0.03, 0.03, 0.2, 8]} />
              <meshStandardMaterial color="#FFF8DC" roughness={0.3} />
            </mesh>
            {/* Soft flame light source */}
            <mesh position={[0, 0.14, 0]}>
              <sphereGeometry args={[0.035, 8, 8]} />
              <meshBasicMaterial color="#FFD27D" />
            </mesh>
          </group>
        );
      })}
      {/* Warm Point Light illuminating the gallery */}
      <pointLight
        position={[0, -0.2, 0]}
        color="#FFE0B2"
        intensity={2.8}
        distance={16}
        decay={2}
      />
    </group>
  );
}

// Antique Leather Museum Bench
function MuseumBench({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Mahogany Legs */}
      {[
        [-0.9, -0.3],
        [0.9, -0.3],
        [-0.9, 0.3],
        [0.9, 0.3],
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.22, z]} castShadow>
          <cylinderGeometry args={[0.04, 0.03, 0.44, 8]} />
          <meshStandardMaterial color="#2B150A" roughness={0.6} />
        </mesh>
      ))}
      {/* Wooden Frame */}
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[2.1, 0.08, 0.8]} />
        <meshStandardMaterial color="#3D2010" roughness={0.5} />
      </mesh>
      {/* Button-Tufted Burgundy Leather Cushion */}
      <mesh position={[0, 0.54, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.98, 0.12, 0.72]} />
        <meshStandardMaterial color="#4A1E22" roughness={0.7} />
      </mesh>
    </group>
  );
}

interface MuseumEnvironmentProps {
  onCuratorStudyNear?: (near: boolean) => void;
  onPedestalNear?: (near: boolean) => void;
}

export function MuseumEnvironment({
  onCuratorStudyNear,
  onPedestalNear,
}: MuseumEnvironmentProps) {
  const floorTexture = useMemo(() => createParquetFloorTexture(), []);

  // Columns positions lining the gallery
  const columnZValues = [-4, -12, -20, -28, -36];

  return (
    <group>
      {/* ─── Ambient & Natural Lighting ────────────────────────────────────── */}
      <ambientLight color="#FFF5E8" intensity={0.65} />

      {/* Sun / Skylight Directional Light */}
      <directionalLight
        position={[4, 18, -20]}
        target-position={[0, 0, -25]}
        color="#FFE8C8"
        intensity={1.2}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={60}
        shadow-camera-left={-15}
        shadow-camera-right={15}
        shadow-camera-top={35}
        shadow-camera-bottom={-35}
      />

      {/* ─── Grand Gallery Floor ───────────────────────────────────────────── */}
      {/* Main Gallery Floor */}
      <mesh
        position={[0, 0, -20]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[16, 52]} />
        <meshStandardMaterial
          map={floorTexture}
          roughness={0.35}
          metalness={0.1}
        />
      </mesh>

      {/* Featured Alcove Floor */}
      <mesh
        position={[0, 0, -52]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[24, 20]} />
        <meshStandardMaterial
          map={floorTexture}
          roughness={0.35}
          metalness={0.1}
        />
      </mesh>

      {/* Curator Study Floor (Deep Mahogany Parquet) */}
      <mesh
        position={[16, 0, -55]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[12, 16]} />
        <meshStandardMaterial
          color="#2C1B10"
          roughness={0.4}
        />
      </mesh>

      {/* Velvet Red Carpet Runner along Main Hall */}
      <mesh
        position={[0, 0.005, -24]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[2.4, 56]} />
        <meshStandardMaterial
          color="#66141D"
          roughness={0.9}
        />
      </mesh>

      {/* Gold Border Trims for Red Carpet */}
      {[-1.22, 1.22].map((x, i) => (
        <mesh
          key={i}
          position={[x, 0.007, -24]}
          rotation={[-Math.PI / 2, 0, 0]}
        >
          <planeGeometry args={[0.06, 56]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.3} />
        </mesh>
      ))}

      {/* ─── Gallery Walls ─────────────────────────────────────────────────── */}
      {/* Left Main Gallery Wall (x = -8.0) */}
      <mesh position={[-8.0, 3.5, -20]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[52, 7.0]} />
        <meshStandardMaterial color="#30241A" roughness={0.85} />
      </mesh>
      {/* Left Wall Wainscoting Base Panel */}
      <mesh position={[-7.96, 0.7, -20]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[52, 1.4]} />
        <meshStandardMaterial color="#1E1610" roughness={0.7} />
      </mesh>
      <mesh position={[-7.94, 1.42, -20]} rotation={[0, Math.PI / 2, 0]}>
        <planeGeometry args={[52, 0.08]} />
        <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Right Main Gallery Wall (x = +8.0) */}
      <mesh position={[8.0, 3.5, -20]} rotation={[0, -Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[52, 7.0]} />
        <meshStandardMaterial color="#30241A" roughness={0.85} />
      </mesh>
      {/* Right Wall Wainscoting Base Panel */}
      <mesh position={[7.96, 0.7, -20]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[52, 1.4]} />
        <meshStandardMaterial color="#1E1610" roughness={0.7} />
      </mesh>
      <mesh position={[7.94, 1.42, -20]} rotation={[0, -Math.PI / 2, 0]}>
        <planeGeometry args={[52, 0.08]} />
        <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Entrance Vestibule Back Wall (z = +5.0) */}
      <mesh position={[0, 3.5, 5.0]} rotation={[0, Math.PI, 0]} receiveShadow>
        <planeGeometry args={[16, 7.0]} />
        <meshStandardMaterial color="#241B13" roughness={0.85} />
      </mesh>

      {/* ─── Classical Marble Columns ───────────────────────────────────────── */}
      {columnZValues.map((z, idx) => (
        <group key={idx}>
          <ClassicalColumn position={[-6.2, 0, z]} />
          <ClassicalColumn position={[6.2, 0, z]} />
        </group>
      ))}

      {/* ─── Chandeliers ────────────────────────────────────────────────────── */}
      {[-8, -20, -32, -44].map((z, idx) => (
        <MuseumChandelier key={idx} position={[0, 5.2, z]} />
      ))}

      {/* ─── Central Benches ────────────────────────────────────────────────── */}
      <MuseumBench position={[0, 0, -14]} />
      <MuseumBench position={[0, 0, -28]} />

      {/* ─── High Coffered Vaulted Ceiling & Skylights ──────────────────────── */}
      {/* Gallery Ceiling */}
      <mesh position={[0, 7.0, -20]} rotation={[Math.PI / 2, 0, 0]}>
        <planeGeometry args={[16, 52]} />
        <meshStandardMaterial color="#1F1710" roughness={0.9} />
      </mesh>

      {/* Translucent Glass Skylight Windows */}
      {[-10, -22, -34].map((z, idx) => (
        <mesh key={idx} position={[0, 6.95, z]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[3.2, 5.0]} />
          <meshStandardMaterial
            color="#EAF2F8"
            emissive="#B0C4DE"
            emissiveIntensity={0.35}
            roughness={0.1}
          />
        </mesh>
      ))}

      {/* ─── Featured Alcove at End of Hall (z = -46 to -60) ────────────────── */}
      {/* Grand Archway Framing the Alcove */}
      <group position={[0, 0, -42]}>
        <mesh position={[-6.8, 3.5, 0]}>
          <boxGeometry args={[2.4, 7.0, 0.6]} />
          <meshStandardMaterial color="#241B13" roughness={0.8} />
        </mesh>
        <mesh position={[6.8, 3.5, 0]}>
          <boxGeometry args={[2.4, 7.0, 0.6]} />
          <meshStandardMaterial color="#241B13" roughness={0.8} />
        </mesh>
        <mesh position={[0, 6.2, 0]}>
          <boxGeometry args={[16, 1.6, 0.6]} />
          <meshStandardMaterial color="#241B13" roughness={0.8} />
        </mesh>
        {/* Archway Inscription Banner */}
        <Text
          position={[0, 5.8, 0.32]}
          fontSize={0.32}
          color="#B28A4A"
          font="https://fonts.gstatic.com/s/cormorantgaramond/v16/co3bmX5slCNuHLi8bLeU9MK7whWMhyjYpHtK.woff"
          anchorX="center"
          anchorY="middle"
        >
          ✦ SALLE D&apos;HONNEUR • FEATURED ALCOVE ✦
        </Text>
      </group>

      {/* Back Wall of Featured Alcove (z = -60) */}
      <mesh position={[0, 4.0, -60]} receiveShadow>
        <planeGeometry args={[24, 8.0]} />
        <meshStandardMaterial color="#2B1A12" roughness={0.8} />
      </mesh>

      {/* Center Pedestal / Rostrum for Featured Project (position: [0, 0, -53]) */}
      <group position={[0, 0, -53]}>
        {/* Circular Marble Plinth */}
        <mesh position={[0, 0.2, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.2, 2.4, 0.4, 32]} />
          <meshStandardMaterial color="#DFCDB3" roughness={0.35} />
        </mesh>
        <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[1.8, 2.0, 0.1, 32]} />
          <meshStandardMaterial color="#B28A4A" metalness={0.8} roughness={0.25} />
        </mesh>

        {/* Dramatic Ceiling Spotlight onto the Centerpiece */}
        <spotLight
          position={[0, 8.0, 0]}
          target-position={[0, 1.5, 0]}
          color="#FFF2D6"
          intensity={5.5}
          angle={0.5}
          penumbra={0.6}
          distance={12}
          castShadow
        />
      </group>

      {/* ─── Curator's Study (Side wing: x = 10 to 22, z = -48 to -62) ──────── */}
      <group position={[16, 0, -55]}>
        {/* Entrance Archway Plaque */}
        <Text
          position={[-5.8, 4.2, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          fontSize={0.28}
          color="#B28A4A"
          font="https://fonts.gstatic.com/s/cormorantgaramond/v16/co3bmX5slCNuHLi8bLeU9MK7whWMhyjYpHtK.woff"
        >
          STUDIO DEL CURATORE • CURATOR&apos;S STUDY →
        </Text>

        {/* Curator's Mahogany Desk */}
        <group position={[0, 0, 0]}>
          {/* Desk Top */}
          <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.4, 0.1, 1.2]} />
            <meshStandardMaterial color="#2E180E" roughness={0.4} />
          </mesh>
          {/* Desk Pedestals/Drawers */}
          {[-0.8, 0.8].map((dx, i) => (
            <mesh key={i} position={[dx, 0.4, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.6, 0.8, 1.1]} />
              <meshStandardMaterial color="#26130B" roughness={0.5} />
            </mesh>
          ))}
          {/* Green Banker's Desk Lamp */}
          <group position={[-0.7, 0.95, 0.2]}>
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.04, 12]} />
              <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.2, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.36, 8]} />
              <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.38, 0]}>
              <cylinderGeometry args={[0.08, 0.12, 0.14, 12]} />
              <meshStandardMaterial color="#1B4D2E" roughness={0.3} />
            </mesh>
            <pointLight position={[0, 0.35, 0]} color="#C5E8B7" intensity={1.8} distance={5} />
          </group>

          {/* Guestbook / Curator Portfolio Dossier On Desk */}
          <group position={[0.2, 0.92, 0]} rotation={[0, -0.15, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.45, 0.04, 0.35]} />
              <meshStandardMaterial color="#5C2C1D" roughness={0.6} />
            </mesh>
            <Text
              position={[0, 0.025, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={0.035}
              color="#B28A4A"
            >
              TEJAS HALVANKAR • CURATOR DOSSIER
            </Text>
          </group>
        </group>

        {/* Vintage Tall Bookshelves along the Back Wall */}
        <group position={[0, 0, -4.5]}>
          <mesh position={[0, 2.5, 0]} castShadow receiveShadow>
            <boxGeometry args={[6.5, 5.0, 0.6]} />
            <meshStandardMaterial color="#221108" roughness={0.6} />
          </mesh>
          {/* Book rows */}
          {[1.0, 2.0, 3.0, 4.0].map((by, i) => (
            <mesh key={i} position={[0, by, 0.1]}>
              <boxGeometry args={[6.2, 0.6, 0.4]} />
              <meshStandardMaterial color={i % 2 === 0 ? "#4A2818" : "#2E3A28"} roughness={0.8} />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

"use client";

import { useMemo } from "react";
import * as THREE from "three";
import { Text } from "@react-three/drei";
import {
  createParquetFloorTexture,
  CorinthianColumn,
  FlutedPilaster,
  BeauxArtsWall,
  TriumphalArch,
  CofferedVaultCeiling,
  PalaceChandelier,
  BeauxArtsBench,
} from "./BeauxArtsArchitecture";

interface MuseumEnvironmentProps {
  onCuratorStudyNear?: (near: boolean) => void;
  onPedestalNear?: (near: boolean) => void;
}

export function MuseumEnvironment({
  onCuratorStudyNear,
  onPedestalNear,
}: MuseumEnvironmentProps) {
  const parquetTexture = useMemo(() => createParquetFloorTexture(), []);

  return (
    <group>
      {/* ─── Global Cinematic Museum Lighting ─────────────────────────────── */}
      {/* 1. Warm Balanced Ambient Illumination so no wall is ever black */}
      <ambientLight color="#FFF8EB" intensity={0.95} />

      {/* 2. Hemisphere Light: Natural skylight bounce from above, warm timber tone from below */}
      <hemisphereLight
        color="#FFF6E5"
        groundColor="#A89278"
        intensity={0.65}
      />

      {/* 3. Celestial Directional Sunlight pouring through gallery skylights */}
      <directionalLight
        position={[8, 24, -20]}
        target-position={[0, 0, -25]}
        color="#FFF4DE"
        intensity={1.35}
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-near={0.5}
        shadow-camera-far={75}
        shadow-camera-left={-26}
        shadow-camera-right={26}
        shadow-camera-top={40}
        shadow-camera-bottom={-40}
        shadow-bias={-0.0004}
      />

      {/* Secondary gentle fill light for the East & West wings */}
      <pointLight position={[16, 5.5, -19]} color="#FFEAD0" intensity={1.8} distance={22} decay={2} />
      <pointLight position={[-16, 5.5, -19]} color="#FFEAD0" intensity={1.8} distance={22} decay={2} />

      {/* ─── 1. Grand Arrival Vestibule & Rotunda (z: +6 to 0, x: -5 to +5) ── */}
      {/* Vestibule Floor */}
      <mesh
        position={[0, 0, 3.0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial
          map={parquetTexture}
          roughness={0.32}
          metalness={0.08}
        />
      </mesh>

      {/* Back Entrance Wall (z = +5.5) */}
      <BeauxArtsWall
        position={[0, 0, 5.5]}
        rotation={[0, Math.PI, 0]}
        width={10}
        height={7.2}
        panelColor="#E8DDC9"
        dadoColor="#3A281C"
      />

      {/* Monumental French Palace Entrance Doors (Carved Walnut & Gilt) */}
      <group position={[0, 0, 5.4]}>
        {/* Stone Doorcase Frame */}
        <mesh position={[0, 2.5, 0]}>
          <boxGeometry args={[3.6, 5.0, 0.18]} />
          <meshStandardMaterial color="#DFCDB3" roughness={0.35} />
        </mesh>
        {/* Door Panels (Antique Walnut) */}
        <mesh position={[-0.85, 2.3, 0.05]} castShadow>
          <boxGeometry args={[1.5, 4.4, 0.08]} />
          <meshStandardMaterial color="#361D10" roughness={0.4} />
        </mesh>
        <mesh position={[0.85, 2.3, 0.05]} castShadow>
          <boxGeometry args={[1.5, 4.4, 0.08]} />
          <meshStandardMaterial color="#361D10" roughness={0.4} />
        </mesh>
        {/* Gold Boiserie Moulding Trims on Doors */}
        {[-0.85, 0.85].map((dx, i) => (
          <group key={i} position={[dx, 2.3, 0.1]}>
            <mesh position={[0, 0.9, 0]}>
              <boxGeometry args={[1.2, 1.8, 0.02]} />
              <meshStandardMaterial color="#B28A4A" metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[0, -0.9, 0]}>
              <boxGeometry args={[1.2, 1.4, 0.02]} />
              <meshStandardMaterial color="#B28A4A" metalness={0.85} roughness={0.25} />
            </mesh>
          </group>
        ))}
        {/* Cast Brass Door Handles */}
        {[-0.15, 0.15].map((hx, i) => (
          <mesh key={i} position={[hx, 2.1, 0.14]}>
            <cylinderGeometry args={[0.025, 0.025, 0.4, 8]} />
            <meshStandardMaterial color="#C9A05A" metalness={0.92} roughness={0.2} />
          </mesh>
        ))}
        {/* Grand Inscription Pediment above Doors */}
        <group position={[0, 5.3, 0.12]}>
          <mesh>
            <boxGeometry args={[4.2, 0.7, 0.14]} />
            <meshStandardMaterial color="#241810" roughness={0.5} />
          </mesh>
          <Text
            position={[0, 0, 0.09]}
            fontSize={0.24}
            color="#C9A05A"
            anchorX="center"
            anchorY="middle"
            letterSpacing={0.14}
          >
            PALAIS DES ARTS ET DES SCIENCES
          </Text>
        </group>
      </group>

      {/* Vestibule Flanking Columns */}
      <CorinthianColumn position={[-3.8, 0, 3.0]} height={7.2} />
      <CorinthianColumn position={[3.8, 0, 3.0]} height={7.2} />

      {/* Vestibule Side Walls */}
      <BeauxArtsWall
        position={[-5.0, 0, 3.0]}
        rotation={[0, Math.PI / 2, 0]}
        width={6}
        height={7.2}
      />
      <BeauxArtsWall
        position={[5.0, 0, 3.0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={6}
        height={7.2}
      />

      {/* Vestibule Chandelier */}
      <PalaceChandelier position={[0, 5.4, 3.0]} lightIntensity={2.8} />

      {/* ─── 2. Grande Galerie (Central Palace Hall: z: 0 to -40, x: -8 to +8) ─── */}
      {/* Main Parquet Gallery Floor */}
      <mesh
        position={[0, 0, -20]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[16, 40]} />
        <meshStandardMaterial
          map={parquetTexture}
          roughness={0.32}
          metalness={0.08}
        />
      </mesh>

      {/* Ceremonial Burgundy Velvet Runner along Center Axis */}
      <mesh
        position={[0, 0.006, -18.5]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[2.5, 47]} />
        <meshStandardMaterial
          color="#581D27"
          roughness={0.92}
        />
      </mesh>
      {/* Double Gold-Braid Runner Borders */}
      {[-1.28, 1.28].map((rx, i) => (
        <group key={i}>
          <mesh
            position={[rx, 0.008, -18.5]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.07, 47]} />
            <meshStandardMaterial color="#C9A05A" metalness={0.85} roughness={0.25} />
          </mesh>
          <mesh
            position={[rx > 0 ? rx - 0.08 : rx + 0.08, 0.008, -18.5]}
            rotation={[-Math.PI / 2, 0, 0]}
          >
            <planeGeometry args={[0.02, 47]} />
            <meshStandardMaterial color="#8A6B32" metalness={0.8} roughness={0.3} />
          </mesh>
        </group>
      ))}

      {/* Grande Galerie Coffered Ceiling & Clerestory Skylights */}
      <CofferedVaultCeiling
        position={[0, 0, -20]}
        width={16}
        length={40}
        height={7.4}
        skylightZPositions={[-10, -30]}
      />

      {/* ─── Left Wall of Grande Galerie (x = -8.0) ─────────────────────────── */}
      {/* Section A: Entrance to West Wing Arch (z: 0 to -14) */}
      <BeauxArtsWall
        position={[-8.0, 0, -7.0]}
        rotation={[0, Math.PI / 2, 0]}
        width={14}
        height={7.4}
        panelColor="#E8DDC9"
        dadoColor="#38261A"
      />
      {/* Classical Pilasters on Left Wall */}
      <FlutedPilaster position={[-7.9, 0, -2.0]} rotation={[0, Math.PI / 2, 0]} height={7.4} />
      <FlutedPilaster position={[-7.9, 0, -12.0]} rotation={[0, Math.PI / 2, 0]} height={7.4} />

      {/* Grand Beaux-Arts Triumphal Archway to West Wing (z = -19) */}
      <TriumphalArch
        position={[-8.0, 0, -19.0]}
        rotation={[0, Math.PI / 2, 0]}
        openingWidth={5.4}
        openingHeight={5.4}
        totalWidth={10.0}
        depth={0.8}
        wallHeight={7.4}
        inscription="✦ AILE OUEST • INNOVATION & INTERFACES ✦"
        themeAccent="#C9A05A"
      />

      {/* Section B: West Wing Arch to Salle d'Honneur (z: -24 to -40) */}
      <BeauxArtsWall
        position={[-8.0, 0, -32.0]}
        rotation={[0, Math.PI / 2, 0]}
        width={16}
        height={7.4}
        panelColor="#E8DDC9"
        dadoColor="#38261A"
      />
      <FlutedPilaster position={[-7.9, 0, -26.0]} rotation={[0, Math.PI / 2, 0]} height={7.4} />
      <FlutedPilaster position={[-7.9, 0, -38.0]} rotation={[0, Math.PI / 2, 0]} height={7.4} />

      {/* ─── Right Wall of Grande Galerie (x = +8.0) ────────────────────────── */}
      {/* Section A: Entrance to East Wing Arch (z: 0 to -14) */}
      <BeauxArtsWall
        position={[8.0, 0, -7.0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={14}
        height={7.4}
        panelColor="#E8DDC9"
        dadoColor="#38261A"
      />
      <FlutedPilaster position={[7.9, 0, -2.0]} rotation={[0, -Math.PI / 2, 0]} height={7.4} />
      <FlutedPilaster position={[7.9, 0, -12.0]} rotation={[0, -Math.PI / 2, 0]} height={7.4} />

      {/* Grand Beaux-Arts Triumphal Archway to East Wing (z = -19) */}
      <TriumphalArch
        position={[8.0, 0, -19.0]}
        rotation={[0, -Math.PI / 2, 0]}
        openingWidth={5.4}
        openingHeight={5.4}
        totalWidth={10.0}
        depth={0.8}
        wallHeight={7.4}
        inscription="✦ AILE EST • ARCHITECTURE & SYSTÈMES ✦"
        themeAccent="#C9A05A"
      />

      {/* Section B: East Wing Arch to Salle d'Honneur (z: -24 to -40) */}
      <BeauxArtsWall
        position={[8.0, 0, -32.0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={16}
        height={7.4}
        panelColor="#E8DDC9"
        dadoColor="#38261A"
      />
      <FlutedPilaster position={[7.9, 0, -26.0]} rotation={[0, -Math.PI / 2, 0]} height={7.4} />
      <FlutedPilaster position={[7.9, 0, -38.0]} rotation={[0, -Math.PI / 2, 0]} height={7.4} />

      {/* ─── Grand Gallery Corinthian Columns Lining Both Flanks ───────────── */}
      {[-4, -12, -26, -34].map((cz, idx) => (
        <group key={idx}>
          <CorinthianColumn position={[-6.2, 0, cz]} height={7.4} />
          <CorinthianColumn position={[6.2, 0, cz]} height={7.4} />
        </group>
      ))}

      {/* Chandeliers hanging along the Grande Galerie */}
      {[-8, -20, -32].map((cz, idx) => (
        <PalaceChandelier key={idx} position={[0, 5.3, cz]} lightIntensity={3.2} />
      ))}

      {/* Classical Viewing Ottomans / Benches along flanks */}
      <BeauxArtsBench position={[-4.5, 0, -6]} rotation={[0, Math.PI / 2, 0]} />
      <BeauxArtsBench position={[4.5, 0, -6]} rotation={[0, -Math.PI / 2, 0]} />
      <BeauxArtsBench position={[-4.5, 0, -34]} rotation={[0, Math.PI / 2, 0]} />
      <BeauxArtsBench position={[4.5, 0, -34]} rotation={[0, -Math.PI / 2, 0]} />

      {/* ─── 3. East Gallery (Aile Est — Systems & Infrastructure) ─────────── */}
      {/* Floor (x: +8 to +24, z: -10 to -28) */}
      <mesh
        position={[16.0, 0, -19.0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[16, 18]} />
        <meshStandardMaterial
          map={parquetTexture}
          roughness={0.34}
          metalness={0.08}
        />
      </mesh>

      {/* Coffered Ceiling */}
      <CofferedVaultCeiling
        position={[16.0, 0, -19.0]}
        width={16}
        length={18}
        height={7.2}
      />

      {/* Chandelier in East Gallery */}
      <PalaceChandelier position={[16.0, 5.2, -19.0]} lightIntensity={3.0} />

      {/* East Gallery East Wall (x = +24.0) */}
      <BeauxArtsWall
        position={[24.0, 0, -19.0]}
        rotation={[0, -Math.PI / 2, 0]}
        width={18}
        height={7.2}
        panelColor="#E5DFD3"
        dadoColor="#233529" // Heritage Green wainscoting
      />
      {/* Pilasters on East Wall */}
      <FlutedPilaster position={[23.9, 0, -14.0]} rotation={[0, -Math.PI / 2, 0]} height={7.2} />
      <FlutedPilaster position={[23.9, 0, -24.0]} rotation={[0, -Math.PI / 2, 0]} height={7.2} />

      {/* East Gallery South Wall (z = -10.0, x: +8 to +24) */}
      <BeauxArtsWall
        position={[16.0, 0, -10.0]}
        rotation={[0, 0, 0]}
        width={16}
        height={7.2}
        panelColor="#E5DFD3"
        dadoColor="#233529"
      />
      <FlutedPilaster position={[12.0, 0, -9.9]} rotation={[0, 0, 0]} height={7.2} />
      <FlutedPilaster position={[20.0, 0, -9.9]} rotation={[0, 0, 0]} height={7.2} />

      {/* East Gallery North Wall (z = -28.0, x: +8 to +24) */}
      <BeauxArtsWall
        position={[16.0, 0, -28.0]}
        rotation={[0, Math.PI, 0]}
        width={16}
        height={7.2}
        panelColor="#E5DFD3"
        dadoColor="#233529"
      />
      <FlutedPilaster position={[12.0, 0, -27.9]} rotation={[0, Math.PI, 0]} height={7.2} />
      <FlutedPilaster position={[20.0, 0, -27.9]} rotation={[0, Math.PI, 0]} height={7.2} />

      {/* Decorative Column pair in East Gallery */}
      <CorinthianColumn position={[21.0, 0, -14.0]} height={7.2} />
      <CorinthianColumn position={[21.0, 0, -24.0]} height={7.2} />

      {/* Central Viewing Ottoman in East Gallery */}
      <BeauxArtsBench position={[16.0, 0, -19.0]} rotation={[0, Math.PI / 2, 0]} />

      {/* ─── 4. West Gallery (Aile Ouest — Innovation & Creative Tech) ─────── */}
      {/* Floor (x: -8 to -24, z: -10 to -28) */}
      <mesh
        position={[-16.0, 0, -19.0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[16, 18]} />
        <meshStandardMaterial
          map={parquetTexture}
          roughness={0.34}
          metalness={0.08}
        />
      </mesh>

      {/* Coffered Ceiling */}
      <CofferedVaultCeiling
        position={[-16.0, 0, -19.0]}
        width={16}
        length={18}
        height={7.2}
      />

      {/* Chandelier in West Gallery */}
      <PalaceChandelier position={[-16.0, 5.2, -19.0]} lightIntensity={3.0} />

      {/* West Gallery West Wall (x = -24.0) */}
      <BeauxArtsWall
        position={[-24.0, 0, -19.0]}
        rotation={[0, Math.PI / 2, 0]}
        width={18}
        height={7.2}
        panelColor="#E8DDC9"
        dadoColor="#4A1E24" // Royal Burgundy wainscoting
      />
      <FlutedPilaster position={[-23.9, 0, -14.0]} rotation={[0, Math.PI / 2, 0]} height={7.2} />
      <FlutedPilaster position={[-23.9, 0, -24.0]} rotation={[0, Math.PI / 2, 0]} height={7.2} />

      {/* West Gallery South Wall (z = -10.0, x: -8 to -24) */}
      <BeauxArtsWall
        position={[-16.0, 0, -10.0]}
        rotation={[0, 0, 0]}
        width={16}
        height={7.2}
        panelColor="#E8DDC9"
        dadoColor="#4A1E24"
      />
      <FlutedPilaster position={[-12.0, 0, -9.9]} rotation={[0, 0, 0]} height={7.2} />
      <FlutedPilaster position={[-20.0, 0, -9.9]} rotation={[0, 0, 0]} height={7.2} />

      {/* West Gallery North Wall (z = -28.0, x: -8 to -24) */}
      <BeauxArtsWall
        position={[-16.0, 0, -28.0]}
        rotation={[0, Math.PI, 0]}
        width={16}
        height={7.2}
        panelColor="#E8DDC9"
        dadoColor="#4A1E24"
      />
      <FlutedPilaster position={[-12.0, 0, -27.9]} rotation={[0, Math.PI, 0]} height={7.2} />
      <FlutedPilaster position={[-20.0, 0, -27.9]} rotation={[0, Math.PI, 0]} height={7.2} />

      {/* Decorative Column pair in West Gallery */}
      <CorinthianColumn position={[-21.0, 0, -14.0]} height={7.2} />
      <CorinthianColumn position={[-21.0, 0, -24.0]} height={7.2} />

      {/* Central Viewing Ottoman in West Gallery */}
      <BeauxArtsBench position={[-16.0, 0, -19.0]} rotation={[0, Math.PI / 2, 0]} />

      {/* ─── 5. North Salle d'Honneur (Rotonde des Chefs-d'Œuvre: z: -40 to -62) ─ */}
      {/* Grand Archway Portal Entering the Salle d'Honneur (z = -40) */}
      <TriumphalArch
        position={[0, 0, -40.0]}
        openingWidth={7.6}
        openingHeight={5.8}
        totalWidth={16.0}
        depth={0.9}
        wallHeight={7.4}
        inscription="✦ SALLE D'HONNEUR • ROTONDE DES CHEFS-D'ŒUVRE ✦"
        themeAccent="#C9A05A"
      />

      {/* Salle d'Honneur Rotunda Floor (z: -40 to -62, x: -12 to +12) */}
      <mesh
        position={[0, 0, -51.0]}
        rotation={[-Math.PI / 2, 0, 0]}
        receiveShadow
      >
        <planeGeometry args={[24, 22]} />
        <meshStandardMaterial
          map={parquetTexture}
          roughness={0.3}
          metalness={0.08}
        />
      </mesh>

      {/* High Coffered Vault Ceiling of Salle d'Honneur */}
      <CofferedVaultCeiling
        position={[0, 0, -51.0]}
        width={24}
        length={22}
        height={8.2}
        skylightZPositions={[-53]}
      />

      {/* Grand Radiant Chandelier in Rotunda Center */}
      <PalaceChandelier position={[0, 6.0, -53.0]} lightIntensity={4.2} />

      {/* Left Wall of Salle d'Honneur (x = -12.0) */}
      <BeauxArtsWall
        position={[-12.0, 0, -51.0]}
        rotation={[0, Math.PI / 2, 0]}
        width={22}
        height={8.2}
        panelColor="#E8DDC9"
        dadoColor="#38261A"
      />
      <CorinthianColumn position={[-10.2, 0, -45.0]} height={8.2} />
      <CorinthianColumn position={[-10.2, 0, -57.0]} height={8.2} />

      {/* Right Wall of Salle d'Honneur (x = +12.0) — with Framed Archway to Curator Study */}
      <TriumphalArch
        position={[12.0, 0, -54.0]}
        rotation={[0, -Math.PI / 2, 0]}
        openingWidth={4.8}
        openingHeight={5.2}
        totalWidth={16.0}
        depth={0.8}
        wallHeight={8.2}
        inscription="STUDIO DEL CURATORE • CURATOR'S STUDY →"
        themeAccent="#C9A05A"
      />

      {/* Back Wall of Salle d'Honneur (z = -61.0, width 24) */}
      <BeauxArtsWall
        position={[0, 0, -61.0]}
        width={24}
        height={8.2}
        panelColor="#E8DDC9"
        dadoColor="#38261A"
      />
      {/* Symmetrical Fluted Columns Framing the Centerpiece on Back Wall */}
      <CorinthianColumn position={[-3.6, 0, -60.0]} height={8.2} />
      <CorinthianColumn position={[3.6, 0, -60.0]} height={8.2} />

      {/* Centerpiece Rotunda Marble Rostrum / Pedestal for Featured Project at [0, 0, -53] */}
      <group position={[0, 0, -53.0]}>
        {/* Tier 1: Circular White Carrara Marble Plinth */}
        <mesh position={[0, 0.16, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.5, 2.7, 0.32, 36]} />
          <meshStandardMaterial color="#EAE2D5" roughness={0.3} metalness={0.05} />
        </mesh>
        {/* Tier 2: Antique Gilt Bronze Ring */}
        <mesh position={[0, 0.36, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.2, 2.4, 0.08, 36]} />
          <meshStandardMaterial color="#C9A05A" metalness={0.88} roughness={0.24} />
        </mesh>
        {/* Tier 3: Inner Inlaid Marble Platform */}
        <mesh position={[0, 0.44, 0]} castShadow receiveShadow>
          <cylinderGeometry args={[2.0, 2.1, 0.08, 36]} />
          <meshStandardMaterial color="#361F15" roughness={0.35} />
        </mesh>

        {/* Dramatic Ceiling Celestial Spotlight focusing onto Centerpiece */}
        <spotLight
          position={[0, 7.8, 0]}
          target-position={[0, 1.2, 0]}
          color="#FFF5E0"
          intensity={5.8}
          angle={0.45}
          penumbra={0.65}
          distance={14}
          castShadow
        />
      </group>

      {/* ─── 6. Curator's Cabinet / Studio del Curatore (x: 12 to 24, z: -48 to -62) ─ */}
      <group position={[18.0, 0, -55.0]}>
        {/* Study Floor (Deep Antique Walnut Parquet) */}
        <mesh
          position={[0, 0, 0]}
          rotation={[-Math.PI / 2, 0, 0]}
          receiveShadow
        >
          <planeGeometry args={[12, 14]} />
          <meshStandardMaterial
            color="#321D12"
            roughness={0.38}
            metalness={0.06}
          />
        </mesh>

        {/* Study Ceiling */}
        <mesh position={[0, 7.2, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[12, 14]} />
          <meshStandardMaterial color="#2B1A12" roughness={0.7} />
        </mesh>

        {/* Study Chandelier */}
        <PalaceChandelier position={[0, 5.2, 0]} lightIntensity={2.5} />

        {/* North Wall of Study (z = -6.0 -> global z = -61.0) */}
        <BeauxArtsWall
          position={[0, 0, -6.0]}
          width={12}
          height={7.2}
          panelColor="#2C1B10"
          dadoColor="#1A0F08"
        />

        {/* East Wall of Study (x = +6.0 -> global x = +24.0) */}
        <BeauxArtsWall
          position={[6.0, 0, 0]}
          rotation={[0, -Math.PI / 2, 0]}
          width={14}
          height={7.2}
          panelColor="#2C1B10"
          dadoColor="#1A0F08"
        />

        {/* South Wall of Study (z = +6.0 -> global z = -49.0) */}
        <BeauxArtsWall
          position={[0, 0, 6.0]}
          rotation={[0, Math.PI, 0]}
          width={12}
          height={7.2}
          panelColor="#2C1B10"
          dadoColor="#1A0F08"
        />

        {/* Curator's Grand Mahogany Partner Desk at [0, 0, 0] */}
        <group position={[0, 0, 0]}>
          {/* Desk Top */}
          <mesh position={[0, 0.85, 0]} castShadow receiveShadow>
            <boxGeometry args={[2.5, 0.1, 1.3]} />
            <meshStandardMaterial color="#361D10" roughness={0.35} />
          </mesh>
          {/* Inlaid Leather Blotter */}
          <mesh position={[0, 0.905, 0]}>
            <boxGeometry args={[1.5, 0.015, 0.9]} />
            <meshStandardMaterial color="#1E2E20" roughness={0.7} />
          </mesh>
          {/* Desk Pedestals */}
          {[-0.85, 0.85].map((dx, i) => (
            <mesh key={i} position={[dx, 0.4, 0]} castShadow receiveShadow>
              <boxGeometry args={[0.65, 0.8, 1.2]} />
              <meshStandardMaterial color="#2B150A" roughness={0.45} />
            </mesh>
          ))}
          {/* Brass Drawer Knobs */}
          {[-0.85, 0.85].map((dx, i) => (
            <group key={i}>
              {[0.25, 0.45, 0.65].map((dy, j) => (
                <mesh key={j} position={[dx, dy, 0.62]}>
                  <sphereGeometry args={[0.025, 8, 8]} />
                  <meshStandardMaterial color="#C9A05A" metalness={0.9} roughness={0.2} />
                </mesh>
              ))}
            </group>
          ))}

          {/* Green Banker's Desk Lamp with glowing emerald shade */}
          <group position={[-0.75, 0.95, 0.25]}>
            <mesh position={[0, 0.02, 0]}>
              <cylinderGeometry args={[0.09, 0.09, 0.04, 16]} />
              <meshStandardMaterial color="#C9A05A" metalness={0.92} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.22, 0]}>
              <cylinderGeometry args={[0.02, 0.02, 0.4, 8]} />
              <meshStandardMaterial color="#C9A05A" metalness={0.92} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.42, 0]}>
              <cylinderGeometry args={[0.09, 0.13, 0.15, 16]} />
              <meshStandardMaterial color="#194D2B" roughness={0.3} />
            </mesh>
            <pointLight position={[0, 0.38, 0]} color="#D4F0CE" intensity={2.2} distance={6} />
          </group>

          {/* Curator Dossier Portfolio On Desk */}
          <group position={[0.25, 0.92, 0]} rotation={[0, -0.12, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.48, 0.04, 0.38]} />
              <meshStandardMaterial color="#5C2518" roughness={0.6} />
            </mesh>
            <Text
              position={[0, 0.025, 0]}
              rotation={[-Math.PI / 2, 0, 0]}
              fontSize={0.038}
              color="#C9A05A"
              anchorX="center"
              anchorY="middle"
              letterSpacing={0.08}
            >
              TEJAS HALVANKAR • CURATOR DOSSIER
            </Text>
          </group>

          {/* Antique Brass Celestial Globe on Desk */}
          <group position={[0.8, 0.95, -0.3]}>
            <mesh position={[0, 0.03, 0]}>
              <cylinderGeometry args={[0.08, 0.08, 0.06, 12]} />
              <meshStandardMaterial color="#B28A4A" metalness={0.9} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[0.4, 0, 0]}>
              <sphereGeometry args={[0.12, 16, 16]} />
              <meshStandardMaterial color="#2B3E52" roughness={0.5} />
            </mesh>
            <mesh position={[0, 0.2, 0]} rotation={[0.4, 0, 0]}>
              <torusGeometry args={[0.15, 0.015, 8, 24]} />
              <meshStandardMaterial color="#C9A05A" metalness={0.9} roughness={0.2} />
            </mesh>
          </group>
        </group>

        {/* High Classical Bookcases along North Wall */}
        <group position={[0, 0, -5.2]}>
          <mesh position={[0, 3.2, 0]} castShadow receiveShadow>
            <boxGeometry args={[8.5, 6.4, 0.7]} />
            <meshStandardMaterial color="#221108" roughness={0.55} />
          </mesh>
          {/* Book rows */}
          {[1.2, 2.2, 3.2, 4.2, 5.2].map((by, i) => (
            <mesh key={i} position={[0, by, 0.12]}>
              <boxGeometry args={[8.2, 0.7, 0.45]} />
              <meshStandardMaterial
                color={i % 3 === 0 ? "#4A2218" : i % 3 === 1 ? "#203625" : "#1E2B3E"}
                roughness={0.8}
              />
            </mesh>
          ))}
        </group>
      </group>
    </group>
  );
}

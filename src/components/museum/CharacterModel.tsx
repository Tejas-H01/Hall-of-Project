"use client";

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface CharacterModelProps {
  type: "male" | "female";
  isMoving: boolean;
}

export function CharacterModel({ type, isMoving }: CharacterModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const torsoRef = useRef<THREE.Group>(null);
  const bookRef = useRef<THREE.Group>(null);

  // Palettes for character attire
  const coatColor = type === "male" ? "#2C3437" : "#3D2B3D";
  const lapelColor = type === "male" ? "#1A2022" : "#261A26";
  const pantsColor = type === "male" ? "#1E2224" : "#1A171D";
  const shirtColor = "#E8DDC9";
  const skinColor = "#D7A780";
  const hairColor = type === "male" ? "#2B1D14" : "#4A2E1B";
  const goldAccent = "#B28A4A";

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (isMoving) {
      // Walking gait
      const walkSpeed = 9;
      const legAngle = Math.sin(time * walkSpeed) * 0.55;
      const armAngle = Math.cos(time * walkSpeed) * 0.45;

      if (leftLegRef.current) leftLegRef.current.rotation.x = legAngle;
      if (rightLegRef.current) rightLegRef.current.rotation.x = -legAngle;
      if (leftArmRef.current) leftArmRef.current.rotation.x = -armAngle;
      if (rightArmRef.current) rightArmRef.current.rotation.x = armAngle * 0.4; // subtle holding notebook

      // Torso vertical bounce & subtle tilt
      if (torsoRef.current) {
        torsoRef.current.position.y = 0.95 + Math.abs(Math.sin(time * walkSpeed * 2)) * 0.05;
        torsoRef.current.rotation.z = Math.sin(time * walkSpeed) * 0.03;
      }
    } else {
      // Idle breathing
      const idleSpeed = 2.2;
      const breath = Math.sin(time * idleSpeed) * 0.015;

      if (leftLegRef.current) leftLegRef.current.rotation.x = 0;
      if (rightLegRef.current) rightLegRef.current.rotation.x = 0;
      if (leftArmRef.current) leftArmRef.current.rotation.x = 0;
      if (rightArmRef.current) rightArmRef.current.rotation.x = 0;

      if (torsoRef.current) {
        torsoRef.current.position.y = 0.95 + breath;
        torsoRef.current.rotation.z = 0;
      }
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} castShadow>
      {/* Torso & Upper Body */}
      <group ref={torsoRef} position={[0, 0.95, 0]}>
        {/* Main Coat / Overcoat */}
        <mesh position={[0, 0.25, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.48, 0.6, 0.28]} />
          <meshStandardMaterial color={coatColor} roughness={0.65} />
        </mesh>

        {/* Coat tails / Flared lower jacket */}
        <mesh position={[0, -0.15, 0]} castShadow>
          <cylinderGeometry args={[0.25, 0.32, 0.4, 8]} />
          <meshStandardMaterial color={coatColor} roughness={0.7} />
        </mesh>

        {/* Shirt Collar / Cravat */}
        <mesh position={[0, 0.48, 0.1]} castShadow>
          <boxGeometry args={[0.18, 0.14, 0.12]} />
          <meshStandardMaterial color={shirtColor} roughness={0.5} />
        </mesh>

        {/* Brass / Gold Coat Buttons */}
        {[-0.05, 0.1, 0.25].map((y, idx) => (
          <mesh key={idx} position={[0.08, y, 0.145]}>
            <sphereGeometry args={[0.02, 8, 8]} />
            <meshStandardMaterial color={goldAccent} metalness={0.8} roughness={0.2} />
          </mesh>
        ))}

        {/* Neck */}
        <mesh position={[0, 0.58, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.1, 0.14, 8]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>

        {/* Head */}
        <mesh position={[0, 0.76, 0]} castShadow>
          <boxGeometry args={[0.28, 0.3, 0.26]} />
          <meshStandardMaterial color={skinColor} roughness={0.6} />
        </mesh>

        {/* Hair / Headwear */}
        {type === "male" ? (
          // Fedora / Classic Curator Hat
          <group position={[0, 0.92, 0]}>
            {/* Brim */}
            <mesh position={[0, -0.04, 0]} castShadow>
              <cylinderGeometry args={[0.26, 0.26, 0.03, 16]} />
              <meshStandardMaterial color={lapelColor} roughness={0.8} />
            </mesh>
            {/* Crown */}
            <mesh position={[0, 0.08, 0]} castShadow>
              <cylinderGeometry args={[0.17, 0.19, 0.22, 16]} />
              <meshStandardMaterial color={lapelColor} roughness={0.8} />
            </mesh>
            {/* Hat ribbon */}
            <mesh position={[0, 0.01, 0]}>
              <cylinderGeometry args={[0.192, 0.192, 0.04, 16]} />
              <meshStandardMaterial color={goldAccent} metalness={0.7} roughness={0.3} />
            </mesh>
          </group>
        ) : (
          // Elegant Coiffed Hair with Beret
          <group position={[0, 0.88, 0]}>
            {/* Hair base */}
            <mesh position={[0, -0.04, -0.02]} castShadow>
              <boxGeometry args={[0.3, 0.26, 0.28]} />
              <meshStandardMaterial color={hairColor} roughness={0.7} />
            </mesh>
            {/* Beret */}
            <mesh position={[0.02, 0.11, 0]} rotation={[0.1, 0, -0.15]} castShadow>
              <cylinderGeometry args={[0.24, 0.18, 0.08, 16]} />
              <meshStandardMaterial color={lapelColor} roughness={0.8} />
            </mesh>
          </group>
        )}

        {/* Left Arm */}
        <group ref={leftArmRef} position={[-0.3, 0.42, 0]}>
          {/* Shoulder */}
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.065, 0.46, 8]} />
            <meshStandardMaterial color={coatColor} roughness={0.7} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.48, 0]} castShadow>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color={skinColor} roughness={0.6} />
          </mesh>
        </group>

        {/* Right Arm (Holding Leatherbound Portfolio / Notebook) */}
        <group ref={rightArmRef} position={[0.3, 0.42, 0]}>
          {/* Shoulder */}
          <mesh position={[0, -0.22, 0]} castShadow>
            <cylinderGeometry args={[0.07, 0.065, 0.46, 8]} />
            <meshStandardMaterial color={coatColor} roughness={0.7} />
          </mesh>
          {/* Hand */}
          <mesh position={[0, -0.48, 0]} castShadow>
            <sphereGeometry args={[0.06, 8, 8]} />
            <meshStandardMaterial color={skinColor} roughness={0.6} />
          </mesh>
          {/* Leatherbound Journal / Catalog in hand */}
          <group ref={bookRef} position={[0.02, -0.46, 0.12]} rotation={[0.3, 0.2, -0.1]}>
            <mesh castShadow>
              <boxGeometry args={[0.18, 0.24, 0.05]} />
              <meshStandardMaterial color="#5C2C1D" roughness={0.5} />
            </mesh>
            {/* Gold Page edges */}
            <mesh position={[0.07, 0, 0]}>
              <boxGeometry args={[0.02, 0.22, 0.04]} />
              <meshStandardMaterial color={goldAccent} metalness={0.7} roughness={0.3} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Left Leg */}
      <group ref={leftLegRef} position={[-0.14, 0.65, 0]}>
        {/* Trousers */}
        <mesh position={[0, -0.28, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.075, 0.58, 8]} />
          <meshStandardMaterial color={pantsColor} roughness={0.8} />
        </mesh>
        {/* Leather Shoe */}
        <mesh position={[0, -0.6, 0.04]} castShadow>
          <boxGeometry args={[0.12, 0.09, 0.22]} />
          <meshStandardMaterial color="#140D0A" roughness={0.4} />
        </mesh>
      </group>

      {/* Right Leg */}
      <group ref={rightLegRef} position={[0.14, 0.65, 0]}>
        {/* Trousers */}
        <mesh position={[0, -0.28, 0]} castShadow>
          <cylinderGeometry args={[0.09, 0.075, 0.58, 8]} />
          <meshStandardMaterial color={pantsColor} roughness={0.8} />
        </mesh>
        {/* Leather Shoe */}
        <mesh position={[0, -0.6, 0.04]} castShadow>
          <boxGeometry args={[0.12, 0.09, 0.22]} />
          <meshStandardMaterial color="#140D0A" roughness={0.4} />
        </mesh>
      </group>
    </group>
  );
}

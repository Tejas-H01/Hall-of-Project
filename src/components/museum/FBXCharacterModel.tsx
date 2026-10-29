"use client";

import { useEffect, useState, useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { FBXLoader } from "three/examples/jsm/loaders/FBXLoader.js";
import { type CharacterConfig } from "@/config/characters";

// Global cache for parsed FBX objects to prevent refetching/reparsing large files
const fbxCache = new Map<string, THREE.Group>();
const pendingPromises = new Map<string, Promise<THREE.Group>>();

export function loadCachedFBX(url: string): Promise<THREE.Group> {
  const cached = fbxCache.get(url);
  if (cached) {
    return Promise.resolve(cached);
  }

  const pending = pendingPromises.get(url);
  if (pending) {
    return pending;
  }

  const promise = new Promise<THREE.Group>((resolve, reject) => {
    const loader = new FBXLoader();
    loader.load(
      url,
      (obj) => {
        fbxCache.set(url, obj);
        pendingPromises.delete(url);
        resolve(obj);
      },
      undefined,
      (err) => {
        pendingPromises.delete(url);
        reject(err);
      }
    );
  });

  pendingPromises.set(url, promise);
  return promise;
}

interface FBXCharacterModelProps {
  config: CharacterConfig;
  isMoving?: boolean;
  autoRotate?: boolean;
  rotationSpeed?: number;
}

export function FBXCharacterModel({
  config,
  isMoving = false,
  autoRotate = false,
  rotationSpeed = 0.8,
}: FBXCharacterModelProps) {
  const groupRef = useRef<THREE.Group>(null);
  const [modelClone, setModelClone] = useState<THREE.Group | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isCancelled = false;

    loadCachedFBX(config.assetPath)
      .then((original) => {
        if (isCancelled) return;

        // Clone the original object for this instance
        const clone = original.clone(true);

        // Configure meshes, visibility, materials, and shadows
        clone.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            // Check hidden mesh names (e.g. alternative hairstyles/outfits)
            if (config.hiddenMeshNames && config.hiddenMeshNames.includes(mesh.name)) {
              mesh.visible = false;
              return;
            }

            // Material styling: check if this mesh has a custom museum palette override
            const override = config.meshColorOverrides?.[mesh.name];
            if (override) {
              const prevMat = Array.isArray(mesh.material)
                ? mesh.material[0]
                : mesh.material;
              const hasMap = (prevMat as THREE.MeshStandardMaterial)?.map;

              mesh.material = new THREE.MeshStandardMaterial({
                color: new THREE.Color(override.color),
                roughness: override.roughness ?? 0.6,
                metalness: override.metalness ?? 0.1,
                map: hasMap || null,
              });
            } else {
              // Ensure existing material has appropriate roughness
              const mats = Array.isArray(mesh.material)
                ? mesh.material
                : [mesh.material];
              mats.forEach((m) => {
                if (m && "roughness" in m) {
                  (m as THREE.MeshStandardMaterial).roughness = THREE.MathUtils.clamp(
                    (m as THREE.MeshStandardMaterial).roughness ?? 0.6,
                    0.4,
                    0.8
                  );
                }
              });
            }
          }
        });

        // Apply scale & orientation
        clone.scale.setScalar(config.scale);
        clone.position.set(0, config.yOffset, 0);
        if (config.rotationY) {
          clone.rotation.y = config.rotationY;
        }

        setModelClone(clone);
      })
      .catch((err) => {
        console.error(`Failed to load FBX model for ${config.name}:`, err);
        if (!isCancelled) setHasError(true);
      });

    return () => {
      isCancelled = true;
    };
  }, [config]);

  // Cleanup cloned model on unmount
  useEffect(() => {
    return () => {
      if (modelClone) {
        modelClone.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.geometry?.dispose();
            if (Array.isArray(mesh.material)) {
              mesh.material.forEach((m) => m.dispose());
            } else if (mesh.material) {
              mesh.material.dispose();
            }
          }
        });
      }
    };
  }, [modelClone]);

  // Frame animations (turntable in preview, or walking bobbing/sway in museum)
  useFrame((state, delta) => {
    if (!groupRef.current) return;
    const time = state.clock.getElapsedTime();

    if (autoRotate) {
      groupRef.current.rotation.y += delta * rotationSpeed;
    }

    if (isMoving) {
      // Natural step bounce & sway kinematics during walking
      const walkGait = 9.0;
      const verticalBounce = Math.abs(Math.sin(time * walkGait)) * 0.05;
      const lateralSway = Math.sin(time * walkGait * 0.5) * 0.025;
      const forwardLean = 0.035;

      groupRef.current.position.y = verticalBounce;
      groupRef.current.rotation.z = lateralSway;
      groupRef.current.rotation.x = forwardLean;
    } else if (!autoRotate) {
      // Gentle idle breathing
      const idleBreathing = Math.sin(time * 2.2) * 0.01;
      groupRef.current.position.y = idleBreathing;
      groupRef.current.rotation.z = 0;
      groupRef.current.rotation.x = 0;
    }
  });

  if (hasError) {
    // Elegant fallback indicator in 3D
    return (
      <group>
        <mesh position={[0, 0.9, 0]}>
          <boxGeometry args={[0.4, 1.6, 0.4]} />
          <meshStandardMaterial color="#8A6B32" roughness={0.7} />
        </mesh>
      </group>
    );
  }

  if (!modelClone) {
    return null;
  }

  return (
    <group ref={groupRef}>
      <primitive object={modelClone} />
    </group>
  );
}

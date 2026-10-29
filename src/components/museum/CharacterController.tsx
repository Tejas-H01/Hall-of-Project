"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";
import { CharacterModel } from "./CharacterModel";
import { FBXCharacterModel } from "./FBXCharacterModel";
import { museumAudio } from "./AudioController";
import { type CharacterConfig, getCharacterById, CHARACTERS } from "@/config/characters";

interface CharacterControllerProps {
  characterType?: "male" | "female";
  characterConfig?: CharacterConfig;
  characterId?: string;
  onPositionUpdate: (position: [number, number, number], rotationY: number) => void;
  onInteract: () => void;
  isInspecting: boolean;
}

// Gallery boundary and obstacle collision checkers for Beaux-Arts Palace
function checkCollision(x: number, z: number): { x: number; z: number } {
  let newX = x;
  let newZ = z;

  // Global outer clamping to prevent any unexpected slips
  if (newZ > 4.8) newZ = 4.8;
  if (newZ < -60.0) newZ = -60.0;
  if (newX < -23.0) newX = -23.0;
  if (newX > 23.0) newX = 23.0;

  // 1. Entrance Vestibule (z: +4.8 to 0.0)
  if (newZ > 0) {
    if (newX < -4.2) newX = -4.2;
    if (newX > 4.2) newX = 4.2;
  }
  // 2. Grande Galerie & East/West Wings (z: 0.0 to -40.0)
  else if (newZ <= 0 && newZ > -40.0) {
    const inArchOpening = newZ <= -14.5 && newZ >= -23.5;

    // Inside West Wing territory (x < -7.2)
    if (newX < -7.2) {
      if (newZ > -10.8) newZ = -10.8;
      if (newZ < -27.0) newZ = -27.0;
      if (newX < -23.0) newX = -23.0;
    }
    // Inside East Wing territory (x > 7.2)
    else if (newX > 7.2) {
      if (newZ > -10.8) newZ = -10.8;
      if (newZ < -27.0) newZ = -27.0;
      if (newX > 23.0) newX = 23.0;
    }
    // Inside Main Gallery corridor (-7.2 <= x <= 7.2)
    else {
      // Block stepping through solid gallery walls where there is no arch
      if (!inArchOpening) {
        if (newX < -7.2) newX = -7.2;
        if (newX > 7.2) newX = 7.2;
      }
    }
  }
  // 3. Salle d'Honneur & Curator Study (z: -40.0 to -60.0)
  else if (newZ <= -40.0) {
    const inStudyOpening = newZ <= -50.5 && newZ >= -57.5;

    // Inside Curator Study territory (x > 11.2)
    if (newX > 11.2) {
      if (newZ > -50.0) newZ = -50.0;
      if (newZ < -60.0) newZ = -60.0;
      if (newX > 23.0) newX = 23.0;
    }
    // Inside Salle d'Honneur (-11.2 <= x <= 11.2)
    else {
      if (newX < -11.2) newX = -11.2;
      if (newX > 11.2 && !inStudyOpening) newX = 11.2;
    }
  }

  // 4. Center Featured Pedestal in Salle d'Honneur (x: 0, z: -53)
  const distToPedestal = Math.hypot(newX - 0, newZ - (-53));
  if (distToPedestal < 2.3) {
    const angle = Math.atan2(newZ - (-53), newX - 0);
    newX = Math.cos(angle) * 2.3;
    newZ = -53 + Math.sin(angle) * 2.3;
  }

  // 5. Curator Desk collision (x: 18, z: -55)
  const distToDesk = Math.hypot(newX - 18, newZ - (-55));
  if (distToDesk < 1.7) {
    const angle = Math.atan2(newZ - (-55), newX - 18);
    newX = 18 + Math.cos(angle) * 1.7;
    newZ = -55 + Math.sin(angle) * 1.7;
  }

  // 6. Classical Columns & Pillars (radial collision)
  const columns: [number, number][] = [
    // Vestibule
    [-3.8, 3.0], [3.8, 3.0],
    // Grande Galerie
    [-6.2, -4], [6.2, -4],
    [-6.2, -12], [6.2, -12],
    [-6.2, -26], [6.2, -26],
    [-6.2, -34], [6.2, -34],
    // East Wing
    [21.0, -14.0], [21.0, -24.0],
    // West Wing
    [-21.0, -14.0], [-21.0, -24.0],
    // Salle d'Honneur
    [-10.2, -45.0], [-10.2, -57.0],
    [-3.6, -60.0], [3.6, -60.0],
  ];

  for (const [cX, cZ] of columns) {
    const dist = Math.hypot(newX - cX, newZ - cZ);
    if (dist < 0.65) {
      const angle = Math.atan2(newZ - cZ, newX - cX);
      newX = cX + Math.cos(angle) * 0.65;
      newZ = cZ + Math.sin(angle) * 0.65;
    }
  }

  // 7. Viewing Benches (box collision) along flanks and wings
  const benches: [number, number, number, number][] = [
    [-4.5, -6, 0.55, 1.25],
    [4.5, -6, 0.55, 1.25],
    [-4.5, -34, 0.55, 1.25],
    [4.5, -34, 0.55, 1.25],
    [16, -19, 0.55, 1.25],
    [-16, -19, 0.55, 1.25],
  ];

  for (const [bX, bZ, hw, hh] of benches) {
    if (
      newX >= bX - hw &&
      newX <= bX + hw &&
      newZ >= bZ - hh &&
      newZ <= bZ + hh
    ) {
      const dx1 = Math.abs(newX - (bX - hw));
      const dx2 = Math.abs(newX - (bX + hw));
      const dz1 = Math.abs(newZ - (bZ - hh));
      const dz2 = Math.abs(newZ - (bZ + hh));
      const minD = Math.min(dx1, dx2, dz1, dz2);
      if (minD === dx1) newX = bX - hw;
      else if (minD === dx2) newX = bX + hw;
      else if (minD === dz1) newZ = bZ - hh;
      else newZ = bZ + hh;
    }
  }

  return { x: newX, z: newZ };
}

export function CharacterController({
  characterType,
  characterConfig,
  characterId,
  onPositionUpdate,
  onInteract,
  isInspecting,
}: CharacterControllerProps) {
  const resolvedConfig: CharacterConfig =
    characterConfig ??
    (characterId ? getCharacterById(characterId) : null) ??
    (characterType === "female" ? CHARACTERS[3] : CHARACTERS[0]);

  const { camera } = useThree();

  const characterGroupRef = useRef<THREE.Group>(null);
  const positionRef = useRef<THREE.Vector3>(new THREE.Vector3(0, 0, 2.5)); // starts at entrance vestibule
  const targetRotationRef = useRef<number>(Math.PI); // facing into museum (-Z)
  const currentRotationRef = useRef<number>(Math.PI);
  const [isMoving, setIsMoving] = useState(false);

  // Input states
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const mouseLookOffset = useRef<{ yaw: number; pitch: number }>({ yaw: 0, pitch: 0.15 });
  const isDraggingMouse = useRef(false);
  const lastMousePos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = true;

      if (e.key.toLowerCase() === "e" && !isInspecting) {
        onInteract();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    const handleMouseDown = (e: MouseEvent) => {
      if (e.button === 0 || e.button === 2) {
        // Left or right click drag to look around
        isDraggingMouse.current = true;
        lastMousePos.current = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDraggingMouse.current || isInspecting) return;
      const dx = e.clientX - lastMousePos.current.x;
      const dy = e.clientY - lastMousePos.current.y;
      lastMousePos.current = { x: e.clientX, y: e.clientY };

      mouseLookOffset.current.yaw -= dx * 0.003;
      mouseLookOffset.current.pitch = THREE.MathUtils.clamp(
        mouseLookOffset.current.pitch + dy * 0.002,
        -0.3,
        0.5
      );
    };

    const handleMouseUp = () => {
      isDraggingMouse.current = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    window.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
    };
  }, [onInteract, isInspecting]);

  // Frame update
  useFrame((state, delta) => {
    if (isInspecting) {
      // Freeze movement when viewing modal
      if (isMoving) setIsMoving(false);
      return;
    }

    const keys = keysPressed.current;
    let moveX = 0;
    let moveZ = 0;

    // Standard WASD + Arrow keys
    if (keys["w"] || keys["arrowup"]) moveZ -= 1;
    if (keys["s"] || keys["arrowdown"]) moveZ += 1;
    if (keys["a"] || keys["arrowleft"]) moveX -= 1;
    if (keys["d"] || keys["arrowright"]) moveX += 1;

    const currentlyMoving = moveX !== 0 || moveZ !== 0;
    if (currentlyMoving !== isMoving) {
      setIsMoving(currentlyMoving);
    }

    if (currentlyMoving) {
      // Normalize input vector
      const len = Math.hypot(moveX, moveZ);
      moveX /= len;
      moveZ /= len;

      const isSprint = keys["shift"];
      const speed = isSprint ? 6.5 : 4.2;

      // Move relative to current camera yaw angle
      const forward = new THREE.Vector3(0, 0, -1).applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        mouseLookOffset.current.yaw
      );
      const right = new THREE.Vector3(1, 0, 0).applyAxisAngle(
        new THREE.Vector3(0, 1, 0),
        mouseLookOffset.current.yaw
      );

      const moveDirection = new THREE.Vector3()
        .addScaledVector(forward, -moveZ)
        .addScaledVector(right, moveX)
        .normalize();

      const newPos = positionRef.current.clone().addScaledVector(moveDirection, speed * delta);

      // Check collision
      const resolved = checkCollision(newPos.x, newPos.z);
      positionRef.current.x = resolved.x;
      positionRef.current.z = resolved.z;

      // Character rotation faces movement direction
      targetRotationRef.current = Math.atan2(moveDirection.x, moveDirection.z);

      // Footstep sound synthesis
      museumAudio.playFootstep();
    }

    // Smoothly slerp character mesh rotation
    currentRotationRef.current = THREE.MathUtils.lerp(
      currentRotationRef.current,
      targetRotationRef.current,
      delta * 12
    );

    if (characterGroupRef.current) {
      characterGroupRef.current.position.copy(positionRef.current);
      characterGroupRef.current.rotation.y = currentRotationRef.current;
    }

    // Update parent about character position & rotation
    onPositionUpdate(
      [positionRef.current.x, positionRef.current.y, positionRef.current.z],
      currentRotationRef.current
    );

    // Smooth Third-Person Camera Follow
    const cameraDistance = 3.6;
    const cameraHeight = 2.1 + mouseLookOffset.current.pitch * 2.0;

    const cameraTargetX =
      positionRef.current.x + Math.sin(mouseLookOffset.current.yaw) * cameraDistance;
    const cameraTargetZ =
      positionRef.current.z + Math.cos(mouseLookOffset.current.yaw) * cameraDistance;

    camera.position.x = THREE.MathUtils.lerp(camera.position.x, cameraTargetX, delta * 7);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, cameraHeight, delta * 7);
    camera.position.z = THREE.MathUtils.lerp(camera.position.z, cameraTargetZ, delta * 7);

    // Look at character chest/head height
    const lookTarget = new THREE.Vector3(
      positionRef.current.x,
      1.3,
      positionRef.current.z
    );
    camera.lookAt(lookTarget);
  });

  return (
    <group ref={characterGroupRef} position={[0, 0, 2.5]}>
      <FBXCharacterModel config={resolvedConfig} isMoving={isMoving} />
    </group>
  );
}

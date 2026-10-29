"use client";

import { useEffect, useState } from "react";

interface MobileControlsProps {
  onMove: (dx: number, dz: number) => void;
  onInteract: () => void;
  canInteract: boolean;
  interactLabel?: string;
}

export function MobileControls({
  onMove,
  onInteract,
  canInteract,
  interactLabel = "INSPECT EXHIBIT",
}: MobileControlsProps) {
  const [isTouchDevice, setIsTouchDevice] = useState(false);
  const [activeDpad, setActiveDpad] = useState<string | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsTouchDevice(
        "ontouchstart" in window || navigator.maxTouchPoints > 0
      );
    }
  }, []);

  if (!isTouchDevice) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 25,
      }}
    >
      {/* Virtual D-pad (Bottom Left) */}
      <div
        style={{
          position: "absolute",
          bottom: "2.5rem",
          left: "2.5rem",
          pointerEvents: "auto",
          width: "140px",
          height: "140px",
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gridTemplateRows: "repeat(3, 1fr)",
          gap: "4px",
          background: "rgba(20, 14, 10, 0.6)",
          backdropFilter: "blur(6px)",
          border: "1px solid rgba(178,138,74,0.3)",
          borderRadius: "50%",
          padding: "8px",
        }}
      >
        <div />
        {/* Forward (W) */}
        <button
          onTouchStart={() => {
            setActiveDpad("up");
            onMove(0, -1);
          }}
          onTouchEnd={() => {
            setActiveDpad(null);
            onMove(0, 0);
          }}
          style={{
            background: activeDpad === "up" ? "rgba(178,138,74,0.5)" : "rgba(178,138,74,0.15)",
            border: "1px solid rgba(178,138,74,0.4)",
            borderRadius: "6px",
            color: "#E8DDC9",
            fontSize: "1.2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ▲
        </button>
        <div />

        {/* Left (A) */}
        <button
          onTouchStart={() => {
            setActiveDpad("left");
            onMove(-1, 0);
          }}
          onTouchEnd={() => {
            setActiveDpad(null);
            onMove(0, 0);
          }}
          style={{
            background: activeDpad === "left" ? "rgba(178,138,74,0.5)" : "rgba(178,138,74,0.15)",
            border: "1px solid rgba(178,138,74,0.4)",
            borderRadius: "6px",
            color: "#E8DDC9",
            fontSize: "1.2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ◀
        </button>
        <div />
        {/* Right (D) */}
        <button
          onTouchStart={() => {
            setActiveDpad("right");
            onMove(1, 0);
          }}
          onTouchEnd={() => {
            setActiveDpad(null);
            onMove(0, 0);
          }}
          style={{
            background: activeDpad === "right" ? "rgba(178,138,74,0.5)" : "rgba(178,138,74,0.15)",
            border: "1px solid rgba(178,138,74,0.4)",
            borderRadius: "6px",
            color: "#E8DDC9",
            fontSize: "1.2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ▶
        </button>

        <div />
        {/* Backward (S) */}
        <button
          onTouchStart={() => {
            setActiveDpad("down");
            onMove(0, 1);
          }}
          onTouchEnd={() => {
            setActiveDpad(null);
            onMove(0, 0);
          }}
          style={{
            background: activeDpad === "down" ? "rgba(178,138,74,0.5)" : "rgba(178,138,74,0.15)",
            border: "1px solid rgba(178,138,74,0.4)",
            borderRadius: "6px",
            color: "#E8DDC9",
            fontSize: "1.2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          ▼
        </button>
        <div />
      </div>

      {/* Inspect Action Button (Bottom Right) */}
      {canInteract && (
        <button
          onClick={onInteract}
          style={{
            position: "absolute",
            bottom: "3rem",
            right: "2.5rem",
            pointerEvents: "auto",
            background: "linear-gradient(135deg, #B28A4A 0%, #8A6B32 100%)",
            border: "2px solid #E8DDC9",
            borderRadius: "50px",
            color: "#1C140E",
            padding: "1rem 2rem",
            fontWeight: 700,
            fontSize: "0.9rem",
            letterSpacing: "0.1em",
            fontFamily: "Inter, sans-serif",
            boxShadow: "0 8px 25px rgba(178,138,74,0.5)",
            cursor: "pointer",
            animation: "pulse 1.8s infinite",
          }}
        >
          ✦ {interactLabel}
        </button>
      )}
    </div>
  );
}

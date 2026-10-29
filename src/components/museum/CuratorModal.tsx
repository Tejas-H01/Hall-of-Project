"use client";

import { useEffect } from "react";
import { museumAudio } from "./AudioController";

interface CuratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CuratorModal({ isOpen, onClose }: CuratorModalProps) {
  useEffect(() => {
    if (isOpen) {
      museumAudio.playInspectChime();
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        museumAudio.playClick();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "1.5rem",
        background: "rgba(14, 10, 7, 0.88)",
        backdropFilter: "blur(12px)",
        animation: "fadeIn 0.25s ease-out",
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          museumAudio.playClick();
          onClose();
        }
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          maxWidth: "760px",
          background: "linear-gradient(175deg, #1F1710 0%, #150F0A 100%)",
          border: "2px solid #B28A4A",
          boxShadow: "0 25px 60px rgba(0,0,0,0.85), inset 0 0 40px rgba(178,138,74,0.06)",
          borderRadius: "4px",
          padding: "2.5rem",
          color: "#E8DDC9",
        }}
      >
        {/* Close Button */}
        <button
          onClick={() => {
            museumAudio.playClick();
            onClose();
          }}
          style={{
            position: "absolute",
            top: "1.25rem",
            right: "1.5rem",
            background: "transparent",
            border: "1px solid rgba(178,138,74,0.3)",
            color: "#C9A05A",
            width: "36px",
            height: "36px",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            fontSize: "1rem",
            transition: "all 0.2s",
          }}
          aria-label="Close curator dossier"
        >
          ✕
        </button>

        {/* Curator Header */}
        <div style={{ textAlign: "center", marginBottom: "2rem" }}>
          <div
            style={{
              color: "#B28A4A",
              fontSize: "0.8rem",
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              fontFamily: "Inter, sans-serif",
              marginBottom: "0.5rem",
            }}
          >
            ✦ Studio Del Curatore • Curator&apos;s Dossier ✦
          </div>
          <h2
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "2.75rem",
              fontWeight: 400,
              color: "#F5EAD4",
              margin: "0 0 0.5rem 0",
              lineHeight: 1.1,
            }}
          >
            Tejas Halvankar
          </h2>
          <p
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.2rem",
              fontStyle: "italic",
              color: "#C9B48A",
              margin: 0,
            }}
          >
            Software Architect, Systems Engineer &amp; Digital Craftsman
          </p>
        </div>

        {/* Philosophy & Statement */}
        <div
          style={{
            background: "rgba(178,138,74,0.06)",
            borderLeft: "3px solid #B28A4A",
            padding: "1.25rem 1.5rem",
            borderRadius: "0 4px 4px 0",
            marginBottom: "2rem",
            fontStyle: "italic",
            fontFamily: "Cormorant Garamond, Georgia, serif",
            fontSize: "1.15rem",
            lineHeight: 1.6,
            color: "#E8DDC9",
          }}
        >
          &ldquo;Software architecture is not merely a collection of abstractions and execution graphs;
          it is an enduring craft of balance, spatial clarity, and technical beauty. Every system here
          was engineered with precision, from the lowest cache lines to immersive spatial dimensions.&rdquo;
        </div>

        {/* Core Domains */}
        <div style={{ marginBottom: "2rem" }}>
          <div
            style={{
              fontSize: "0.75rem",
              letterSpacing: "0.15em",
              textTransform: "uppercase",
              color: "#B28A4A",
              marginBottom: "0.75rem",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Areas of Craft &amp; Specialization
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
            {[
              "Distributed Systems & Caching",
              "Full-Stack Web Architecture",
              "Interactive 3D & WebGL (Three.js/R3F)",
              "Mobile Engineering (React Native)",
              "Static Security Analysis & ASTs",
              "Time-Series Databases & Storage",
              "DevOps, Docker & Edge Deployments",
            ].map((skill) => (
              <span
                key={skill}
                style={{
                  background: "rgba(232,221,201,0.06)",
                  border: "1px solid rgba(178,138,74,0.3)",
                  color: "#E8DDC9",
                  fontSize: "0.825rem",
                  padding: "0.35rem 0.8rem",
                  borderRadius: "3px",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        {/* Contact and Dossier Actions */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
            paddingTop: "1.5rem",
            borderTop: "1px solid rgba(178,138,74,0.25)",
          }}
        >
          <div style={{ display: "flex", gap: "0.75rem" }}>
            <a
              href="https://github.com/Tejas-H01"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-gold"
              style={{ fontSize: "0.85rem", padding: "0.5rem 1.25rem" }}
            >
              GitHub Portfolio ↗
            </a>
            <a
              href="mailto:tejashalvankar2006@gmail.com"
              style={{
                display: "inline-flex",
                alignItems: "center",
                padding: "0.5rem 1.25rem",
                border: "1px solid rgba(178,138,74,0.4)",
                borderRadius: "4px",
                color: "#C9A05A",
                textDecoration: "none",
                fontSize: "0.85rem",
                fontFamily: "Inter, sans-serif",
              }}
            >
              Dispatch Inquiries (Email) ✉
            </a>
          </div>

          <div
            style={{
              fontSize: "0.8rem",
              color: "#8A7968",
              fontFamily: "Inter, sans-serif",
            }}
          >
            Location: Mumbai / Global Remote
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { CHARACTERS, type CharacterConfig } from "@/config/characters";
import { CharacterPreviewCard } from "./CharacterPreviewCard";

interface CharacterSelectGalleryProps {
  onSelect: (character: CharacterConfig) => void;
  onBack: () => void;
  initialCharacterId?: string;
}

type FilterCategory = "all" | "male" | "female";

export function CharacterSelectGallery({
  onSelect,
  onBack,
  initialCharacterId = "lord-ashford",
}: CharacterSelectGalleryProps) {
  const [selectedId, setSelectedId] = useState<string>(initialCharacterId);
  const [filter, setFilter] = useState<FilterCategory>("all");

  const filteredCharacters = CHARACTERS.filter((c) => {
    if (filter === "male") return c.gender === "male";
    if (filter === "female") return c.gender === "female";
    return true;
  });

  const selectedCharacter =
    CHARACTERS.find((c) => c.id === selectedId) ?? CHARACTERS[0];

  const handleConfirm = () => {
    if (selectedCharacter) {
      onSelect(selectedCharacter);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(160deg, #1C130B 0%, #120C07 100%)",
        color: "#E8DDC9",
        padding: "3rem 1.5rem 5rem",
        position: "relative",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Background ambient lighting */}
      <div
        aria-hidden
        style={{
          position: "fixed",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 15%, rgba(178,138,74,0.08) 0%, transparent 60%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          width: "100%",
          maxWidth: "1200px",
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {/* Top Back Navigation Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "2rem",
            borderBottom: "1px solid rgba(178,138,74,0.25)",
            paddingBottom: "1rem",
          }}
        >
          <button
            onClick={onBack}
            style={{
              background: "none",
              border: "none",
              color: "#C9A05A",
              cursor: "pointer",
              fontSize: "0.9rem",
              fontFamily: "Inter, sans-serif",
              display: "flex",
              alignItems: "center",
              gap: "0.4rem",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#E8DDC9")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "#C9A05A")}
          >
            ← Back to Museum Entrance
          </button>

          <div
            style={{
              color: "#B28A4A",
              fontSize: "0.75rem",
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              fontFamily: "Inter, sans-serif",
            }}
          >
            ✦ Hall of Project • Character Selection ✦
          </div>
        </div>

        {/* Gallery Title & Header */}
        <div style={{ textAlign: "center", marginBottom: "2.5rem" }}>
          <h1
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "clamp(2.4rem, 5vw, 3.8rem)",
              fontWeight: 400,
              color: "#F5EAD4",
              margin: "0 0 0.5rem 0",
              lineHeight: 1.1,
            }}
          >
            Select Your Museum Guide
          </h1>
          <p
            style={{
              fontFamily: "Cormorant Garamond, Georgia, serif",
              fontSize: "1.2rem",
              fontStyle: "italic",
              color: "#C9B48A",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            Choose your avatar to explore the grand galleries, inspect preserved works of art,
            and navigate the permanent collection.
          </p>

          {/* Filter Tabs */}
          <div
            style={{
              display: "inline-flex",
              gap: "0.5rem",
              background: "rgba(22, 16, 12, 0.8)",
              border: "1px solid rgba(178,138,74,0.3)",
              borderRadius: "30px",
              padding: "0.3rem",
              marginTop: "1.75rem",
            }}
          >
            {[
              { id: "all", label: "All Guides (6)" },
              { id: "male", label: "Gentlemen (3)" },
              { id: "female", label: "Ladies (3)" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id as FilterCategory)}
                style={{
                  background: filter === tab.id ? "#B28A4A" : "transparent",
                  color: filter === tab.id ? "#1A120B" : "#A08A78",
                  fontWeight: filter === tab.id ? 600 : 400,
                  border: "none",
                  borderRadius: "20px",
                  padding: "0.45rem 1.25rem",
                  fontSize: "0.8rem",
                  fontFamily: "Inter, sans-serif",
                  letterSpacing: "0.05em",
                  cursor: "pointer",
                  transition: "all 0.2s",
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* 6 Character Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "1.75rem",
            marginBottom: "3.5rem",
          }}
        >
          {filteredCharacters.map((char) => (
            <CharacterPreviewCard
              key={char.id}
              config={char}
              isSelected={selectedId === char.id}
              onSelect={(c) => setSelectedId(c.id)}
            />
          ))}
        </div>

        {/* Bottom Enter Museum Sticky Action Bar */}
        <div
          style={{
            position: "sticky",
            bottom: "1.5rem",
            background: "rgba(24, 17, 12, 0.95)",
            backdropFilter: "blur(12px)",
            border: "1.5px solid #B28A4A",
            borderRadius: "50px",
            boxShadow: "0 10px 40px rgba(0,0,0,0.85), inset 0 0 15px rgba(178,138,74,0.1)",
            padding: "0.9rem 2rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "1rem",
            zIndex: 40,
          }}
        >
          {/* Active selection summary */}
          <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "50%",
                background: "#C9A05A",
                boxShadow: "0 0 8px #C9A05A",
              }}
            />
            <div>
              <div
                style={{
                  fontSize: "0.7rem",
                  letterSpacing: "0.15em",
                  textTransform: "uppercase",
                  color: "#B28A4A",
                  fontFamily: "Inter, sans-serif",
                }}
              >
                Selected Guide
              </div>
              <div
                style={{
                  fontFamily: "Cormorant Garamond, Georgia, serif",
                  fontSize: "1.3rem",
                  fontWeight: 600,
                  color: "#F5EAD4",
                }}
              >
                {selectedCharacter.name} &mdash;{" "}
                <span style={{ fontStyle: "italic", fontWeight: 400, color: "#C9A05A" }}>
                  {selectedCharacter.tagline}
                </span>
              </div>
            </div>
          </div>

          {/* Confirm & Enter Button */}
          <button
            onClick={handleConfirm}
            id="confirm-enter-museum-btn"
            className="btn btn-gold"
            style={{
              padding: "0.85rem 2.5rem",
              fontSize: "1rem",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              fontFamily: "Cormorant Garamond, Georgia, serif",
              borderRadius: "40px",
              boxShadow: "0 4px 15px rgba(178,138,74,0.4)",
            }}
          >
            Enter the Museum 🏛 →
          </button>
        </div>
      </div>
    </div>
  );
}

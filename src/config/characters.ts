export type CharacterGender = "male" | "female";

export interface CharacterConfig {
  id: string;
  name: string;
  tagline: string;
  description: string;
  gender: CharacterGender;
  categoryLabel: "Gentlemen" | "Ladies";
  assetPath: string;
  scale: number;
  yOffset: number;
  rotationY?: number;
  // Mesh visibility filter for multi-outfit models
  hiddenMeshNames?: string[];
  // Material overrides by mesh name for rich museum aesthetics
  meshColorOverrides?: Record<string, { color: string; roughness?: number; metalness?: number }>;
}

export const CHARACTERS: CharacterConfig[] = [
  // ─── Gentlemen ─────────────────────────────────────────────────────────────
  {
    id: "lord-ashford",
    name: "Lord Ashford",
    tagline: "The classic Victorian gentleman",
    description:
      "Dressed in an impeccable tailored suit, waistcoat, and boutonniere, Lord Ashford brings timeless Victorian refinement to the exhibition hall.",
    gender: "male",
    categoryLabel: "Gentlemen",
    assetPath: "/characters/groom-character.fbx",
    scale: 0.0100,
    yOffset: 0.04,
    rotationY: 0,
    hiddenMeshNames: ["hair_default"],
    meshColorOverrides: {
      groom_body: { color: "#D7A780", roughness: 0.6, metalness: 0.05 },
      suit_jacket: { color: "#2B2433", roughness: 0.55, metalness: 0.1 },
      suit_pants: { color: "#201B26", roughness: 0.6, metalness: 0.05 },
      shirt_and_vest: { color: "#F0EAD6", roughness: 0.45, metalness: 0.1 },
      bow_tie: { color: "#B28A4A", roughness: 0.3, metalness: 0.4 },
      flower: { color: "#E8DDC9", roughness: 0.5, metalness: 0.0 },
      hairstyle: { color: "#261A12", roughness: 0.7, metalness: 0.05 },
    },
  },
  {
    id: "edmund-vale",
    name: "Edmund Vale",
    tagline: "The distinguished scholar",
    description:
      "A scholarly gentleman of distinguished heritage, deeply learned in classical architecture and computational systems.",
    gender: "male",
    categoryLabel: "Gentlemen",
    assetPath: "/characters/boy-character.fbx",
    scale: 0.0108,
    yOffset: 0.0,
    rotationY: 0,
    hiddenMeshNames: ["alt_hairstyle"],
    meshColorOverrides: {
      indian_guest: { color: "#D09E75", roughness: 0.6, metalness: 0.05 },
      guest_male_outfit: { color: "#3A2A22", roughness: 0.5, metalness: 0.15 },
      def_hairstyle: { color: "#1F1712", roughness: 0.75, metalness: 0.05 },
    },
  },
  {
    id: "theodore-blackwood",
    name: "Theodore Blackwood",
    tagline: "The refined curator",
    description:
      "The resident curator and archivist, attuned to the finest details of preserved engineering artifacts.",
    gender: "male",
    categoryLabel: "Gentlemen",
    assetPath: "/characters/boy-character 01.fbx",
    scale: 0.0106,
    yOffset: 0.02,
    rotationY: 0,
    hiddenMeshNames: ["white_tunic", "casual_outfit", "manveil", "taqiyah", "structure_kufi"],
    meshColorOverrides: {
      arabman: { color: "#CCA078", roughness: 0.6, metalness: 0.05 },
      default_outfit: { color: "#2C2622", roughness: 0.6, metalness: 0.1 },
      vest: { color: "#4A3222", roughness: 0.5, metalness: 0.2 },
    },
  },

  // ─── Ladies ────────────────────────────────────────────────────────────────
  {
    id: "lady-eleanor",
    name: "Lady Eleanor",
    tagline: "The classical art historian",
    description:
      "Distinguished in her tailored blazer and gold-rimmed spectacles, Lady Eleanor examines software architecture with the eye of an art historian.",
    gender: "female",
    categoryLabel: "Ladies",
    assetPath: "/characters/girl-character.fbx",
    scale: 0.0103,
    yOffset: 0.057,
    rotationY: 0,
    hiddenMeshNames: ["outfit_helmet", "outfit_war_vest"],
    meshColorOverrides: {
      Journalist_woman: { color: "#DFC0A0", roughness: 0.6, metalness: 0.05 },
      blazer: { color: "#282936", roughness: 0.5, metalness: 0.1 },
      outfit: { color: "#3D2B24", roughness: 0.55, metalness: 0.05 },
      hair: { color: "#382418", roughness: 0.7, metalness: 0.05 },
      glasses: { color: "#B28A4A", roughness: 0.25, metalness: 0.8 },
      idcard: { color: "#E8DDC9", roughness: 0.4, metalness: 0.1 },
    },
  },
  {
    id: "beatrice-sterling",
    name: "Beatrice Sterling",
    tagline: "The elegant patron",
    description:
      "A devoted connoisseur of the engineering arts, Beatrice frequents the gallery to discover breakthrough creative endeavors.",
    gender: "female",
    categoryLabel: "Ladies",
    assetPath: "/characters/girl-character 01.fbx",
    scale: 0.0095,
    yOffset: 0.038,
    rotationY: 0,
    hiddenMeshNames: ["hair_02"],
    meshColorOverrides: {
      female_character: { color: "#DFA682", roughness: 0.6, metalness: 0.05 },
      "t-shirt": { color: "#E8DDC9", roughness: 0.6, metalness: 0.05 },
      Skirt: { color: "#422830", roughness: 0.55, metalness: 0.1 },
      hair_01: { color: "#2B1A12", roughness: 0.7, metalness: 0.05 },
      eye_L: { color: "#1F140E", roughness: 0.2, metalness: 0.0 },
      eye_R: { color: "#1F140E", roughness: 0.2, metalness: 0.0 },
    },
  },
  {
    id: "isabelle-laurent",
    name: "Isabelle Laurent",
    tagline: "The distinguished antiquarian",
    description:
      "An insightful antiquarian fascinated by the evolution of computational mechanisms across modern history.",
    gender: "female",
    categoryLabel: "Ladies",
    assetPath: "/characters/girl-character 02.fbx",
    scale: 0.0125,
    yOffset: 0.005,
    rotationY: 0,
    hiddenMeshNames: ["hapiness_controller_frame"],
    meshColorOverrides: {
      girl: { color: "#D8AB85", roughness: 0.6, metalness: 0.05 },
    },
  },
];

export const DEFAULT_CHARACTER_ID = "lord-ashford";

export function getCharacterById(id: string): CharacterConfig {
  return CHARACTERS.find((c) => c.id === id) ?? CHARACTERS[0];
}

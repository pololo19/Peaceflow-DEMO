export type ZoneKey = "red" | "yellow" | "green" | "blue";

export interface ZoneDef {
  key: ZoneKey;
  min: number;
  max: number;
  icon: string;
  color: string;
  glow: string;
}

// Unified zone thresholds — used for both the compass dial coloring and the
// dashboard zone icon. Gamification unlock counts use their own thresholds
// per the spec (40 / 60 / 75), independent of these visual bands. Zone
// names/subtitles live in the i18n dictionaries (zone.<key>.label / .sub).
export const ZONES: ZoneDef[] = [
  {
    key: "red",
    min: 0,
    max: 24,
    icon: "storm",
    color: "#e2493a",
    glow: "rgba(226,73,58,0.55)",
  },
  {
    key: "yellow",
    min: 25,
    max: 49,
    icon: "cloud-sun",
    color: "#e0a938",
    glow: "rgba(224,169,56,0.55)",
  },
  {
    key: "green",
    min: 50,
    max: 74,
    icon: "tree",
    color: "#3fa16a",
    glow: "rgba(63,161,106,0.55)",
  },
  {
    key: "blue",
    min: 75,
    max: 100,
    icon: "wheel",
    color: "#3f8fd6",
    glow: "rgba(63,143,214,0.55)",
  },
];

export function getZone(score: number): ZoneDef {
  const clamped = Math.max(0, Math.min(100, score));
  return (
    ZONES.find((z) => clamped >= z.min && clamped <= z.max) ?? ZONES[0]
  );
}

// Angle in degrees for the needle, measured as a CSS rotate() value where
// 0deg points north. 0 score -> 180deg (south), 100 -> 540deg (south again),
// sweeping clockwise through west(yellow) -> north(green) -> east(blue).
export function scoreToRotation(score: number): number {
  const clamped = Math.max(0, Math.min(100, score));
  return 180 + clamped * 3.6;
}

// Milestone thresholds for unlocking deeper text content, per spec section 4.2.
export const UNLOCK_THRESHOLDS: Record<Exclude<ZoneKey, "red">, { visits: number; minScore: number }> = {
  yellow: { visits: 3, minScore: 40 },
  green: { visits: 10, minScore: 60 },
  blue: { visits: 20, minScore: 75 },
};

// Flow Booster milestone: lifetime sessions with PS >= 65.
export const FLOW_BOOSTER_THRESHOLD = { visits: 10, minScore: 65 };

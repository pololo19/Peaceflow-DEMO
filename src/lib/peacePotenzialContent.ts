export type UnlockTier = "free" | "yellow" | "green" | "blue";

export interface PeaceDim {
  id: number;
  phase: 1 | 2 | 3 | 4;
  tier: UnlockTier;
}

// Structure (phase order, dimension numbers, unlock tier) follows the MVP
// master concept doc section 4. Title/body copy lives in the i18n
// dictionaries under dim.<id>.title / dim.<id>.body.
export const PEACE_DIMS: PeaceDim[] = [
  { id: 10, phase: 1, tier: "free" },
  { id: 9, phase: 1, tier: "free" },
  { id: 1, phase: 2, tier: "free" },
  { id: 3, phase: 2, tier: "free" },
  { id: 12, phase: 2, tier: "free" },
  { id: 11, phase: 3, tier: "yellow" },
  { id: 7, phase: 3, tier: "yellow" },
  { id: 8, phase: 3, tier: "yellow" },
  { id: 6, phase: 3, tier: "yellow" },
  { id: 4, phase: 4, tier: "green" },
  { id: 5, phase: 4, tier: "blue" },
];

export const PHASE_LABELS: Record<1 | 2 | 3 | 4, string> = {
  1: "phase1.title",
  2: "phase2.title",
  3: "phase3.title",
  4: "phase4.title",
};

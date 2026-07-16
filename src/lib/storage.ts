import { PeaceSession, HistoryStats } from "./types";
import { UNLOCK_THRESHOLDS, FLOW_BOOSTER_THRESHOLD, ZoneKey } from "./zones";

// Demo persistence layer. Mirrors the spec's "strict event-based storage"
// requirement (append-only PS_Sessions rows, stats derived from raw history)
// but uses localStorage instead of Supabase so the demo runs with no backend.
const STORAGE_KEY = "peaceflow_ps_sessions_v1";

function readAll(): PeaceSession[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as PeaceSession[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeAll(sessions: PeaceSession[]) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
}

export function addSession(score: number, at: number): PeaceSession {
  const sessions = readAll();
  const session: PeaceSession = {
    id: `${at}-${Math.floor(score * 1000)}-${sessions.length}`,
    timestamp: at,
    score,
  };
  sessions.push(session);
  writeAll(sessions);
  return session;
}

export function getSessions(): PeaceSession[] {
  return readAll().sort((a, b) => b.timestamp - a.timestamp);
}

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return nums.reduce((a, b) => a + b, 0) / nums.length;
}

export function getStats(now: number): HistoryStats {
  const sessions = readAll();
  const dayMs = 24 * 60 * 60 * 1000;
  const startOfToday = new Date(now);
  startOfToday.setHours(0, 0, 0, 0);

  const today = sessions.filter((s) => s.timestamp >= startOfToday.getTime());
  const sevenDay = sessions.filter((s) => s.timestamp >= now - 7 * dayMs);
  const thirtyDay = sessions.filter((s) => s.timestamp >= now - 30 * dayMs);

  return {
    today: { avg: avg(today.map((s) => s.score)), count: today.length },
    sevenDay: { avg: avg(sevenDay.map((s) => s.score)), count: sevenDay.length },
    thirtyDay: { avg: avg(thirtyDay.map((s) => s.score)), count: thirtyDay.length },
    overallAvg: avg(sessions.map((s) => s.score)),
    lifetimeCount: sessions.length,
  };
}

// Count of lifetime sessions meeting/exceeding a given score, used both for
// Flow Booster unlock progress and the accordion's progressive disclosure.
export function countSessionsAtLeast(minScore: number): number {
  return readAll().filter((s) => s.score >= minScore).length;
}

export function getFlowBoosterState(latestScore: number | null) {
  const visits = countSessionsAtLeast(FLOW_BOOSTER_THRESHOLD.minScore);
  const unlocked = visits >= FLOW_BOOSTER_THRESHOLD.visits;
  const active = unlocked && latestScore !== null && latestScore >= FLOW_BOOSTER_THRESHOLD.minScore;
  return {
    unlocked,
    active,
    visits,
    required: FLOW_BOOSTER_THRESHOLD.visits,
    justUnlocked: false as boolean, // set by caller comparing before/after
  };
}

export function getUnlockProgress() {
  const result: Record<Exclude<ZoneKey, "red">, { visits: number; required: number; unlocked: boolean }> = {
    yellow: { visits: 0, required: UNLOCK_THRESHOLDS.yellow.visits, unlocked: false },
    green: { visits: 0, required: UNLOCK_THRESHOLDS.green.visits, unlocked: false },
    blue: { visits: 0, required: UNLOCK_THRESHOLDS.blue.visits, unlocked: false },
  };
  (Object.keys(UNLOCK_THRESHOLDS) as Array<Exclude<ZoneKey, "red">>).forEach((key) => {
    const threshold = UNLOCK_THRESHOLDS[key];
    const visits = countSessionsAtLeast(threshold.minScore);
    result[key] = { visits, required: threshold.visits, unlocked: visits >= threshold.visits };
  });
  return result;
}

export function clearAllSessions() {
  writeAll([]);
}

// Seeds a few historical sessions so the dashboard/gamification demo has
// something to show on first load, instead of an empty state.
export function seedIfEmpty(now: number) {
  if (typeof window === "undefined") return;
  if (readAll().length > 0) return;
  const dayMs = 24 * 60 * 60 * 1000;
  const seedScores = [22, 38, 45, 52, 58, 61, 66, 70, 63, 74, 68, 77];
  const seeded = seedScores.map((score, i) => ({
    id: `seed-${i}`,
    timestamp: now - (seedScores.length - i) * dayMs * 1.6,
    score,
  }));
  writeAll(seeded);
}

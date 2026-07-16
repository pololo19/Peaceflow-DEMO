export interface PeaceSession {
  id: string;
  timestamp: number; // ms epoch
  score: number; // Peace Score, 0-100 (== seconds held, capped)
}

export interface HistoryStats {
  today: { avg: number; count: number };
  sevenDay: { avg: number; count: number };
  thirtyDay: { avg: number; count: number };
  overallAvg: number;
  lifetimeCount: number;
}

export type AppView = "dashboard" | "prep" | "active" | "stopped" | "cooldown";

"use client";

import { useEffect, useState } from "react";
import { Compass } from "@/components/Compass";
import { StatsHeader } from "@/components/StatsHeader";
import { HistoryBox } from "@/components/HistoryBox";
import { FlowBooster } from "@/components/FlowBooster";
import { PeacePotenzialAccordion } from "@/components/PeacePotenzialAccordion";
import { BurgerMenu } from "@/components/BurgerMenu";
import { OnboardingTutorial } from "@/components/OnboardingTutorial";
import { getStats, getFlowBoosterState, getUnlockProgress, getSessions, seedIfEmpty } from "@/lib/storage";
import { HistoryStats } from "@/lib/types";
import { useI18n } from "@/lib/i18n";

const BOOSTER_CELEBRATED_KEY = "peaceflow_booster_celebrated_v1";

export default function Home() {
  const { t } = useI18n();
  const [stats, setStats] = useState<HistoryStats | null>(null);
  const [lastScore, setLastScore] = useState(0);
  const [premium, setPremium] = useState(false);
  const [unlockProgress, setUnlockProgress] = useState(getUnlockProgress());
  const [boosterState, setBoosterState] = useState(getFlowBoosterState(null));
  const [celebration, setCelebration] = useState(false);

  const refresh = (latestScore: number | null) => {
    const now = Date.now();
    setStats(getStats(now));
    setUnlockProgress(getUnlockProgress());
    const booster = getFlowBoosterState(latestScore);
    setBoosterState(booster);
    if (booster.unlocked && typeof window !== "undefined" && !window.localStorage.getItem(BOOSTER_CELEBRATED_KEY)) {
      window.localStorage.setItem(BOOSTER_CELEBRATED_KEY, "1");
      setCelebration(true);
    }
  };

  // One-time hydration from localStorage, which only exists client-side —
  // cannot be computed during render without an SSR/hydration mismatch.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    const now = Date.now();
    seedIfEmpty(now);
    const sessions = getSessions();
    setLastScore(sessions[0]?.score ?? 0);
    refresh(sessions[0]?.score ?? null);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!stats) return null;

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-md flex-col px-5 pb-16 pt-6 md:max-w-5xl md:px-10 md:pt-10">
      <OnboardingTutorial />

      <div
        className="pointer-events-none fixed inset-0 -z-10 hidden opacity-60 md:block"
        style={{ background: "radial-gradient(60% 50% at 22% 30%, rgba(63,143,214,0.10), transparent), radial-gradient(50% 45% at 85% 75%, rgba(63,161,106,0.08), transparent)" }}
      />

      <header className="mb-6 flex items-center justify-between md:mb-10">
        <span className="text-sm font-medium tracking-[0.15em] text-white/50">{t("app.title").toUpperCase()}</span>
        <BurgerMenu premium={premium} onTogglePremium={() => setPremium((p) => !p)} />
      </header>

      <div className="md:grid md:grid-cols-[minmax(320px,420px)_1fr] md:items-start md:gap-14">
        <div className="md:sticky md:top-10 md:flex md:flex-col md:gap-8">
          <div className="mb-8 md:mb-0">
            <StatsHeader overallAvg={stats.overallAvg} />
          </div>

          <div className="mb-8 md:mb-0">
            <Compass
              lastScore={lastScore}
              onSessionRecorded={() => {
                const sessions = getSessions();
                const latest = sessions[0]?.score ?? null;
                setLastScore(latest ?? 0);
                refresh(latest);
              }}
              onCooldownComplete={() => refresh(lastScore)}
            />
          </div>

          <div className="mb-6 md:mb-0">
            <FlowBooster unlocked={boosterState.unlocked} active={boosterState.active} visits={boosterState.visits} required={boosterState.required} />
          </div>
        </div>

        <div className="md:flex md:flex-col md:gap-10">
          <div className="mb-8 md:mb-0">
            <HistoryBox stats={stats} premium={premium} />
          </div>

          <PeacePotenzialAccordion premium={premium} progress={unlockProgress} />
        </div>
      </div>

      {celebration && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 px-6" onClick={() => setCelebration(false)}>
          <div className="w-full max-w-sm rounded-2xl border border-[#e0a938]/30 bg-[#14110d] p-6 text-center">
            <div
              className="mx-auto flex h-14 w-14 items-center justify-center rounded-full"
              style={{ background: "radial-gradient(circle at 35% 30%, #ffb35c, #e0722a)", boxShadow: "0 0 24px 6px rgba(255,150,60,0.5)" }}
            >
              <svg viewBox="0 0 24 24" className="h-8 w-8 text-[#1a0f04]" fill="currentColor">
                <path d="M12 2c2.8 1.6 4.5 4.6 4.5 8.2 0 2-.5 3.7-1.3 5.1l-3.2 2.7-3.2-2.7C7.9 13.9 7.5 12.2 7.5 10.2 7.5 6.6 9.2 3.6 12 2Z" />
                <circle cx="12" cy="9.5" r="1.7" fill="#14110d" />
              </svg>
            </div>
            <p className="mt-4 text-base font-medium text-white/90">{t("flowbooster.unlocked.title")}</p>
            <p className="mt-2 text-sm leading-relaxed text-white/55">{t("flowbooster.unlocked.message")}</p>
            <button
              type="button"
              onClick={() => setCelebration(false)}
              className="mt-5 w-full rounded-full bg-white/90 py-2.5 text-sm font-medium text-[#14110d] transition hover:bg-white"
            >
              {t("common.continue")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

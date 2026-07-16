"use client";

import { useState } from "react";
import { PEACE_DIMS, PHASE_LABELS, UnlockTier } from "@/lib/peacePotenzialContent";
import { useI18n } from "@/lib/i18n";

interface UnlockProgress {
  yellow: { visits: number; required: number; unlocked: boolean };
  green: { visits: number; required: number; unlocked: boolean };
  blue: { visits: number; required: number; unlocked: boolean };
}

function LockOverlay({
  tier,
  progress,
  t,
}: {
  tier: Exclude<UnlockTier, "free">;
  progress: UnlockProgress;
  t: (key: string, vars?: Record<string, string | number>) => string;
}) {
  const p = progress[tier];
  const remaining = Math.max(0, p.required - p.visits);
  return (
    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-[#100c08]/70 backdrop-blur-[2px]">
      <div className="flex max-w-[240px] flex-col items-center gap-2 text-center">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-white/50" fill="none" stroke="currentColor" strokeWidth="1.6">
          <rect x="5" y="10" width="14" height="10" rx="2" />
          <path d="M8 10V7a4 4 0 0 1 8 0v3" />
        </svg>
        <p className="text-xs leading-relaxed text-white/55">{t("accordion.locked.overlay", { n: remaining || p.required })}</p>
      </div>
    </div>
  );
}

function PremiumOverlay({ t }: { t: (key: string) => string }) {
  return (
    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-[#100c08]/70 backdrop-blur-[2px]">
      <div className="flex max-w-[240px] flex-col items-center gap-2 text-center">
        <svg viewBox="0 0 24 24" className="h-5 w-5 text-[#e0a938]" fill="currentColor">
          <path d="M5 8l3.5 2.5L12 5l3.5 5.5L19 8l-1.4 9H6.4L5 8Z" />
        </svg>
        <p className="text-xs leading-relaxed text-white/55">{t("accordion.premium.overlay")}</p>
      </div>
    </div>
  );
}

export function PeacePotenzialAccordion({ premium, progress }: { premium: boolean; progress: UnlockProgress }) {
  const { t } = useI18n();
  const [openId, setOpenId] = useState<number | null>(10);

  return (
    <div className="w-full">
      <h2 className="mb-3 text-xs uppercase tracking-[0.2em] text-white/35">{t("accordion.title")}</h2>
      <div className="flex flex-col gap-2">
        {PEACE_DIMS.map((dim, index) => {
          const showPhaseHeader = index === 0 || PEACE_DIMS[index - 1].phase !== dim.phase;
          const isOpen = openId === dim.id;
          const zoneLocked = dim.tier !== "free" && !progress[dim.tier as Exclude<UnlockTier, "free">].unlocked;
          const premiumLocked = dim.tier !== "free" && !premium;
          const locked = zoneLocked || premiumLocked;

          return (
            <div key={dim.id}>
              {showPhaseHeader && (
                <p className="mb-1.5 mt-3 first:mt-0 text-[11px] font-medium uppercase tracking-[0.15em] text-white/25">
                  {t(PHASE_LABELS[dim.phase])}
                </p>
              )}
              <div className="overflow-hidden rounded-xl border border-white/8 bg-white/[0.03]">
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : dim.id)}
                  className="flex w-full items-center justify-between px-4 py-3 text-left"
                >
                  <span className="text-sm text-white/80">{t(`dim.${dim.id}.title`)}</span>
                  <span className="flex items-center gap-2">
                    {locked && (
                      <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 text-white/30" fill="none" stroke="currentColor" strokeWidth="1.8">
                        <rect x="5" y="10" width="14" height="10" rx="2" />
                        <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                      </svg>
                    )}
                    <svg
                      viewBox="0 0 24 24"
                      className={`h-4 w-4 text-white/40 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </button>
                <div
                  className="grid transition-[grid-template-rows] duration-300 ease-out"
                  style={{ gridTemplateRows: isOpen ? "1fr" : "0fr" }}
                >
                  <div className="overflow-hidden">
                    <div className="relative px-4 pb-4">
                      <p className={`text-sm leading-relaxed text-white/55 ${locked ? "select-none blur-[5px]" : ""}`}>
                        {t(`dim.${dim.id}.body`)}
                      </p>
                      {isOpen &&
                        locked &&
                        (zoneLocked ? (
                          <LockOverlay tier={dim.tier as Exclude<UnlockTier, "free">} progress={progress} t={t} />
                        ) : (
                          <PremiumOverlay t={t} />
                        ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

"use client";

import { useI18n } from "@/lib/i18n";

interface FlowBoosterProps {
  unlocked: boolean;
  active: boolean;
  visits: number;
  required: number;
}

function RocketIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <path
        d="M12 2c2.8 1.6 4.5 4.6 4.5 8.2 0 2-.5 3.7-1.3 5.1l-3.2 2.7-3.2-2.7C7.9 13.9 7.5 12.2 7.5 10.2 7.5 6.6 9.2 3.6 12 2Z"
        fill="currentColor"
      />
      <circle cx="12" cy="9.5" r="1.7" fill="#0a0806" />
      <path d="M7.5 12.5 4 14.5l1.2 3.6L8.3 15" fill="currentColor" opacity="0.85" />
      <path d="M16.5 12.5 20 14.5l-1.2 3.6-3.1-3.1" fill="currentColor" opacity="0.85" />
      <path d="M10 18.5h4l-1 3.3a1 1 0 0 1-2 0Z" fill="currentColor" opacity="0.7" />
    </svg>
  );
}

export function FlowBooster({ unlocked, active, visits, required }: FlowBoosterProps) {
  const { t } = useI18n();
  const progress = Math.min(1, visits / required);

  return (
    <div className="flex w-full items-center gap-4 rounded-2xl border border-white/8 bg-white/[0.03] px-5 py-3.5">
      <div
        className={`relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${active ? "animate-[boosterWobble_1.6s_ease-in-out_infinite]" : ""}`}
        style={{
          background: unlocked ? "radial-gradient(circle at 35% 30%, #ffb35c, #e0722a)" : "rgba(255,255,255,0.06)",
          boxShadow: active ? "0 0 18px 4px rgba(255,150,60,0.55)" : "none",
        }}
        title={!unlocked ? t("flowbooster.locked.tooltip") : undefined}
      >
        <RocketIcon className={`h-6 w-6 ${unlocked ? "text-[#1a0f04]" : "text-white/25"}`} />
      </div>
      <div className="min-w-0 flex-1">
        <p className="text-sm font-medium text-white/85">{t("flowbooster.title")}</p>
        {unlocked ? (
          <p className="text-xs text-white/40">{active ? t("flowbooster.status.active") : t("flowbooster.status.ready")}</p>
        ) : (
          <>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div className="h-full rounded-full bg-[#e0a938] transition-all duration-700" style={{ width: `${progress * 100}%` }} />
            </div>
            <p className="mt-1 text-[11px] text-white/35">
              {visits}/{required} · PS 65+
            </p>
          </>
        )}
      </div>
    </div>
  );
}

"use client";

import { HistoryStats } from "@/lib/types";
import { useI18n } from "@/lib/i18n";

function Row({ label, avg, count, locked, sessionsLabel }: { label: string; avg: number; count: number; locked?: boolean; sessionsLabel: string }) {
  return (
    <div className="flex items-center justify-between py-2.5">
      <span className="text-sm text-white/60">{label}</span>
      <div className="flex items-baseline gap-2">
        {locked ? (
          <span className="select-none text-sm font-medium text-white/25 blur-[3px]">••</span>
        ) : (
          <span className="text-sm font-medium text-white/85 tabular-nums">{count > 0 ? Math.round(avg) : "–"}</span>
        )}
        <span className="text-[11px] text-white/30">
          {count} {sessionsLabel}
        </span>
      </div>
    </div>
  );
}

export function HistoryBox({ stats, premium }: { stats: HistoryStats; premium: boolean }) {
  const { t } = useI18n();
  const sessionsLabel = (count: number) => t(count === 1 ? "dashboard.session" : "dashboard.sessions");
  return (
    <div className="w-full rounded-2xl border border-white/8 bg-white/[0.03] px-5 py-3 backdrop-blur-sm">
      <h3 className="pb-1 pt-1 text-xs uppercase tracking-[0.2em] text-white/35">{t("dashboard.history")}</h3>
      <div className="divide-y divide-white/5">
        <Row label={t("dashboard.today")} avg={stats.today.avg} count={stats.today.count} sessionsLabel={sessionsLabel(stats.today.count)} />
        <Row
          label={t("dashboard.sevenDay")}
          avg={stats.sevenDay.avg}
          count={stats.sevenDay.count}
          locked={!premium}
          sessionsLabel={sessionsLabel(stats.sevenDay.count)}
        />
        <Row
          label={t("dashboard.thirtyDay")}
          avg={stats.thirtyDay.avg}
          count={stats.thirtyDay.count}
          locked={!premium}
          sessionsLabel={sessionsLabel(stats.thirtyDay.count)}
        />
      </div>
      {!premium && <p className="pb-1 pt-2 text-[11px] leading-relaxed text-white/25">{t("history.premiumHint")}</p>}
    </div>
  );
}

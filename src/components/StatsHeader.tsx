"use client";

import { getZone } from "@/lib/zones";
import { ZoneIcon } from "./ZoneIcon";
import { useI18n } from "@/lib/i18n";

export function StatsHeader({ overallAvg }: { overallAvg: number }) {
  const { t } = useI18n();
  const zone = getZone(overallAvg);
  return (
    <div className="flex flex-col items-center text-center">
      <span className="text-xs uppercase tracking-[0.2em] text-white/40">{t("dashboard.avgScore")}</span>
      <div className="mt-2 flex items-center gap-3">
        <ZoneIcon icon={zone.icon as never} className="h-7 w-7" style={{ color: zone.color }} />
        <span className="text-5xl font-semibold text-white/90 tabular-nums">{Math.round(overallAvg)}</span>
      </div>
      <span className="mt-1 text-sm" style={{ color: zone.color }}>
        {t(`zone.${zone.key}.label`)} · {t(`zone.${zone.key}.sub`)}
      </span>
    </div>
  );
}

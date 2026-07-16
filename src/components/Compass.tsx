"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CompassDial } from "./CompassDial";
import { getZone } from "@/lib/zones";
import { addSession } from "@/lib/storage";
import { primeAudio, playStart, playStop, playCooldownEnd, playSecondTick } from "@/lib/audio";
import { formatMMSS } from "@/lib/polar";
import { useI18n } from "@/lib/i18n";

type Phase = "idle" | "prep" | "active" | "stopped" | "cooldown";

interface CompassProps {
  lastScore: number;
  onSessionRecorded: () => void;
  onCooldownComplete: () => void;
}

export function Compass({ lastScore, onSessionRecorded, onCooldownComplete }: CompassProps) {
  const { t } = useI18n();
  const [phase, setPhase] = useState<Phase>("idle");
  const [liveScore, setLiveScore] = useState(0);
  const [finalScore, setFinalScore] = useState<number | null>(null);
  const [cooldownTotal, setCooldownTotal] = useState(0);
  const [cooldownRemaining, setCooldownRemaining] = useState(0);
  const [secondPulse, setSecondPulse] = useState(0);

  const rafRef = useRef<number | null>(null);
  const startRef = useRef<number>(0);
  const lastWholeSecondRef = useRef(0);
  const stoppedTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearRaf = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => {
      clearRaf();
      if (stoppedTimeoutRef.current) clearTimeout(stoppedTimeoutRef.current);
    };
  }, [clearRaf]);

  const runActiveLoop = useCallback(() => {
    const tick = () => {
      const elapsed = (performance.now() - startRef.current) / 1000;
      const capped = Math.min(100, elapsed);
      setLiveScore(capped);

      const wholeSecond = Math.floor(capped);
      if (wholeSecond > lastWholeSecondRef.current) {
        lastWholeSecondRef.current = wholeSecond;
        setSecondPulse((p) => p + 1);
        playSecondTick();
        if (typeof navigator !== "undefined" && navigator.vibrate) navigator.vibrate(12);
      }

      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  const runCooldownLoop = useCallback(
    (total: number) => {
      const tick = () => {
        const elapsed = (performance.now() - startRef.current) / 1000;
        const remaining = total - elapsed;
        if (remaining <= 0) {
          setCooldownRemaining(0);
          playCooldownEnd();
          setPhase("idle");
          setFinalScore(null);
          onCooldownComplete();
          return;
        }
        setCooldownRemaining(remaining);
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    },
    [onCooldownComplete]
  );

  const handleIdleTap = () => {
    primeAudio();
    setLiveScore(0);
    setPhase("prep");
  };

  const handlePrepTap = () => {
    playStart();
    startRef.current = performance.now();
    lastWholeSecondRef.current = 0;
    setPhase("active");
    runActiveLoop();
  };

  const handleActiveTap = () => {
    clearRaf();
    const elapsed = (performance.now() - startRef.current) / 1000;
    const score = Math.round(Math.min(100, elapsed));
    setFinalScore(score);
    setLiveScore(score);
    playStop();
    addSession(score, Date.now());
    onSessionRecorded();
    setPhase("stopped");
    stoppedTimeoutRef.current = setTimeout(() => {
      const total = score * 2.5;
      setCooldownTotal(total);
      setCooldownRemaining(total);
      startRef.current = performance.now();
      setPhase("cooldown");
      runCooldownLoop(total);
    }, 1100);
  };

  const handleOverlayTap = () => {
    if (phase === "prep") handlePrepTap();
    else if (phase === "active") handleActiveTap();
  };

  const handleEmergencyExit = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearRaf();
    if (stoppedTimeoutRef.current) clearTimeout(stoppedTimeoutRef.current);
    setPhase("idle");
    setFinalScore(null);
  };

  const focused = phase !== "idle";
  const zone = getZone(phase === "active" ? liveScore : lastScore);

  return (
    <>
      <div className="mx-auto w-full max-w-[280px] md:max-w-none">
        <button
          type="button"
          onClick={handleIdleTap}
          aria-label={t("common.compassStart")}
          className="block w-full rounded-full outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <CompassDial
            value={lastScore}
            centerBig={String(Math.round(lastScore))}
            centerSmall={t("stopped.label")}
            centerTiny={t(`zone.${zone.key}.label`)}
          />
        </button>
      </div>

      {focused &&
        createPortal(
          <div
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0a0806] px-6 animate-[fadein_.35s_ease]"
            onClick={handleOverlayTap}
          >
          {phase !== "stopped" && (
            <button
              type="button"
              onClick={handleEmergencyExit}
              aria-label={phase === "cooldown" ? t("cooldown.exit") : t("common.cancel")}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full text-white/30 transition hover:text-white/70"
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            </button>
          )}

          <div className="mb-8 min-h-[3.5rem] max-w-xs text-center text-sm leading-relaxed text-white/70 md:max-w-sm md:text-base">
            {phase === "prep" &&
              t("prep.instruction")
                .split("\n")
                .map((line, i) => <p key={i}>{line}</p>)}
            {phase === "active" && <p>{t("active.instruction")}</p>}
            {phase === "stopped" && <p className="text-base text-white/90">{t("stopped.label")}: {finalScore}</p>}
            {phase === "cooldown" && <p className="uppercase tracking-[0.2em] text-white/50">{t("cooldown.label")}</p>}
          </div>

          <div className="relative w-full max-w-[300px] md:max-w-[380px]">
            {phase === "active" && (
              <div
                key={secondPulse}
                className="pointer-events-none absolute inset-0 rounded-full border border-white/25 animate-[pulseRing_0.9s_ease-out]"
              />
            )}
            {phase === "cooldown" ? (
              <CompassDial
                mode="countdown"
                value={cooldownTotal > 0 ? (cooldownRemaining / cooldownTotal) * 100 : 0}
                showNeedle={false}
                centerBig={formatMMSS(cooldownRemaining)}
                centerSmall={`${t("stopped.label")}: ${finalScore ?? 0}`}
              />
            ) : (
              <CompassDial
                value={phase === "active" ? liveScore : phase === "stopped" ? finalScore ?? 0 : 0}
                centerBig={phase === "prep" ? "0" : String(phase === "active" ? Math.floor(liveScore) : finalScore ?? 0)}
                centerSmall={t("common.seconds")}
                centerTiny={t(`zone.${zone.key}.label`)}
              />
            )}
          </div>

          {phase === "cooldown" && (
            <p className="mt-8 max-w-[220px] text-center text-xs text-white/35">{t("cooldown.hint")}</p>
          )}
          </div>,
          document.body
        )}
    </>
  );
}

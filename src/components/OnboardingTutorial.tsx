"use client";

import { useEffect, useState } from "react";
import { useI18n } from "@/lib/i18n";

const SEEN_KEY = "peaceflow_onboarding_seen_v1";

const STEP_KEYS = [
  { title: "onboarding.step1.title", body: "onboarding.step1.body" },
  { title: "onboarding.step2.title", body: "onboarding.step2.body" },
  { title: "onboarding.step3.title", body: "onboarding.step3.body" },
];

export function OnboardingTutorial() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);

  // One-time check against localStorage, which only exists client-side —
  // cannot be computed during render without an SSR/hydration mismatch.
  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.localStorage.getItem(SEEN_KEY)) {
      setVisible(true);
    }
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  if (!visible) return null;

  const isLast = step === STEP_KEYS.length - 1;

  const finish = () => {
    window.localStorage.setItem(SEEN_KEY, "1");
    setVisible(false);
  };

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 px-6">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-[#14110d] p-6 text-center">
        <p className="text-lg font-medium text-white/90">{t(STEP_KEYS[step].title)}</p>
        <p className="mt-3 text-sm leading-relaxed text-white/55">{t(STEP_KEYS[step].body)}</p>
        <div className="mt-6 flex items-center justify-center gap-1.5">
          {STEP_KEYS.map((_, i) => (
            <span key={i} className={`h-1.5 rounded-full transition-all ${i === step ? "w-5 bg-white/70" : "w-1.5 bg-white/20"}`} />
          ))}
        </div>
        <button
          type="button"
          onClick={() => (isLast ? finish() : setStep((s) => s + 1))}
          className="mt-6 w-full rounded-full bg-white/90 py-2.5 text-sm font-medium text-[#14110d] transition hover:bg-white"
        >
          {isLast ? t("common.start") : t("common.continue")}
        </button>
        {!isLast && (
          <button type="button" onClick={finish} className="mt-3 text-xs text-white/30 hover:text-white/55">
            {t("common.skip")}
          </button>
        )}
      </div>
    </div>
  );
}

"use client";

import { useState } from "react";
import { useI18n, LOCALES } from "@/lib/i18n";

type Page = "account" | "howto" | "safety" | "legal" | null;

const PAGE_KEYS: Record<Exclude<Page, null>, { title: string; body: string[] }> = {
  account: {
    title: "menu.account",
    body: ["account.trial", "account.stripeNote"],
  },
  howto: {
    title: "menu.howto",
    body: ["howto.step1", "howto.step2", "howto.step3", "howto.step4"],
  },
  safety: {
    title: "menu.safety",
    body: ["safety.line1", "safety.line2", "safety.line3", "safety.line4"],
  },
  legal: {
    title: "menu.legal",
    body: ["legal.privacy", "legal.terms", "legal.imprint", "legal.demoNote"],
  },
};

interface BurgerMenuProps {
  premium: boolean;
  onTogglePremium: () => void;
}

export function BurgerMenu({ premium, onTogglePremium }: BurgerMenuProps) {
  const { t, locale, setLocale } = useI18n();
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState<Page>(null);

  const close = () => {
    setOpen(false);
    setPage(null);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={t("common.menuOpen")}
        className="flex h-9 w-9 items-center justify-center rounded-full text-white/50 transition hover:text-white/85"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
          <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-40">
          <div className="absolute inset-0 bg-black/60" onClick={close} />
          <div className="absolute right-0 top-0 flex h-full w-full max-w-xs flex-col bg-[#12100c] px-6 py-6 shadow-2xl animate-[slidein_.3s_ease]">
            {!page ? (
              <>
                <div className="mb-8 flex items-center justify-between">
                  <span className="text-sm uppercase tracking-[0.2em] text-white/40">{t("menu.title")}</span>
                  <button onClick={close} aria-label={t("common.close")} className="text-white/40 hover:text-white/80">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                    </svg>
                  </button>
                </div>
                <nav className="flex flex-col gap-1">
                  <div className="flex items-center justify-between rounded-lg px-3 py-3">
                    <span className="text-sm text-white/75">{t("menu.language")}</span>
                    <div className="flex overflow-hidden rounded-full border border-white/10">
                      {LOCALES.map((l) => (
                        <button
                          key={l.value}
                          onClick={() => setLocale(l.value)}
                          aria-pressed={locale === l.value}
                          className={`px-3 py-1 text-xs font-medium tracking-wide transition ${
                            locale === l.value ? "bg-white/90 text-[#14110d]" : "text-white/45 hover:text-white/75"
                          }`}
                        >
                          {l.label}
                        </button>
                      ))}
                    </div>
                  </div>
                  {(["account", "howto", "safety", "legal"] as const).map((key) => (
                    <button
                      key={key}
                      onClick={() => setPage(key)}
                      className="rounded-lg px-3 py-3 text-left text-sm text-white/75 transition hover:bg-white/5"
                    >
                      {t(PAGE_KEYS[key].title)}
                    </button>
                  ))}
                  <button
                    onClick={close}
                    className="mt-4 rounded-lg px-3 py-3 text-left text-sm text-white/35 transition hover:bg-white/5 hover:text-white/60"
                  >
                    {t("menu.logout")}
                  </button>
                </nav>
              </>
            ) : (
              <>
                <div className="mb-6 flex items-center gap-3">
                  <button onClick={() => setPage(null)} aria-label={t("common.back")} className="text-white/40 hover:text-white/80">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                  <span className="text-sm uppercase tracking-[0.15em] text-white/70">{t(PAGE_KEYS[page].title)}</span>
                </div>
                <div className="flex flex-col gap-3 overflow-y-auto">
                  {page === "account" && (
                    <div className="mb-1 flex items-center justify-between rounded-xl border border-white/8 bg-white/[0.03] px-4 py-3">
                      <div>
                        <p className="text-sm text-white/80">{premium ? t("account.premiumLabel") : t("account.freeLabel")}</p>
                        <p className="text-[11px] text-white/35">{t("account.demoNote")}</p>
                      </div>
                      <button
                        type="button"
                        role="switch"
                        aria-checked={premium}
                        onClick={onTogglePremium}
                        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${premium ? "bg-[#3f8fd6]" : "bg-white/15"}`}
                      >
                        <span
                          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${premium ? "translate-x-5" : "translate-x-0.5"}`}
                        />
                      </button>
                    </div>
                  )}
                  {PAGE_KEYS[page].body.map((key) => (
                    <p key={key} className="text-sm leading-relaxed text-white/55">
                      {t(key)}
                    </p>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}

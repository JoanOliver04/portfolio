"use client";

import { useI18n } from "@/i18n/I18nProvider";
import type { Locale } from "@/types";
import { ArrowIcon } from "./primitives";

export function CvLink({ compact = false }: { compact?: boolean }) {
  const { t, locale } = useI18n();
  return (
    <a className={compact ? "text-link" : "action outline-action"}
      href={`/${locale}/cv`} target="_blank" rel="noopener noreferrer">
      {compact ? t.hero.onlineCv : t.hero.viewCv}
      <ArrowIcon className="-rotate-45" />
      <span className="sr-only"> ({t.a11y.opensNewTab})</span>
    </a>
  );
}

export function CvDownload({ language, variant = "outline" }: {
  language?: Locale;
  variant?: "outline" | "link" | "primary";
}) {
  const { t, locale } = useI18n();
  const lang = language ?? locale;
  return (
    <a
      href={`/cv/joan-vicent-oliver-rosell-cv-${lang}.pdf`}
      hrefLang={lang}
      type="application/pdf"
      download={`Joan_Vicent_Oliver_Rosell_CV_${lang.toUpperCase()}.pdf`}
      className={variant === "link" ? "text-link" : variant === "primary" ? "action primary" : "action outline-action"}
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
      </svg>
      {language ? (lang === "es" ? t.hero.cvSpanish : t.hero.cvEnglish) : t.hero.downloadCv}
    </a>
  );
}

"use client";

import { useI18n } from "@/i18n/I18nProvider";
import type { Locale } from "@/types";

export function CvDownload({ language }: { language?: Locale }) {
  const { t, locale } = useI18n();
  const lang = language ?? locale;
  return (
    <a
      href={`/cv/joan-vicent-oliver-rosell-cv-${lang}.pdf`}
      hrefLang={lang}
      type="application/pdf"
      download={`Joan_Vicent_Oliver_Rosell_CV_${lang.toUpperCase()}.pdf`}
      className="action outline-action"
    >
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" />
      </svg>
      {language ? (lang === "es" ? t.hero.cvSpanish : t.hero.cvEnglish) : t.hero.downloadCv}
    </a>
  );
}

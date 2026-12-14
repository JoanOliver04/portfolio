"use client";

import Image from "next/image";
import { useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { dictionary } from "@/content/dictionary";
import { site } from "@/content/site";
import { productivityApps } from "@/content/developerTools";
import { Container, ArrowIcon } from "@/components/ui/primitives";
import { CvDownload, CvLink } from "@/components/ui/CvDownload";

const lexora = productivityApps.find(app => app.id === "lexora")!;

function BrightonTicket() {
  const { t, locale, ready } = useI18n();
  const studyLocale = locale === "es" ? "en" : "es";
  const card = dictionary[studyLocale].hero;
  const [revealed, setRevealed] = useState(false);

  return (
    <figure className="sample">
      <div className="station">
        <Image src="/project-previews/brighton.webp" alt="" width={548} height={336} priority fetchPriority="high" />
      </div>
      <div className="ticket-shadow">
        <div className="ticket">
          <div className="ticket-body">
            <div className="route" lang="en">London Victoria <ArrowIcon /> Brighton</div>
            <div aria-live="polite" aria-atomic="true" className="vocab">
              {revealed ? (
                <div key="answer" className="meaning">
                  {t.hero.ticketTerm}
                  <span lang={studyLocale}>{card.ticketExample}</span>
                </div>
              ) : <span key="prompt" lang={studyLocale}>{card.ticketTerm}</span>}
            </div>
            <button className="action flip" type="button" onClick={() => setRevealed(!revealed)}
              aria-expanded={revealed} disabled={!ready}>
              {revealed ? t.hero.again : t.hero.reveal}<ArrowIcon className={revealed ? "-rotate-90" : "rotate-90"} />
            </button>
          </div>
          <div className="stub" aria-hidden="true">
            <span className="ticket-bars" />
            <svg width="34" height="38" viewBox="0 0 34 38" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M1 10h30L22 1M31 10l-9 9M33 28H3l9 9M3 28l9-9" />
            </svg>
          </div>
        </div>
      </div>
      <figcaption>
        <a href="#lexora">Lexora</a><span>{t.hero.sample}</span>
        <a href={lexora.demoUrl?.[locale]} className="text-link" target="_blank" rel="noopener noreferrer">
          {t.hero.demo}<ArrowIcon className="-rotate-45" />
          <span className="sr-only"> ({t.a11y.opensNewTab})</span>
        </a>
      </figcaption>
    </figure>
  );
}

export function Hero() {
  const { t } = useI18n();
  return (
    <Container className="intro">
      <div>
        <div className="byline">
          <Image src="/project-previews/portrait.webp" alt={site.name} width={64} height={64} priority />
          <div><strong>{t.hero.availability}</strong><p>{t.hero.location}</p></div>
        </div>
        <h1>{site.shortName}<span aria-hidden="true" /></h1>
        <p className="role">{t.hero.title}</p>
        <p className="summary">{t.hero.subtitle}</p>
        <div className="intro-links">
          <a href="#projects" className="action primary">{t.hero.viewProjects}<ArrowIcon className="rotate-90" /></a>
          <div className="cv-actions">
            <CvLink />
            <CvDownload variant="link" />
          </div>
        </div>
      </div>
      <BrightonTicket />
    </Container>
  );
}

"use client";

import { useRef, useState } from "react";
import { useI18n } from "@/i18n/I18nProvider";
import { site } from "@/content/site";
import { ArrowIcon, Container } from "@/components/ui/primitives";
import { CvDownload, CvLink } from "@/components/ui/CvDownload";

export function Contact() {
  const { t, ready, locale } = useI18n();
  const emailLink = useRef<HTMLAnchorElement>(null);
  const [copyStatus, setCopyStatus] = useState<"copied" | "manualCopy" | null>(null);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopyStatus("copied");
    } catch {
      const address = emailLink.current;
      const selection = window.getSelection();
      if (address && selection) {
        address.focus();
        const range = document.createRange();
        range.selectNodeContents(address);
        selection.removeAllRanges();
        selection.addRange(range);
      }
      setCopyStatus("manualCopy");
    }
  }

  return (
    <footer id="contact">
      <Container>
        <div className="contact-grid">
          <div>
            <h2>{t.nav.contact}</h2>
            <p>{t.contact.message}</p>
            <p>{t.contact.availability}</p>
          </div>
          <div>
            <a className="email" ref={emailLink} href={`mailto:${site.email}`}>
              {site.email}<ArrowIcon className="-rotate-45" />
            </a>
            <div className="social">
              {(["github", "linkedin"] as const).map(network => (
                <a key={network} href={site[network]} target="_blank" rel="noopener noreferrer">
                  {t.a11y[network]}<ArrowIcon className="-rotate-45" />
                  <span className="sr-only"> ({t.a11y.opensNewTab})</span>
                </a>
              ))}
              <button type="button" disabled={!ready} onClick={copyEmail}>{t.contact.copyEmail}</button>
              <span role="status">{copyStatus && t.contact[copyStatus]}</span>
            </div>
            <CvLink compact />
            <div className="downloads">
              <CvDownload language={locale} />
              <CvDownload language={locale === "en" ? "es" : "en"} />
            </div>
          </div>
        </div>
        <div className="sign-off">
          <span>Joan Vicent Oliver Rosell</span>
          <a href="#top">{t.footer.top}<ArrowIcon className="-rotate-90" /></a>
        </div>
      </Container>
    </footer>
  );
}

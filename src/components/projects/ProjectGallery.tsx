"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MouseEvent, type TouchEvent } from "react";
import Image from "next/image";
import type { ProjectImage } from "@/types";
import { useI18n } from "@/i18n/I18nProvider";
import { cases } from "@/content/cases";
import { ArrowIcon } from "@/components/ui/primitives";

/** Bilingual screenshot picker with keyboard navigation and a full-size viewer. */
export function ProjectGallery({
  images,
  projectId,
}: {
  images: ProjectImage[];
  projectId: string;
}) {
  const { t, locale, ready } = useI18n();
  const tour = cases[projectId].tour.map(step => ({
    ...step, index: images.findIndex(image => image.src.endsWith("/" + step.src)),
  })).filter(step => step.index >= 0);
  const [index, setIndex] = useState(tour[0]?.index ?? 0);
  const [zoom, setZoom] = useState(false);
  const count = images.length;
  const viewer = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const lastTrigger = useRef<HTMLButtonElement | null>(null);
  const [viewerOpen, setViewerOpen] = useState(false);
  const closing = useRef(false);
  const returnPoint = useRef({ url: "", top: 0 });
  const swipe = useRef<{ x: number; y: number } | null>(null);
  const viewerHash = `#gallery-${projectId}`;
  useEffect(() => {
    let restoreFrame = 0;
    const syncHistory = () => {
      const dialog = viewer.current;
      if (!dialog) return;
      cancelAnimationFrame(restoreFrame);
      closing.current = false;
      if (location.hash === viewerHash) {
        if (!dialog.open) dialog.showModal();
        setViewerOpen(true);
      } else if (dialog.open) {
        dialog.close();
        setViewerOpen(false);
        setZoom(false);
        // Restore after the browser has applied its own fragment scrolling.
        restoreFrame = requestAnimationFrame(() => {
          if (dialog.open) return;
          if (!returnPoint.current.url && location.hash === "#" + projectId) {
            opener.current?.focus();
            return;
          }
          if (location.href !== returnPoint.current.url) return;
          (lastTrigger.current ?? opener.current)?.focus({ preventScroll: true });
          window.scrollTo({ top: returnPoint.current.top, behavior: "instant" });
        });
      }
    };
    syncHistory();
    window.addEventListener("hashchange", syncHistory);
    window.addEventListener("pageshow", syncHistory);
    return () => {
      cancelAnimationFrame(restoreFrame);
      window.removeEventListener("hashchange", syncHistory);
      window.removeEventListener("pageshow", syncHistory);
    };
  }, [projectId, viewerHash]);

  const openViewer = (event: MouseEvent<HTMLButtonElement>) => {
    if (!viewer.current || viewer.current.open) return;
    lastTrigger.current = event.currentTarget;
    returnPoint.current = { url: location.href, top: window.scrollY };
    location.hash = viewerHash;
  };

  const closeViewer = () => {
    if (!closing.current && viewer.current?.open) {
      closing.current = true;
      if (returnPoint.current.url) window.history.back();
      else location.replace("#" + projectId);
    }
  };

  const go = useCallback(
    (next: number) => {
      setIndex(((next % count) + count) % count);
      setZoom(false);
    },
    [count],
  );

  function startSwipe(event: TouchEvent<HTMLDivElement>) {
    const touch = event.touches[0];
    // Leave the screen edges to native back/forward gestures and zoom to the browser.
    swipe.current = !zoom && event.touches.length === 1 && (window.visualViewport?.scale ?? 1) <= 1 &&
      touch.clientX > 24 && touch.clientX < window.innerWidth - 24
      ? { x: touch.clientX, y: touch.clientY } : null;
  }

  function endSwipe(event: TouchEvent<HTMLDivElement>) {
    const start = swipe.current;
    swipe.current = null;
    if (!start || zoom || event.touches.length) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 48 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      go(index + (dx < 0 ? 1 : -1));
    }
  }

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    if (!ready || e.target instanceof HTMLSelectElement) return;
    if (zoom || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(index - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(index + 1);
    }
  };

  if (!count) return null;
  const current = images[index];
  const preview = current.src.replace("/projects/", "/project-previews/");
  const active = tour.find(step => step.index === index);
  const title = (active?.label ?? current.label ?? current.caption)[locale];
  const crop = current.src.endsWith("17-verbs-review-answer-desktop-light-es.webp") ? "verbs" :
    current.src.endsWith("47-focus-countdown-desktop-light-es.webp") ? "focus-timer" : "";
  const picker = (
    <select aria-label={t.a11y.galleryGoTo} value={index} disabled={!ready}
      onChange={event => go(Number(event.target.value))}>
      {images.map((image, i) => <option key={image.src} value={i}>
        {i + 1} / {count} · {(image.label ?? image.caption)[locale]}
      </option>)}
    </select>
  );
  const previous = <button type="button" disabled={!ready} aria-label={t.a11y.galleryPrev}
    onClick={() => go(index - 1)}><ArrowIcon className="rotate-180" /></button>;
  const next = <button type="button" disabled={!ready} aria-label={t.a11y.galleryNext}
    onClick={() => go(index + 1)}><ArrowIcon /></button>;

  return (
    <div className="gallery" role="group" aria-label={t.a11y.gallery} onKeyDown={onKeyDown}>
      <div className="gallery-head">
        <h3>{title}</h3>
        <span aria-live="polite">{index + 1} / {count}</span>
      </div>
      <button className={`gallery-frame ${crop}`} type="button" aria-label={t.a11y.galleryFullSize}
        ref={opener} aria-haspopup="dialog" disabled={!ready} onClick={openViewer}>
        <picture key={current.src}>
          {!crop && <source media="(max-width: 540px)" srcSet={`${preview}.480.webp 1x, ${preview}.960.webp 2x`} />}
          <Image src={crop ? current.src : preview + ".960.webp"} alt={current.caption[locale]}
            width={960} height={540} loading="eager" />
        </picture>
      </button>
      <div className="gallery-controls">
        {previous}{next}
        <button type="button" className="text-link" aria-haspopup="dialog" onClick={openViewer} disabled={!ready}>
          {t.projects.screenshots.replace("{count}", String(count))}<ArrowIcon />
        </button>
      </div>
      <div className="tour" role="group" aria-label={t.projects.preview}>
        {tour.map(step => <button key={step.src} type="button" disabled={!ready}
          aria-pressed={index === step.index} onClick={() => go(step.index)}>{step.label[locale]}</button>)}
      </div>
      {picker}
      <dialog ref={viewer} aria-label={t.a11y.galleryFullSize}
        onCancel={event => { event.preventDefault(); closeViewer(); }} className="capture-viewer">
        <div className="viewer-head">
          <button type="button" aria-label={t.a11y.galleryClose} onClick={closeViewer}>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <path d="m6 6 12 12M18 6 6 18" />
            </svg>
          </button>
          <button type="button" onClick={() => setZoom(value => !value)} aria-pressed={zoom}>
            {zoom ? t.projects.zoomOut : t.projects.zoom}
          </button>
        </div>
        {viewerOpen && (
          <div className={zoom ? "viewer-image zoomed" : "viewer-image"} key={current.src} tabIndex={zoom ? 0 : undefined}
            onTouchStart={startSwipe} onTouchEnd={endSwipe} onTouchCancel={() => { swipe.current = null; }}>
            <Image src={current.src} alt={current.caption[locale]} width={1440} height={900} loading="eager" />
          </div>
        )}
        <div className="viewer-actions">{previous}
          <span role="status">{index + 1} / {count}<span className="sr-only"> · {current.caption[locale]}</span></span>
          {next}
        </div>
        {picker}
      </dialog>
    </div>
  );
}

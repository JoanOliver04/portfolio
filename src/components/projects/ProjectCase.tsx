import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { site } from "@/content/site";
import { cases } from "@/content/cases";
import type { Project, DeveloperTool } from "@/types";
import { useI18n } from "@/i18n/I18nProvider";
import { ArrowIcon, Container } from "@/components/ui/primitives";
import { ProjectGallery } from "./ProjectGallery";
import { FuelComparison } from "./FuelComparison";

function External({ href, children, primary = false }: { href: string; children: ReactNode; primary?: boolean }) {
  const { t } = useI18n();
  return (
    <a className={primary ? "action primary" : "text-link"} href={href} target="_blank" rel="noopener noreferrer">
      {children}<ArrowIcon className="-rotate-45" />
      <span className="sr-only"> ({t.a11y.opensNewTab})</span>
    </a>
  );
}

function FitFlow() {
  const { t } = useI18n();
  return (
    <ol className="fit-flow">
      {t.projects.fitFlow.map(([title, detail]) => (
        <li key={title}><strong>{title}</strong><p>{detail}</p></li>
      ))}
    </ol>
  );
}

type Entry = Project | DeveloperTool;

function CopyProjectLink({ id }: { id: string }) {
  const { t, locale } = useI18n();
  const [status, setStatus] = useState<"idle" | "copied" | "manual">("idle");
  const input = useRef<HTMLInputElement>(null);
  const url = new URL("/" + locale + "#" + id, site.url).href;

  useEffect(() => {
    if (status === "manual") input.current?.select();
    if (status !== "copied") return;
    const timeout = window.setTimeout(() => setStatus("idle"), 2500);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copy() {
    try {
      await navigator.clipboard.writeText(url);
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="project-share">
      <button type="button" className="text-link" onClick={copy}>
        <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none"
          stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M10 13.5a4.5 4.5 0 0 0 6.4 0l4-4a4.5 4.5 0 0 0-6.4-6.4l-2.2 2.2M14 10.5a4.5 4.5 0 0 0-6.4 0l-4 4a4.5 4.5 0 0 0 6.4 6.4l2.2-2.2" />
        </svg>
        <span aria-live="polite">{status === "copied" ? t.projects.linkCopied : t.projects.copyLink}</span>
      </button>
      {status === "manual" && (
        <label>{t.projects.selectLink}
          <input ref={input} readOnly value={url} onFocus={event => event.currentTarget.select()} />
        </label>
      )}
    </div>
  );
}

export function ProjectCase({ project, active, next }: { project: Entry; active: boolean; next: Entry }) {
  const { t, locale } = useI18n();
  const { id, images } = project;
  const story = cases[id];
  const nextCover = next.images?.[0]?.thumbnail?.replace("/project-covers/", "/project-previews/");
  const tool = "repositoryUrl" in project ? project : null;
  const app = "github" in project ? project : null;
  const wide = app?.wide;
  const source = tool?.repositoryUrl ?? app?.github;
  const tech = tool?.technologies ?? app?.tech ?? [];
  const demo = tool?.demoUrl?.[locale] ?? app?.liveUrl;
  const gallery = active && images?.length ? <ProjectGallery images={images} projectId={id} /> : null;

  return (
    <article id={id} tabIndex={-1} aria-labelledby={id + "-title"} className="project-case">
      <span className="gallery-target" id={"gallery-" + id} hidden />
      <Container>
        <div className="case-nav">
          <a className="text-link" href={"#index-" + id}><ArrowIcon className="rotate-180" />{t.projects.backToIndex}</a>
          <a href={"#" + next.id} className="text-link"><span className="sr-only">{t.projects.next} </span>{next.name}<ArrowIcon /></a>
        </div>
        <div className="case-grid">
          <div className="case-intro">
            <h2 id={id + "-title"}>{project.name}</h2>
            <p className="category">{story.field[locale]}</p>
            {wide && <h3>{story.question[locale]}</h3>}
            <p className="case-summary">{story.summary[locale]}</p>
            <div className="case-links">
              {demo && <External href={demo} primary>{tool ? t.productivityApps.tryDemo : t.projects.viewDemo}</External>}
              {tool?.releaseUrl ? <External href={tool.releaseUrl} primary>{t.productivityApps.downloadWindows}</External> : null}
              {source && <External href={source} primary={!demo && !tool?.releaseUrl}>
                {app?.repoType === "showcase" ? t.projects.viewShowcase : t.projects.viewSource}
              </External>}
              {tool?.liveUrl && <External href={tool.liveUrl[locale]}>{t.productivityApps.liveDemo}</External>}
            </div>
            <p className="stack">{tech.slice(0, 5).join(", ")}</p>
          </div>
          {id === "data-fuel" ? <FuelComparison /> : id === "fitprompt" ? <FitFlow /> : gallery}
        </div>
        <noscript>
          {images?.map(image => <p key={image.src}><a href={image.src}>{image.caption[locale]}</a></p>)}
        </noscript>
      </Container>
      <div className="case-note">
        <Container>
          <div>
            <h3>{wide ? t.projects.more : story.question[locale]}</h3>
            {wide && <p>{story.answer[locale]}</p>}
          </div>
          {wide ? gallery : <div>
            <p>{story.answer[locale]}</p>
            {story.evidence && <External href={story.evidence}>{t.projects.explore}</External>}
          </div>}
        </Container>
      </div>
      <Container>
        <details className="technical">
          <summary>{wide ? t.projects.explore : t.projects.more}</summary>
          <p>{tool?.details[locale] ?? app?.product[locale]}</p>
          <ul>{project.highlights[locale].map(note => <li key={note}>{note}</li>)}</ul>
          <p>{tech.join(" · ")}</p>
          {app?.metrics && <p>{app.metrics.map(m => m[locale]).join(" · ")}</p>}
          {app?.note && <p>{app.note[locale]}</p>}
          {tool?.license === "MIT" && <p>{locale === "es" ? "Licencia MIT" : "MIT license"}</p>}
        </details>
        <div className="case-end">
          {active && <CopyProjectLink id={id} />}
          <a className="next-case" href={"#" + next.id}>
            {nextCover && <Image src={nextCover} alt="" width={100} height={64} />}
            <span>{t.projects.next}<strong>{next.name}</strong></span>
            <ArrowIcon />
          </a>
        </div>
      </Container>
    </article>
  );
}

import type { ReactNode } from "react";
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

export function ProjectCase({ project, active, next }: { project: Entry; active: boolean; next: Entry }) {
  const { t, locale } = useI18n();
  const { id, images } = project;
  const story = cases[id];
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
      </Container>
    </article>
  );
}

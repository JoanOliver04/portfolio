import Image from "next/image";
import { projectIndex } from "@/content/projectIndex";
import { useI18n } from "@/i18n/I18nProvider";
import { ArrowIcon } from "@/components/ui/primitives";

// Preserve section links used before the index and cases shared one screen.
const legacySection: Partial<Record<string, string>> = {
  lexora: "productivity-apps",
  "media-batch-converter": "developer-tools",
};

export function ProjectIndex({ remember }: { remember: (link: HTMLAnchorElement) => void }) {
  const { locale, t } = useI18n();
  return (
    <div className="projects-index wrap">
      <div className="index-heading">
        <h2>{t.projects.title}</h2>
        <p>{t.projects.subtitle}</p>
      </div>
      <nav aria-label={t.projects.indexLabel}>
        <ul>
          {projectIndex.map(project => {
            const cover = project.images?.[0];
            return (
              <li key={project.id} id={legacySection[project.id]}>
                <a id={`index-${project.id}`} href={`#${project.id}`} onClick={event => remember(event.currentTarget)}>
                  {cover && <div className="cover">
                    <picture>
                      {cover.thumbnail && <source media="(max-width: 40rem)"
                        srcSet={cover.thumbnail.replace("/project-covers/", "/project-previews/")} />}
                      <Image src={cover.thumbnail ?? cover.src} alt="" fill />
                    </picture>
                  </div>}
                  <div className="index-copy">
                    <strong>{project.name}<ArrowIcon /></strong>
                    <span>{project.indexSummary[locale]}</span>
                  </div>
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
}

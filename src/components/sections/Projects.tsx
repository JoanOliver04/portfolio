"use client";

import { useI18n } from "@/i18n/I18nProvider";
import { projects } from "@/content/projects";
import { productivityApps } from "@/content/developerTools";
import { Container, Section, SectionHeading } from "@/components/ui/primitives";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { FuelComparison } from "@/components/projects/FuelComparison";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { WideProjectCard } from "@/components/projects/WideProjectCard";
import { ProductivityApps } from "@/components/sections/ProductivityApps";

export function Projects() {
  const { t } = useI18n();

  const priority = projects.filter((p) => p.category === "ai");
  const foundations = projects.filter((p) => p.category !== "ai");

  return (
    <Section id="projects">
      <Container>
        <SectionHeading eyebrow={t.projects.eyebrow} title={t.projects.title} lead={t.projects.subtitle} />
        <ProjectIndex />

        {productivityApps.length > 0 ? (
          <div id="productivity-apps" className="mt-12">
            <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-label text-accent">
              <span aria-hidden="true" className="h-px w-6 bg-accent/60" />
              {t.projects.liveEyebrow}
            </p>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              {t.projects.liveLead}
            </p>
            <div className="mt-6">
              <ProductivityApps />
            </div>
          </div>
        ) : null}

        <div className="mt-16">
          <div className="flex items-center gap-4">
            <h3 className="font-display text-xl font-semibold tracking-tight text-text">
              {t.projects.aiTitle}
            </h3>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {t.projects.aiLead}
          </p>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {priority.map((project, i) => (
            <Reveal
              key={project.id}
              delay={project.wide ? 0 : (i % 2) * 80}
              className={project.wide ? "min-w-0 md:col-span-2" : "h-full min-w-0"}
            >
              {project.wide ? (
                <WideProjectCard project={project} sideContent={project.id === "data-fuel" ? <FuelComparison /> : undefined} />
              ) : (
                <ProjectCard project={project} />
              )}
            </Reveal>
          ))}
        </div>

        {/* Foundations */}
        <div className="mt-16">
          <div className="flex items-center gap-4">
            <h3 className="font-display text-xl font-semibold tracking-tight text-text">
              {t.projects.moreTitle}
            </h3>
            <span className="h-px flex-1 bg-border" aria-hidden="true" />
          </div>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
            {t.projects.moreSubtitle}
          </p>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            {foundations.map((project, i) => (
              <Reveal key={project.id} as="div" delay={i * 80} className="h-full">
                <ProjectCard project={project} />
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </Section>
  );
}

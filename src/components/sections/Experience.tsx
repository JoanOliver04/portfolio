"use client";

import { experiences } from "@/content/experience";
import { useI18n } from "@/i18n/I18nProvider";
import { Container } from "@/components/ui/primitives";

export function Experience() {
  const { locale, t } = useI18n();
  return (
    <section className="internships" id="experience">
      <Container>
        <div>
          <h2>{t.nav.experience}</h2>
          <p>{t.experience.title}</p>
        </div>
        {experiences.map(job => (
          <div key={job.company}>
            <p className="period">
              <span>{job.period[locale]}</span> <span>{job.shortLocation}</span>
            </p>
            <h3>{job.company}</h3>
            <p className="job-role">{job.role[locale]}</p>
            <p>{job.summary[locale]}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}

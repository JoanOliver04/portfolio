"use client";

import { education } from "@/content/education";
import { useI18n } from "@/i18n/I18nProvider";
import { Container, ArrowIcon } from "@/components/ui/primitives";

const examples = [
  ["TypeScript y Next.js", "TypeScript and Next.js", "Las sesiones de estudio de Lexora", "Study sessions in Lexora", "lexora"],
  ["Python y FastAPI", "Python and FastAPI", "El cálculo del coste en Data Fuel", "Total cost in Data Fuel", "data-fuel"],
  ["PostgreSQL y Supabase", "PostgreSQL and Supabase", "Las sesiones de Enfoque en Planora", "Focus sessions in Planora", "planora"],
];

export function Education() {
  const { t, locale } = useI18n();
  const es = locale === "es";
  return (
    <section id="education">
      <Container className="credentials">
        <div>
          <h2>{t.nav.education}</h2>
          {education.map(course => (
            <div className="course" key={course.title.en}>
              <span>{course.period[locale].slice(-4)}</span>
              <div><h3>{course.title[locale]}</h3><p>{course.school[locale]}</p></div>
            </div>
          ))}
          <p>{t.education.languages}</p>
        </div>
        <div id="tech">
          <h2>{t.education.tech}</h2>
          {examples.map(([name, en, description, english, id]) => (
            <a key={id} href={`#${id}`}>
              <div><h3>{es ? name : en}</h3><p>{es ? description : english}</p></div>
              <ArrowIcon />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}

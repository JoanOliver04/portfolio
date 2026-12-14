import type { Metadata } from "next";
import Image from "next/image";
import { ArrowIcon } from "@/components/ui/primitives";
import { CvDownload } from "@/components/ui/CvDownload";
import { LanguageToggle, ThemeToggle } from "@/components/ui/Toggles";
import { cv, cvProjects, qualifications } from "@/content/cv";
import { dictionary } from "@/content/dictionary";
import { experiences } from "@/content/experience";
import { projectIndex } from "@/content/projectIndex";
import { locationEn, locationEs, site } from "@/content/site";
import type { Locale } from "@/types";
import styles from "./cv.module.css";

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const { description, role } = cv[lang];
  const title = `CV — ${site.name} · ${role}`;
  const url = `/${lang}/cv`;
  const images = [site.ogImage[lang]];
  return {
    title: { absolute: title }, description,
    alternates: { canonical: url, languages: { es: "/es/cv", en: "/en/cv" } },
    openGraph: {
      title, description, url, images, type: "website", siteName: site.name,
      locale: lang === "es" ? "es_ES" : "en_US",
      alternateLocale: lang === "es" ? "en_US" : "es_ES",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}

function List({ items }: { items: string[] }) {
  return <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>;
}

export default async function CvPage({ params }: Props) {
  const { lang } = await params;
  const t = cv[lang];
  const { nav } = dictionary[lang];
  const home = "/" + lang;
  const contacts = [
    [t.portfolio, home, site.url + home],
    ["LinkedIn", site.linkedin, site.linkedin],
    ["GitHub", site.github, site.github],
  ];
  return (
    <div className={styles.page}>
      <nav className={styles.bar} aria-label="CV">
        <a href={home}><ArrowIcon className="rotate-180" />{t.back}</a>
        <div>
          <LanguageToggle cv />
          <ThemeToggle className={styles.theme} />
          <CvDownload variant="primary" />
        </div>
      </nav>
      <main className={styles.sheet}>
        <header className={styles.header}>
          <div>
            <h1>{site.name}<span aria-hidden="true">.</span></h1>
            <p>{t.role}</p>
          </div>
          <div className={styles.photo}>
            <Image src="/profile.jpg" alt="" width={112} height={112} priority />
          </div>
          <div className={styles.address}>
            <span>{lang === "es" ? locationEs : locationEn}</span>
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </header>
        <div className={styles.body}>
          <p className={styles.summary}>{t.summary}</p>
          <div className={styles.primary}>
            <section>
              <h2>{t.experience}</h2>
              {experiences.map(({ company, period }) => {
                const job = t.placements[company];
                return (
                  <div className={styles.entry} key={company}>
                    <div className={styles.row}><h3>{company}</h3><span>{period[lang]}</span></div>
                    <p className={styles.position}>{job.role}</p>
                    {job.paragraphs.map(line => <p key={line}>{line}</p>)}
                  </div>
                );
              })}
            </section>
            <section>
              <h2>{t.projects}</h2>
              {cvProjects.map(({ id, stack, description }) => {
                const project = projectIndex.find(item => item.id === id)!;
                const code = "github" in project ? project.github : project.repositoryUrl;
                const demo = "demoUrl" in project && project.demoUrl?.[lang];
                return (
                  <div className={styles.entry} key={id}>
                    <div className={styles.row}>
                      <h3><a href={home + "#" + id}>{project.name}</a></h3>
                      <div className={styles.links}>
                        {demo && <a href={demo}>Demo<span className="sr-only"> · {project.name}</span></a>}
                        <a href={code}>{t.code}<span className="sr-only"> · {project.name}</span></a>
                      </div>
                    </div>
                    <p className={styles.stack}>{stack}</p>
                    <p>{description[lang]}</p>
                  </div>
                );
              })}
            </section>
            <section className={styles.education}>
              <h2>{nav.education}</h2>
              {qualifications.map(({ title, school, years }) => (
                <div key={years} className={styles.entry}>
                  <h3>{title[lang]}</h3>
                  <div className={styles.row}>{school}<span>{years}</span></div>
                </div>
              ))}
            </section>
          </div>
          <div className={styles.side}>
            <section>
              <h2>{nav.contact}</h2>
              {contacts.map(([label, href, url]) => (
                <div key={label}>
                  <h3>{label}</h3>
                  <a href={href}>{url.replace(/^https:\/\/(www\.)?/, "").replace(/\/$/, "")}</a>
                </div>
              ))}
            </section>
            <section>
              <h2>{t.technologies}</h2>
              {t.groups.map(([area, skills]) => <div key={area}><h3>{area}</h3><p>{skills}</p></div>)}
            </section>
            <section><h2>{t.skills}</h2><List items={t.strengths} /></section>
            <section><h2>{t.languages}</h2><List items={t.fluency} /></section>
            <section className={styles.availability}><h2>{t.availability}</h2><List items={t.conditions} /></section>
          </div>
        </div>
      </main>
    </div>
  );
}

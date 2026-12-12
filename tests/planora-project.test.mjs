import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const contentPath = new URL("../src/content/developerTools.ts", import.meta.url);
const componentPath = new URL("../src/components/sections/ProductivityApps.tsx", import.meta.url);
const pagePath = new URL("../src/components/Portfolio.tsx", import.meta.url);
const projectsPath = new URL("../src/content/projects.ts", import.meta.url);

test("Planora is presented as a bilingual productivity app", async () => {
  const content = await readFile(contentPath, "utf8");

  assert.match(content, /id: "planora"/);
  assert.match(content, /export const productivityApps/);
  const apps = content.split("export const developerTools")[0];
  assert.match(apps, /id: "lexora"[\s\S]*id: "planora"/);
  assert.match(content, /https:\/\/github\.com\/JoanOliver04\/planora/);
  assert.match(content, /A planner I built from scratch/);
  assert.match(content, /Un planificador que construí desde cero/);
  for (const locale of ["en", "es"]) {
    const home = `https://planora-lake-one.vercel.app/${locale}`;
    assert.ok(content.includes(`${locale}: "${home}"`));
    assert.ok(content.includes(`${locale}: "${home}/demo"`));
  }
  const images = [...content.matchAll(/\/projects\/planora\/(\d{2}-[a-z-]+\.webp)/g)].map((match) => match[1]);
  assert.equal(images.length, 14);
  assert.equal(new Set(images).size, images.length);
  assert.deepEqual(images.slice(0, 2), ["01-landing-desktop-light-en.webp", "08-week-desktop-light-es.webp"]);
  assert.ok(images.includes("56-focus-active-mobile-dark-es.webp"));
  assert.match(content, /Personal project · In production · Used daily/);
  assert.match(content, /Proyecto personal · En producción · Uso diario/);

  const academicProjects = await readFile(projectsPath, "utf8");
  assert.doesNotMatch(academicProjects, /id: "planora"/);
});

test("Productivity apps lead the Projects section before the AI list", async () => {
  const component = await readFile(componentPath, "utf8");
  const page = await readFile(pagePath, "utf8");
  const projectsSection = await readFile(
    new URL("../src/components/sections/Projects.tsx", import.meta.url),
    "utf8",
  );

  assert.match(component, /productivityApps\.map/);
  assert.match(component, /t\.productivityApps/);
  assert.match(projectsSection, /id="productivity-apps"/);
  assert.match(projectsSection, /<ProductivityApps \/>/);
  assert.ok(projectsSection.indexOf("<ProductivityApps />") < projectsSection.indexOf("aiTitle"));
  assert.ok(projectsSection.indexOf("aiTitle") < projectsSection.indexOf("<WideProjectCard"));
  assert.ok(page.indexOf("<Projects />") < page.indexOf("<DeveloperTools />"));
  assert.doesNotMatch(page, /<ProductivityApps \/>/);
});

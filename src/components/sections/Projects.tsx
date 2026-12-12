"use client";

import { useEffect, useRef, useState } from "react";
import { projectIndex } from "@/content/projectIndex";
import { ProjectIndex } from "@/components/projects/ProjectIndex";
import { ProjectCase } from "@/components/projects/ProjectCase";

export function Projects() {
  const [active, setActive] = useState("");
  const origin = useRef<{ id: string; top: number } | null>(null);

  useEffect(() => {
    let frame = 0;
    let previous = "";
    function sync() {
      const hash = location.hash.slice(1);
      const id = hash.replace(/^gallery-/, "");
      const project = projectIndex.find(item => item.id === id);
      setActive(project?.id ?? "");
      cancelAnimationFrame(frame);
      // The gallery owns focus while its dialog opens and closes.
      if (project && previous !== id && hash === id) {
        frame = requestAnimationFrame(() => {
          const article = document.getElementById(id);
          if (!article || (article.contains(document.activeElement) && article !== document.activeElement)) return;
          article.focus({ preventScroll: true });
          article.scrollIntoView({ block: "start", behavior: "instant" });
        });
      } else if (hash.startsWith("index-") || (previous && hash === "projects")) {
        const linkId = hash === "projects" ? "index-" + previous : hash;
        frame = requestAnimationFrame(() => {
          const link = document.getElementById(linkId);
          if (!link) return;
          link.focus({ preventScroll: true });
          const saved = origin.current;
          if (saved?.id === linkId && saved.top > 0 && saved.top < innerHeight - 44) {
            window.scrollBy({ top: link.getBoundingClientRect().top - saved.top, behavior: "instant" });
          } else {
            link.scrollIntoView({ block: "center", behavior: "instant" });
          }
        });
      }
      previous = project?.id ?? "";
    }
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("pageshow", sync);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("pageshow", sync);
    };
  }, []);

  return (
    <section id="projects">
      <ProjectIndex remember={link => { origin.current = { id: link.id, top: link.getBoundingClientRect().top }; }} />
      {projectIndex.map((project, i) => (
        <ProjectCase key={project.id} project={project} active={active === project.id}
          next={projectIndex[(i + 1) % projectIndex.length]} />
      ))}
    </section>
  );
}

import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function Portfolio() {
  return (
    <>
      <div id="top" />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
    </>
  );
}

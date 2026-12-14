import type { Experience } from "@/types";

/**
 * Internships are presented as internships. No responsibilities, results,
 * clients or achievements beyond what can be stated plainly and truthfully.
 */
export const experiences = [
  {
    role: {
      en: "Full-stack developer intern",
      es: "Desarrollador full stack (DAW)",
    },
    company: "Imagina IT Solutions" as const,
    shortLocation: "Sueca, Valencia",
    location: { en: "Sueca, Valencia, Spain", es: "Sueca, Valencia, España" },
    period: { en: "Feb 2025 – May 2025", es: "feb 2025 – may 2025" },
    summary: {
      en: "A client needed to see discrepancies for each machine. I built a chart view in Next.js for the internal web app and updated ImaCash, the desktop app built with C# and .NET.",
      es: "Un cliente necesitaba consultar las discrepancias de cada máquina. Creé una vista con gráficos en Next.js para la web interna y adapté ImaCash, la aplicación de escritorio en C# y .NET.",
    },
    tech: ["Next.js", "C#", ".NET", "MongoDB", "MySQL", "Redis"],
  },
  {
    role: {
      en: "Software development intern",
      es: "Desarrollador de software (DAM)",
    },
    company: "Recreativos Alzimatic S.L." as const,
    shortLocation: "Alzira, Valencia",
    location: { en: "Alzira, Valencia, Spain", es: "Alzira, Valencia, España" },
    period: { en: "Mar 2024 – Jun 2024", es: "mar 2024 – jun 2024" },
    summary: {
      en: "A fellow intern and I built a Python tool that ranked visits by priority and exported a CSV file for the provider’s route planner. The company adopted our tool to schedule its technicians’ daily visits.",
      es: "Un compañero y yo desarrollamos una herramienta en Python que ordenaba las visitas por prioridad y generaba un CSV para el planificador de rutas del proveedor. La empresa adoptó nuestra herramienta para organizar el trabajo diario de sus técnicos.",
    },
    tech: ["Python", "MySQL", "GitHub"],
  },
] satisfies Experience[];

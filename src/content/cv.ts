import type { Locale, Localized } from "@/types";

export const cvProjects = [
  {
    id: "lexora",
    stack: "Next.js, React, TypeScript, PostgreSQL, Supabase",
    description: {
      es: "Integré el algoritmo FSRS para programar los repasos de vocabulario y gramática. PostgreSQL guarda la próxima fecha y el historial en una transacción y evita duplicados si se reintenta el envío.",
      en: "I integrated FSRS to schedule vocabulary and grammar reviews. PostgreSQL saves the next review date and the review history in a single transaction. This prevents duplicates if a submission is retried.",
    },
  },
  {
    id: "planora",
    stack: "Next.js, TypeScript, Supabase, PWA",
    description: {
      es: "Desarrollé una agenda para organizar tareas, citas y hábitos. El temporizador de concentración funciona sin conexión y permite retomar la sesión en otro dispositivo.",
      en: "I built a planner for tasks, appointments and habits. The focus timer works offline and lets users resume a session on another device.",
    },
  },
  {
    id: "data-fuel",
    stack: "Python, FastAPI, SQLAlchemy, React, scikit-learn",
    description: {
      es: "Desarrollé una API que compara gasolineras con los precios del MITECO y el coste del trayecto. Predice precios y explica las recomendaciones con SHAP. El proyecto tiene 690 pruebas automatizadas y un 86 % de cobertura.",
      en: "I built an API that compares petrol stations using MITECO fuel prices and travel costs. It forecasts prices and uses SHAP to explain its recommendations. The project has 690 automated tests and 86% code coverage.",
    },
  },
  {
    id: "fitprompt",
    stack: "Next.js, TypeScript, PostgreSQL, Prisma",
    description: {
      es: "Coordiné el reparto de tareas en un equipo de dos e integré la IA que genera rutinas y menús personalizados. Participé en el diseño de la base de datos. El proyecto obtuvo un 10/10.",
      en: "I coordinated tasks for our two-person team and integrated the AI that generates personalised workout and meal plans. I also helped design the database. The project received a grade of 10/10.",
    },
  },
] satisfies { id: string; stack: string; description: Localized }[];

export const qualifications = [
  {
    title: { es: "Especialización en Inteligencia Artificial y Big Data", en: "Specialisation in Artificial Intelligence and Big Data" },
    school: "IES Sant Vicent Ferrer, Algemesí", years: "2025 – 2026",
  },
  {
    title: { es: "Técnico Superior en Desarrollo de Aplicaciones Web (DAW)", en: "Higher Vocational Training in Web Application Development (DAW)" },
    school: "IES Sant Vicent Ferrer, Algemesí", years: "2024 – 2025",
  },
  {
    title: { es: "Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)", en: "Higher Vocational Training in Multiplatform Application Development (DAM)" },
    school: "Xúquer Centre Educatiu, Alzira", years: "2022 – 2024",
  },
];

type Placement = { role: string; paragraphs: string[] };
type Resume = {
  back: string;
  role: string;
  description: string;
  summary: string;
  experience: string;
  placements: Record<"Imagina IT Solutions" | "Recreativos Alzimatic S.L.", Placement>;
  projects: string;
  code: string;
  portfolio: string;
  technologies: string;
  groups: [string, string][];
  skills: string;
  strengths: string[];
  languages: string;
  fluency: string[];
  availability: string;
  conditions: string[];
};

export const cv: Record<Locale, Resume> = {
  es: {
    back: "Volver al portfolio",
    role: "Desarrollador Full Stack Junior",
    description: "CV de Joan V. Oliver Rosell, desarrollador full stack junior en Valencia. Prácticas, formación y proyectos con TypeScript y Python.",
    summary: "Desarrollo aplicaciones web y APIs con TypeScript y Python. Soy técnico superior en DAM y DAW, con especialización en IA y Big Data. En mis prácticas en Alzimatic ayudé a automatizar la planificación diaria de rutas. Creé y mantengo Lexora y Planora, que uso a diario para estudiar inglés y organizar mi semana. Busco mi primer puesto a jornada completa para desarrollar, probar y mejorar aplicaciones en equipo.",
    experience: "Experiencia en prácticas",
    placements: {
      "Imagina IT Solutions": {
        role: "Desarrollador Full Stack en prácticas en Sueca",
        paragraphs: [
          "A petición de un cliente, creé en Next.js una vista con gráficos de discrepancias por máquina y adapté ImaCash, la aplicación de escritorio en C# y .NET.",
          "Trabajé con MongoDB, MySQL y Redis en la aplicación interna. Presenté avances en las reuniones semanales y propuse nuevas tareas al terminar las asignadas.",
        ],
      },
      "Recreativos Alzimatic S.L.": {
        role: "Desarrollador de software en prácticas en Alzira",
        paragraphs: [
          "Junto a un compañero, desarrollé una herramienta en Python que ordenaba las visitas por prioridad y exportaba los datos en CSV para el planificador de rutas.",
          "Evaluamos soluciones de geolocalización y nos coordinamos con el proveedor elegido. La empresa adoptó la herramienta para organizar las rutas de sus técnicos.",
        ],
      },
    },
    projects: "Proyectos destacados",
    code: "Código",
    portfolio: "Portafolio",
    technologies: "Tecnologías",
    groups: [
      ["Frontend y móvil", "TypeScript, JavaScript, React, Next.js, Angular, HTML, CSS y Flutter"],
      ["Backend", "Python, FastAPI, C#, .NET, Java, PHP y APIs REST"],
      ["Datos", "SQL, PostgreSQL, MySQL, MongoDB, Redis y Supabase"],
      ["Pruebas y CI/CD", "Git, GitHub Actions, Docker y pruebas unitarias, de integración y E2E con pytest, Vitest y Playwright"],
    ],
    skills: "Habilidades personales",
    strengths: ["Aprendizaje autónomo", "Iniciativa y proactividad", "Trabajo en equipo", "Planificación y organización", "Pensamiento analítico y resolución de problemas", "Orientación a la calidad y mejora continua"],
    languages: "Idiomas",
    fluency: ["Español y valenciano nativos", "Inglés B1"],
    availability: "Disponibilidad",
    conditions: ["Incorporación inmediata", "Jornada completa", "Remoto desde España", "Presencial o híbrido en la zona de Valencia"],
  },
  en: {
    back: "Back to portfolio",
    role: "Junior Full-Stack Developer",
    description: "Joan V. Oliver Rosell’s CV. Junior full-stack developer in Valencia, Spain. Internships, education and projects built with TypeScript and Python.",
    summary: "I build web applications and APIs with TypeScript and Python. I hold advanced vocational qualifications in web and multiplatform development and a specialisation in AI and Big Data. At Alzimatic, I helped automate daily route planning. I built and maintain Lexora and Planora, which I use daily to study English and plan my week. I’m looking for my first full-time role building, testing and improving software as part of a team.",
    experience: "Internships",
    placements: {
      "Imagina IT Solutions": {
        role: "Full-Stack Developer Intern in Sueca",
        paragraphs: [
          "At a client’s request, I built a Next.js dashboard to chart discrepancies by machine and updated ImaCash, a desktop application built with C# and .NET.",
          "I worked with MongoDB, MySQL and Redis on an internal application. I shared updates at weekly meetings and suggested new tasks as I completed my own.",
        ],
      },
      "Recreativos Alzimatic S.L.": {
        role: "Software Developer Intern in Alzira",
        paragraphs: [
          "A colleague and I built a Python tool that ranked service visits by priority and exported the data as a CSV file for the route planner.",
          "We evaluated geolocation services and worked with the chosen provider. The company adopted our tool to plan its technicians’ routes.",
        ],
      },
    },
    projects: "Selected projects",
    code: "Code",
    portfolio: "Portfolio",
    technologies: "Technologies",
    groups: [
      ["Front end and mobile", "TypeScript, JavaScript, React, Next.js, Angular, HTML, CSS and Flutter"],
      ["Back end", "Python, FastAPI, C#, .NET, Java, PHP and REST APIs"],
      ["Data", "SQL, PostgreSQL, MySQL, MongoDB, Redis and Supabase"],
      ["Testing and CI/CD", "Git, GitHub Actions, Docker, unit, integration and E2E testing with pytest, Vitest and Playwright"],
    ],
    skills: "Soft skills",
    strengths: ["Independent learning", "Initiative and proactivity", "Teamwork", "Planning and organisation", "Analytical thinking and problem solving", "Commitment to quality and continuous improvement"],
    languages: "Languages",
    fluency: ["Native Spanish and Valencian", "English (B1)"],
    availability: "Availability",
    conditions: ["Available immediately", "Full-time roles", "Remote within Spain", "On-site or hybrid in the Valencia area"],
  },
};

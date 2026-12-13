import type { DeveloperTool } from "@/types";

/**
 * Public productivity products and developer utilities shown separately from academic
 * portfolio work. Entries must link only to verifiable public resources.
 */
export const productivityApps: DeveloperTool[] = [
  {
    id: "lexora",
    name: "Lexora",
    indexSummary: {
      en: "Learn languages with flashcards and spaced repetition.",
      es: "Estudia idiomas con tarjetas y repasos espaciados.",
    },
    description: {
      en: "I built Lexora to study English with my own material. I use it to organise vocabulary, grammar and phrases into decks and review them throughout the week.",
      es: "Creé Lexora para estudiar inglés con mi propio material. La uso para organizar vocabulario, gramática y frases en mazos y repasarlos durante la semana.",
    },
    details: {
      en: "I can follow the daily review queue or practise selected decks at my own pace. The public Brighton demo takes you through a flashcard, a grammar exercise and a station announcement, then shows when FSRS would schedule your next review.",
      es: "Puedo seguir la cola diaria de repasos o practicar los mazos que elija a mi ritmo. La demo pública de Brighton incluye una tarjeta, un ejercicio de gramática y un anuncio de estación. Al terminar, muestra cuándo programaría FSRS el siguiente repaso.",
    },
    highlights: {
      en: [
        "Each card keeps its own learning state. PostgreSQL saves the new schedule and its review log in one transaction, so retrying a save does not duplicate a review.",
        "Choose the language and level you want to study. Import your own decks from TXT or CSV files, preview the cards and check for duplicates before saving.",
        "Course statistics show review activity, difficult cards and upcoming reviews. Each account can download and restore a backup, including model audio.",
        "Installable bilingual PWA with keyboard controls and private courses protected by Supabase row-level security.",
      ],
      es: [
        "Cada tarjeta tiene su propio estado de aprendizaje. PostgreSQL guarda la nueva fecha y el historial en una transacción, de modo que reintentar el guardado no duplica el repaso.",
        "Elige el idioma y el nivel que quieres estudiar. Puedes importar tus propios mazos en TXT o CSV, revisar las tarjetas y detectar duplicados antes de guardarlas.",
        "Las estadísticas del curso muestran actividad, tarjetas difíciles y próximos repasos. Cada cuenta puede descargar y restaurar una copia con sus audios modelo.",
        "PWA bilingüe instalable con atajos de teclado y cursos privados protegidos por permisos por fila en Supabase.",
      ],
    },
    images: [
      {
        "src": "/projects/lexora/01-landing-desktop-light-en.webp",
        "thumbnail": "/project-covers/lexora-d29cf9db43.webp",
        "aspectRatio": "1440 / 750",
        "label": {
          "en": "Welcome",
          "es": "Portada"
        },
        "caption": {
          "en": "Public Lexora homepage with the Brighton demo",
          "es": "Portada pública de Lexora con la demo de Brighton"
        }
      },
      {
        "src": "/projects/lexora/01-today-desktop-es.webp",
        "aspectRatio": "1440 / 1050",
        "label": {
          "en": "Today",
          "es": "Hoy"
        },
        "caption": {
          "en": "Today dashboard with four cards due and shortcuts to study, organise decks and import material",
          "es": "Panel Hoy con cuatro tarjetas pendientes y accesos a estudio, mazos e importación"
        }
      },
      {
        "src": "/projects/lexora/15-verbs-session-setup-desktop-light-es.webp",
        "aspectRatio": "1142 / 1076",
        "label": {
          "en": "Set up a Verbs review",
          "es": "Preparar un repaso de Verbs"
        },
        "caption": {
          "en": "Review setup with only the Verbs deck selected",
          "es": "Preparación del repaso con el mazo Verbs como única selección"
        }
      },
      {
        "src": "/projects/lexora/16-verbs-review-card-desktop-light-es.webp",
        "aspectRatio": "1440 / 1034",
        "label": {
          "en": "Verbs review card",
          "es": "Tarjeta de repaso de Verbs"
        },
        "caption": {
          "en": "Active recall prompt before Lexora reveals the English verb",
          "es": "Tarjeta de recuperación activa antes de que Lexora revele el verbo en inglés"
        }
      },
      {
        "src": "/projects/lexora/17-verbs-review-answer-desktop-light-es.webp",
        "aspectRatio": "1410 / 1394",
        "label": {
          "en": "Answer and review intervals",
          "es": "Respuesta e intervalos de repaso"
        },
        "caption": {
          "en": "Revealed answer with pronunciation and the four FSRS ratings and estimated intervals",
          "es": "Respuesta revelada con pronunciación, las cuatro valoraciones FSRS y sus intervalos estimados"
        }
      },
      {
        "src": "/projects/lexora/18-verbs-statistics-desktop-light-es.webp",
        "aspectRatio": "1410 / 1400",
        "label": {
          "en": "Verbs statistics",
          "es": "Estadísticas de Verbs"
        },
        "caption": {
          "en": "Verbs deck statistics for the last 30 days, including reviews, observed recall and rating distribution",
          "es": "Estadísticas del mazo Verbs de los últimos 30 días con repasos, recuerdo observado y distribución de valoraciones"
        }
      },
      {
        "src": "/projects/lexora/02-study-guide-mobile-light-es.webp",
        "aspectRatio": "390 / 568",
        "label": {
          "en": "Mobile review",
          "es": "Repaso en móvil"
        },
        "caption": {
          "en": "A revealed vocabulary card and the four review ratings in the mobile study guide",
          "es": "Tarjeta de vocabulario revelada y las cuatro valoraciones de repaso en la guía de estudio para móvil"
        }
      },
      {
        "src": "/projects/lexora/04-demo-vocabulary-desktop-light-en.webp",
        "aspectRatio": "1440 / 1070",
        "label": {
          "en": "Demo: vocabulary",
          "es": "Demo: vocabulario"
        },
        "caption": {
          "en": "Brighton demo with a revealed vocabulary card and the four review ratings",
          "es": "Demo de Brighton con una tarjeta de vocabulario revelada y las cuatro valoraciones de repaso"
        }
      },
      {
        "src": "/projects/lexora/05-demo-grammar-desktop-light-en.webp",
        "aspectRatio": "1440 / 1140",
        "label": {
          "en": "Demo: grammar",
          "es": "Demo: gramática"
        },
        "caption": {
          "en": "Sentence completion in the Brighton demo with feedback on the answer",
          "es": "Ejercicio de completar una frase en la demo de Brighton, con corrección de la respuesta"
        }
      },
      {
        "src": "/projects/lexora/06-demo-listening-desktop-light-en.webp",
        "aspectRatio": "1440 / 1316",
        "label": {
          "en": "Demo: listening",
          "es": "Demo: escucha"
        },
        "caption": {
          "en": "Station announcement with audio, transcript and platform choices",
          "es": "Anuncio de estación con audio, transcripción y opciones de andén"
        }
      },
      {
        "src": "/projects/lexora/07-demo-results-3-of-3-desktop-light-en.webp",
        "aspectRatio": "1410 / 955",
        "label": {
          "en": "Demo: results",
          "es": "Demo: resultados"
        },
        "caption": {
          "en": "Brighton demo results showing the answers and when FSRS schedules the next review",
          "es": "Resultados de la demo de Brighton con las respuestas y el intervalo hasta el siguiente repaso según FSRS"
        }
      },
      {
        "src": "/projects/lexora/03-decks-desktop-light-en.webp",
        "aspectRatio": "1440 / 1280",
        "label": {
          "en": "Decks",
          "es": "Mazos"
        },
        "caption": {
          "en": "Deck library with travel, grammar and listening decks and the form for creating a deck",
          "es": "Biblioteca con mazos de viajes, gramática y escucha, y el formulario para crear un mazo"
        }
      },
      {
        "src": "/projects/lexora/09-concepts-desktop-light-en.webp",
        "aspectRatio": "1440 / 1280",
        "label": {
          "en": "Concepts",
          "es": "Conceptos"
        },
        "caption": {
          "en": "Concept library with vocabulary and grammar examples and the form for adding a concept",
          "es": "Biblioteca con ejemplos de vocabulario y gramática y el formulario para crear un concepto"
        }
      },
      {
        "src": "/projects/lexora/10-help-desktop-light-en.webp",
        "aspectRatio": "1280 / 720",
        "label": {
          "en": "Study guide",
          "es": "Guía de estudio"
        },
        "caption": {
          "en": "In-app guide to creating a card, reviewing it and checking progress",
          "es": "Guía de la app para crear una tarjeta, repasarla y consultar el progreso"
        }
      },
      {
        "src": "/projects/lexora/11-today-mobile-light-es.webp",
        "aspectRatio": "810 / 1799",
        "label": {
          "en": "Today on mobile",
          "es": "Hoy en móvil"
        },
        "caption": {
          "en": "Mobile dashboard in light mode with quick access to study and import",
          "es": "Panel Hoy en móvil y tema claro, con accesos rápidos para estudiar e importar"
        }
      },
      {
        "src": "/projects/lexora/12-demo-vocabulary-mobile-light-en.webp",
        "aspectRatio": "390 / 900",
        "label": {
          "en": "Demo on mobile",
          "es": "Demo en móvil"
        },
        "caption": {
          "en": "Brighton vocabulary card and review ratings in the mobile demo",
          "es": "Tarjeta de vocabulario de Brighton y valoraciones de repaso en la demo para móvil"
        }
      },
      {
        "src": "/projects/lexora/13-landing-mobile-light-es.webp",
        "aspectRatio": "390 / 844",
        "label": {
          "en": "Welcome on mobile",
          "es": "Portada en móvil"
        },
        "caption": {
          "en": "Public Lexora homepage on mobile in Spanish",
          "es": "Portada pública de Lexora en móvil y en español"
        }
      },
      {
        "src": "/projects/lexora/14-login-desktop-light-es.webp",
        "aspectRatio": "1280 / 881",
        "label": {
          "en": "Sign in",
          "es": "Inicio de sesión"
        },
        "caption": {
          "en": "Lexora sign-in page with Google sign-in in light mode",
          "es": "Pantalla de inicio de sesión de Lexora con acceso mediante Google en tema claro"
        }
      }
    ],
    technologies: ["Next.js 16", "React 19", "TypeScript", "Supabase", "PostgreSQL", "FSRS", "PWA", "Playwright"],
    badge: { en: "Live product", es: "Producto online" },
    metadata: {
      en: "Personal project · In production · Used daily",
      es: "Proyecto personal · En producción · Uso diario",
    },
    repositoryUrl: "https://github.com/JoanOliver04/lexora",
    liveUrl: {
      en: "https://lexora-one-alpha.vercel.app/en",
      es: "https://lexora-one-alpha.vercel.app/es",
    },
    demoUrl: {
      en: "https://lexora-one-alpha.vercel.app/en/demo",
      es: "https://lexora-one-alpha.vercel.app/es/demo",
    },
    license: "Source available",
  },
  {
    id: "planora",
    name: "Planora",
    indexSummary: {
      en: "Plan your week with tasks, appointments and habits.",
      es: "Organiza tu semana con tareas, citas y hábitos.",
    },
    description: {
      en: "A planner I built from scratch to organise my week. I use it every day to plan tasks around appointments, keep up with habits and set aside time to focus.",
      es: "Un planificador que construí desde cero para organizar mi semana. Lo uso cada día para repartir tareas entre citas, mantener hábitos y reservar tiempo de concentración.",
    },
    details: {
      en: "I can add a task or an event to any day in Week and switch to Month without losing my place. On my phone I see one day at a time. On a larger screen I can compare all seven.",
      es: "Desde Semana puedo añadir una tarea o un evento al día que elija y pasar al mes correspondiente. En el móvil veo un día cada vez y en una pantalla grande puedo comparar los siete.",
    },
    highlights: {
      en: [
        "Quick capture recognises dates and times in English and Spanish. Workspace search finds tasks, events, schedules and categories.",
        "Focus sessions can follow a plan with work and break blocks. An active timer can continue offline or move to another device.",
        "Each Google account has a private Supabase workspace with row-level security. A versioned backup restores tasks, history and Focus sessions together.",
        "Installable PWA with opt-in Web Push reminders. The public demo saves changes in the browser and still works for the visit when storage is unavailable.",
      ],
      es: [
        "La captura rápida reconoce fechas y horas en español e inglés. El buscador encuentra tareas, eventos, horarios y categorías.",
        "Las sesiones de Enfoque admiten planes con bloques de trabajo y descanso. Un temporizador activo puede seguir sin conexión o retomarse en otro dispositivo.",
        "Cada cuenta de Google tiene un espacio privado en Supabase con permisos por fila. Una copia versionada permite restaurar juntos las tareas, el historial y las sesiones de Enfoque.",
        "La PWA se puede instalar y envía recordatorios Web Push si los activas. La demo pública guarda los cambios en el navegador y también funciona durante la visita si el almacenamiento está bloqueado.",
      ],
    },
    images: [
      {
        "src": "/projects/planora/01-landing-desktop-light-en.webp",
        "thumbnail": "/project-covers/planora-5d1bfe6947.webp",
        "aspectRatio": "2400 / 1172",
        "label": {
          "en": "Welcome",
          "es": "Bienvenida"
        },
        "caption": {
          "en": "Planora home page in English",
          "es": "Página de inicio de Planora en inglés"
        }
      },
      {
        "src": "/projects/planora/08-week-desktop-light-es.webp",
        "aspectRatio": "2400 / 1614",
        "label": {
          "en": "Week",
          "es": "Semana"
        },
        "caption": {
          "en": "Weekly agenda with actions to add a task or event on each day",
          "es": "Agenda semanal con acciones para añadir tareas y eventos en cada día"
        }
      },
      {
        "src": "/projects/planora/66-demo-today-desktop-light-es.webp",
        "aspectRatio": "2400 / 1580",
        "label": {
          "en": "Demo agenda",
          "es": "Agenda de la demo"
        },
        "caption": {
          "en": "Today shows the day's tasks and a shortcut to Focus",
          "es": "Hoy muestra las tareas del día y un acceso directo a Enfoque"
        }
      },
      {
        "src": "/projects/planora/67-demo-focus-mobile-light-en.webp",
        "aspectRatio": "1170 / 2415",
        "label": {
          "en": "Try Focus",
          "es": "Probar Enfoque"
        },
        "caption": {
          "en": "The 15-second demo timer linked to a task on mobile",
          "es": "El temporizador de prueba de 15 segundos vinculado a una tarea en móvil"
        }
      },
      {
        "src": "/projects/planora/68-demo-statistics-desktop-light-en.webp",
        "aspectRatio": "2400 / 1347",
        "label": {
          "en": "Demo results",
          "es": "Resultados de la demo"
        },
        "caption": {
          "en": "The completed session appears in the weekly focus report",
          "es": "La sesión completada aparece en el informe semanal de enfoque"
        }
      },
      {
        "src": "/projects/planora/69-demo-theme-mobile-dark-es.webp",
        "aspectRatio": "1170 / 2661",
        "label": {
          "en": "Demo theme",
          "es": "Tema de la demo"
        },
        "caption": {
          "en": "Demo settings on mobile after switching from light to dark",
          "es": "Ajustes de la demo en móvil después de cambiar del modo claro al oscuro"
        }
      },
      {
        "src": "/projects/planora/15-tasks-desktop-light-es.webp",
        "aspectRatio": "2400 / 1858",
        "label": {
          "en": "Tasks",
          "es": "Tareas"
        },
        "caption": {
          "en": "Tasks, filters and recurrence",
          "es": "Gestión de tareas, búsqueda, filtros y recurrencias"
        }
      },
      {
        "src": "/projects/planora/43-focus-home-desktop-light-en.webp",
        "aspectRatio": "2400 / 1513",
        "label": {
          "en": "Focus presets",
          "es": "Ajustes de Enfoque"
        },
        "caption": {
          "en": "Focus presets and four weeks of goals",
          "es": "Enfoque: presets, inicio rápido y resumen semanal"
        }
      },
      {
        "src": "/projects/planora/47-focus-countdown-desktop-light-es.webp",
        "aspectRatio": "2400 / 1833",
        "label": {
          "en": "Focus timer",
          "es": "Temporizador de Enfoque"
        },
        "caption": {
          "en": "Deep work in progress",
          "es": "Sesión activa de trabajo profundo"
        }
      },
      {
        "src": "/projects/planora/50-focus-plan-desktop-dark-en.webp",
        "aspectRatio": "2400 / 2000",
        "label": {
          "en": "Focus plan",
          "es": "Plan de Enfoque"
        },
        "caption": {
          "en": "Structured plans: current and next block",
          "es": "Plan estructurado: bloque actual y siguiente"
        }
      },
      {
        "src": "/projects/planora/12-month-desktop-light-es.webp",
        "aspectRatio": "2400 / 2728",
        "label": {
          "en": "Month",
          "es": "Mes"
        },
        "caption": {
          "en": "The month ahead",
          "es": "Calendario mensual con actividad y eventos"
        }
      },
      {
        "src": "/projects/planora/33-reminders-desktop-light-es.webp",
        "aspectRatio": "2132 / 1042",
        "label": {
          "en": "Reminders",
          "es": "Recordatorios"
        },
        "caption": {
          "en": "Reminders and alarms",
          "es": "Centro de notificaciones, recordatorios y alarmas"
        }
      },
      {
        "src": "/projects/planora/07-today-mobile-light-es.webp",
        "aspectRatio": "1170 / 2640",
        "label": {
          "en": "Today on mobile",
          "es": "Hoy en móvil"
        },
        "caption": {
          "en": "Daily planning on mobile",
          "es": "Hoy móvil: progreso y tareas de la mañana"
        }
      },
      {
        "src": "/projects/planora/56-focus-active-mobile-dark-es.webp",
        "aspectRatio": "1170 / 2760",
        "label": {
          "en": "Focus on mobile",
          "es": "Enfoque en móvil"
        },
        "caption": {
          "en": "Mobile concentration mode",
          "es": "Sesión activa de Enfoque en móvil oscuro"
        }
      }
    ],
    technologies: [
      "Next.js 16",
      "React 19",
      "TypeScript",
      "Supabase",
      "PostgreSQL",
      "PWA",
      "Web Push",
      "Playwright",
      "Zod",
    ],
    badge: { en: "Live product", es: "Producto online" },
    metadata: {
      en: "Personal project · In production · Used daily",
      es: "Proyecto personal · En producción · Uso diario",
    },
    repositoryUrl: "https://github.com/JoanOliver04/planora",
    liveUrl: {
      en: "https://planora-lake-one.vercel.app/en",
      es: "https://planora-lake-one.vercel.app/es",
    },
    demoUrl: {
      en: "https://planora-lake-one.vercel.app/en/demo",
      es: "https://planora-lake-one.vercel.app/es/demo",
    },
    license: "Source available",
  },
];

export const developerTools: DeveloperTool[] = [
  {
    id: "media-batch-converter",
    name: "Media Batch Converter",
    indexSummary: {
      en: "Batch convert images, audio, videos and documents.",
      es: "Convierte imágenes, audio, vídeos y documentos por lotes.",
    },
    icon: "/projects/media-batch-converter/app-icon.png",
    description: {
      en: "Open-source desktop tool for converting images, audio, video and documents in batches. It helps shrink game assets such as sprites, soundtracks and cutscenes with presets tailored to each type of file.",
      es: "Herramienta de escritorio de código abierto para convertir imágenes, audio, vídeo y documentos por lotes. Permite reducir el peso de recursos de videojuegos, como sprites, bandas sonoras y cinemáticas, con ajustes predefinidos para cada tipo de archivo.",
    },
    details: {
      en: "The app processes files locally. Review a folder, exclude drafts and see the size of your selection before converting. “Save only if smaller” keeps outputs that take up less space. Search the results by filename or folder to see what each file saved.",
      es: "La app procesa los archivos en local. Antes de convertir una carpeta puedes excluir borradores y ver cuánto ocupa la selección. «Guardar solo si ocupa menos» conserva las salidas que reducen el tamaño. El buscador del resumen permite consultar el ahorro por archivo.",
    },
    highlights: {
      en: [
        "Recursive batch processing with preserved folder structure.",
        "AVIF and WebP for compact images, plus lossless PNG optimization.",
        "Choose a local FFmpeg executable to enable audio and video. Size limits apply to the complete video.",
        "Files tab for PDF, Word, spreadsheets and slides, with optional LibreOffice.",
        "Multi-resolution ICO favicons from any source image.",
        "Bilingual interface switched at runtime, Spanish and English.",
        "Safe output policies, JSON reports and SHA-256 checksums.",
      ],
      es: [
        "Procesamiento recursivo por lotes conservando la estructura de carpetas.",
        "AVIF y WebP para imágenes ligeras, con optimización de PNG sin pérdida.",
        "Elige FFmpeg en Diagnóstico para activar audio y vídeo. El límite de tamaño se aplica al vídeo completo.",
        "Pestaña Archivos para PDF, Word, hojas y presentaciones, con LibreOffice opcional.",
        "Favicons ICO multirresolución a partir de cualquier imagen.",
        "Interfaz bilingüe conmutable en caliente, español e inglés.",
        "Políticas de salida seguras, informes JSON y sumas SHA-256.",
      ],
    },
    images: [
      {
        src: "/projects/media-batch-converter/batch-review.webp",
        thumbnail: "/project-covers/media-batch-converter-e05d871977.webp",
        label: { en: "Batch selection", es: "Selección del lote" },
        caption: {
          en: "Three files included in a batch, with a draft excluded and the total input size shown",
          es: "Lote con tres archivos incluidos, un borrador excluido y el tamaño total de la selección",
        },
      },
      {
        src: "/projects/media-batch-converter/images-tab.webp",
        label: { en: "Image settings", es: "Ajustes de imagen" },
        caption: {
          en: "AVIF preset for game backgrounds with Save only if smaller enabled",
          es: "Ajuste AVIF para fondos de videojuegos con la opción Guardar solo si ocupa menos activada",
        },
      },
      {
        src: "/projects/media-batch-converter/batch-results.webp",
        label: { en: "Batch results", es: "Resultados del lote" },
        caption: {
          en: "Sample PNG batch showing the space saved and one skipped file",
          es: "Lote de ejemplo en PNG con el espacio ahorrado y un archivo omitido",
        },
      },
      {
        src: "/projects/media-batch-converter/batch-file-details.webp",
        label: { en: "File details", es: "Detalle de archivo" },
        caption: {
          en: "Per-file results comparing the original and encoded sizes of a skipped PNG",
          es: "Detalle de un PNG omitido con su tamaño original y el que habría ocupado la salida",
        },
      },
      {
        src: "/projects/media-batch-converter/audio-tab.webp",
        label: { en: "Audio settings", es: "Ajustes de audio" },
        caption: {
          en: "Opus preset for soundtracks with controls for bitrate and channels",
          es: "Ajuste Opus para bandas sonoras con controles de tasa de bits y canales",
        },
      },
      {
        src: "/projects/media-batch-converter/video-tab.webp",
        label: { en: "Video settings", es: "Ajustes de vídeo" },
        caption: {
          en: "HEVC video in MP4 with controls for quality, resolution and frame rate",
          es: "Vídeo HEVC en MP4 con controles de calidad, resolución y fotogramas por segundo",
        },
      },
      {
        src: "/projects/media-batch-converter/files-tab.webp",
        label: { en: "Document settings", es: "Ajustes de documentos" },
        caption: {
          en: "Document conversion with built-in engine and optional LibreOffice",
          es: "Conversión de documentos con motor integrado y LibreOffice opcional",
        },
      },
    ],
    technologies: ["Python", "Tkinter", "Pillow", "FFmpeg", "LibreOffice", "PyInstaller"],
    badge: { en: "Open Source", es: "Código abierto" },
    metadata: {
      en: "Windows x64 · v0.4.1 · MIT License",
      es: "Windows x64 · v0.4.1 · Licencia MIT",
    },
    repositoryUrl: "https://github.com/JoanOliver04/media-batch-converter",
    releaseUrl: "https://github.com/JoanOliver04/media-batch-converter/releases/download/v0.4.1/MediaBatchConverter-0.4.1-windows-x64.zip",
    license: "MIT",
  },
];

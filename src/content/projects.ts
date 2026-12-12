import type { Project } from "@/types";

/**
 * Every claim here is drawn from each project's own README. Metrics are only
 * included where the repository documents them. Projects are listed in display order.
 */
export const projects: Project[] = [
  {
    id: "data-fuel",
    name: "Data Fuel",
    indexSummary: {
      en: "Find the cheapest place to refuel, including the drive.",
      es: "Encuentra dónde repostar más barato contando el trayecto.",
    },
    category: "ai",
    wide: true,
    repoType: "source",
    github: "https://github.com/JoanOliver04/Data_Fuel",
    badge: { en: "Source available", es: "Código disponible" },
    tech: [
      "FastAPI",
      "Python",
      "SQLAlchemy",
      "React",
      "TypeScript",
      "scikit-learn",
      "SHAP",
      "Leaflet",
      "Clean Architecture",
    ],
    images: [
      {
        src: "/projects/data-fuel/04-traffic.png",
        thumbnail: "/project-covers/data-fuel-8e6fc62178.webp",
        label: { en: "Traffic and prices", es: "Tráfico y precios" },
        caption: { en: "Live traffic and price heatmap", es: "Mapa de calor de precios y tráfico en tiempo real" },
      },
      {
        src: "/projects/data-fuel/01-dashboard.png",
        label: { en: "Station rankings", es: "Ranking de gasolineras" },
        caption: { en: "Stations ranked by real total cost", es: "Gasolineras ordenadas por coste total real" },
      },
      {
        src: "/projects/data-fuel/02-shap.png",
        label: { en: "SHAP explanation", es: "Explicación SHAP" },
        caption: { en: "Explainable AI verdict with exact SHAP attributions", es: "Veredicto de IA explicable con atribuciones SHAP exactas" },
      },
      {
        src: "/projects/data-fuel/station-price-history.webp",
        label: { en: "Station price history", es: "Historial de precios" },
        caption: { en: "Station details with fuel prices and historical data", es: "Detalle de una gasolinera con precios e histórico del carburante" },
      },
      {
        src: "/projects/data-fuel/03-simulator.png",
        label: { en: "Trip cost simulator", es: "Simulador de coste" },
        caption: { en: "Total-cost simulator: fuel plus the drive", es: "Simulador de coste total: combustible más el trayecto" },
      },
      {
        src: "/projects/data-fuel/05-model.png",
        label: { en: "Forecast model", es: "Modelo de previsión" },
        caption: { en: "Global feature importance of the forecast model", es: "Importancia global de las variables del modelo" },
      },
      {
        src: "/projects/data-fuel/advanced-filters.webp",
        label: { en: "Advanced filters", es: "Filtros avanzados" },
        caption: { en: "Fuel, distance and station filters", es: "Filtros de carburante, distancia y gasolineras" },
      },
      {
        src: "/projects/data-fuel/06-dark.png",
        label: { en: "Dark mode", es: "Modo oscuro" },
        caption: { en: "Full dark mode", es: "Modo oscuro completo" },
      },
      {
        src: "/projects/data-fuel/new-alert.webp",
        label: { en: "New alert", es: "Nueva alerta" },
        caption: { en: "Available conditions for a new price alert", es: "Condiciones disponibles para configurar una alerta de precios" },
      },
      {
        src: "/projects/data-fuel/my-alerts.webp",
        label: { en: "My alerts", es: "Mis alertas" },
        caption: { en: "Personal alert list", es: "Listado de alertas personales" },
      },
      {
        src: "/projects/data-fuel/alert-opportunities.webp",
        label: { en: "Alert opportunities", es: "Oportunidades de ahorro" },
        caption: { en: "Savings opportunities in the alerts panel", es: "Oportunidades de ahorro en el panel de alertas" },
      },
      {
        src: "/projects/data-fuel/vehicle-profiles.webp",
        label: { en: "Vehicle profiles", es: "Perfiles de vehículo" },
        caption: { en: "Saved vehicles and their fuel consumption", es: "Vehículos guardados y su consumo" },
      },
      {
        src: "/projects/data-fuel/new-vehicle-profile.webp",
        label: { en: "New vehicle profile", es: "Nuevo perfil de vehículo" },
        caption: { en: "Vehicle, fuel and consumption form", es: "Formulario de vehículo, carburante y consumo" },
      },
      {
        src: "/projects/data-fuel/mobile-map.webp",
        label: { en: "Map on mobile", es: "Mapa en móvil" },
        caption: { en: "Fuel station map on a phone", es: "Mapa de gasolineras en el móvil" },
      },
      {
        src: "/projects/data-fuel/mobile-stations.webp",
        label: { en: "Station list on mobile", es: "Lista de gasolineras en móvil" },
        caption: { en: "Ranked fuel stations and a recommendation on mobile", es: "Clasificación de gasolineras y recomendación en móvil" },
      },
      {
        src: "/projects/data-fuel/mobile-station-details.webp",
        label: { en: "Station details on mobile", es: "Detalle de gasolinera en móvil" },
        caption: { en: "Station details over the satellite map", es: "Detalle de una gasolinera sobre el mapa satélite" },
      },
      {
        src: "/projects/data-fuel/mobile-simulator.webp",
        label: { en: "Simulator on mobile", es: "Simulador en móvil" },
        caption: { en: "Refuelling cost simulator on a phone", es: "Simulador del coste de repostaje en el móvil" },
      },
      {
        src: "/projects/data-fuel/mobile-settings.webp",
        label: { en: "Settings on mobile", es: "Ajustes en móvil" },
        caption: { en: "Vehicle settings arranged for a phone", es: "Ajustes del vehículo adaptados al móvil" },
      },
    ],
    tagline: {
      en: "Find the cheapest fill-up by total cost — not by price per litre.",
      es: "Encuentra el repostaje más barato por coste total, no por precio por litro.",
    },
    problem: {
      en: "Driving 15 km to save two cents a litre can cost you more than it saves. Data Fuel optimises the number that actually matters: the total cost of refuelling — the fuel plus the drive to get there.",
      es: "Conducir 15 km para ahorrar dos céntimos por litro puede costarte más de lo que ahorras. Data Fuel optimiza el número que de verdad importa: el coste total de repostar — el combustible más el trayecto hasta la gasolinera.",
    },
    product: {
      en: "A full-stack platform built on official Spanish MITECO fuel data. It ranks stations by total cost, factors in distance and live traffic, predicts where prices are heading, and explains every recommendation.",
      es: "Una plataforma full-stack construida sobre los datos oficiales de carburantes del MITECO. Ordena las gasolineras por coste total, tiene en cuenta la distancia y el tráfico en tiempo real, predice hacia dónde van los precios y explica cada recomendación.",
    },
    highlights: {
      en: [
        "Clean Architecture backend in FastAPI with strict, async, one-way layering.",
        "Machine-learning price forecasts (scikit-learn) validated with a leakage-free, time-based split.",
        "Explainable AI: exact SHAP attributions behind every “refuel now / wait” verdict.",
        "690 automated tests (backend + frontend) at 86% coverage, with strict typing on both sides.",
        "Route-aware optimisation: distance, ETA and traffic priced into a single score.",
        "Performance pass — SQL prefiltering, TTL caching and lazy-loaded frontend chunks.",
      ],
      es: [
        "Backend con Clean Architecture en FastAPI y capas asíncronas estrictas en una sola dirección.",
        "Predicción de precios con machine learning (scikit-learn) validada con una partición temporal sin fuga de datos.",
        "IA explicable: atribuciones SHAP exactas detrás de cada veredicto «repostar ahora / esperar».",
        "690 tests automatizados (backend + frontend) con 86% de cobertura y tipado estricto en ambos lados.",
        "Optimización consciente de la ruta: distancia, tiempo estimado y tráfico integrados en una sola puntuación.",
        "Optimización de rendimiento: prefiltrado en SQL, caché TTL y carga diferida en el frontend.",
      ],
    },
    metrics: [
      { en: "690 automated tests", es: "690 tests automatizados" },
      { en: "86% coverage", es: "86% de cobertura" },
      { en: "Official MITECO data", es: "Datos oficiales MITECO" },
      { en: "SHAP explainability", es: "Explicabilidad con SHAP" },
    ],
  },
  {
    id: "fitprompt",
    name: "FitPrompt",
    indexSummary: {
      en: "Create personalised workout and meal plans with AI.",
      es: "Crea rutinas de ejercicio y menús a medida con IA.",
    },
    category: "ai",
    wide: true,
    repoType: "source",
    github: "https://github.com/JoanOliver04/FitPrompt",
    badge: { en: "Source available", es: "Código disponible" },
    team: { en: "Team project · 2 developers", es: "Proyecto en equipo · 2 desarrolladores" },
    tech: [
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Prisma",
      "Supabase",
      "Groq · Llama 3.3 70B",
      "NextAuth",
      "Stripe",
      "Zod",
    ],
    images: [
      {
        src: "/projects/fitprompt/01-home.png",
        thumbnail: "/project-covers/fitprompt-f4adb1c043.webp",
        label: { en: "Landing page", es: "Página de inicio" },
        caption: { en: "FitPrompt's AI personal trainer landing page", es: "Portada del entrenador personal con IA de FitPrompt" },
      },
      {
        src: "/projects/fitprompt/02-chat-routine.png",
        label: { en: "Training routine", es: "Rutina de entrenamiento" },
        caption: { en: "Conversational AI building a training routine", es: "IA conversacional creando una rutina de entrenamiento" },
      },
      {
        src: "/projects/fitprompt/03-chat-diet.png",
        label: { en: "Nutrition plan", es: "Plan de nutrición" },
        caption: { en: "AI nutrition plan grounded in the user profile", es: "Plan de nutrición con IA basado en el perfil del usuario" },
      },
      {
        src: "/projects/fitprompt/ai-shopping-list.webp",
        label: { en: "AI shopping list", es: "Lista de la compra con IA" },
        caption: { en: "The AI turns a meal plan into a shopping list", es: "La IA convierte el plan de alimentación en una lista de la compra" },
      },
      {
        src: "/projects/fitprompt/04-dashboard.png",
        label: { en: "Workout progress", es: "Progreso del entrenamiento" },
        caption: { en: "Workout tracking and progress", es: "Registro de entrenamientos y progreso" },
      },
      {
        src: "/projects/fitprompt/dashboard-metrics.webp",
        label: { en: "Dashboard metrics", es: "Métricas del panel" },
        caption: { en: "Training streak, weight and weekly activity", es: "Racha de entrenamientos, peso y actividad semanal" },
      },
      {
        src: "/projects/fitprompt/saved-routines.webp",
        label: { en: "Saved routines", es: "Rutinas guardadas" },
        caption: { en: "Training routines saved in the account", es: "Rutinas de entrenamiento guardadas en la cuenta" },
      },
      {
        src: "/projects/fitprompt/exercise-library.webp",
        label: { en: "Exercise library", es: "Biblioteca de ejercicios" },
        caption: { en: "Exercise catalog with muscle group filters", es: "Catálogo de ejercicios con filtros por grupo muscular" },
      },
      {
        src: "/projects/fitprompt/exercise-instructions.webp",
        label: { en: "Exercise instructions", es: "Instrucciones de ejercicio" },
        caption: { en: "Exercise technique, muscles and recommendations", es: "Técnica, músculos y recomendaciones de un ejercicio" },
      },
      {
        src: "/projects/fitprompt/activity-tracking.webp",
        label: { en: "Activity tracking", es: "Registro de actividad" },
        caption: { en: "Workout, weight and goal tracking", es: "Registro de entrenamientos, peso y objetivos" },
      },
      {
        src: "/projects/fitprompt/activity-progress.webp",
        label: { en: "Progress metrics", es: "Métricas de progreso" },
        caption: { en: "Progress summary and activity charts", es: "Resumen de progreso y gráficos de actividad" },
      },
      {
        src: "/projects/fitprompt/05-achievements.png",
        label: { en: "Achievements", es: "Logros" },
        caption: { en: "Gamification and achievements", es: "Gamificación y logros" },
      },
      {
        src: "/projects/fitprompt/weekly-challenges.webp",
        label: { en: "Weekly challenges", es: "Retos semanales" },
        caption: { en: "Weekly fitness challenges and their progress", es: "Retos de entrenamiento semanales y su progreso" },
      },
      {
        src: "/projects/fitprompt/06-social.png",
        label: { en: "Community", es: "Comunidad" },
        caption: { en: "Social layer", es: "Capa social" },
      },
      {
        src: "/projects/fitprompt/groups.webp",
        label: { en: "Groups", es: "Grupos" },
        caption: { en: "Training groups the user can join or create", es: "Grupos de entrenamiento que el usuario puede crear o a los que puede unirse" },
      },
      {
        src: "/projects/fitprompt/group-rankings.webp",
        label: { en: "Group rankings", es: "Clasificación de grupos" },
        caption: { en: "Group leaderboard with weekly rankings", es: "Clasificación semanal de los grupos" },
      },
      {
        src: "/projects/fitprompt/mobile-comparison.webp",
        label: { en: "Comparison on mobile", es: "Comparativa en móvil" },
        caption: { en: "Side-by-side comparison of two users on mobile", es: "Comparativa de dos usuarios en el móvil" },
      },
      {
        src: "/projects/fitprompt/mobile-comparison-metrics.webp",
        label: { en: "Comparison metrics on mobile", es: "Métricas de la comparativa en móvil" },
        caption: { en: "Training and activity metrics for both users", es: "Métricas de entrenamiento y actividad de los dos usuarios" },
      },
      {
        src: "/projects/fitprompt/profile.webp",
        label: { en: "Profile", es: "Perfil" },
        caption: { en: "Public activity and achievement summary on the profile", es: "Resumen de actividad y logros en el perfil" },
      },
      {
        src: "/projects/fitprompt/profile-training-details.webp",
        label: { en: "Training profile", es: "Perfil de entrenamiento" },
        caption: { en: "Physical information and training preferences", es: "Datos físicos y preferencias de entrenamiento" },
      },
      {
        src: "/projects/fitprompt/profile-achievements.webp",
        label: { en: "Profile achievements", es: "Logros del perfil" },
        caption: { en: "Achievements and competition settings on the profile", es: "Logros y ajustes de competición en el perfil" },
      },
      {
        src: "/projects/fitprompt/settings.webp",
        label: { en: "Settings", es: "Configuración" },
        caption: { en: "Account and notification settings", es: "Ajustes de cuenta y notificaciones" },
      },
      {
        src: "/projects/fitprompt/landing-features.webp",
        label: { en: "Feature overview", es: "Funciones principales" },
        caption: { en: "AI coaching, personalisation and progress tracking", es: "Entrenador con IA, personalización y seguimiento del progreso" },
      },
      {
        src: "/projects/fitprompt/landing-plans.webp",
        label: { en: "Plans", es: "Planes" },
        caption: { en: "Free and premium plans on the public landing page", es: "Planes gratuito y prémium en la página pública" },
      },
      {
        src: "/projects/fitprompt/setup-about-you.webp",
        label: { en: "Setup: about you", es: "Configuración inicial: sobre ti" },
        caption: { en: "Initial training profile form", es: "Formulario inicial del perfil de entrenamiento" },
      },
      {
        src: "/projects/fitprompt/setup-goals.webp",
        label: { en: "Setup: goals", es: "Configuración inicial: objetivos" },
        caption: { en: "Fitness goals and activity level", es: "Objetivos de entrenamiento y nivel de actividad" },
      },
      {
        src: "/projects/fitprompt/setup-training.webp",
        label: { en: "Setup: training", es: "Configuración inicial: entrenamiento" },
        caption: { en: "Training type and available days", es: "Tipo de entrenamiento y días disponibles" },
      },
      {
        src: "/projects/fitprompt/setup-health.webp",
        label: { en: "Setup: health", es: "Configuración inicial: salud" },
        caption: { en: "Health and training restrictions step", es: "Paso de salud y restricciones de entrenamiento" },
      },
      {
        src: "/projects/fitprompt/setup-preferences.webp",
        label: { en: "Setup: preferences", es: "Configuración inicial: preferencias" },
        caption: { en: "Final preferences and account creation", es: "Preferencias finales y creación de la cuenta" },
      },
      {
        src: "/projects/fitprompt/sign-in.webp",
        label: { en: "Sign in", es: "Inicio de sesión" },
        caption: { en: "Sign in", es: "Inicio de sesión" },
      },
    ],
    tagline: {
      en: "A conversational AI coach that turns your profile into a real training and nutrition plan.",
      es: "Un entrenador conversacional con IA que convierte tu perfil en un plan real de entrenamiento y nutrición.",
    },
    problem: {
      en: "Generic fitness apps hand everyone the same program. FitPrompt grounds every AI response in the user's actual profile — goals, level, equipment, schedule, injuries and dietary needs.",
      es: "Las apps de fitness genéricas dan el mismo programa a todo el mundo. FitPrompt fundamenta cada respuesta de la IA en el perfil real del usuario — objetivos, nivel, material, horario, lesiones y necesidades dietéticas.",
    },
    product: {
      en: "Users get personalized workout and nutrition plans through a chat experience, plus workout tracking, progress, gamification and a social graph. Plans come back as structured data the app turns into saveable routines, shopping lists and PDF exports.",
      es: "Los usuarios obtienen planes personalizados de entrenamiento y nutrición mediante un chat, además de registro de entrenamientos, progreso, gamificación y un grafo social. Los planes vuelven como datos estructurados que la app convierte en rutinas guardables, listas de la compra y exportación a PDF.",
    },
    highlights: {
      en: [
        "Profile-grounded prompting — macros and energy targets are computed deterministically in code, not invented by the model.",
        "26-table PostgreSQL schema (Prisma) covering training, gamification and social features.",
        "Groq + Llama 3.3 70B pipeline with prompt-injection hardening and input sanitisation.",
        "One hardened request pipeline: auth, validation, rate limiting and plan gating in a single layer.",
        "Free / Premium product model with Stripe checkout.",
      ],
      es: [
        "Prompts fundamentados en el perfil — las macros y los objetivos energéticos se calculan de forma determinista en código, no los inventa el modelo.",
        "Esquema PostgreSQL de 26 tablas (Prisma) que cubre entrenamiento, gamificación y funciones sociales.",
        "Pipeline con Groq + Llama 3.3 70B, con protección frente a inyección de prompts y saneamiento de entradas.",
        "Un único pipeline de peticiones reforzado: autenticación, validación, límite de tasa y control de plan en una sola capa.",
        "Modelo de producto Free / Premium con pago vía Stripe.",
      ],
    },
    metrics: [
      { en: "26-table schema", es: "Esquema de 26 tablas" },
      { en: "Groq · Llama 3.3 70B", es: "Groq · Llama 3.3 70B" },
      { en: "Stripe billing", es: "Pagos con Stripe" },
    ],
  },
  {
    id: "data-detective",
    name: "Data Detective",
    indexSummary: {
      en: "Compare traffic and air pollution at events in Valencia.",
      es: "Compara tráfico y contaminación en eventos de Valencia.",
    },
    category: "ai",
    repoType: "source",
    github: "https://github.com/JoanOliver04/Data_Detective",
    badge: { en: "Open source · MIT", es: "Open source · MIT" },
    tech: [
      "Python",
      "pandas",
      "Streamlit",
      "Parquet",
      "Plotly",
      "Folium",
      "NumPy",
      "GitHub Actions",
    ],
    images: [
      {
        src: "/projects/data-detective/live-traffic-map.webp",
        thumbnail: "/project-covers/data-detective-9091fa2d25.webp",
        label: { en: "Live traffic map", es: "Mapa de tráfico en tiempo real" },
        caption: { en: "Live traffic map alongside a ranked bar chart", es: "Mapa de tráfico en directo junto a un gráfico de clasificación" },
      },
      {
        src: "/projects/data-detective/02-events.png",
        label: { en: "Event impact", es: "Impacto de eventos" },
        caption: { en: "Quasi-experimental mass-event impact", es: "Impacto cuasi-experimental de eventos masivos" },
      },
      {
        src: "/projects/data-detective/06-comparator.png",
        label: { en: "Baseline comparison", es: "Comparación de referencia" },
        caption: { en: "Baseline day comparator", es: "Comparador con días de línea base" },
      },
      {
        src: "/projects/data-detective/event-timeline.webp",
        label: { en: "Event timeline", es: "Cronología de eventos" },
        caption: { en: "Comparison windows for major events", es: "Ventanas de comparación de eventos masivos" },
      },
      {
        src: "/projects/data-detective/01-home.png",
        label: { en: "Overview", es: "Vista general" },
        caption: { en: "Platform overview", es: "Visión general de la plataforma" },
      },
      {
        src: "/projects/data-detective/03-air-map.png",
        label: { en: "Air quality map", es: "Mapa de calidad del aire" },
        caption: { en: "Air-quality map", es: "Mapa de calidad del aire" },
      },
      {
        src: "/projects/data-detective/pollution-overview.webp",
        label: { en: "Pollution overview", es: "Resumen de contaminación" },
        caption: { en: "Air quality metrics and pollutant readings", es: "Indicadores de calidad del aire y lecturas de contaminantes" },
      },
      {
        src: "/projects/data-detective/neighbourhood-air-quality-ranking.webp",
        label: { en: "Neighbourhood air quality ranking", es: "Clasificación de barrios por calidad del aire" },
        caption: { en: "Neighbourhood air quality ranked by pollutant levels", es: "Clasificación de barrios por nivel de contaminantes" },
      },
      {
        src: "/projects/data-detective/annual-pollutant-trend.webp",
        label: { en: "Annual pollutant trend", es: "Evolución anual de un contaminante" },
        caption: { en: "Yearly trend for a selected air pollutant", es: "Tendencia anual del contaminante seleccionado" },
      },
      {
        src: "/projects/data-detective/live-pollution-alerts.webp",
        label: { en: "Live pollution alerts", es: "Alertas de contaminación en directo" },
        caption: { en: "Active alerts when pollution thresholds are exceeded", es: "Alertas activas por superación de umbrales de contaminación" },
      },
      {
        src: "/projects/data-detective/pollution-forecasts.webp",
        label: { en: "Pollution forecasts", es: "Pronósticos de contaminación" },
        caption: { en: "Forecast metrics and expected pollutant distributions", es: "Métricas de previsión y distribución esperada de contaminantes" },
      },
      {
        src: "/projects/data-detective/04-forecast.png",
        label: { en: "72-hour forecast", es: "Previsión a 72 horas" },
        caption: { en: "Interpretable 72-hour forecast", es: "Pronóstico interpretable a 72 horas" },
      },
      {
        src: "/projects/data-detective/05-anomalies.png",
        label: { en: "Anomalies", es: "Anomalías" },
        caption: { en: "Anomaly detection", es: "Detección de anomalías" },
      },
      {
        src: "/projects/data-detective/pattern-detective.webp",
        label: { en: "Pattern detective", es: "Detective de patrones" },
        caption: { en: "Report with the patterns identified in the data", es: "Informe con los patrones identificados en los datos" },
      },
      {
        src: "/projects/data-detective/time-patterns.webp",
        label: { en: "Time patterns", es: "Patrones temporales" },
        caption: { en: "Bar chart of recurring patterns over time", es: "Gráfico de barras con patrones recurrentes a lo largo del tiempo" },
      },
      {
        src: "/projects/data-detective/traffic-overview.webp",
        label: { en: "Traffic overview", es: "Resumen de tráfico" },
        caption: { en: "Key traffic metrics and intensity by category", es: "Indicadores de tráfico e intensidad por categoría" },
      },
      {
        src: "/projects/data-detective/clean-routes.webp",
        label: { en: "Clean routes", es: "Rutas limpias" },
        caption: { en: "Route map with pollution levels along the way", es: "Mapa de una ruta con los niveles de contaminación del recorrido" },
      },
      {
        src: "/projects/data-detective/monthly-climatology.webp",
        label: { en: "Monthly climatology", es: "Climatología mensual" },
        caption: { en: "Monthly chart of weather conditions", es: "Gráfico mensual de las condiciones meteorológicas" },
      },
      {
        src: "/projects/data-detective/rainfall.webp",
        label: { en: "Rainfall", es: "Precipitaciones" },
        caption: { en: "Precipitation metrics and historical chart", es: "Indicadores de precipitaciones y gráfico histórico" },
      },
    ],
    tagline: {
      en: "How much does a mass event actually move a city's air?",
      es: "¿Cuánto altera realmente el aire de una ciudad un evento multitudinario?",
    },
    problem: {
      en: "Most air-quality dashboards plot a pollutant and stop. The real question is causal: does a festival like Fallas actually raise pollution, or is it just a busy spring week that would have looked the same anyway?",
      es: "La mayoría de paneles de calidad del aire dibujan un contaminante y se quedan ahí. La pregunta real es causal: ¿unas Fallas suben de verdad la contaminación, o es solo una semana ajetreada de primavera que se habría visto igual de todos modos?",
    },
    product: {
      en: "A Big Data platform that fuses decades of environmental archives with live sensor streams to measure — quasi-experimentally — the real impact of Fallas, concerts and city festivities on Valencia's air quality and traffic.",
      es: "Una plataforma de Big Data que fusiona décadas de archivos ambientales con datos de sensores en tiempo real para medir —de forma cuasi-experimental— el impacto real de las Fallas, los conciertos y las fiestas de la ciudad sobre la calidad del aire y el tráfico de Valencia.",
    },
    highlights: {
      en: [
        "Quasi-experimental design: each event is compared against a baseline of matched, comparable days (same month and weekday, dry, event-free) — controlling for season, weekly rhythm and weather before any impact is reported.",
        "Nine official data sources fused into one schema, with a 121K-row pollution dataset in columnar Parquet.",
        "Composite air-quality and urban-quality indices, plus an interpretable next-day forecast.",
        "123 automated tests at 90% coverage, type-checked, with CI running on every push.",
        "Honest about its limits — a documented quasi-experiment, not a randomised one.",
      ],
      es: [
        "Diseño cuasi-experimental: cada evento se compara con una línea base de días equiparables (mismo mes y día de la semana, secos y sin eventos), controlando estación, ritmo semanal y meteorología antes de calcular ningún impacto.",
        "Nueve fuentes oficiales fusionadas en un mismo esquema, con un conjunto de 121K filas de contaminación en Parquet columnar.",
        "Índices compuestos de calidad del aire y calidad urbana, y una previsión interpretable a un día.",
        "123 tests automatizados con 90% de cobertura, tipado y CI en cada push.",
        "Honesto con sus límites — un cuasi-experimento documentado, no un experimento aleatorizado.",
      ],
    },
    metrics: [
      { en: "123 tests · 90% coverage", es: "123 tests · 90% cobertura" },
      { en: "9 official data sources", es: "9 fuentes oficiales" },
      { en: "70+ years of data", es: "70+ años de datos" },
    ],
  },
  {
    id: "minigame-hub",
    name: "Mini-Game Hub",
    indexSummary: {
      en: "Play 37 browser games solo or challenge a friend.",
      es: "Juega a 37 minijuegos en solitario o reta a un amigo.",
    },
    category: "ai",
    repoType: "source",
    github: "https://github.com/JoanOliver04/minigame-hub",
    liveUrl: "https://minigame-hub-orcin.vercel.app/",
    badge: { en: "Source available", es: "Código disponible" },
    tech: [
      "Next.js",
      "React",
      "TypeScript",
      "Firebase",
      "Cloud Firestore",
      "Web Audio API",
      "CSS",
    ],
    images: [
      {
        src: "/projects/minigame-hub/01-library.png",
        thumbnail: "/project-covers/minigame-hub-036f89999d.webp",
        label: { en: "Game library", es: "Biblioteca de juegos" },
        caption: { en: "The library with 37 games, category filters and today’s puzzle", es: "La biblioteca con 37 juegos, filtros por categoría y el puzle diario" },
      },
      {
        src: "/projects/minigame-hub/03-pocket-curling.png",
        label: { en: "Pocket Curling", es: "Curling de bolsillo" },
        caption: { en: "Pocket Curling with two stones in the house and the next delivery lined up", es: "Curling de bolsillo con dos piedras en la diana y el siguiente tiro preparado" },
      },
      {
        src: "/projects/minigame-hub/22-friends-match.png",
        label: { en: "Live room", es: "Partida con amigos" },
        caption: { en: "Alex and Sam drafting numbers in a private Exact Fifteen room", es: "Alex y Sam eligen números en una sala privada de Quince exacto" },
      },
      {
        src: "/projects/minigame-hub/06-match-review.png",
        label: { en: "Match replay", es: "Repetición de partida" },
        caption: { en: "Scrubbing through a finished game of Exact Fifteen, one pick at a time", es: "Repetición de Quince exacto, número a número" },
      },
      {
        src: "/projects/minigame-hub/20-daily-puzzle.png",
        label: { en: "Daily puzzle", es: "Puzle diario" },
        caption: { en: "The daily sliding puzzle on a phone, with a suggested tile", es: "El puzle deslizante diario en móvil, con una ficha sugerida" },
      },
      {
        src: "/projects/minigame-hub/02-favorites.png",
        label: { en: "Favorites", es: "Favoritos" },
        caption: { en: "Six starred games and the Surprise me button in Favorites", es: "Seis juegos guardados y el botón Sorpréndeme en Favoritos" },
      },
      {
        src: "/projects/minigame-hub/05-continue-playing.png",
        label: { en: "Continue playing", es: "Seguir jugando" },
        caption: { en: "Continue playing links back to the saved Mancala and Curling boards", es: "Seguir jugando permite volver a los tableros guardados de Mancala y Curling" },
      },
      {
        src: "/projects/minigame-hub/04-mancala.png",
        label: { en: "Mancala", es: "Mancala" },
        caption: { en: "Mancala after sowing, with seed counts in the pits and stores", es: "Mancala después de sembrar, con las semillas de cada hoyo y granero" },
      },
      {
        src: "/projects/minigame-hub/09-ice-floe.png",
        label: { en: "Ice Floe", es: "Hielo a la deriva" },
        caption: { en: "Two penguins on a shrinking ice field with legal jumps marked", es: "Dos pingüinos sobre hielo que se hunde, con los saltos posibles marcados" },
      },
      {
        src: "/projects/minigame-hub/10-pirate-loot.png",
        label: { en: "Pirate Loot", es: "Botín pirata" },
        caption: { en: "Pirate Loot with treasure available at either end of the row", es: "Botín pirata con tesoros disponibles en los dos extremos de la fila" },
      },
      {
        src: "/projects/minigame-hub/11-dots-boxes.png",
        label: { en: "Dots and Boxes", es: "Puntos y cajas" },
        caption: { en: "A claimed box and the last edge drawn in Dots and Boxes", es: "Una caja cerrada y la última línea dibujada en Puntos y cajas" },
      },
      {
        src: "/projects/minigame-hub/12-mini-reversi.png",
        label: { en: "Mini Reversi", es: "Mini Reversi" },
        caption: { en: "Mini Reversi with legal moves showing how many discs they flip", es: "Mini Reversi muestra cuántas fichas voltea cada jugada posible" },
      },
      {
        src: "/projects/minigame-hub/13-hex-dominion.png",
        label: { en: "Hex Dominion", es: "Dominio Hex" },
        caption: { en: "Blue and red chains competing to connect opposite sides in Hex Dominion", es: "Las cadenas azul y roja intentan unir bordes opuestos en Dominio Hex" },
      },
      {
        src: "/projects/minigame-hub/07-connect-four.png",
        label: { en: "Connect Four", es: "Cuatro en raya" },
        caption: { en: "The four winning discs highlighted on the final Connect Four board", es: "Las cuatro fichas ganadoras resaltadas en el tablero final de Cuatro en raya" },
      },
      {
        src: "/projects/minigame-hub/14-diceforge-arena.png",
        label: { en: "Diceforge Arena", es: "Arena Diceforge" },
        caption: { en: "Choosing a die-face upgrade after a round in Diceforge Arena", es: "Elección de una mejora para el dado tras una ronda de Arena Diceforge" },
      },
      {
        src: "/projects/minigame-hub/16-fleet-command.png",
        label: { en: "Fleet Command", es: "Flota al Mando" },
        caption: { en: "Fleet Command showing enemy waters and the player’s own ships", es: "Flota al Mando muestra las aguas enemigas y los barcos del jugador" },
      },
      {
        src: "/projects/minigame-hub/15-windline-archery.png",
        label: { en: "Windline Archery", es: "Tiro con Viento" },
        caption: { en: "Windline Archery with the target, wind reading and shot result", es: "Tiro con Viento con la diana, el viento y el resultado del tiro" },
      },
      {
        src: "/projects/minigame-hub/17-tile-rummy.png",
        label: { en: "Tile Rummy", es: "Rummy de Fichas" },
        caption: { en: "Tile Rummy with melds on the table and tiles left on the rack", es: "Rummy de Fichas con combinaciones sobre la mesa y fichas en el atril" },
      },
      {
        src: "/projects/minigame-hub/18-invite-a-friend.png",
        label: { en: "Invite a friend", es: "Invitar a un amigo" },
        caption: { en: "Creating a private room with Pocket Curling selected", es: "Creación de una sala privada con Curling de bolsillo seleccionado" },
      },
      {
        src: "/projects/minigame-hub/19-join-on-mobile.png",
        label: { en: "Join on mobile", es: "Unirse desde el móvil" },
        caption: { en: "Joining a friend by room code on a phone", es: "Entrada a la sala de un amigo mediante un código desde el móvil" },
      },
      {
        src: "/projects/minigame-hub/21-mobile-treasure.png",
        label: { en: "Pirate Loot on mobile", es: "Botín pirata en móvil" },
        caption: { en: "The Pirate Loot treasure draft arranged for a phone screen", es: "El reparto de tesoros de Botín pirata en una pantalla de móvil" },
      },
      {
        src: "/projects/minigame-hub/08-scoreboard.png",
        label: { en: "My scoreboard", es: "Mi marcador" },
        caption: { en: "A win and a draw from two completed games on the personal scoreboard", es: "Una victoria y un empate de dos partidas en el marcador personal" },
      },
    ],
    tagline: {
      en: "Play 37 browser games, from a curling duel to a daily sliding puzzle. Invite a friend to a private room in 36 of them.",
      es: "37 juegos de navegador, desde un duelo de curling hasta un puzle deslizante diario. En 36 puedes invitar a un amigo a una sala privada.",
    },
    problem: {
      en: "Each game gives its opponent different information and time to act. A board game can search ahead, a card game can reason from public draws, and a racing opponent needs to react during each lap.",
      es: "Cada juego da a su rival información y tiempo distintos para decidir. Un juego de tablero permite anticipar jugadas, uno de cartas puede usar las cartas vistas y un rival de carreras debe reaccionar durante cada vuelta.",
    },
    product: {
      en: "Install the hub on a phone or computer. Once the library has downloaded, all 37 solo games work offline. Pick from favorites, resume a saved duel or review a finished match move by move.",
      es: "Puedes instalar la app en el móvil o el ordenador. Una vez descargada la biblioteca, los 37 juegos en solitario funcionan sin conexión. Elige entre tus favoritos, retoma un duelo guardado o repasa una partida jugada a jugada.",
    },
    highlights: {
      en: [
        "Connect Four uses a faster six-ply search, and Hex Dominion values paths connecting both edges of the board.",
        "Word Guess evaluates the positions a letter reveals. Diceforge Arena evaluates rerolls and upgrades against the match state.",
        "Blackjack recommends an action from visible cards. Sliding Puzzle suggests a legal move and lets the player make it.",
        "Eight turn-based games replay the original moves and dice rolls from a locally saved match.",
        "One room code works across 36 games. Friends can switch games or request a rematch in the same Firestore room.",
        "Search, help, controls and move histories are available in English and Spanish.",
      ],
      es: [
        "Cuatro en raya usa una búsqueda de seis medias jugadas más rápida y Hex Dominion valora las rutas que conectan ambos bordes del tablero.",
        "Adivina la palabra evalúa las posiciones que revela cada letra. Diceforge Arena valora las tiradas y las mejoras según el estado de la partida.",
        "Blackjack recomienda una acción con las cartas visibles. El rompecabezas sugiere un movimiento legal que el jugador puede ejecutar.",
        "Ocho duelos por turnos reconstruyen las jugadas y tiradas originales a partir de la partida guardada en el dispositivo.",
        "Las salas de Firestore admiten 36 juegos. Los dos jugadores pueden cambiar de juego o pedir la revancha sin salir de la sala.",
        "La búsqueda, la ayuda, los controles y el historial de jugadas están disponibles en inglés y español.",
      ],
    },
    metrics: [
      { en: "37 mini-games", es: "37 minijuegos" },
      { en: "36 with friend rooms", es: "36 con salas privadas" },
      { en: "8 replayable solo duels", es: "8 duelos con repetición" },
      { en: "EN · ES bilingual", es: "Bilingüe EN · ES" },
    ],
  },
  {
    id: "book-piece",
    name: "Book Piece",
    indexSummary: {
      en: "Buy books and track your reading in a journal.",
      es: "Compra libros y registra tus lecturas en un diario.",
    },
    category: "web",
    repoType: "showcase",
    github: "https://github.com/JoanOliver04/book-piece-showcase",
    badge: { en: "Showcase", es: "Muestra" },
    tech: ["Angular", "TypeScript", "RxJS", "PHP", "MySQL", "REST"],
    images: [
      {
        src: "/projects/book-piece/02-store.png",
        thumbnail: "/project-covers/book-piece-a9af41f2cd.webp",
        label: { en: "Bookshop", es: "Librería" },
        caption: { en: "Store running on an in-app currency", es: "Tienda con moneda propia de la app" },
      },
      {
        src: "/projects/book-piece/01-home.png",
        label: { en: "Home", es: "Inicio" },
        caption: { en: "Home, signed in", es: "Pantalla principal con sesión iniciada" },
      },
      {
        src: "/projects/book-piece/shop-book-details.webp",
        label: { en: "Shop book details", es: "Detalle de un libro en tienda" },
        caption: { en: "A book's description, reviews and purchase options", es: "Descripción, valoraciones y opciones de compra de un libro" },
      },
      {
        src: "/projects/book-piece/purchased-book.webp",
        label: { en: "Purchased book", es: "Libro comprado" },
        caption: { en: "Details for a book already in the reader's library", es: "Ficha de un libro que ya está en la biblioteca del lector" },
      },
      {
        src: "/projects/book-piece/wishlist.webp",
        label: { en: "Wishlist", es: "Lista de deseos" },
        caption: { en: "A book saved to the wishlist", es: "Un libro guardado en la lista de deseos" },
      },
      {
        src: "/projects/book-piece/catalog-request.webp",
        label: { en: "Catalog request", es: "Solicitud para el catálogo" },
        caption: { en: "Form to request a title for the bookshop", es: "Formulario para solicitar que se añada un título a la tienda" },
      },
      {
        src: "/projects/book-piece/03-library.png",
        label: { en: "My library", es: "Mi biblioteca" },
        caption: { en: "Personal reading library", es: "Biblioteca de lectura personal" },
      },
      {
        src: "/projects/book-piece/reading-lists.webp",
        label: { en: "Reading lists", es: "Listas de lectura" },
        caption: { en: "Personal folders for organising books", es: "Carpetas personales para organizar libros" },
      },
      {
        src: "/projects/book-piece/library-book-details.webp",
        label: { en: "Library book details", es: "Detalle de un libro en biblioteca" },
        caption: { en: "Reading status, PDF access and folder selection", es: "Estado de lectura, acceso al PDF y selección de carpeta" },
      },
      {
        src: "/projects/book-piece/04-journal.png",
        label: { en: "Reading journal", es: "Diario de lectura" },
        caption: { en: "Monthly reading journal", es: "Diario de lecturas mensual" },
      },
      {
        src: "/projects/book-piece/05-social.png",
        label: { en: "Find readers", es: "Buscar lectores" },
        caption: { en: "Social layer — find other readers", es: "Capa social — buscar otros lectores" },
      },
      {
        src: "/projects/book-piece/reader-public-profile.webp",
        label: { en: "Reader's public profile", es: "Perfil público de un lector" },
        caption: { en: "Public reading activity and ratings", es: "Actividad de lectura y valoraciones públicas" },
      },
      {
        src: "/projects/book-piece/book-comments.webp",
        label: { en: "Book comments", es: "Comentarios de un libro" },
        caption: { en: "Reader reviews and replies on a book", es: "Reseñas y respuestas de lectores en un libro" },
      },
      {
        src: "/projects/book-piece/notifications.webp",
        label: { en: "Notifications", es: "Notificaciones" },
        caption: { en: "Reading and social activity notifications", es: "Notificaciones de actividad de lectura e interacciones" },
      },
      {
        src: "/projects/book-piece/reader-profile.webp",
        label: { en: "Reader profile", es: "Perfil de lector" },
        caption: { en: "Profile with reading activity and purchases", es: "Perfil con actividad de lectura y compras" },
      },
      {
        src: "/projects/book-piece/reader-profile-stats.webp",
        label: { en: "Reader statistics", es: "Estadísticas del lector" },
        caption: { en: "Read books and the distribution of ratings", es: "Libros leídos y distribución de valoraciones" },
      },
      {
        src: "/projects/book-piece/06-admin.png",
        label: { en: "Administration", es: "Administración" },
        caption: { en: "Role-based admin panel", es: "Panel de administración por roles" },
      },
      {
        src: "/projects/book-piece/admin-requests.webp",
        label: { en: "Request management", es: "Gestión de solicitudes" },
        caption: { en: "Administration panel for book requests", es: "Panel de administración de solicitudes de libros" },
      },
      {
        src: "/projects/book-piece/admin-users.webp",
        label: { en: "User management", es: "Gestión de usuarios" },
        caption: { en: "Account and role management for administrators", es: "Gestión de cuentas y roles para administradores" },
      },
      {
        src: "/projects/book-piece/book-piece-logo.webp",
        label: { en: "Book Piece logo", es: "Logotipo de Book Piece" },
        caption: { en: "Book Piece logo", es: "Logotipo de Book Piece" },
      },
    ],
    tagline: {
      en: "A marketplace and reading companion for books, comics and manga.",
      es: "Un marketplace y compañero de lectura para libros, cómics y manga.",
    },
    problem: {
      en: "Readers juggle separate apps for buying, organising, tracking and discussing what they read. Book Piece brings all four into one product.",
      es: "Los lectores hacen malabares con apps separadas para comprar, organizar, registrar y comentar lo que leen. Book Piece reúne las cuatro en un solo producto.",
    },
    product: {
      en: "A store, a personal library, a reading journal and a social layer for readers — one product running on an in-app currency, with role-based admin behind it.",
      es: "Una tienda, una biblioteca personal, un diario de lectura y una capa social para lectores — un solo producto con una moneda propia y administración por roles detrás.",
    },
    highlights: {
      en: [
        "Angular 19 single-page app talking to a dependency-free PHP REST API over a relational MySQL schema.",
        "Server-authoritative rules — prepared statements, validated input and ownership checks live in the API, never the UI alone.",
        "Reading library with custom and ranked lists, a monthly journal and per-title reading state.",
      ],
      es: [
        "SPA en Angular 19 que se comunica con una API REST en PHP sin frameworks sobre un esquema relacional en MySQL.",
        "Reglas con autoridad en el servidor — consultas preparadas, validación de entradas y comprobaciones de propiedad viven en la API, nunca solo en la interfaz.",
        "Biblioteca de lectura con listas personalizadas y ordenadas, diario mensual y estado de lectura por título.",
      ],
    },
    note: {
      en: "A public showcase of a completed project; the application source is kept private.",
      es: "Una muestra pública de un proyecto terminado; el código de la aplicación se mantiene privado.",
    },
    origin: {
      en: "Originally built as a Web Application Development (DAW) final project.",
      es: "Desarrollado originalmente como proyecto final del ciclo de Desarrollo de Aplicaciones Web (DAW).",
    },
  },
  {
    id: "brain-craft",
    name: "Brain Craft",
    indexSummary: {
      en: "Win trivia battles and level up your character.",
      es: "Gana duelos de preguntas y mejora tu personaje.",
    },
    category: "multiplatform",
    repoType: "showcase",
    github: "https://github.com/JoanOliver04/brain-craft-showcase",
    badge: { en: "Showcase", es: "Muestra" },
    tech: ["JavaScript", "HTML5", "CSS3", "Firebase", "Firestore"],
    images: [
      {
        src: "/projects/brain-craft/phase-two-battle.webp",
        thumbnail: "/project-covers/brain-craft-94b80647a4.webp",
        label: { en: "Phase two battle", es: "Batalla de la segunda fase" },
        caption: { en: "A turn-based quiz battle in the forest stage", es: "Duelo de preguntas por turnos en la fase del bosque" },
      },
      {
        src: "/projects/brain-craft/01-home.png",
        label: { en: "Start screen", es: "Inicio" },
        caption: { en: "Start screen", es: "Pantalla de inicio" },
      },
      {
        src: "/projects/brain-craft/04-roulette.png",
        label: { en: "Category roulette", es: "Ruleta de categorías" },
        caption: { en: "Category roulette", es: "Ruleta de categorías" },
      },
      {
        src: "/projects/brain-craft/05-phase1.png",
        label: { en: "Phase one", es: "Primera fase" },
        caption: { en: "Phase 1 screen", es: "Pantalla de la fase 1" },
      },
      {
        src: "/projects/brain-craft/02-battle.png",
        label: { en: "Quiz battle", es: "Duelo de preguntas" },
        caption: { en: "Each answer is a move in a turn-based duel", es: "Cada respuesta es un movimiento en un duelo por turnos" },
      },
      {
        src: "/projects/brain-craft/03-upgrade.png",
        label: { en: "Attribute upgrades", es: "Mejora de atributos" },
        caption: { en: "Level up and upgrade attributes", es: "Sube de nivel y mejora atributos" },
      },
      {
        src: "/projects/brain-craft/phase-two.webp",
        label: { en: "Phase two", es: "Segunda fase" },
        caption: { en: "Quiz categories on the forest stage map", es: "Categorías de preguntas en el mapa de la fase del bosque" },
      },
      {
        src: "/projects/brain-craft/locked-phase.webp",
        label: { en: "Locked phase", es: "Fase bloqueada" },
        caption: { en: "Coin requirement to unlock the next stage", es: "Monedas necesarias para desbloquear la siguiente fase" },
      },
      {
        src: "/projects/brain-craft/phase-three.webp",
        label: { en: "Phase three", es: "Tercera fase" },
        caption: { en: "Quiz categories on the volcanic stage map", es: "Categorías de preguntas en el mapa de la fase volcánica" },
      },
      {
        src: "/projects/brain-craft/phase-three-battle.webp",
        label: { en: "Phase three battle", es: "Batalla de la tercera fase" },
        caption: { en: "A quiz duel on the volcanic battlefield", es: "Duelo de preguntas en el escenario volcánico" },
      },
      {
        src: "/projects/brain-craft/phase-four.webp",
        label: { en: "Phase four", es: "Cuarta fase" },
        caption: { en: "Quiz categories on the fourth stage map", es: "Categorías de preguntas en el mapa de la cuarta fase" },
      },
      {
        src: "/projects/brain-craft/phase-four-battle.webp",
        label: { en: "Phase four battle", es: "Batalla de la cuarta fase" },
        caption: { en: "Player and rival facing off in the fourth arena", es: "El jugador y su rival se enfrentan en la cuarta arena" },
      },
      {
        src: "/projects/brain-craft/final-boss.webp",
        label: { en: "Final boss", es: "Jefe final" },
        caption: { en: "The final battle introduction", es: "Introducción a la batalla final" },
      },
      {
        src: "/projects/brain-craft/06-victory.png",
        label: { en: "Victory", es: "Victoria" },
        caption: { en: "Victory screen", es: "Pantalla de victoria" },
      },
      {
        src: "/projects/brain-craft/defeat.webp",
        label: { en: "Defeat", es: "Derrota" },
        caption: { en: "Defeat screen and coin reward", es: "Pantalla de derrota y recompensa en monedas" },
      },
      {
        src: "/projects/brain-craft/player-stats.webp",
        label: { en: "Player statistics", es: "Estadísticas del jugador" },
        caption: { en: "Overall results and performance by question category", es: "Resultados generales y rendimiento por categoría de preguntas" },
      },
      {
        src: "/projects/brain-craft/settings.webp",
        label: { en: "Settings", es: "Ajustes" },
        caption: { en: "Music and sound effect settings", es: "Ajustes de música y efectos de sonido" },
      },
      {
        src: "/projects/brain-craft/sign-in.webp",
        label: { en: "Sign in", es: "Inicio de sesión" },
        caption: { en: "Sign in", es: "Inicio de sesión" },
      },
      {
        src: "/projects/brain-craft/sign-up.webp",
        label: { en: "Sign up", es: "Registro" },
        caption: { en: "Sign up", es: "Registro" },
      },
    ],
    tagline: {
      en: "A trivia quiz reimagined as a turn-based RPG.",
      es: "Un quiz de trivia reinventado como RPG por turnos.",
    },
    problem: {
      en: "Trivia is usually flat — a list of questions and a score. Brain Craft adds progression and stakes by making each answer a move in a battle.",
      es: "La trivia suele ser plana — una lista de preguntas y una puntuación. Brain Craft añade progresión y tensión convirtiendo cada respuesta en un movimiento de una batalla.",
    },
    product: {
      en: "Answer questions across eight categories where each one is a turn in a duel — level up your character, upgrade health and damage, and fight through four phases to a final boss.",
      es: "Responde preguntas de ocho categorías donde cada una es un turno de un duelo — sube de nivel a tu personaje, mejora vida y daño y avanza por cuatro fases hasta un jefe final.",
    },
    highlights: {
      en: [
        "Client-side game in vanilla JavaScript (ES modules) — no framework, no build step.",
        "Firebase for auth, Firestore persistence and hosting, with per-user access enforced by security rules.",
        "Resilient state — progress in Firestore, an in-progress match mirrored to localStorage so a mid-battle reload resumes instead of restarting.",
      ],
      es: [
        "Juego de cliente en JavaScript vanilla (módulos ES) — sin framework ni paso de compilación.",
        "Firebase para autenticación, persistencia en Firestore y hosting, con acceso por usuario garantizado por reglas de seguridad.",
        "Estado resiliente — el progreso en Firestore y la partida en curso reflejada en localStorage, de modo que recargar a mitad de batalla reanuda en lugar de reiniciar.",
      ],
    },
    note: {
      en: "A public showcase of a completed project; the game source is kept private.",
      es: "Una muestra pública de un proyecto terminado; el código del juego se mantiene privado.",
    },
    origin: {
      en: "Originally built as a Multiplatform Application Development (DAM) final project.",
      es: "Desarrollado originalmente como proyecto final del ciclo de Desarrollo de Aplicaciones Multiplataforma (DAM).",
    },
  },
];

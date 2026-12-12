import type { Localized } from "@/types";

export type CaseStudy = {
  field: Localized;
  summary: Localized;
  question: Localized;
  answer: Localized;
  // A short, curated path through the original gallery. The cover always stays first in the index.
  tour: { src: string; label: Localized }[];
  evidence?: string;
};

const copy = (es: string, en: string) => ({ es, en });
const step = (src: string, es: string, en: string) => ({ src, label: copy(es, en) });
const daily = copy("Proyecto personal de uso diario", "Personal project I use every day");
const data = copy("IA y Big Data", "AI & Big Data");

export const cases: Record<string, CaseStudy> = {
  lexora: {
    field: daily,
    summary: copy(
      "Creé Lexora para estudiar inglés con mis propias tarjetas. Al valorar cuánto me cuesta recordar una palabra, la aplicación programa el siguiente repaso.",
      "I built Lexora to study English with my own flashcards. I rate how hard it was to remember a word, and Lexora schedules the next review."
    ),
    question: copy("¿Qué pasa si falla la conexión al guardar?", "What if the connection drops while saving?"),
    answer: copy(
      "Guardo la fecha del próximo repaso y el historial en una sola transacción. Si la app reintenta el envío, PostgreSQL reconoce la operación y devuelve el resultado original sin duplicar el repaso.",
      "I save the next review date and history in a single transaction. If the app retries, PostgreSQL recognises the operation and returns the original result without counting the review twice."
    ),
    evidence: "https://github.com/JoanOliver04/lexora/blob/main/docs/FSRS.md",
    tour: [
      step("17-verbs-review-answer-desktop-light-es.webp", "El mazo de verbos", "The verbs deck"),
      step("18-verbs-statistics-desktop-light-es.webp", "Estadísticas", "Statistics"),
      step("04-demo-vocabulary-desktop-light-en.webp", "Viaje a Brighton", "A trip to Brighton"),
    ],
  },
  planora: {
    field: daily,
    summary: copy(
      "Quería organizar la semana a mi manera. En Planora puedo mover una tarea, reservarle tiempo y ver cuánto le he dedicado al terminar.",
      "I wanted a planner that fit my week. In Planora I can move a task, set aside time for it and see how much time I actually spent on it."
    ),
    question: copy("¿Y si cierro la pestaña en mitad de una sesión?", "What if I close the tab during a session?"),
    answer: copy(
      "El temporizador calcula el tiempo a partir de las horas de inicio y pausa. Al volver, recupera la sesión sin escribir en la base de datos cada segundo. Si pierdo la conexión, puedo seguir con la sesión activa.",
      "The timer uses start and pause times. It can restore a session without writing to the database every second. If I go offline, I can keep working on the active session."
    ),
    evidence: "https://github.com/JoanOliver04/planora#readme",
    tour: [
      step("47-focus-countdown-desktop-light-es.webp", "Una sesión de Enfoque", "A Focus session"),
      step("08-week-desktop-light-es.webp", "Semana", "Week"),
      step("68-demo-statistics-desktop-light-en.webp", "Resultados", "Results"),
    ],
  },
  "data-fuel": {
    field: data,
    summary: copy(
      "Para comparar dos gasolineras, sumo el precio de los litros que voy a repostar y el coste de conducir hasta cada una y volver. Mueve el control para probarlo.",
      "To compare two stations, I add the cost of a fill-up to the cost of driving there and back. Move the slider to try it."
    ),
    question: copy("¿Compensa ir a la gasolinera más barata?", "Is the cheaper fuel worth the drive?"),
    answer: copy(
      "En este ejemplo, un litro cuesta cuatro céntimos menos en la A. Para 40 litros, el ahorro de 1,60 € se agota cuando la A está a 6,2 km de ida. A partir de ahí, sale más barato ir a la B.",
      "Here, station A is four cents cheaper per litre. On 40 litres that saves €1.60, which covers the extra drive up to 6.2 km each way to A. Beyond that point, B costs less."
    ),
    tour: [step("04-traffic.png", "Tráfico", "Traffic"), step("03-simulator.png", "Simulador", "Simulator"), step("02-shap.png", "Predicción", "Prediction")],
  },
  fitprompt: {
    field: data,
    summary: copy(
      "Desarrollé FitPrompt junto a otro programador. Participé en el desarrollo full stack, integré la IA y trabajé en la arquitectura de la base de datos y el diseño del producto.",
      "I built FitPrompt with another developer. My work covered full-stack development, AI integration, database architecture and product design."
    ),
    question: copy("¿Qué calcula la app y qué propone la IA?", "What does the app calculate and what does AI suggest?"),
    answer: copy(
      "La aplicación calcula los objetivos numéricos a partir del perfil. El modelo recibe esos datos y devuelve un plan estructurado. Así se puede guardar una rutina o generar una lista de la compra sin copiar instrucciones del chat.",
      "The app calculates numerical targets from the profile. The model uses them to return a structured plan. You can save a routine or build a shopping list without copying instructions from chat."
    ),
    tour: [step("02-chat-routine.png", "Rutina", "Workout"), step("03-chat-diet.png", "Menú", "Meal plan"), step("ai-shopping-list.webp", "Compra", "Shopping list")],
  },
  "data-detective": {
    field: data,
    summary: copy("Data Detective reúne datos de tráfico y calidad del aire para comparar eventos en Valencia con días similares sin celebraciones.", "Data Detective brings together traffic and air quality data to compare events in Valencia with similar days without festivities."),
    question: copy("¿Qué cambia en Valencia durante las Fallas?", "What changes in Valencia during Fallas?"),
    answer: copy("Comparo cada evento con días secos sin eventos del mismo mes y día de la semana. Así reduzco la influencia del tiempo y del calendario, aunque la comparación por sí sola no prueba causalidad.", "I compare each event with dry, event-free days in the same month and on the same weekday. This reduces seasonal and weather effects, though the comparison alone cannot establish cause and effect."),
    tour: [step("02-events.png", "Eventos", "Events"), step("06-comparator.png", "Comparativa", "Comparison"), step("03-air-map.png", "Calidad del aire", "Air quality")],
  },
  "minigame-hub": {
    field: copy("Juegos en línea", "Browser games"),
    summary: copy("Creé una biblioteca de 37 minijuegos. Todos se pueden jugar en solitario y 36 permiten invitar a otra persona a una sala privada.", "I built a library of 37 mini-games. All of them work solo, and 36 let you invite a friend to a private room."),
    question: copy("¿Cómo se juega a distancia con un amigo?", "How do you play with a friend remotely?"),
    answer: copy("Un jugador crea una sala y comparte su código. Firestore mantiene el estado de la sala para que ambos puedan cambiar de juego o pedir la revancha sin volver a conectarse.", "One player creates a room and shares the code. Firestore keeps the room state so both players can switch games or request a rematch without reconnecting."),
    tour: [step("18-invite-a-friend.png", "Invitación", "Invitation"), step("19-join-on-mobile.png", "Unirse desde el móvil", "Join on mobile"), step("22-friends-match.png", "Partida", "Match")],
  },
  "book-piece": {
    field: copy("Proyecto final de DAW", "Web development final project"),
    summary: copy("Book Piece reúne una tienda de libros, cómics y manga con una biblioteca personal y un diario donde registrar las lecturas.", "Book Piece combines a book, comic and manga store with a personal library and reading journal."),
    question: copy("¿Qué ocurre después de comprar un libro?", "What happens after buying a book?"),
    answer: copy("El título pasa a la biblioteca del lector, donde puede organizarlo en listas y registrar su lectura. La API comprueba los permisos y la propiedad de los datos antes de aplicar cambios.", "The title joins the reader’s library, ready to organise into lists and track in the journal. The API checks permissions and ownership before applying changes."),
    tour: [step("purchased-book.webp", "Compra", "Purchase"), step("03-library.png", "Biblioteca", "Library"), step("04-journal.png", "Diario", "Journal")],
  },
  "brain-craft": {
    field: copy("Proyecto final de DAM", "Multiplatform development final project"),
    summary: copy("En Brain Craft respondes preguntas por turnos para ganar duelos, mejorar tu personaje y desbloquear nuevas fases.", "In Brain Craft you answer questions in turn-based duels to improve your character and unlock new stages."),
    question: copy("¿Qué pasa si recargo en mitad de un duelo?", "What if I refresh in the middle of a duel?"),
    answer: copy("El juego guarda el progreso del personaje en Firestore y una copia de la partida en curso en el navegador. Al recargar en ese dispositivo puedes retomar el combate.", "The game saves character progress in Firestore and keeps a copy of the active match in the browser. Refreshing on that device lets you resume the duel."),
    tour: [step("phase-two-battle.webp", "Duelo", "Duel"), step("03-upgrade.png", "Mejoras", "Upgrades"), step("player-stats.webp", "Progreso", "Progress")],
  },
  "media-batch-converter": {
    field: copy("Herramienta de escritorio de código abierto", "Open-source desktop tool"),
    summary: copy("Una herramienta para convertir imágenes, audio, vídeo y documentos en el ordenador. Permite revisar una carpeta y excluir archivos antes de procesarla.", "A desktop tool for converting images, audio, video and documents locally. Review a folder and exclude files before processing it."),
    question: copy("¿Y si un archivo pesa más al convertirlo?", "What if converting a file makes it larger?"),
    answer: copy("Con «Guardar solo si ocupa menos», la herramienta compara los tamaños y conserva únicamente los resultados más pequeños. El resumen permite comprobar el ahorro de cada archivo.", "With “Save only if smaller” enabled, the tool checks both sizes and keeps only smaller outputs. You can inspect the savings for each file in the summary."),
    tour: [step("batch-review.webp", "Selección", "Selection"), step("batch-results.webp", "Resultados", "Results"), step("batch-file-details.webp", "Por archivo", "File details")],
  },
};

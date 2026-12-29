import type { Locale } from "../i18n/ui";

export type ProjectKind = "app" | "web";

export type ProjectLinkType =
  | "google-play"
  | "web"
  | "github"
  | "demo"
  | "docs"
  | "video"
  | "other";

export interface ProjectLink {
  type: ProjectLinkType;
  url: string;
  /** Optional custom label per locale; falls back to default label by link type. */
  label?: Partial<Record<Locale, string>>;
}

export interface ProjectHighlight {
  title: string;
  description: string;
}

export interface PrivacySnapshotItem {
  label: string;
  value: string;
}

export interface LocalizedProjectContent {
  tagline: string;
  summary: string;
  category: string;
  statusLabel: string;
  /** Paragraphs shown in the "About" section of the detail page. */
  overview: string[];
  highlights: ProjectHighlight[];
  /** Optional privacy & permissions summary table (useful for apps or data-handling web apps). */
  privacySnapshot?: PrivacySnapshotItem[];
}

export interface ProjectLegalConfig {
  /** Uses Markdown file src/content/legal/{lang}/{slug}-privacy.md */
  hasPrivacy?: boolean;
  /** Uses Markdown file src/content/legal/{lang}/{slug}-terms.md */
  hasTerms?: boolean;
  /** Optional custom/external privacy URL instead of built-in Markdown route */
  privacyUrl?: string;
  /** Optional custom/external terms URL instead of built-in Markdown route */
  termsUrl?: string;
  /** Renders the "Request data deletion" mailto button on the detail page */
  showDataDeletion?: boolean;
}

export interface ProjectItem {
  slug: string;
  kind: ProjectKind;
  title: string;
  year: string;
  /** e.g. ["Android"], ["Web"], or ["Android", "Web"] for hybrid projects */
  platforms: string[];
  image: string;
  accent?: "amber" | "emerald" | "coral";
  featured?: boolean;
  order: number;
  packageName?: string;
  contactEmail?: string;
  techStack: string[];
  /** Any combination of Play Store, deployed Web URL, GitHub repo, Demo, Docs, Video, etc. */
  links: ProjectLink[];
  legal?: ProjectLegalConfig;
  /** Multi-language copy keyed by Locale (adding a new Locale enforces translations at compile time). */
  i18n: Record<Locale, LocalizedProjectContent>;
}

const DEFAULT_CONTACT_EMAIL = "farfetchdev@hotmail.com";

export const projects: ProjectItem[] = [
  // ──────────────────────────────────────────────────────────────────────────
  // ANDROID APPS (can also include web / github / extra links at any time)
  // ──────────────────────────────────────────────────────────────────────────
  {
    slug: "elixir-order",
    kind: "app",
    title: "Elixir Order",
    year: "2026",
    platforms: ["Android"],
    image: "/images/apps/elixir-order.jpg",
    accent: "amber",
    featured: true,
    order: 1,
    packageName: "com.aistudio.botiorden.vqmrzx",
    contactEmail: DEFAULT_CONTACT_EMAIL,
    techStack: [
      "Kotlin",
      "Android SDK",
      "Room Database",
      "Firebase Auth & Firestore",
      "Google Play Games v2",
      "Google Drive AppData",
      "AdMob & UMP",
    ],
    links: [
      {
        type: "google-play",
        url: "https://play.google.com/store/apps/details?id=com.aistudio.botiorden.vqmrzx",
      },
    ],
    legal: {
      hasPrivacy: true,
      hasTerms: true,
      showDataDeletion: true,
    },
    i18n: {
      es: {
        tagline:
          "Deducción alquímica, desafíos diarios y estrategia visual en tu taller de pociones.",
        summary:
          "Juego de rompecabezas para Android con modo Aventura, Desafío Diario, Modo Libre, personalización de frascos y sincronización opcional en la nube.",
        category: "Rompecabezas · Estrategia",
        statusLabel: "Disponible en Android",
        overview: [
          "Elixir Order es un juego de lógica y deducción ambientado en un taller de alquimia donde debes descubrir el orden exacto de una secuencia de elixires usando pistas, memoria visual y estrategia.",
          "Fue pensado para disfrutarse en sesiones cortas o largas sin fricción: todo tu progreso principal (niveles de Aventura, estrellas, récords, rachas del Elixir Diario, monedas y cosméticos) se almacena primero de forma local en tu dispositivo mediante Room y SharedPreferences.",
          "Para quienes cambian de teléfono o desean conservar sus avances entre dispositivos, la aplicación integra sincronización voluntaria con Google Sign-In + Cloud Firestore, respaldos privados en la carpeta oculta de Google Drive (appDataFolder) e instantáneas con Google Play Games Services v2. Ninguna de estas opciones es obligatoria para jugar.",
        ],
        highlights: [
          {
            title: "Modo Aventura y Modo Libre",
            description:
              "Progresa a través de niveles estructurados con estrellas y récords por cantidad de botellas, o practica a tu ritmo en partidas rápidas.",
          },
          {
            title: "Elixir Diario",
            description:
              "Un reto diario para poner a prueba tu lógica, sostener rachas y superar tus propios tiempos y movimientos.",
          },
          {
            title: "Taller personalizable",
            description:
              "Desbloquea diseños de botellas y fondos para tu taller utilizando monedas obtenidas jugando o mediante anuncios bonificados opcionales.",
          },
          {
            title: "Offline primero, nube opcional",
            description:
              "Juega completamente sin cuenta ni conexión, o activa copias privadas en Google Drive, Firestore y Google Play Games.",
          },
        ],
        privacySnapshot: [
          { label: "Modo offline", value: "Completo sin crear cuenta" },
          { label: "Permisos", value: "Solo INTERNET y VIBRATE (opcional)" },
          { label: "Compras integradas", value: "Sin pagos ni suscripciones" },
          {
            label: "Publicidad",
            value: "AdMob (bonificados opcionales e intersticiales con UMP)",
          },
        ],
      },
      en: {
        tagline:
          "Alchemical deduction, daily challenges, and tactile puzzle strategy in your potion workshop.",
        summary:
          "Android puzzle game featuring Adventure mode, Daily Elixir Challenge, Free Mode, unlockable bottle designs, and optional cloud sync.",
        category: "Puzzle · Strategy",
        statusLabel: "Available on Android",
        overview: [
          "Elixir Order is a deduction puzzle game set in a dimly lit alchemist's workshop where you uncover the hidden arrangement of glass elixirs using crisp feedback, logic, and strategy.",
          "Built offline-first, your core progress—Adventure levels, earned stars, records per bottle count, Daily Elixir streaks, coins, and unlocked cosmetics—lives right on your device using Room and SharedPreferences.",
          "When you want cross-device continuity, Elixir Order supports optional Google Sign-In + Cloud Firestore sync, private backups stored solely inside your Google Drive appDataFolder, and Google Play Games Services v2 snapshots—always strictly opt-in.",
        ],
        highlights: [
          {
            title: "Adventure & Free Modes",
            description:
              "Advance through crafted Adventure levels earning stars and personal records by bottle count, or jump into Free Mode anytime.",
          },
          {
            title: "Daily Elixir Challenge",
            description:
              "A fresh daily deduction challenge to keep streaks alive and sharpen your logical intuition.",
          },
          {
            title: "Customizable Workshop",
            description:
              "Unlock handcrafted bottle styles and workshop backdrops using coins earned through gameplay or optional rewarded ads.",
          },
          {
            title: "Offline-First, Optional Cloud",
            description:
              "Play completely locally without an account, or opt into Google Drive private backups, Firestore sync, and Play Games snapshots.",
          },
        ],
        privacySnapshot: [
          { label: "Offline Play", value: "Full game without an account" },
          { label: "Permissions", value: "Only INTERNET and VIBRATE (optional)" },
          { label: "In-App Purchases", value: "None (no paid tiers or subscriptions)" },
          {
            label: "Advertising",
            value: "Google AdMob (optional rewarded + paced interstitials with UMP)",
          },
        ],
      },
    },
  },
  {
    slug: "giradecide",
    kind: "app",
    title: "GiraDecide",
    year: "2026",
    platforms: ["Android"],
    image: "/images/apps/giradecide.jpg",
    accent: "emerald",
    featured: true,
    order: 2,
    contactEmail: DEFAULT_CONTACT_EMAIL,
    techStack: ["Kotlin", "Android SDK", "Local Storage", "Offline-First Architecture"],
    links: [
      // Agrega aquí tu enlace de Google Play, Web o GitHub cuando esté publicado:
      // { type: "google-play", url: "https://play.google.com/store/apps/details?id=..." },
    ],
    legal: {
      hasPrivacy: true,
      hasTerms: true,
      showDataDeletion: true,
    },
    i18n: {
      es: {
        tagline:
          "Ruletas personalizables para decidir en segundos, sin distracciones ni anuncios.",
        summary:
          "Aplicación de entretenimiento y toma de decisiones para Android que te permite crear, guardar y girar tus propias listas de opciones de forma 100% local.",
        category: "Utilidad · Entretenimiento",
        statusLabel: "Disponible en Android",
        overview: [
          "GiraDecide nació para resolver las pequeñas decisiones cotidianas de forma lúdica, rápida y transparente. Ya sea elegir una película, sortear tareas en equipo o decidir dónde comer con amigos, solo agregas tus opciones, guardas la ruleta y giras.",
          "La aplicación está diseñada bajo una filosofía estricta de privacidad: no recopila información personal, no incluye publicidad ni servicios de terceros y funciona completamente sin internet. Cada lista que creas permanece en tu propio dispositivo bajo tu control.",
        ],
        highlights: [
          {
            title: "Listas y ruletas a tu medida",
            description:
              "Crea múltiples ruletas personalizadas para elegir qué cenar, sortear turnos, juegos en grupo o decisiones rápidas del día.",
          },
          {
            title: "100% Offline y privada",
            description:
              "Todas tus opciones y listas se guardan únicamente en tu dispositivo, sin cuentas, servidores externos ni conexión obligatoria.",
          },
          {
            title: "Cero anuncios ni rastreadores",
            description:
              "Sin banners invasivos, sin SDKs publicitarios y sin recopilación de datos personales.",
          },
          {
            title: "Rápida y directa",
            description:
              "Abre la app, elige tu lista y gira la ruleta al instante con una interfaz clara y sin fricción.",
          },
        ],
        privacySnapshot: [
          { label: "Recolección de datos", value: "Ninguna (0 datos enviados a servidores)" },
          { label: "Almacenamiento", value: "100% local en el dispositivo" },
          { label: "Publicidad", value: "Sin anuncios ni servicios de terceros" },
          { label: "Conexión a internet", value: "No requerida" },
        ],
      },
      en: {
        tagline: "Custom decision roulettes in seconds—completely offline and ad-free.",
        summary:
          "Lightweight Android entertainment and decision-making app for creating, saving, and spinning custom option lists stored strictly on your device.",
        category: "Utility · Entertainment",
        statusLabel: "Available on Android",
        overview: [
          "GiraDecide turns everyday indecisiveness into a quick, tactile spin. Whether you're picking dinner, choosing a movie, or running a friendly group draw, simply create your custom roulette list, save it, and let the wheel decide.",
          "Built with strict respect for privacy, GiraDecide collects no personal data, includes no advertising or third-party tracking SDKs, and works seamlessly without an internet connection. Everything you save stays right on your device.",
        ],
        highlights: [
          {
            title: "Custom Roulette Lists",
            description:
              "Create and reuse personalized wheels for picking meals, group games, random draws, or quick everyday choices.",
          },
          {
            title: "100% Offline & Private",
            description:
              "All lists and custom options remain locally on your device—no accounts, no cloud sync, and no internet connection needed.",
          },
          {
            title: "Zero Ads & Zero Trackers",
            description:
              "Free from invasive banners, ad networks, and third-party analytics SDKs.",
          },
          {
            title: "Instant, Focused Flow",
            description:
              "Open the app, pick your saved wheel, and spin with a clean, distraction-free experience.",
          },
        ],
        privacySnapshot: [
          { label: "Data Collection", value: "None (zero data transmitted externally)" },
          { label: "Storage", value: "100% local on-device" },
          { label: "Advertising", value: "No ads or third-party trackers" },
          { label: "Internet Required", value: "No" },
        ],
      },
    },
  },
  {
    slug: "order-bottles",
    kind: "app",
    title: "Order Bottles!",
    year: "2025",
    platforms: ["Android"],
    image: "/images/apps/order-bottles.jpg",
    accent: "coral",
    featured: true,
    order: 3,
    contactEmail: DEFAULT_CONTACT_EMAIL,
    techStack: ["Kotlin", "Android SDK", "Offline Gameplay"],
    links: [
      // Agrega aquí tu enlace de Google Play, Web o GitHub cuando esté publicado:
      // { type: "google-play", url: "https://play.google.com/store/apps/details?id=..." },
    ],
    legal: {
      hasPrivacy: true,
      hasTerms: true,
      showDataDeletion: true,
    },
    i18n: {
      es: {
        tagline:
          "Rompecabezas ágil de lógica y ordenamiento de botellas, listo para jugar sin conexión.",
        summary:
          "Juego casual de entretenimiento para Android centrado en ordenar secuencias de botellas con claridad visual, cero anuncios y privacidad total.",
        category: "Rompecabezas · Casual",
        statusLabel: "Disponible en Android",
        overview: [
          "Order Bottles! es un juego de lógica directo y accesible pensado puramente para entretener y ejercitar la deducción. Cada partida propone descubrir la disposición exacta de una fila de botellas mediante pruebas inteligentes y observación.",
          "El juego no requiere conexión a internet, no incluye publicidad ni servicios de terceros y no recopila ni comparte ningún tipo de dato personal o técnico. Fue además la semilla creativa a partir de la cual evolucionó posteriormente Elixir Order.",
        ],
        highlights: [
          {
            title: "Mecánica clara y adictiva",
            description:
              "Intercambia y ordena botellas hasta acertar la combinación correcta en el menor número de intentos posible.",
          },
          {
            title: "Partidas sin conexión",
            description:
              "Diseñado para abrir y jugar en cualquier lugar sin depender de internet ni tiempos de carga externos.",
          },
          {
            title: "Experiencia limpia",
            description:
              "Sin anuncios, sin permisos innecesarios y sin recopilación de información personal o técnica.",
          },
          {
            title: "Punto de partida de Elixir Order",
            description:
              "El proyecto original que inspiró la evolución hacia una experiencia alquímica más profunda en Elixir Order.",
          },
        ],
        privacySnapshot: [
          { label: "Recolección de datos", value: "Ninguna (ni personales ni técnicos)" },
          { label: "Permisos sensibles", value: "Ninguno" },
          { label: "Publicidad", value: "Sin anuncios ni terceros" },
          { label: "Conexión a internet", value: "No requerida" },
        ],
      },
      en: {
        tagline: "Clean, fast-paced bottle sorting deduction puzzle—completely offline.",
        summary:
          "Casual Android entertainment puzzle game focused on cracking hidden bottle sequences with crisp visuals, zero ads, and complete privacy.",
        category: "Puzzle · Casual",
        statusLabel: "Available on Android",
        overview: [
          "Order Bottles! is a focused casual puzzle game built purely for entertainment and logical deduction. Each round challenges you to uncover the exact arrangement of a row of bottles through smart swaps and pattern recognition.",
          "The game requires no internet connection, contains no ads or third-party data services, and collects zero personal or technical information. It also served as the original creative spark behind Elixir Order.",
        ],
        highlights: [
          {
            title: "Crisp Deduction Loop",
            description:
              "Swap and align bottles to uncover the target sequence in as few moves as possible.",
          },
          {
            title: "Play Anywhere Offline",
            description:
              "Zero internet dependency—open the app and jump straight into a puzzle anytime.",
          },
          {
            title: "Pure, Distraction-Free Play",
            description:
              "No advertising, no unnecessary system permissions, and zero personal or technical data collection.",
          },
          {
            title: "Origin of Elixir Order",
            description:
              "The standalone minimalist puzzle that laid the conceptual foundation for Elixir Order.",
          },
        ],
        privacySnapshot: [
          { label: "Data Collection", value: "None (no personal or technical data)" },
          { label: "Sensitive Permissions", value: "None" },
          { label: "Advertising", value: "No ads or third-party SDKs" },
          { label: "Internet Required", value: "No" },
        ],
      },
    },
  },

  // ──────────────────────────────────────────────────────────────────────────
  // WEB & AI PROJECTS (same structure; supports web, github, play store, etc.)
  // ──────────────────────────────────────────────────────────────────────────
  {
    slug: "ai-cv-analyzer",
    kind: "web",
    title: "AI CV Analyzer",
    year: "2024",
    platforms: ["Web"],
    image: "https://pub-73fb1a1714204ef38ed19ef2f83d89a9.r2.dev/103_1x_shots_so.png",
    accent: "amber",
    featured: true,
    order: 1,
    contactEmail: DEFAULT_CONTACT_EMAIL,
    techStack: ["Astro", "Node.js", "Gemini AI", "JavaScript", "HTML5"],
    links: [
      { type: "github", url: "https://github.com/farfandavid/aicvanalizer" },
    ],
    i18n: {
      es: {
        tagline:
          "Evaluación inteligente de currículums con puntuación clara y recomendaciones accionables usando Gemini.",
        summary:
          "Aplicación web impulsada por Gemini que analiza currículums vitae, entrega una puntuación estructurada y sugiere mejoras concretas para destacar en procesos de selección.",
        category: "Full Stack · Integración IA",
        statusLabel: "Proyecto Open Source",
        overview: [
          "AI CV Analyzer nació para ayudar a desarrolladores y profesionales a revisar sus currículums antes de postularse a una vacante técnica, obteniendo una mirada objetiva y estructurada en pocos segundos.",
          "La aplicación combina una interfaz ágil construida con Astro y lógica de backend en Node.js conectada a la API de Google Gemini. En lugar de devolver respuestas genéricas, el sistema organiza el análisis en puntuación, puntos fuertes y recomendaciones puntuales para mejorar el formato, la redacción y la relevancia del perfil.",
        ],
        highlights: [
          {
            title: "Análisis estructurado con Gemini",
            description:
              "Procesa el contenido del currículum mediante prompts diseñados para evaluar claridad, impacto, palabras clave y presentación.",
          },
          {
            title: "Puntuación inmediata",
            description:
              "Devuelve un puntaje global acompañado de fortalezas detectadas y áreas concretas de mejora.",
          },
          {
            title: "Interfaz rápida en Astro",
            description:
              "Flujo minimalista enfocado en subir o ingresar el CV y obtener feedback en segundos sin pasos innecesarios.",
          },
          {
            title: "Arquitectura modular",
            description:
              "Separación clara entre la capa web y los endpoints de integración con la API de inteligencia artificial.",
          },
        ],
      },
      en: {
        tagline:
          "Intelligent resume evaluation with clear scoring and actionable feedback powered by Gemini.",
        summary:
          "Gemini-powered web application that analyzes resumes, produces a structured score, and highlights actionable improvements for job seekers.",
        category: "Full Stack · AI Integration",
        statusLabel: "Open Source Project",
        overview: [
          "AI CV Analyzer was built to help developers and professionals review their resumes before applying for technical roles, providing objective, structured feedback in seconds.",
          "Combining a lightweight Astro frontend with a Node.js integration layer talking to the Google Gemini API, the app breaks down every review into an overall score, key strengths, and specific suggestions to sharpen structure, wording, and role alignment.",
        ],
        highlights: [
          {
            title: "Structured Gemini Analysis",
            description:
              "Evaluates resume content using targeted prompts focused on clarity, measurable impact, keywords, and readability.",
          },
          {
            title: "Instant Scoring & Takeaways",
            description:
              "Generates an overall score alongside concrete strengths and actionable next steps.",
          },
          {
            title: "Fast Astro Interface",
            description:
              "Streamlined web experience designed to deliver quick, distraction-free resume reviews.",
          },
          {
            title: "Modular Integration",
            description:
              "Clean separation between frontend presentation and Node.js AI API orchestration.",
          },
        ],
      },
    },
  },
  {
    slug: "ai-gemini-html-generator",
    kind: "web",
    title: "AI Gemini HTML Generator",
    year: "2024",
    platforms: ["Web"],
    image: "https://pub-73fb1a1714204ef38ed19ef2f83d89a9.r2.dev/aihtmlgenerator.jpeg",
    accent: "emerald",
    featured: true,
    order: 2,
    contactEmail: DEFAULT_CONTACT_EMAIL,
    techStack: ["Astro", "Node.js", "Gemini AI", "HTML5", "JavaScript"],
    links: [
      {
        type: "github",
        url: "https://github.com/farfandavid/ai_gemini_html_generator",
      },
    ],
    i18n: {
      es: {
        tagline:
          "Prototipado rápido de interfaces HTML a partir de lenguaje natural con Google Gemini.",
        summary:
          "Generador interactivo que convierte descripciones en lenguaje natural en plantillas HTML listas para previsualizar e iterar rápidamente usando Gemini.",
        category: "Frontend · Generación de Código",
        statusLabel: "Proyecto Open Source",
        overview: [
          "AI Gemini HTML Generator es una herramienta experimental creada para acelerar la fase inicial de diseño y prototipado web: describes lo que necesitas en lenguaje natural y la aplicación genera la estructura HTML lista para visualizar.",
          "El objetivo del proyecto fue explorar cómo los modelos generativos de Google Gemini pueden acortar la distancia entre una idea escrita y un primer borrador visual navegable, manteniendo una interfaz sencilla y directa sobre Astro y Node.js.",
        ],
        highlights: [
          {
            title: "De texto a HTML funcional",
            description:
              "Transforma descripciones de secciones o páginas en código HTML estructurado en cuestión de segundos.",
          },
          {
            title: "Vista previa directa",
            description:
              "Permite inspeccionar visualmente el resultado generado y refinar el prompt para iterar ideas con rapidez.",
          },
          {
            title: "Código limpio y reutilizable",
            description:
              "Pensado para copiar fácilmente la estructura resultante y llevarla a proyectos reales.",
          },
          {
            title: "Base ligera con Astro y Node.js",
            description:
              "Arquitectura directa enfocada en baja latencia de interfaz y comunicación eficiente con Gemini.",
          },
        ],
      },
      en: {
        tagline:
          "Rapid HTML interface prototyping from natural-language prompts powered by Google Gemini.",
        summary:
          "Interactive web generator that turns natural-language prompts into ready-to-preview HTML templates powered by Google Gemini.",
        category: "Frontend · Code Generation",
        statusLabel: "Open Source Project",
        overview: [
          "AI Gemini HTML Generator is a focused prototyping utility designed to speed up early web layout exploration: describe a component or landing page in plain language and immediately generate structured HTML ready to inspect.",
          "Built with Astro, Node.js, and the Google Gemini API, the project explores practical AI-assisted code generation workflows that bridge written concepts and tangible browser drafts.",
        ],
        highlights: [
          {
            title: "Prompt-to-HTML Generation",
            description:
              "Converts plain-language layout descriptions into structured HTML markup in seconds.",
          },
          {
            title: "Instant Visual Iteration",
            description:
              "Preview generated layouts right away and refine prompts to explore alternatives quickly.",
          },
          {
            title: "Ready-to-Use Markup",
            description:
              "Produces clean, copyable HTML blocks suited as starting points for real web projects.",
          },
          {
            title: "Lightweight Astro + Node.js Stack",
            description:
              "Minimal overhead interface paired with direct Google Gemini API integration.",
          },
        ],
      },
    },
  },
  {
    slug: "xintheria-ai",
    kind: "web",
    title: "Xintheria AI",
    year: "2025",
    platforms: ["Web"],
    image: "https://pub-73fb1a1714204ef38ed19ef2f83d89a9.r2.dev/xintheria-en.jpg",
    accent: "coral",
    featured: true,
    order: 3,
    contactEmail: DEFAULT_CONTACT_EMAIL,
    techStack: ["Astro", "React", "Node.js", "Gemini", "DeepSeek", "Clerk"],
    links: [
      {
        type: "github",
        url: "https://github.com/farfandavid/xintheria-hackathon-clerk",
      },
    ],
    i18n: {
      es: {
        tagline:
          "Constructor web multi-modelo creado para el Hackathon de Clerk con Gemini, DeepSeek y autenticación integrada.",
        summary:
          "Constructor de sitios web asistido por inteligencia artificial creado para el Hackathon de Clerk, combinando modelos de Gemini y DeepSeek con autenticación integrada.",
        category: "Full Stack Hackathon · Multi-Modelo IA",
        statusLabel: "Proyecto de Hackathon",
        overview: [
          "Xintheria AI fue desarrollado para el Hackathon de Clerk con el desafío de construir un generador de sitios web asistido por inteligencia artificial con autenticación completa y experiencia fluida de extremo a extremo.",
          "La arquitectura une Astro, islas interactivas en React, Node.js, autenticación con Clerk e integración con múltiples modelos (Gemini y DeepSeek), permitiendo generar y previsualizar páginas web completas desde un flujo unificado.",
        ],
        highlights: [
          {
            title: "Soporte multi-modelo (Gemini + DeepSeek)",
            description:
              "Permite generar páginas combinando distintos proveedores de IA generativa dentro de una misma experiencia.",
          },
          {
            title: "Autenticación moderna con Clerk",
            description:
              "Flujo completo de acceso y gestión de sesiones integrado como eje central del desafío del hackathon.",
          },
          {
            title: "Híbrido Astro + React",
            description:
              "Combina el rendimiento de islas en Astro con componentes interactivos de React para la edición en vivo.",
          },
          {
            title: "Generación de sitios completos",
            description:
              "Enfocado en crear páginas completas a partir de prompts, listas para revisar y personalizar.",
          },
        ],
      },
      en: {
        tagline:
          "Multi-model AI website builder created for the Clerk Hackathon with Gemini, DeepSeek, and integrated auth.",
        summary:
          "AI-assisted website builder created for the Clerk Hackathon, combining Gemini and DeepSeek models with seamless user authentication.",
        category: "Full Stack Hackathon · Multi-Model AI",
        statusLabel: "Hackathon Project",
        overview: [
          "Xintheria AI was built for the Clerk Hackathon, tackling the goal of shipping an AI-assisted website builder with full authentication and a responsive end-to-end creation workflow.",
          "Combining Astro, interactive React islands, Node.js, Clerk authentication, and multi-model AI support (Gemini and DeepSeek), the app lets users generate and preview full web pages from natural-language prompts.",
        ],
        highlights: [
          {
            title: "Multi-Model AI (Gemini + DeepSeek)",
            description:
              "Generates websites by leveraging multiple generative AI providers inside a unified creation flow.",
          },
          {
            title: "Clerk Authentication Flow",
            description:
              "Complete user sign-in and session management built around the Clerk Hackathon integration challenge.",
          },
          {
            title: "Astro + React Islands",
            description:
              "Pairs Astro's fast delivery with interactive React components for live generation and previewing.",
          },
          {
            title: "Full-Page Web Generation",
            description:
              "Designed to produce complete web pages from text prompts ready for customization.",
          },
        ],
      },
    },
  },
];

// ────────────────────────────────────────────────────────────────────────────
// Query & localization helpers
// ────────────────────────────────────────────────────────────────────────────

export function getProjectsByKind(kind: ProjectKind): ProjectItem[] {
  return projects
    .filter((item) => item.kind === kind)
    .sort((a, b) => a.order - b.order);
}

export function getOtherProjects(kind: ProjectKind, excludeSlug: string): ProjectItem[] {
  return getProjectsByKind(kind).filter((item) => item.slug !== excludeSlug);
}

export function getProjectCopy(item: ProjectItem, lang: Locale): LocalizedProjectContent {
  return item.i18n[lang] ?? item.i18n.es;
}

export function getProjectBaseRoute(kind: ProjectKind): "/apps" | "/projects" {
  return kind === "app" ? "/apps" : "/projects";
}

export function getDefaultLinkLabel(
  type: ProjectLinkType,
  lang: Locale,
  variant: "short" | "action" = "short"
): string {
  const labels: Record<
    Locale,
    Record<ProjectLinkType, { short: string; action: string }>
  > = {
    es: {
      "google-play": { short: "Google Play", action: "Ver en Google Play" },
      web: { short: "Web", action: "Abrir versión web" },
      github: { short: "GitHub", action: "Ver repositorio en GitHub" },
      demo: { short: "Demo", action: "Ver demo interactiva" },
      docs: { short: "Docs", action: "Leer documentación" },
      video: { short: "Video", action: "Ver video" },
      other: { short: "Enlace", action: "Abrir enlace" },
    },
    en: {
      "google-play": { short: "Google Play", action: "Get it on Google Play" },
      web: { short: "Web", action: "Open web version" },
      github: { short: "GitHub", action: "View GitHub repository" },
      demo: { short: "Demo", action: "Open live demo" },
      docs: { short: "Docs", action: "Read documentation" },
      video: { short: "Video", action: "Watch video" },
      other: { short: "Link", action: "Open link" },
    },
  };

  return labels[lang]?.[type]?.[variant] ?? labels.es[type][variant];
}

export function resolveLinkLabel(
  link: ProjectLink,
  lang: Locale,
  variant: "short" | "action" = "short"
): string {
  return link.label?.[lang] ?? link.label?.es ?? getDefaultLinkLabel(link.type, lang, variant);
}

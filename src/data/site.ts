export interface AppShot {
  src: string;
  stillSrc?: string;
  label: string;
  caption: string;
}

export interface FeaturedApp {
  id: string;
  num: string;
  name: string;
  shortName: string;
  domain: string;
  url: string;
  repoUrl: string;
  platforms: string;
  accent: string;
  glow: string;
  tagline: string;
  paragraphs: string[];
  tech: string[];
  shots: AppShot[];
}

export interface CareerStation {
  id: string;
  year: string;
  short: string;
  sub: string;
  badge: string;
  title: string;
  org: string;
  summary: string;
  items: { lead: string; text: string }[];
}

export interface OpenSourceLib {
  pkg: string;
  repoUrl: string;
  registries: string[];
  summary: string;
  tech: string[];
}

export type PlayingGraphicKind = "gta6" | "civ7" | "timberborn" | "factorio";
export type ReadingGraphicKind =
  | "empire_ai"
  | "got"
  | "sunrise_reaping"
  | "evelyn";

export interface LatelySeason {
  id: string;
  label: string;
  current: boolean;
  listening: {
    title: string;
    subtitle: string;
    coverSrc: string;
    url?: string;
    glow: string;
    dot: string;
    textClass: string;
    labelColor: string;
    eqColor: string;
  };
  playing: {
    title: string;
    subtitle: string;
    tag: string;
    glow: string;
    dot: string;
    textClass: string;
    graphic: PlayingGraphicKind;
  };
  reading: {
    title: string;
    subtitle: string;
    tag: string;
    glow: string;
    dot: string;
    textClass: string;
    graphic: ReadingGraphicKind;
  };
}

export const SITE_LINKS = {
  email: "ethan7ce@gmail.com",
  resume: "/Ethan-Smith-Resume.pdf",
  garden: "https://ethanasm.github.io/garden/",
  github: "https://github.com/ethanasm",
  linkedin: "https://www.linkedin.com/in/ethan-a-smith/",
  decisionIntelligence:
    "https://www.workday.com/en-us/ai-agents/decision-intelligence.html",
};

export const FEATURED_APPS: FeaturedApp[] = [
  {
    id: "vacation-price-tracker",
    num: "01",
    name: "Vacation Price Tracker",
    shortName: "Price Tracker",
    domain: "vacation-price-tracker.ethanasm.me",
    url: "https://vacation-price-tracker.ethanasm.me",
    repoUrl: "https://github.com/ethanasm/vacation-price-tracker",
    platforms: "Web · iOS · Android",
    accent: "#facc15",
    glow: "rgba(250, 204, 21, 0.22)",
    tagline: "Combined flight and hotel tracking with buy-or-wait verdicts",
    paragraphs: [
      "Tracks the flights and hotel for a trip as one total and tells you whether to buy or wait. Pick exact flights, see their price history, and get an alert when the trip drops below your budget. A chat assistant can set up trips and answer questions about your prices.",
      "Next.js and Expo apps share a FastAPI backend on Postgres. Temporal workflows check prices every day and retry when a search fails. The assistant is an LLM that calls the app's own tools, and every paid API call counts against a daily spending cap per user.",
    ],
    tech: ["FastAPI", "Temporal", "LLM", "Next.js", "Expo"],
    shots: [
      {
        src: "/images/apps/vpt-landing.gif",
        stillSrc: "/images/apps/vpt-landing.webp",
        label: "Departures Board",
        caption: "Animated split-flap departures board cycling price drops until the Buy Now verdict",
      },
      {
        src: "/images/apps/vpt-detail.webp",
        label: "Trip Verdict",
        caption: "Lisbon and Porto detail with Buy Now verdict, picked flights, and price history",
      },
      {
        src: "/images/apps/vpt-chat.webp",
        label: "AI Assistant",
        caption: "Tracked trips board with sparklines alongside the built-in AI trip assistant",
      },
      {
        src: "/images/apps/vpt-hotels.webp",
        label: "Hotel Picker",
        caption: "Light-mode Maui trip comparing hotel candidates against your budget alert",
      },
    ],
  },
  {
    id: "showbook",
    num: "02",
    name: "Showbook",
    shortName: "Showbook",
    domain: "showbook.ethanasm.me",
    url: "https://showbook.ethanasm.me",
    repoUrl: "https://github.com/ethanasm/showbook",
    platforms: "Web · iOS · iPad · Android",
    accent: "#f5c451",
    glow: "rgba(245, 196, 81, 0.22)",
    tagline: "Personal live-show logbook and setlist predictor",
    paragraphs: [
      "A home for the concerts, plays, comedy, and festivals you go to. It counts down to your next show, predicts the setlist, and turns it into an Apple Music playlist. Afterward it keeps the real setlist, your photos, and what you spent. Follow artists and venues to hear about new dates.",
      "Next.js and Expo apps share one typed tRPC API on Postgres. Background jobs pull in events and setlists each night, and score the prediction model against setlists that were really played. An MCP server lets Claude answer questions about your shows.",
    ],
    tech: ["Next.js", "Expo", "tRPC", "Postgres", "MCP"],
    shots: [
      {
        src: "/images/apps/showbook-landing.gif",
        stillSrc: "/images/apps/showbook-landing.webp",
        label: "Front Page",
        caption: "Animated fanned tickets springing into view with setlist preview and countdown stamp",
      },
      {
        src: "/images/apps/showbook-home.webp",
        label: "Ticket Home",
        caption: "Next Up ticket stub countdown and upcoming show logbook in dark mode",
      },
      {
        src: "/images/apps/showbook-setlist.webp",
        label: "Setlist Predictor",
        caption: "Predicted concert setlist with confidence score and one-tap Apple Music playlist",
      },
      {
        src: "/images/apps/showbook-map.webp",
        label: "Venue Map",
        caption: "Interactive dark map of venues you have visited, color-coded by show type",
      },
      {
        src: "/images/apps/showbook-stats.webp",
        label: "Show Stats",
        caption: "Yearly show cadence, total spend, top venues, and most-seen artists",
      },
    ],
  },
  {
    id: "tiny-transit",
    num: "03",
    name: "Tiny Transit",
    shortName: "Tiny Transit",
    domain: "tiny-transit.ethanasm.me",
    url: "https://tiny-transit.ethanasm.me",
    repoUrl: "https://github.com/ethanasm/tiny-transit",
    platforms: "Web · iPhone (TestFlight)",
    accent: "#38bdf8",
    glow: "rgba(56, 189, 248, 0.24)",
    tagline: "Illustrated live transit map of San Francisco",
    paragraphs: [
      "A live map of San Francisco with Muni, BART, and Caltrain moving across it, plus regional buses. Tap a station to see what's coming, or enter a destination to compare rail trips and preview the walk.",
      "One Cloudflare Durable Object polls the transit feeds for everyone, so more riders don't mean more requests to the agencies. The web map is TypeScript and Canvas. The iPhone app is native SwiftUI and SpriteKit, with your ride on the Lock Screen. Both use the same map, built from open terrain, street, and building data.",
    ],
    tech: ["TypeScript", "Cloudflare", "SwiftUI", "SpriteKit"],
    shots: [
      {
        src: "/images/apps/tiny-transit-landing.gif",
        stillSrc: "/images/apps/tiny-transit-landing.webp",
        label: "Light Trails",
        caption: "Live moving light trails of every San Francisco train and bus streaming across the city",
      },
      {
        src: "/images/apps/tiny-transit-market.webp",
        label: "Market Night",
        caption: "Night-mode Embarcadero and Market Street with 3D buildings and underground departures",
      },
      {
        src: "/images/apps/tiny-transit-trip.webp",
        label: "Trip Planner",
        caption: "Compare live rail trips with walk times and route previews from one floating sheet",
      },
      {
        src: "/images/apps/tiny-transit-sf.webp",
        label: "All SF Map",
        caption: "Whole-city illustrated San Francisco map with redrawn Muni, BART, and Caltrain markers",
      },
      {
        src: "/images/apps/tiny-transit-ios.webp",
        label: "iPhone App",
        caption: "Native SwiftUI trip choices, dark live countdown, and iOS Lock Screen Live Activity",
      },
    ],
  },
  {
    id: "pinpoints",
    num: "04",
    name: "Pinpoints",
    shortName: "Pinpoints",
    domain: "pinpoints.ethanasm.me",
    url: "https://pinpoints.ethanasm.me",
    repoUrl: "https://github.com/ethanasm/pinpoints",
    platforms: "Web · iPhone (Offline)",
    accent: "#2dd4bf",
    glow: "rgba(45, 212, 191, 0.24)",
    tagline: "About 43,000 loyalty hotels, nonstop flights, and trains on a 3D globe",
    paragraphs: [
      "Three travel maps in one. Find about 43,000 hotels by place and loyalty program, see which airlines fly a route nonstop, and see where long-distance trains go in over 20 countries.",
      "The work happens before you open it. Weekly GitHub Actions jobs turn open hotel data, flight tracking, and railway timetables into small files, and keep the last good version if new data looks wrong. A Preact and MapLibre site reads those files, and an Expo iPhone app carries its own copy so it works offline.",
    ],
    tech: ["TypeScript", "Preact", "MapLibre", "Expo"],
    shots: [
      {
        src: "/images/apps/pinpoints-start.gif",
        stillSrc: "/images/apps/pinpoints-start.webp",
        label: "Night Globe",
        caption: "Spinning 3D night globe illuminating 43,000 hotels across ten loyalty programs",
      },
      {
        src: "/images/apps/pinpoints-flights.webp",
        label: "Flights & Rail",
        caption: "Nonstop routes from SFO to Chicago with weekly frequencies, Amtrak options, and nearby hotels",
      },
      {
        src: "/images/apps/pinpoints-trains.webp",
        label: "Train Network",
        caption: "45 Amtrak routes drawn along real North American railways in the redesigned single-panel UI",
      },
      {
        src: "/images/apps/pinpoints-paris-trains.webp",
        label: "Rail vs. Flight",
        caption: "Paris to Lyon high-speed rail comparison across TGV INOUI, Frecciarossa, and nonstop flights",
      },
      {
        src: "/images/apps/pinpoints-hotels.webp",
        label: "Hotels Map",
        caption: "Loyalty hotels in Tuscany across eight programs with multi-chain cluster pins",
      },
    ],
  },
];

export const CAREER_STATIONS: CareerStation[] = [
  {
    id: "internships",
    year: "2018 – 2020",
    short: "Earlier Roles",
    sub: "Xactly · Teradata · WB",
    badge: "3 Internships · USC",
    title: "Early Engineering & Data Internships",
    org: "Xactly · Teradata · Warner Bros. Digital Networks",
    summary:
      "Software engineering, data engineering, and product marketing internships while completing a B.S. in Computer Science and Business Administration at USC.",
    items: [
      {
        lead: "Xactly · SWE Intern (2020)",
        text: "Automated SOC 2 audit evidence collection across Jira, Azure DevOps, Workday, and Salesforce.",
      },
      {
        lead: "Teradata · Product Marketing Intern (2019)",
        text: "Product marketing for enterprise data analytics and cloud data warehousing.",
      },
      {
        lead: "Warner Bros. Digital Networks · Data Engineering Intern (2018)",
        text: "Data engineering for direct-to-consumer digital streaming platforms.",
      },
    ],
  },
  {
    id: "core",
    year: "2021 – 2024",
    short: "Core Full-Stack",
    sub: "Adaptive Planning",
    badge: "Associate SDE to SDE · Workday",
    title: "Adaptive Planning · Core Reporting & Platform",
    org: "Workday · Adaptive Planning",
    summary:
      "Modernized core enterprise reporting systems and shipped net-new full-stack capabilities across Adaptive Planning's global customer base.",
    items: [
      {
        lead: "Portable Report Viewer Widget",
        text: "Built a cross-app embeddable report viewer adopted across 544 instances with 12,760+ reports added in its first three months.",
      },
      {
        lead: "Automated Report Scheduler",
        text: "Replaced a manual workflow with a cron-based snapshot and notification scheduler used across 6,500+ enterprise customers.",
      },
      {
        lead: "Full-Stack Modernization",
        text: "Migrated legacy Tapestry/JS pages to React and REST APIs, and implemented time hierarchy capabilities across the stack.",
      },
    ],
  },
  {
    id: "planning-agent",
    year: "2024 – May 2026",
    short: "Planning Agent",
    sub: "GA Mar 2026",
    badge: "GA Mar 2026 · LangGraph + MCP",
    title: "Adaptive Planning · Planning Agent",
    org: "Workday · Adaptive Planning",
    summary:
      "On the core team that took the LangGraph-powered Planning Agent from early prototypes to General Availability in March 2026, reaching 1,300+ customer accounts with recorded usage.",
    items: [
      {
        lead: "Four Eval-Gated Agent Skills",
        text: "Contributed to data exploration, variance analysis, scenario planning, and contextual help skills, all gated at a 95% eval pass rate.",
      },
      {
        lead: "MCP Client-Server Architecture",
        text: "Designed a Python/Java MCP architecture with progressive tool disclosure and subagents to cut context bloat on complex queries.",
      },
      {
        lead: "Inline Elicitation Widgets",
        text: "Built the cross-team elicitation framework (GenAI, AppsAI, Architecture) rendering interactive planning widgets inline in chat.",
      },
    ],
  },
  {
    id: "agent-factory",
    year: "May 2026 – Present",
    short: "Agent Factory",
    sub: "Decision Intelligence",
    badge: "Current · Senior SDE",
    title: "Agent Factory · Decision Intelligence",
    org: "Workday · Agent Factory",
    summary:
      "Core engineer on Decision Intelligence, Workday's AI analytical workspace where finance, HR, and operations teams investigate variances, model what-if scenarios and simulations, and commit approved changes back across Adaptive Planning, Prism, Snowflake, and spreadsheets.",
    items: [
      {
        lead: "Direct Adaptive Planning Integration",
        text: "Connected pre-built Adaptive Planning reports directly into Decision Intelligence, eliminating manual export and re-upload workflows.",
      },
      {
        lead: "Bi-Directional Agent Skills",
        text: "Contributed to hypercube read queries and direct data write-backs to planning sheets.",
      },
      {
        lead: "Two-Tier Persistent Agent Memory",
        text: "Built encrypted-at-rest personal memory (learned in chat) and org-wide Markdown conventions configured by tenant admins.",
      },
      {
        lead: "Performance & Distributed Tracing",
        text: "Own end-to-end performance testing and tracing across backend services and LangSmith for multi-step agent runs.",
      },
    ],
  },
];

export const OPEN_SOURCE_LIBS: OpenSourceLib[] = [
  {
    pkg: "mcp-git-reviewer",
    repoUrl: "https://github.com/ethanasm/mcp-review",
    registries: ["npm", "CLI"],
    summary:
      "AI-powered code review CLI for solo devs who push to main without PRs. Spawns 4 stdio MCP tool servers (git diff, file context, convention scanner, related files) so feedback matches actual project patterns.",
    tech: ["MCP", "TypeScript", "CLI"],
  },
  {
    pkg: "mcp-budget-governor",
    repoUrl: "https://github.com/ethanasm/mcp-budget-governor",
    registries: ["PyPI", "npm"],
    summary:
      "Cost-denominated limits for MCP servers: per-user quotas, per-tool caps, and a global spend circuit breaker. Python and TypeScript packages share one atomic Redis contract so both runtimes enforce the same budget.",
    tech: ["MCP", "Python", "TypeScript", "Redis"],
  },
  {
    pkg: "mcp-queue-doctor",
    repoUrl: "https://github.com/ethanasm/mcp-queue-doctor",
    registries: ["npm"],
    summary:
      "MCP server that diagnoses pg-boss and graphile-worker Postgres queues, turning retry storms, stuck jobs, missed schedules, and expiry overruns into evidence-backed findings with the safest recovery steps.",
    tech: ["MCP", "TypeScript", "Postgres"],
  },
  {
    pkg: "provider-router",
    repoUrl: "https://github.com/ethanasm/provider-router",
    registries: ["PyPI", "npm"],
    summary:
      "Routes one capability across interchangeable providers with ordered failover, normalized results, and explicit handling for degraded responses. PyPI and npm packages share identical behavioral test vectors. In use for venue geocoding.",
    tech: ["Python", "TypeScript", "Routing"],
  },
];

export const LATELY_SEASONS: LatelySeason[] = [
  {
    id: "winter-2026",
    label: "Winter 2026",
    current: true,
    listening: {
      title: "22, A Million (10th Anniversary Edition)",
      subtitle: "Bon Iver",
      coverSrc: "/images/albums/bon-iver-22am10.png",
      url: "https://boniver.org/announcements/2026/22-a-million-10th-anniversary-edition/",
      glow: "rgba(234, 88, 12, 0.24)",
      dot: "#fb923c",
      textClass: "text-orange-300",
      labelColor: "#ea580c",
      eqColor: "#fb923c",
    },
    playing: {
      title: "Grand Theft Auto VI",
      subtitle: "Vice City · Leonida",
      tag: "Open World",
      glow: "rgba(236, 72, 153, 0.24)",
      dot: "#f472b6",
      textClass: "text-pink-300",
      graphic: "gta6",
    },
    reading: {
      title: "Empire of AI",
      subtitle: "Karen Hao",
      tag: "Nonfiction · Tech",
      glow: "rgba(56, 189, 248, 0.22)",
      dot: "#38bdf8",
      textClass: "text-sky-300",
      graphic: "empire_ai",
    },
  },
  {
    id: "fall-2026",
    label: "Fall 2026",
    current: false,
    listening: {
      title: "Reality Awaits",
      subtitle: "The Strokes",
      coverSrc: "/images/albums/strokes-reality-awaits.jpg",
      glow: "rgba(220, 38, 38, 0.22)",
      dot: "#f87171",
      textClass: "text-red-300",
      labelColor: "#dc2626",
      eqColor: "#f87171",
    },
    playing: {
      title: "Civilization VII",
      subtitle: "Turn-based strategy",
      tag: "4X Strategy",
      glow: "rgba(234, 179, 8, 0.22)",
      dot: "#facc15",
      textClass: "text-yellow-300",
      graphic: "civ7",
    },
    reading: {
      title: "A Game of Thrones",
      subtitle: "George R. R. Martin",
      tag: "Fantasy",
      glow: "rgba(217, 119, 6, 0.22)",
      dot: "#fbbf24",
      textClass: "text-amber-300",
      graphic: "got",
    },
  },
  {
    id: "summer-2026",
    label: "Summer 2026",
    current: false,
    listening: {
      title: "Getting Killed",
      subtitle: "Geese",
      coverSrc: "/images/albums/geese-getting-killed.jpg",
      glow: "rgba(56, 189, 248, 0.24)",
      dot: "#38bdf8",
      textClass: "text-sky-300",
      labelColor: "#0284c7",
      eqColor: "#38bdf8",
    },
    playing: {
      title: "Timberborn",
      subtitle: "Lumberpunk city-builder",
      tag: "City Builder",
      glow: "rgba(16, 185, 129, 0.24)",
      dot: "#34d399",
      textClass: "text-emerald-300",
      graphic: "timberborn",
    },
    reading: {
      title: "Sunrise on the Reaping",
      subtitle: "Suzanne Collins",
      tag: "Dystopian · Fiction",
      glow: "rgba(168, 85, 247, 0.24)",
      dot: "#c084fc",
      textClass: "text-purple-300",
      graphic: "sunrise_reaping",
    },
  },
  {
    id: "spring-2026",
    label: "Spring 2026",
    current: false,
    listening: {
      title: "Trying Times",
      subtitle: "James Blake",
      coverSrc: "/images/albums/james-blake-trying-times.jpg",
      glow: "rgba(163, 163, 130, 0.22)",
      dot: "#d6d3b0",
      textClass: "text-stone-300",
      labelColor: "#a8a287",
      eqColor: "#d6d3b0",
    },
    playing: {
      title: "Factorio: Space Age",
      subtitle: "Interplanetary logistics",
      tag: "Strategy · Automation",
      glow: "rgba(245, 158, 11, 0.22)",
      dot: "#fbbf24",
      textClass: "text-amber-300",
      graphic: "factorio",
    },
    reading: {
      title: "The 7½ Deaths of Evelyn Hardcastle",
      subtitle: "Stuart Turton",
      tag: "Mystery · Fiction",
      glow: "rgba(244, 63, 94, 0.22)",
      dot: "#fb7185",
      textClass: "text-rose-300",
      graphic: "evelyn",
    },
  },
];

export const OFFLINE_INTERESTS = [
  "Backpacking",
  "Broadway",
  "Vinyl Collecting",
  "Baking",
  "Civ & Catan",
];

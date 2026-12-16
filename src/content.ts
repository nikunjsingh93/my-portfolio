export const links = {
  github: "https://github.com/nikunjsingh93",
  linkedin: "https://www.linkedin.com/in/nikunjsingh93/",
  // Put a PDF in public/ and set its filename here to show a download link.
  resume: null as string | null,
};

export const jobs = [
  {
    company: "Arrow Electronics",
    unit: "SiliconExpert Technologies",
    role: "Frontend Software Engineer",
    dates: "Jul 2019 – Present",
    impact: [
      {
        value: "30",
        title: "Faster page loads",
        detail:
          "Built and launched an Angular-based Supply Chain module integrated with REST APIs.",
      },
      {
        value: "20",
        title: "Higher user engagement",
        detail:
          "Redesigned the Compliance and Reports experiences, improving information architecture and interactions.",
      },
    ],
    points: [
      "Developed reusable UI patterns across SaaS product modules for consistency, maintainability and responsive behavior.",
      "Developing React interfaces for an AI-focused initiative, partnering with product and backend teams on customer-facing workflows.",
    ],
  },
  {
    company: "Monster Worldwide",
    unit: null,
    role: "Frontend Developer",
    dates: "Jun 2018 – Aug 2018",
    impact: [],
    points: [
      "Built AngularJS and LESS components for Monster Government Solutions websites and integrated Swagger-documented APIs.",
    ],
  },
];

export const education = [
  {
    degree: "M.S. in Information Systems",
    school: "Northeastern University, Boston",
    date: "May 2019",
  },
  {
    degree: "B.E. in Computer Engineering",
    school: "Mumbai University, Mumbai",
    date: "Jun 2016",
  },
];

export const skills = [
  {
    group: "Frontend",
    items:
      "React, Angular, TypeScript, JavaScript, HTML5, CSS3, Tailwind CSS, Material UI, Kendo UI",
  },
  {
    group: "Architecture",
    items:
      "Component-based UI, REST APIs, OpenAPI, responsive design, accessibility, performance",
  },
  {
    group: "Full stack",
    items:
      "Node.js, Express, SQLite, MySQL, Docker, Git, Vite, Webpack, Lighthouse, Figma",
  },
];

export const projects = [
  {
    id: "glass-keep",
    number: "01",
    name: "Glass Keep",
    subtitle: "A little clarity for a busy mind.",
    category: "OPEN SOURCE / PRODUCTIVITY",
    className: "glass",
    image: "glass-keep.webp",
    alt: "Glass Keep’s actual desktop interface with a sidebar, note editor and colorful note cards.",
    description:
      "A self-hosted, full-stack notes app with collaboration, Markdown, AI-assisted search and offline editing.",
    tags: ["React", "Tailwind", "Express", "SQLite", "Docker"],
    signal: "600+ stars, 50+ forks",
    url: "https://github.com/nikunjsingh93/react-glass-keep",
    action: "Explore repository",
    challenge:
      "Make notes, checklists, images and tags feel cohesive across screen sizes and connection states.",
    approach:
      "Reusable React workflows, responsive layouts and per-account offline queues support editing, organization and synchronization.",
    outcome:
      "Shipped as a PWA with Tauri clients. The public repository documents offline conflict review and self-hosted deployment.",
    secondary:
      "https://github.com/nikunjsingh93/react-glass-keep/releases/latest",
    secondaryLabel: "Get the apps",
  },
  {
    id: "grain",
    number: "02",
    name: "Grain Camera",
    subtitle: "Digital capture. Analog feeling.",
    category: "ANDROID / PHOTOGRAPHY",
    className: "grain",
    image: "grain.webp",
    alt: "Official Grain Pro Film Camera store screenshot showing its film photography experience.",
    description:
      "An independently built Android camera that brings film-inspired color and texture into the moment of capture.",
    tags: ["CameraX", "OpenGL ES", "Real-time imaging"],
    signal: "100K+ downloads",
    url: "https://play.google.com/store/apps/details?id=com.graincamera",
    action: "View on Google Play",
    challenge:
      "Bring creative control into the viewfinder while keeping the shooting workflow direct.",
    approach:
      "CameraX capture and a real-time OpenGL pipeline connect film presets, editable looks and on-device processing.",
    outcome:
      "Published on Google Play with 100K+ downloads. Independent listing: 4.4/5 aggregate rating (October 2026; store ratings vary by region).",
    secondary: "https://chrome-stats.com/d/com.graincamera",
    secondaryLabel: "Independent app listing",
  },
  {
    id: "mochu",
    number: "03",
    name: "Mochu AI",
    subtitle: "Big possibilities. Right on your phone.",
    category: "ON-DEVICE AI / ANDROID",
    className: "mochu",
    image: "mochu.webp",
    alt: "Official Mochu AI Android welcome screen with its private assistant chat interface.",
    description:
      "A local-first Android assistant for conversations, documents and building web, React and Python projects.",
    tags: ["Kotlin", "Jetpack Compose", "LiteRT-LM", "llama.cpp"],
    signal: "On-device by default",
    url: "https://github.com/nikunjsingh93/Mochu-Local-AI-Assistant",
    action: "Explore repository",
    challenge:
      "Give people a useful assistant and coding workspace while keeping model inference on their own device.",
    approach:
      "Compose interfaces connect local models with chat, documents and project previews. Optional web and home-server features extend the experience.",
    outcome:
      "An open-source Android app with document and photo Q&A, voice, and a coding workspace with live previews and APK/ZIP export.",
    secondary:
      "https://github.com/nikunjsingh93/Mochu-Local-AI-Assistant/releases/latest",
    secondaryLabel: "View releases",
  },
  {
    id: "liquid-photos",
    number: "04",
    name: "Liquid Photos",
    subtitle: "Your library, in a better light.",
    category: "OPEN SOURCE / MEDIA",
    className: "liquid",
    image: "liquid-photos.webp",
    alt: "Liquid Photos’ actual desktop gallery with folder navigation and a grid of photographs.",
    description:
      "A self-hosted photo and video viewer that makes a large personal library feel browsable again.",
    tags: ["React", "Node.js", "SQLite", "FFmpeg"],
    signal: "Built for large libraries",
    url: "https://github.com/nikunjsingh93/react-liquid-photos",
    action: "Explore repository",
    challenge:
      "Keep folder navigation and full-screen media browsing responsive as a personal collection grows.",
    approach:
      "Separate thumbnail, optimized-view and original-file delivery. Pair folder navigation with touch gestures and HLS video playback.",
    outcome:
      "A responsive, installable PWA with original downloads, favorites and sharing workflows documented in the repository.",
    secondary: null,
    secondaryLabel: null,
  },
];

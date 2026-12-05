import { PortfolioData } from "@/types/portfolio";

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    fullName: "Danz Andrew Antiqueña",
    monogram: "DA",
    title: "Full-Stack Software Developer · Computer Engineer · GIS & Government Systems",
    headlinePrimary: "Engineering Ideas.",
    headlineAccent: "Building Solutions.",
    supportingStatement:
      "I build intelligent, practical, and scalable digital solutions that transform real-world challenges into meaningful technology.",
    availabilityLabel: "Available for Remote, Full-Time & Freelance Roles",
    availabilityOpen: true,
    location: "Bago City, Negros Occidental, Philippines",
    email: "danzandrewantiquena@gmail.com",
    secondaryEmail: "danzandrewantiquena02@gmail.com",
    githubUrl: "https://github.com/danzandrewantiquena02-max",
    githubUsername: "danzandrewantiquena02-max",
    linkedinUrl: "",
    websiteUrl: "https://danzantiquena.dev",
    portraitUrl: "/uploads/danz-portrait.jpg",
    resumePdfUrl: "/resume/Danz-Andrew-Antiquena-Resume.pdf",
    languages: ["English", "Filipino", "Hiligaynon"],
    targetRoles: [
      "Full-Stack Software Developer",
      "Software Engineer",
      "Web Application Developer",
      "GIS Application Developer",
      "Desktop & Electron Developer",
      "Workflow Automation Developer",
      "Remote & Freelance Engineering",
    ],
    workArrangements: [
      "Full-Time (Remote / Hybrid)",
      "International Remote Contracts",
      "Freelance & Technical Consulting",
      "Government & Enterprise Digitalization",
    ],
  },
  about: {
    narrative:
      "My work combines software development, engineering, and real-world field experience. I focus on creating practical digital solutions that improve workflows, simplify operations, and address everyday challenges.",
    bio: "I am a Computer Engineering graduate from Negros Oriental State University with hands-on experience in full-stack software development, local government information systems, GIS geotagging workflows, database management, and technical operations. Currently serving as a Full Stack Software Developer at the City Planning and Development Office in Bago City, I build production web applications and desktop utilities that connect spatial data, operational records, and executive reporting.",
    currentFocus:
      "Developing and maintaining government planning systems, GPS geotagging tools, offline-first desktop applications, and practical automation software.",
    philosophy:
      "Software earns its keep when it works reliably in the field, survives messy real-world inputs, and saves people hours every week. I prioritize maintainability, clear data modeling, and thoughtful UI over unnecessary complexity.",
    careerInterests: [
      "Full-Stack Web & Cloud Systems",
      "Geospatial & Field Engineering Software",
      "GovTech & Civic Digitalization",
      "Offline-First Desktop Applications",
      "Business Process Automation",
    ],
    technicalInterests: [
      "TypeScript, React & Next.js Architecture",
      "GIS Mapping & GPS Geotagging",
      "Hybrid Local + Cloud Synchronization",
      "Electron Desktop Tooling",
      "AI-Assisted Media & Workflow Utilities",
    ],
    values: [
      "Real-World Practicality",
      "System Integrity & Maintainability",
      "Clear Operational UX",
      "Continuous Engineering Growth",
    ],
  },
  projects: [
    {
      id: "proj-gov-monitoring",
      slug: "government-project-monitoring-system",
      title: "Government Project Monitoring & Geotagging System",
      tagline: "GPS-enabled field inspection, CMS site tracking, and integrated deployment monitoring for LGU planning operations.",
      shortDescription:
        "Production web application built for monitoring CMS project sites with GPS geotagging, structured field documentation, and an integrated deployment workflow.",
      category: "GIS & Government",
      status: "Deployed (LGU)",
      featured: true,
      published: true,
      confidential: true,
      sortOrder: 1,
      year: "2025–2026",
      role: "Full Stack Software Developer",
      clientOrContext: "City Planning and Development Office (Bago City LGU)",
      accentColor: "#60A5FA",
      technologies: [
        "PHP",
        "JavaScript",
        "MySQL",
        "Google Maps API",
        "GPS Geotagging",
        "GIS Mapping",
        "REST APIs",
        "Bootstrap",
      ],
      screenshots: [],
      caseStudy: {
        overview:
          "Built to modernize how local government engineering and planning teams document, monitor, and verify public projects across dispersed field locations. The platform unifies GPS-geotagged field evidence, project site records, and charting dashboards into one reliable operational system.",
        problemStatement:
          "Field inspection photos, site coordinates, and project progress logs were previously scattered across spreadsheets, chat threads, and manual folders—making spatial verification, progress reporting, and cross-office coordination slow and error-prone.",
        solution:
          "Designed and enhanced a centralized web-based monitoring platform combining Google Maps API visualization, GPS geotagging metadata, structured project status records, and charting tools tailored for planning and executive reporting.",
        responsibilities: [
          "Developed full-stack application components and integrated new operational features into active LGU workflows.",
          "Connected GPS geotagging and mapping views to project site records for spatial verification.",
          "Improved production charting and reporting interfaces to support planning decisions.",
          "Reorganized existing modules to strengthen maintainability and long-term system integrity.",
        ],
        coreFeatures: [
          "Interactive GIS map plotting of monitored CMS project sites",
          "GPS-geotagged inspection photo capture and coordinate verification",
          "Structured project milestone tracking and status classification",
          "Integrated deployment and reporting dashboard with operational charts",
          "Role-scoped access suitable for internal government workflows",
        ],
        developmentProcess: [
          {
            phase: "01 · Field & Office Discovery",
            summary:
              "Observed how planning staff and field personnel record site updates, bottlenecks in manual reporting, and data integrity gaps.",
          },
          {
            phase: "02 · Spatial Data Modeling",
            summary:
              "Structured relational records linking projects, geographic coordinates, inspection logs, and attached visual evidence.",
          },
          {
            phase: "03 · Full-Stack Implementation",
            summary:
              "Built and refined full-stack UI modules, Google Maps API integrations, and reporting charts for daily operational use.",
          },
          {
            phase: "04 · Hardening & Maintenance",
            summary:
              "Reorganized legacy sections for cleaner maintainability and consistent data accuracy across office teams.",
          },
        ],
        architectureNotes:
          "Client-server web architecture backed by relational SQL storage, Google Maps API spatial overlays, and modular reporting endpoints. Source code and live municipal data remain private under LGU confidentiality.",
        challenges: [
          {
            challenge: "Maintaining data consistency while upgrading an actively used office system.",
            resolution:
              "Introduced incremental modular refactors and backward-compatible database updates so daily planning workflows continued uninterrupted.",
          },
          {
            challenge: "Translating raw field coordinates and inspection records into clear executive insights.",
            resolution:
              "Paired map-based spatial views with structured charting tools that summarize site status at a glance.",
          },
        ],
        outcomes: [
          "Actively supports planning and project monitoring workflows at the City Planning and Development Office.",
          "Improved maintainability and reporting clarity without disrupting live municipal operations.",
          "Note: Internal municipal data and source code are confidential and omitted from public view.",
        ],
      },
    },
    {
      id: "proj-antigravity-quota",
      slug: "antigravity-agent-quota-tracker",
      title: "AntiGravity Agent Quota Tracking System",
      tagline: "Offline-first full-stack desktop & web application with SQLite persistence and two-way Firebase Cloud Firestore sync.",
      shortDescription:
        "Full-stack AI agent model quota monitor with real-time reset countdowns, JWT authentication, Windows system tray daemon mode, and hybrid SQLite + Firestore synchronization.",
      category: "Full-Stack & Web",
      status: "Completed · Open Source",
      featured: true,
      published: true,
      confidential: false,
      sortOrder: 2,
      year: "2026",
      role: "Creator & Full-Stack Engineer",
      clientOrContext: "Open-Source Desktop & Web Product",
      logoUrl: "/projects/antigravity-quota-icon.png",
      accentColor: "#8B5CF6",
      technologies: [
        "React 19",
        "Vite",
        "Tailwind CSS",
        "Framer Motion",
        "Recharts",
        "Node.js",
        "Express 5",
        "SQLite3",
        "Firebase Firestore",
        "Electron",
        "JWT",
      ],
      githubUrl: "https://github.com/danzandrewantiquena02-max/antigravity-agent-quota-tracker",
      screenshots: [],
      caseStudy: {
        overview:
          "An offline-first full-stack desktop and web system engineered to track AI agent account quotas, daily/weekly/monthly reset countdowns, and exhaustion alerts with zero-downtime local SQLite storage and automatic two-way Firebase Cloud Firestore synchronization.",
        problemStatement:
          "Managing multiple AI coding accounts and model rate limits across sessions leads to unexpected mid-task lockouts when quota resets aren't tracked centrally—especially when machines move between offline and online states.",
        solution:
          "Architected a hybrid local-first Node.js/Express + SQLite backend bundled inside an Electron Windows System Tray daemon, paired with a glassmorphic React 19 + Framer Motion dashboard and real-time Firestore `onSnapshot` synchronization.",
        responsibilities: [
          "Designed the full-stack architecture spanning React 19 frontend, Express 5 REST API, SQLite database, and Electron main process.",
          "Implemented two-way real-time Cloud Firestore sync with timestamp-based conflict resolution and graceful offline fallback.",
          "Built JWT authentication with resilient session handling and global 401/403 recovery.",
          "Packaged as an unattended Windows System Tray daemon with durable AppData storage across app updates.",
        ],
        coreFeatures: [
          "Real-time AI model quota tracking with daily, weekly, and monthly auto-reset timers",
          "Offline-first SQLite3 persistence with `busy_timeout` concurrency hardening",
          "Two-way Firebase Cloud Firestore real-time synchronization (`onSnapshot`)",
          "JWT-authenticated Express API with bcrypt password hashing",
          "Windows System Tray background daemon mode with close-to-tray interception",
        ],
        developmentProcess: [
          {
            phase: "01 · Local-First Storage Design",
            summary:
              "Modeled SQLite tables and automated schema migrations so the app runs 100% offline with zero external dependencies required.",
          },
          {
            phase: "02 · Cloud Sync Engine",
            summary:
              "Added optional Firebase Cloud Firestore listeners and debounced local-to-cloud sync with safe offline degradation.",
          },
          {
            phase: "03 · Desktop Packaging & Startup Sync",
            summary:
              "Solved Electron frontend-to-local-backend startup race conditions so the React UI waits cleanly for the Express server.",
          },
          {
            phase: "04 · Open-Source Release",
            summary:
              "Sanitized environment configuration, documented `.env.example`, and published the full codebase on GitHub.",
          },
        ],
        architectureNotes:
          "Electron launches an embedded Express 5 API on port 4000 backed by SQLite3 in durable AppData storage. When Firebase credentials are present, a background sync module mirrors changes bidirectionally via Firestore `onSnapshot`.",
        challenges: [
          {
            challenge: "React frontend mounting before the embedded Node/Express server finished booting inside Electron.",
            resolution:
              "Implemented startup health polling and synchronized readiness gating so the dashboard never flashes empty 'No Data' states.",
          },
          {
            challenge: "SQLite `SQLITE_BUSY` lock contention during rapid sync events.",
            resolution:
              "Configured `busy_timeout` pragmas and serialized write operations cleanly across sync and API handlers.",
          },
        ],
        outcomes: [
          "Published open-source on GitHub (`antigravity-agent-quota-tracker`).",
          "Operates seamlessly both completely offline (SQLite) and synced across machines (Firestore).",
        ],
      },
    },
    {
      id: "proj-pixel-enhancer",
      slug: "pixel-quality-enhancer",
      title: "Pixel Quality Enhancer & Tool Hub",
      tagline: "Local 4x AI super-resolution upscaling powered by Real-ESRGAN NCNN Vulkan with a dual PHP & Node.js/Electron engine.",
      shortDescription:
        "AI-powered image upscaling and media optimization suite combining Real-ESRGAN NCNN Vulkan inference with a built-in image conversion, compression, and resizing tool hub.",
      category: "AI & Media",
      status: "Completed · Open Source",
      featured: true,
      published: true,
      confidential: false,
      sortOrder: 3,
      year: "2026",
      role: "Creator & Full-Stack Developer",
      clientOrContext: "Open-Source Desktop & Web Utility",
      logoUrl: "/projects/pixel-enhancer-logo.png",
      accentColor: "#2DD4BF",
      technologies: [
        "Node.js",
        "Express",
        "PHP",
        "JavaScript",
        "Electron",
        "Real-ESRGAN",
        "Multer",
        "HTML5 / CSS3",
      ],
      githubUrl: "https://github.com/danzandrewantiquena02-max/pixel-quality-enhancer",
      screenshots: [],
      caseStudy: {
        overview:
          "A local-first AI image enhancement and utility suite that brings 4x Real-ESRGAN super-resolution upscaling and everyday image conversion/compression tools to both web (PHP) and desktop (Electron + Node.js/Express) environments without cloud upload limits.",
        problemStatement:
          "Online image upscalers often watermark outputs, restrict batch sizes, require paid subscriptions, or force users to upload private documents and photos to third-party servers.",
        solution:
          "Engineered a dual-backend architecture wrapping local Real-ESRGAN NCNN Vulkan inference (`realesrgan-x4plus` and `realesrgan-x4plus-anime`) behind an intuitive comparison UI and a companion Pixel Tool Hub.",
        responsibilities: [
          "Built both the PHP web processing endpoint (`enhance.php`) and the Node.js/Express + Multer desktop API (`main.js`).",
          "Integrated Real-ESRGAN NCNN Vulkan model execution with clean temporary file lifecycle handling.",
          "Developed the interactive before/after visual comparison UI and companion image utility hub (`tools.html` / `tools.js`).",
          "Packaged as a standalone Windows desktop app via Electron and `electron-builder`.",
        ],
        coreFeatures: [
          "4x AI super-resolution upscaling for photography and illustrations",
          "Interactive before/after visual comparison preview",
          "Integrated Pixel Tool Hub for resizing, format conversion, and compression",
          "Dual web (PHP) and desktop (Node.js/Express + Electron) deployment support",
          "100% local processing—no external API fees or cloud privacy risks",
        ],
        developmentProcess: [
          {
            phase: "01 · Local AI Pipeline Integration",
            summary:
              "Wrapped Real-ESRGAN NCNN Vulkan binaries with safe argument validation and asynchronous process execution.",
          },
          {
            phase: "02 · Dual Runtime Architecture",
            summary:
              "Supported both XAMPP/PHP hosting and standalone Electron desktop distribution.",
          },
          {
            phase: "03 · Companion Tool Hub",
            summary:
              "Expanded the app with everyday image manipulation utilities to reduce tool switching.",
          },
        ],
        architectureNotes:
          "Multipart file uploads are validated via Multer (Node/Express) or PHP upload handlers, processed locally through GPU-accelerated Vulkan Real-ESRGAN binaries, and streamed back to the comparison viewer.",
        challenges: [
          {
            challenge: "Keeping large binary AI model weights out of Git version control while preserving a smooth setup flow.",
            resolution:
              "Documented modular `ai-engine/` model placement and `.gitignore` rules so the repository stays lean and reproducible.",
          },
        ],
        outcomes: [
          "Published open-source on GitHub (`pixel-quality-enhancer`).",
          "Delivers fast local GPU-accelerated 4x upscaling with zero cloud dependency.",
        ],
      },
    },
    {
      id: "proj-aethertone",
      slug: "aethertone-studio",
      title: "AetherTone Studio Pro",
      tagline: "Precision frequency synthesizer, binaural beats generator, and live FFT acoustic analyzer.",
      shortDescription:
        "Desktop & web audio synthesis studio built on the Web Audio API with multi-waveform DSP oscillators, stereo binaural separation, and real-time spectrum visualization.",
      category: "Desktop & Native",
      status: "Completed · Open Source",
      featured: false,
      published: true,
      confidential: false,
      sortOrder: 4,
      year: "2026",
      role: "Creator & Developer",
      clientOrContext: "Open-Source Audio Engineering Tool",
      logoUrl: "/projects/aethertone-icon.png",
      accentColor: "#60A5FA",
      technologies: ["JavaScript", "Web Audio API", "HTML5 Canvas", "CSS3", "Electron"],
      githubUrl: "https://github.com/danzandrewantiquena02-max/aethertone-studio",
      screenshots: [],
      caseStudy: {
        overview:
          "A precision acoustic workstation powered by the browser's native Web Audio API and packaged with Electron for desktop use. Designed for sound exploration, focus audio, and real-time waveform inspection.",
        problemStatement:
          "Many browser tone generators lack accurate stereo binaural channel separation, clean real-time FFT visualization, or offline desktop packaging.",
        solution:
          "Built a dedicated DSP signal chain using dual independent oscillators, stereo panner nodes, gain ramping to eliminate clicks, and a live HTML5 Canvas waveform/spectrum analyzer.",
        responsibilities: [
          "Engineered the Web Audio API DSP graph for multi-waveform and binaural beat generation.",
          "Implemented live FFT spectrum and oscilloscope visualization.",
          "Configured Electron + `electron-builder` packaging for portable and NSIS desktop builds.",
        ],
        coreFeatures: [
          "Multi-waveform tone synthesis (sine, square, sawtooth, triangle)",
          "Solfeggio and binaural beat presets with fine-grained Hz control",
          "Real-time acoustic waveform and FFT spectrum visualizer",
          "Zero-dependency native audio synthesis packaged for desktop",
        ],
        developmentProcess: [
          {
            phase: "01 · DSP Signal Chain",
            summary: "Designed click-free oscillator routing and stereo channel separation.",
          },
          {
            phase: "02 · Live Visualization",
            summary: "Connected `AnalyserNode` FFT buffers to a responsive 60fps canvas renderer.",
          },
          {
            phase: "03 · Desktop Packaging",
            summary: "Added custom icon build scripts and Electron packaging configuration.",
          },
        ],
        architectureNotes:
          "Pure client-side Web Audio API DSP graph hosted inside an Electron shell for zero-latency local playback.",
        challenges: [
          {
            challenge: "Preventing audible audio clicks/pops during rapid frequency or mute transitions.",
            resolution:
              "Applied smooth exponential/linear gain ramping via `AudioParam` scheduling.",
          },
        ],
        outcomes: [
          "Published open-source on GitHub (`aethertone-studio`).",
          "Lightweight, zero-latency audio synthesis running natively on Windows desktop.",
        ],
      },
    },
    {
      id: "proj-timeflow",
      slug: "timeflow-alarm-system",
      title: "TimeFlow — Time Management & Alarm System",
      tagline: "Desktop productivity suite with multi-alarm scheduling, deep-focus timer, tasks, and embedded SQLite persistence.",
      shortDescription:
        "Offline desktop productivity application combining a Pomodoro focus timer, custom audio alarms, task management, and daily notes backed by SQL.js (SQLite WebAssembly).",
      category: "Desktop & Native",
      status: "Completed · Open Source",
      featured: false,
      published: true,
      confidential: false,
      sortOrder: 5,
      year: "2026",
      role: "Creator & Developer",
      clientOrContext: "Open-Source Desktop Productivity App",
      logoUrl: "/projects/timeflow-icon.png",
      accentColor: "#2DD4BF",
      technologies: ["JavaScript", "SQL.js (SQLite WASM)", "Electron", "HTML5", "CSS3", "PowerShell"],
      githubUrl: "https://github.com/danzandrewantiquena02-max/timeflow-alarm-system",
      screenshots: [],
      caseStudy: {
        overview:
          "A distraction-free desktop time management workspace combining alarms, focus timers, tasks, and daily notes—persisted locally via embedded SQLite WebAssembly (`sql.js`) and packaged for Windows.",
        problemStatement:
          "Switching between separate alarm apps, web timers, and note tools fragments focus and depends on constant internet access.",
        solution:
          "Unified scheduling, deep-focus sessions, task tracking, and daily notes in a single Electron desktop app backed by an embedded SQL.js relational database.",
        responsibilities: [
          "Built the alarm scheduler, Pomodoro/focus timer, task manager, and daily notes modules.",
          "Integrated `sql.js` WebAssembly SQLite persistence for reliable offline storage.",
          "Created 32-bit/64-bit Electron NSIS build configs and an unattended PowerShell deployment script.",
        ],
        coreFeatures: [
          "Multi-alarm scheduler with custom audio alerts",
          "Pomodoro and deep-focus timer with distraction-free backdrop mode",
          "Integrated task list and daily notes backed by embedded SQLite (`sql.js`)",
          "Unattended Windows installer automation (`install-unattended.ps1`)",
        ],
        developmentProcess: [
          {
            phase: "01 · Embedded Database Setup",
            summary: "Used `sql.js` to avoid native C++ compilation friction across Windows architectures.",
          },
          {
            phase: "02 · Productivity Modules",
            summary: "Implemented synchronized timer, alarm trigger loop, tasks, and notes.",
          },
          {
            phase: "03 · Installer Automation",
            summary: "Added `electron-builder` packaging and PowerShell unattended deployment scripts.",
          },
        ],
        architectureNotes:
          "Electron desktop runtime with in-process `sql.js` WebAssembly database persisted to disk on mutations.",
        challenges: [
          {
            challenge: "Packaging native SQLite bindings cleanly for both 32-bit and 64-bit Windows targets.",
            resolution:
              "Adopted `sql.js` (SQLite compiled to WebAssembly) for portable, zero-native-rebuild reliability.",
          },
        ],
        outcomes: [
          "Published open-source on GitHub (`timeflow-alarm-system`).",
          "Runs completely offline with reliable local SQLite persistence.",
        ],
      },
    },
    {
      id: "proj-locational-clearance",
      slug: "locational-clearance-information-system",
      title: "Locational Clearance Information System",
      tagline: "Digital clearance processing and GPS geotagging workflow for municipal planning records.",
      shortDescription:
        "Government information system combining GPS geotagging and digital workflows to organize locational clearance processing, parcel tracking, and official records.",
      category: "GIS & Government",
      status: "Deployed (LGU)",
      featured: false,
      published: true,
      confidential: true,
      sortOrder: 6,
      year: "2025–2026",
      role: "Full Stack Software Developer",
      clientOrContext: "City Planning and Development Office (Bago City LGU)",
      accentColor: "#60A5FA",
      technologies: ["PHP", "JavaScript", "MySQL", "Google Maps API", "GPS Geotagging", "Bootstrap"],
      screenshots: [],
      caseStudy: {
        overview:
          "A specialized municipal information system designed to organize locational clearance applications, link site coordinates via GPS geotagging, and streamline record lookup for planning staff.",
        problemStatement:
          "Paper-heavy clearance logs made verifying past clearances, locating exact project parcels, and generating summary reports time-consuming.",
        solution:
          "Combined structured relational clearance records with GPS geotagging and digital workflow tracking so staff can verify locations and retrieve clearance histories rapidly.",
        responsibilities: [
          "Developed and maintained full-stack application modules for clearance intake, tracking, and archival.",
          "Integrated GPS coordinate capture and map visualization for verified site references.",
        ],
        coreFeatures: [
          "Digital locational clearance application and record registry",
          "GPS geotagging linked directly to applicant and parcel records",
          "Searchable history and structured office reporting",
        ],
        developmentProcess: [
          {
            phase: "01 · Workflow Alignment",
            summary: "Mapped municipal clearance processing stages and required record fields.",
          },
          {
            phase: "02 · Implementation & GIS Linking",
            summary: "Built web forms, database tables, and map coordinate views.",
          },
        ],
        architectureNotes:
          "Web-based relational database application with GIS coordinate mapping. Restricted to internal LGU deployment.",
        challenges: [
          {
            challenge: "Ensuring legacy paper records could coexist cleanly with newly geotagged digital entries.",
            resolution:
              "Designed flexible schema fields allowing gradual spatial enrichment without blocking daily intake.",
          },
        ],
        outcomes: [
          "Supports organized digital clearance processing and faster record retrieval for planning operations.",
        ],
      },
    },
    {
      id: "proj-zoning-certification",
      slug: "zoning-certification-information-system",
      title: "Zoning Certification Information System",
      tagline: "Web-based zoning certification registry, reporting, and website management system.",
      shortDescription:
        "Web application supporting municipal zoning certification issuance, centralized record management, and operational reporting.",
      category: "GIS & Government",
      status: "Deployed (LGU)",
      featured: false,
      published: true,
      confidential: true,
      sortOrder: 7,
      year: "2025–2026",
      role: "Full Stack Software Developer",
      clientOrContext: "City Planning and Development Office (Bago City LGU)",
      accentColor: "#8B5CF6",
      technologies: ["PHP", "JavaScript", "MySQL", "HTML5", "CSS3", "GIS Mapping"],
      screenshots: [],
      caseStudy: {
        overview:
          "A web-based zoning certification and website management system built to standardize zoning records, simplify verification, and support office reporting.",
        problemStatement:
          "Manual certification tracking slowed down lookups, increased formatting inconsistencies, and complicated periodic reporting.",
        solution:
          "Centralized zoning certification records and web management features in a structured full-stack system with consistent reporting views.",
        responsibilities: [
          "Engineered full-stack CRUD, search, and reporting features for zoning certification records.",
          "Enhanced maintainability and reliability of production system components.",
        ],
        coreFeatures: [
          "Centralized zoning certification database and quick lookup",
          "Integrated website content and record management",
          "Structured operational reporting for planning staff",
        ],
        developmentProcess: [
          {
            phase: "01 · System Assessment",
            summary: "Reviewed certification templates and reporting requirements with office personnel.",
          },
          {
            phase: "02 · Build & Refinement",
            summary: "Implemented and refined web modules for daily certification workflows.",
          },
        ],
        architectureNotes:
          "Internal LGU web application backed by MySQL. Live data and source code remain confidential.",
        challenges: [
          {
            challenge: "Balancing ease of data entry with strict accuracy required for official zoning certifications.",
            resolution:
              "Added structured validation and clean summary views prior to record finalization.",
          },
        ],
        outcomes: [
          "Streamlined zoning record organization and office reporting workflows.",
        ],
      },
    },
    {
      id: "proj-bplo-compliance",
      slug: "bplo-compliance-systems",
      title: "BPLO Compliance & Inter-Office Systems",
      tagline: "Digital compliance workflows and inter-office data coordination for municipal licensing.",
      shortDescription:
        "Software systems supporting Business Permits and Licensing Office (BPLO) compliance processes, inspection records, and collaboration across city offices.",
      category: "GIS & Government",
      status: "Deployed (LGU)",
      featured: false,
      published: true,
      confidential: true,
      sortOrder: 8,
      year: "2025–2026",
      role: "Full Stack Software Developer",
      clientOrContext: "Local Government Inter-Office Collaboration (Bago City)",
      accentColor: "#2DD4BF",
      technologies: ["PHP", "JavaScript", "MySQL", "REST APIs", "Tailwind CSS"],
      screenshots: [],
      caseStudy: {
        overview:
          "Digital compliance systems built to support Business Permits and Licensing Office (BPLO) workflows and improve coordination with collaborating municipal offices.",
        problemStatement:
          "Cross-office compliance checks often suffered from manual handoffs and fragmented tracking across departments.",
        solution:
          "Built structured web workflows and shared compliance data views to keep participating offices aligned on inspection and compliance status.",
        responsibilities: [
          "Developed full-stack compliance tracking modules and inter-office data views.",
          "Supported data organization and workflow alignment across collaborating municipal teams.",
        ],
        coreFeatures: [
          "Structured compliance tracking and status monitoring",
          "Inter-office collaboration support and centralized record visibility",
          "Operational reporting for licensing and inspection teams",
        ],
        developmentProcess: [
          {
            phase: "01 · Cross-Office Alignment",
            summary: "Identified shared compliance checkpoints across BPLO and partner offices.",
          },
          {
            phase: "02 · Delivery & Support",
            summary: "Delivered reliable web modules tailored to municipal compliance operations.",
          },
        ],
        architectureNotes:
          "Relational web platform designed for internal municipal compliance operations.",
        challenges: [
          {
            challenge: "Coordinating different terminology and workflows across multiple municipal offices.",
            resolution:
              "Standardized status definitions and clean role-relevant views.",
          },
        ],
        outcomes: [
          "Supports BPLO compliance tracking and smoother inter-office coordination.",
        ],
      },
    },
    {
      id: "proj-qr-attendance",
      slug: "qr-attendance-payroll-helper",
      title: "QR Attendance & Payroll Helper",
      tagline: "Planned business automation solution for QR-based employee attendance, shift tracking, and payroll preparation.",
      shortDescription:
        "Conceptual business software blueprint for SME employee registration, rapid QR code attendance scanning, automated time logs, and payroll computation assistance.",
      category: "Business Automation",
      status: "Planned / Conceptual",
      featured: false,
      published: true,
      confidential: false,
      sortOrder: 9,
      year: "Planned",
      role: "System Architect & Developer",
      clientOrContext: "Planned SME Business Solution",
      accentColor: "#60A5FA",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "QR Scanning"],
      screenshots: [],
      caseStudy: {
        overview:
          "A planned software product designed for small and medium businesses looking to replace manual logbooks with fast QR-based attendance capture and clean payroll-ready timesheet exports.",
        problemStatement:
          "Many local businesses still track daily attendance on paper sheets, causing manual tallying errors, tardiness disputes, and slow payroll cycles.",
        solution:
          "Proposed architecture combines unique employee QR badges, instant kiosk/mobile check-in scanning, automated overtime/late calculations, and exportable payroll summaries.",
        responsibilities: [
          "System architecture, database schema design, and workflow planning.",
          "Full-stack implementation planned using Next.js, TypeScript, and PostgreSQL.",
        ],
        coreFeatures: [
          "Employee registry with auto-generated printable QR ID badges",
          "Real-time QR check-in / check-out kiosk mode with duplicate-scan protection",
          "Automated shift hours, late, undertime, and overtime calculation",
          "Payroll summary helper with CSV / PDF export",
        ],
        developmentProcess: [
          {
            phase: "01 · Concept & Requirements (Current)",
            summary: "Defined SME attendance rules, shift schedules, and payroll export formats.",
          },
          {
            phase: "02 · Planned MVP Build",
            summary: "Scheduled for implementation with QR scanner UI, role auth, and payroll exports.",
          },
        ],
        architectureNotes:
          "Conceptual Next.js + PostgreSQL architecture with offline-tolerant scan queueing. Clearly marked as Planned / Conceptual—not yet deployed.",
        challenges: [
          {
            challenge: "Preventing buddy-punching and handling brief internet drops at check-in kiosks.",
            resolution:
              "Planned rotating QR tokens or optional photo confirmation alongside local queue syncing.",
          },
        ],
        outcomes: [
          "Status: Planned / Conceptual blueprint ready for client commissioning or product build.",
        ],
      },
    },
    {
      id: "proj-job-order",
      slug: "service-job-order-tracking-system",
      title: "Service & Job Order Tracking System",
      tagline: "Planned operations platform for managing customers, technicians, repair tickets, and service reports.",
      shortDescription:
        "Conceptual business management system for repair shops and service teams to organize customer intake, technician assignments, job order progress, and turnaround reporting.",
      category: "Business Automation",
      status: "Planned / Conceptual",
      featured: false,
      published: true,
      confidential: false,
      sortOrder: 10,
      year: "Planned",
      role: "System Architect & Developer",
      clientOrContext: "Planned Service Operations Solution",
      accentColor: "#8B5CF6",
      technologies: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "REST APIs"],
      screenshots: [],
      caseStudy: {
        overview:
          "A planned end-to-end service management platform for repair centers, IT support teams, and field technicians to track every job order from intake to completion.",
        problemStatement:
          "Service businesses relying on paper receipts or chat messages lose track of parts status, technician workloads, and customer follow-ups.",
        solution:
          "Proposed multi-role web platform featuring structured job order tickets, technician queues, real-time status stages, printable service slips, and performance analytics.",
        responsibilities: [
          "Product design, workflow modeling, and relational schema planning.",
          "Planned full-stack implementation with role-based dashboards.",
        ],
        coreFeatures: [
          "Customer and asset/device intake registry",
          "Job order lifecycle stages (Queued, Diagnosing, Waiting Parts, Completed, Released)",
          "Technician assignment and workload overview",
          "Printable job slips and turnaround time reporting",
        ],
        developmentProcess: [
          {
            phase: "01 · Blueprint & Data Model (Current)",
            summary: "Mapped service ticket lifecycle, customer history, and technician assignment flows.",
          },
          {
            phase: "02 · Planned MVP Build",
            summary: "Ready for custom business deployment or standalone SaaS development.",
          },
        ],
        architectureNotes:
          "Conceptual full-stack architecture with modular ticket state machine and audit history. Clearly marked as Planned / Conceptual.",
        challenges: [
          {
            challenge: "Keeping ticket updates effortless for busy technicians on mobile or desktop.",
            resolution:
              "Designed around one-tap status transitions and concise mobile-first job cards.",
          },
        ],
        outcomes: [
          "Status: Planned / Conceptual blueprint available for custom business implementation.",
        ],
      },
    },
  ],
  skills: [
    {
      id: "skill-languages",
      category: "Programming Languages",
      icon: "Code2",
      description: "Core languages used daily across web applications, APIs, desktop tools, and database queries.",
      items: [
        { name: "JavaScript (ES6+)", context: "Full-stack web apps, Electron desktop apps, Web Audio DSP", relatedProjects: ["AntiGravity Quota Tracker", "AetherTone Studio", "TimeFlow"] },
        { name: "TypeScript", context: "Type-safe Next.js & React applications with strict schemas", relatedProjects: ["Portfolio Platform", "Planned Business Systems"] },
        { name: "PHP", context: "Government information systems, server-side processing & legacy modernization", relatedProjects: ["Government Project Monitoring", "Pixel Quality Enhancer"] },
        { name: "SQL", context: "Relational schema design, reporting queries, and database migrations", relatedProjects: ["LGU Information Systems", "AntiGravity Quota Tracker"] },
        { name: "HTML5 & CSS3", context: "Semantic markup, responsive layouts, and custom design systems" },
      ],
    },
    {
      id: "skill-frontend",
      category: "Frontend Development",
      icon: "Layout",
      description: "Crafting responsive, accessible interfaces and data-rich operational dashboards.",
      items: [
        { name: "React", context: "Component architectures, hooks, dashboards & Electron UIs", relatedProjects: ["AntiGravity Quota Tracker"] },
        { name: "Next.js (App Router)", context: "Full-stack SSR/RSC web apps, API routes, SEO optimization" },
        { name: "Tailwind CSS", context: "Custom design tokens, dark/light themes, bento layouts" },
        { name: "Bootstrap", context: "Rapid municipal admin portals and internal reporting UIs", relatedProjects: ["LGU Systems"] },
        { name: "Framer Motion & Recharts", context: "Refined motion choreography and operational data visualization", relatedProjects: ["AntiGravity Quota Tracker"] },
      ],
    },
    {
      id: "skill-backend",
      category: "Backend & APIs",
      icon: "Server",
      description: "Reliable REST services, authentication, file pipelines, and hybrid cloud sync.",
      items: [
        { name: "Node.js & Express.js", context: "REST APIs, JWT auth, Multer media pipelines, local daemons", relatedProjects: ["AntiGravity Quota Tracker", "Pixel Quality Enhancer"] },
        { name: "PHP Backend", context: "Production government portals and form/file processing", relatedProjects: ["Government Project Monitoring", "BPLO Compliance"] },
        { name: "REST APIs & Integration", context: "Connecting web frontends, GIS services, and desktop clients" },
        { name: "JWT & Session Security", context: "Server-side authentication, bcrypt hashing, and protected admin APIs" },
      ],
    },
    {
      id: "skill-databases",
      category: "Database Management",
      icon: "Database",
      description: "Relational modeling, offline-first local databases, and real-time cloud sync.",
      items: [
        { name: "MySQL", context: "Municipal information systems, clearance registries, and reporting", relatedProjects: ["Government Project Monitoring", "Zoning & Locational Clearance"] },
        { name: "PostgreSQL", context: "Modern relational web applications and Supabase backends" },
        { name: "SQLite / SQL.js", context: "Offline-first desktop persistence with migrations and WASM portability", relatedProjects: ["AntiGravity Quota Tracker", "TimeFlow"] },
        { name: "Firebase Cloud Firestore", context: "Two-way real-time `onSnapshot` synchronization with offline fallback", relatedProjects: ["AntiGravity Quota Tracker"] },
      ],
    },
    {
      id: "skill-gis",
      category: "Geospatial & GIS",
      icon: "MapPin",
      description: "Bridging physical field inspections with interactive maps and spatial records.",
      items: [
        { name: "Google Maps API", context: "Interactive project site plotting, markers, and spatial inspection views", relatedProjects: ["Government Project Monitoring", "Locational Clearance"] },
        { name: "GPS Geotagging", context: "Capturing and verifying location-stamped field documentation", relatedProjects: ["Government Project Monitoring"] },
        { name: "GIS Mapping Workflows", context: "Connecting parcel/site data with municipal planning records", relatedProjects: ["Zoning Certification", "Locational Clearance"] },
      ],
    },
    {
      id: "skill-desktop-tools",
      category: "Desktop, Tools & Engineering",
      icon: "Cpu",
      description: "Cross-platform desktop packaging, version control, and real-world technical operations.",
      items: [
        { name: "Electron & electron-builder", context: "Windows desktop installers, system tray daemons, and local AI/audio tools", relatedProjects: ["AntiGravity Quota Tracker", "AetherTone Studio", "Pixel Quality Enhancer", "TimeFlow"] },
        { name: "Git & GitHub", context: "Repository hygiene, version control, and open-source publishing" },
        { name: "VS Code & Antigravity IDE", context: "Modern full-stack development and agentic engineering workflows" },
        { name: "Field & Technical Operations", context: "Software calibration, technical support, and translating field realities into software" },
      ],
    },
  ],
  experience: [
    {
      id: "exp-cpdo",
      organization: "City Planning and Development Office",
      position: "Full Stack Software Developer",
      period: "2025 – 2026 · Current",
      location: "Bago City, Negros Occidental",
      current: true,
      summary:
        "Leading full-stack feature development, GIS integration, and system modernization for municipal planning, project monitoring, and clearance operations.",
      responsibilities: [
        "Developed full-stack components and integrated software features into existing operational workflows.",
        "Improved production systems and charting tools to support planning and executive reporting.",
        "Reorganized and enhanced legacy systems with strong attention to maintainability and system integrity.",
      ],
      contributions: [
        "Supported and enhanced the Government Project Monitoring System with GPS geotagging and deployment workflows.",
        "Contributed to Locational Clearance, Zoning Certification, and BPLO Compliance information systems.",
      ],
      relatedProjects: [
        "Government Project Monitoring & Geotagging System",
        "Locational Clearance Information System",
        "Zoning Certification Information System",
        "BPLO Compliance & Inter-Office Systems",
      ],
      technologies: ["PHP", "JavaScript", "MySQL", "Google Maps API", "GPS Geotagging", "Bootstrap", "REST APIs"],
    },
    {
      id: "exp-agriculture",
      organization: "City Agriculture Office",
      position: "Database Management Staff",
      period: "2025 – 2026",
      location: "Bago City, Negros Occidental",
      current: false,
      summary:
        "Managed structured municipal agricultural records, data quality verification, and operational reporting.",
      responsibilities: [
        "Maintained and organized structured databases supporting municipal agricultural programs and beneficiary records.",
        "Ensured data accuracy, consistency, and timely retrieval for office reporting and coordination.",
      ],
      contributions: [
        "Strengthened record organization and data reliability for day-to-day municipal operations.",
      ],
      relatedProjects: ["GCash / Bagotizen Data Collection"],
      technologies: ["SQL", "Database Management", "Data Organization", "Reporting"],
    },
    {
      id: "exp-globe-tsr",
      organization: "Globe Telecom",
      position: "Technical Support Representative",
      period: "2025 – 2026",
      location: "Philippines",
      current: false,
      summary:
        "Diagnosed technical connectivity and service issues with structured troubleshooting and clear user communication.",
      responsibilities: [
        "Resolved customer technical issues systematically through root-cause troubleshooting.",
        "Translated complex technical diagnostics into clear, actionable guidance for non-technical users.",
      ],
      contributions: [
        "Built strong user-empathy and rapid incident-triage habits directly applied to software UX and debugging.",
      ],
      relatedProjects: [],
      technologies: ["Technical Troubleshooting", "Diagnostics", "Customer Communication"],
    },
    {
      id: "exp-globe-ops",
      organization: "Globe Telecommunications",
      position: "Technical Operations / Software Calibration",
      period: "2025 – 2026",
      location: "Philippines",
      current: false,
      summary:
        "Handled technical operations and software calibration tasks requiring precision, reliability, and engineering discipline.",
      responsibilities: [
        "Performed software calibration and technical operational checks to maintain system accuracy and stability.",
        "Collaborated with technical teams to verify hardware-software behavior under operational conditions.",
      ],
      contributions: [
        "Grounded software engineering practice in real-world operational reliability and methodical testing.",
      ],
      relatedProjects: [],
      technologies: ["Software Calibration", "Technical Operations", "System Verification"],
    },
  ],
  education: [
    {
      id: "edu-norsu",
      degree: "Bachelor of Science in Computer Engineering",
      institution: "Negros Oriental State University",
      location: "Negros Oriental, Philippines",
      highlights: [
        "Strong foundation in computer engineering, software systems, digital logic, and practical problem-solving.",
        "Applied engineering methodology to full-stack web systems, GIS applications, and desktop software.",
      ],
    },
  ],
  certifications: [],
  achievements: [],
  services: [
    {
      id: "srv-web",
      title: "Custom Web Applications",
      icon: "Globe",
      summary: "End-to-end modern web platforms built with Next.js, React, Node.js, and PHP.",
      practicalValue: "Replace fragile spreadsheets and disconnected tools with fast, secure, role-based web software tailored to your exact operations.",
      deliverables: ["Responsive Web Apps", "Admin Dashboards", "REST APIs & Auth"],
    },
    {
      id: "srv-gis",
      title: "Geotagging & GIS Solutions",
      icon: "Map",
      summary: "Interactive mapping, GPS coordinate verification, and spatial field-inspection tools.",
      practicalValue: "Give engineering, planning, and field teams visual proof of site progress and instant spatial lookup.",
      deliverables: ["Google Maps API Integration", "GPS Geotagged Records", "Spatial Reporting"],
    },
    {
      id: "srv-gov",
      title: "Government Digitalization",
      icon: "Building2",
      summary: "Information systems for clearances, certifications, compliance, and project monitoring.",
      practicalValue: "Modernize municipal workflows with reliable records, faster citizen service turnaround, and audit-ready reporting.",
      deliverables: ["Clearance & Permit Systems", "Project Monitoring Portals", "Inter-Office Workflows"],
    },
    {
      id: "srv-desktop",
      title: "Offline-First Desktop Apps",
      icon: "Monitor",
      summary: "Cross-platform Electron applications with local SQLite storage and optional cloud sync.",
      practicalValue: "Ensure teams stay productive even without stable internet, with automatic synchronization when connectivity returns.",
      deliverables: ["Windows Desktop Installers", "SQLite / Firestore Hybrid Sync", "System Tray Utilities"],
    },
    {
      id: "srv-automation",
      title: "Business Process Automation",
      icon: "Workflow",
      summary: "Custom software for attendance, job orders, data collection, and repetitive office workflows.",
      practicalValue: "Eliminate manual re-entry, reduce human error, and free staff to focus on higher-value decisions.",
      deliverables: ["Workflow Portals", "Automated Reporting", "Data Pipelines"],
    },
    {
      id: "srv-db",
      title: "Database-Driven Systems",
      icon: "Database",
      summary: "Clean relational architecture, legacy modernization, and operational charting dashboards.",
      practicalValue: "Turn scattered operational data into trustworthy, searchable records and executive-ready visual insights.",
      deliverables: ["MySQL / PostgreSQL Schemas", "System Refactoring", "Interactive Charts"],
    },
  ],
  settings: {
    siteTitle: "Danz Andrew Antiqueña — Full-Stack Software Developer & Computer Engineer",
    siteDescription:
      "Portfolio of Danz Andrew Antiqueña — Computer Engineer and Full-Stack Software Developer building practical web applications, GIS geotagging tools, government information systems, and offline-first desktop software.",
    ogImageUrl: "",
    primaryAccent: "#60A5FA",
    secondaryAccent: "#8B5CF6",
    defaultTheme: "dark",
    showAchievementsSection: false,
    showCertificationsSection: false,
  },
  inquiries: [],
  updatedAt: "2026-12-05T12:30:00.000Z",
};


window.portfolioProjects = [
  {
    id: "presssafe", name: "PressSafe", type: "Safety & reporting platform", year: "2026",
    description: "A privacy-conscious platform for journalists and organizations to manage claims, incidents, evidence, and safety workflows.",
    problem: "Journalists and their organizations need a trusted way to document safety incidents and sensitive evidence while keeping access scoped to the right people.",
    architecture: "A vanilla HTML, CSS, and JavaScript client talks to Vercel Node serverless API functions. Supabase provides authentication, PostgreSQL, and private object storage; server-side APIs scope organization records and roles. Evidence is encrypted in the browser before signed upload.",
    technologies: ["HTML", "CSS", "JavaScript", "Vercel Functions", "Supabase", "PostgreSQL", "AES-GCM"],
    features: ["Organization-scoped roles and records", "Encrypted evidence uploads", "Incident, case, and claim workflows", "Offline-ready progressive web app shell"],
    repo: "PressSafe", live: "https://press-safe-brown.vercel.app", visual: "visual-presssafe", initials: "PS", featured: true
  },
  {
    id: "nature-club-lms", name: "KaruNature LMS", type: "Learning management system", year: "2025",
    description: "A learning hub for the Karatina University Nature Club, with course journeys for students, instructors, and administrators.",
    problem: "A student-led nature club needs a welcoming place to publish learning materials, organize courses, and support different learning roles.",
    architecture: "A multi-page, static frontend built with semantic HTML, a shared CSS design system, and plain JavaScript for navigation, themes, tabs, modals, course filters, and dashboard panels. The repository documents backend integration as a future connection point.",
    technologies: ["HTML", "CSS", "JavaScript", "Responsive UI", "Local storage"],
    features: ["Course discovery and learning pages", "Student, instructor, and admin dashboards", "Dark mode and mobile navigation", "Search, category filters, tabs, and accessible interactions"],
    repo: "Nature-Club-LMS", live: "https://karunature-lms.vercel.app", visual: "visual-nature", initials: "KN", featured: true
  },
  {
    id: "library-management-system", name: "Library Management System", type: "Full-stack application", year: "2026",
    description: "A library platform with a React client and a structured API for managing books, users, genres, and reviews.",
    problem: "Library records need clear relationships and reliable rules so books, genres, patrons, and reviews stay consistent as a catalogue grows.",
    architecture: "A React/Vite client communicates with a NestJS API. Prisma maps relational entities to PostgreSQL, with migrations and seed data. The schema uses explicit relations, unique constraints, and indexes.",
    technologies: ["React", "TypeScript", "NestJS", "Prisma", "PostgreSQL", "Vite"],
    features: ["Book and genre relationships", "Patron and librarian roles", "Unique ISBN and email constraints", "One review per user per book"],
    repo: "library-management-system", live: "https://library-management-system-alpha-ecru.vercel.app", visual: "visual-library", initials: "LM", featured: true
  },
  {
    id: "meridian-pivot", name: "Meridian Pivot", type: "Asynchronous event check-in", year: "2026",
    description: "A high-throughput event kiosk concept that keeps attendee check-in responsive while badge printing happens asynchronously.",
    problem: "Waiting for a printer response during check-in slows queues and makes duplicate scans or delayed callbacks difficult to handle safely.",
    architecture: "The backend uses FastAPI REST endpoints, a thread-safe in-memory state store, and background queue simulation. Print-status webhooks move attendee records through monotonic state transitions. A standalone JavaScript demo also runs without a server.",
    technologies: ["Python", "FastAPI", "JavaScript", "REST", "Pytest", "GitHub Pages"],
    features: ["Immediate pending status during printing", "Duplicate scan protection", "Idempotent webhook handling", "Sequence checks for stale or out-of-order events"],
    repo: "Meridian-Pivot", live: "https://meridian-pivot-seven.vercel.app", visual: "visual-meridian", initials: "MP", featured: true
  },
  {
    id: "educonnect", name: "EduConnect Kenya", type: "Education ecosystem", year: "2026",
    description: "A multi-role learning ecosystem bringing together students, teachers, parents, schools, and community resources.",
    problem: "Learners benefit when tutoring, wellness resources, career guidance, digital skills, and community support are easier to find in one place.",
    architecture: "A multi-page HTML, CSS, and JavaScript frontend is backed by a Node.js/Express server. SQLite stores application data with a JSON fallback; session authentication and bcryptjs support account flows, with Resend for optional email.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite", "Resend"],
    features: ["Role-based experiences for learners and educators", "AI tutoring and lesson planning tools", "Wellness, careers, and digital literacy areas", "Email verification and password recovery flows"],
    repo: "EduConnect", live: "https://edu-connect-three-ebon.vercel.app", visual: "visual-educonnect", initials: "EC", featured: true
  },
  {
    id: "digital-accessible-transformer", name: "SESS Accessibility Transformer", type: "Accessible reading workspace", year: "2026",
    description: "A document reading workspace that reshapes dense content into more comfortable, customizable experiences.",
    problem: "Dense documents and inconsistent layouts can make it harder for readers with different vision, cognitive, and neurological needs to access information comfortably.",
    architecture: "An interactive browser frontend pairs a JavaScript reading interface with an Express API and SQLite document library. Browser capabilities support speech playback; transformation controls adjust layout, typography, and presentation.",
    technologies: ["HTML", "CSS", "JavaScript", "Node.js", "Express", "SQLite", "Web Speech API"],
    features: ["Side-by-side original and accessible previews", "Typography and reading-spacing controls", "Text-to-speech and Braille-ready output", "Reading ruler and focused reading options"],
    repo: "Digital-Accessible-Transformer", live: null, visual: "visual-access", initials: "SE", featured: true
  },
  {
    id: "quicknotes-app", name: "QuickNotes", type: "Lightweight notes app", year: "2026",
    description: "A focused note-taking app for capturing short thoughts and finding them again without friction.",
    problem: "Small ideas are easy to lose when jotting them down takes too long or organizing them feels like work.",
    architecture: "A browser-only application built with plain HTML, CSS, and JavaScript. Notes are represented as data and stored in localStorage, with the interface rebuilt safely using DOM APIs and textContent.",
    technologies: ["HTML", "CSS", "JavaScript", "localStorage"],
    features: ["Personal, work, and study categories", "Live case-insensitive search", "Character limits with clear validation", "Persistent notes and responsive layout"],
    repo: "quicknotes-app", live: null, visual: "visual-notes", initials: "QN", featured: true
  },
  {
    id: "smart-electricity-tariff", name: "Smart Electricity Tariff Classifier", type: "Data & machine learning", year: "2026",
    description: "A data-informed system exploring how household consumption and socioeconomic indicators can support tariff classification.",
    problem: "Energy providers and policy teams need consistent ways to analyze household usage and consider appropriate electricity tariff categories.",
    architecture: "A Python application combines a tariff-classification module, model assets, household energy data, and an interactive dashboard. The repository includes data-generation and visualization scripts.",
    technologies: ["Python", "Machine learning", "Data analysis", "Dashboard"],
    features: ["Tariff category classification", "Household usage data exploration", "Model-driven decision support", "Dashboard visualization"],
    repo: "Smart-Electricity-Tarriff-Classification-System", live: "https://smart-electricity-tarriff-classific.vercel.app", visual: "visual-energy", initials: "ST", featured: true
  },
  { id: "web-foundations-days", name: "Web Foundations Days", type: "Web learning exercises", year: "2026", description: "A collection of practical exercises exploring core web development concepts.", problem: "New developers learn faster by turning foundational concepts into small, hands-on builds.", architecture: "A collection of lightweight browser-based JavaScript exercises organized in a GitHub repository.", technologies: ["JavaScript", "HTML", "CSS"], features: ["Small practice projects", "Core web fundamentals", "Incremental learning"], repo: "web-foundations-days" },
  { id: "quicknotes-system-design", name: "QuickNotes System Design", type: "Engineering notes", year: "2026", description: "Design explorations and supporting material for the QuickNotes app.", problem: "A clear design record helps make product and implementation decisions easier to understand.", architecture: "A compact repository documenting the system design behind the notes application.", technologies: ["JavaScript", "System design"], features: ["Application design notes", "QuickNotes project context", "Repository-linked documentation"], repo: "quicknotes-system-design" },
  { id: "phone-city", name: "Phone City", type: "Web experience", year: "2026", description: "A web project centered on a phone and mobile-device experience.", problem: "A focused product page can make it easier for people to explore mobile devices and related information.", architecture: "A browser-first web project built with HTML and supporting frontend assets.", technologies: ["HTML", "CSS", "JavaScript"], features: ["Responsive web interface", "Product-focused presentation", "Standalone project"], repo: "Phone-City" },
  { id: "smart-lesson-plan-generator", name: "Smart Lesson Plan Generator", type: "Education tool", year: "2026", description: "A project exploring quicker, smarter lesson planning for educators.", problem: "Teachers spend time structuring lesson materials that could be better spent supporting learners.", architecture: "A lightweight JavaScript project with a browser-based interface and lesson-planning workflow.", technologies: ["JavaScript", "HTML", "CSS"], features: ["Lesson planning workflow", "Education-focused design", "Accessible web delivery"], repo: "Smart-Lesson-Plan-Generator" },
  { id: "natureclub-elearning", name: "Nature Club E-learning", type: "Learning website", year: "2026", description: "An e-learning web experience for nature and community education.", problem: "Environmental learning needs engaging digital spaces that make resources easier to access.", architecture: "A TypeScript-based web application organized as a standalone learning website.", technologies: ["TypeScript", "Web development"], features: ["Digital learning experience", "Nature-club context", "Responsive web delivery"], repo: "Natureclubelearningwebsite" },
  { id: "environmental-organization-website", name: "Environmental Organization Website", type: "Community website", year: "2026", description: "A web presence for an environmental organization and its community.", problem: "Environmental groups need an online home to communicate their mission and connect with supporters.", architecture: "A TypeScript-based website project with a responsive frontend.", technologies: ["TypeScript", "Web development"], features: ["Organization-focused pages", "Environmental communication", "Responsive presentation"], repo: "Environmentalorganizationwebsite" },
  { id: "e-learning", name: "E-Learning", type: "Learning platform", year: "2026", description: "An extensive learning platform project for structured online education.", problem: "Learners need online access to learning materials in an organized, usable environment.", architecture: "A browser-based learning application with a large frontend codebase and web assets.", technologies: ["HTML", "CSS", "JavaScript"], features: ["Online learning experience", "Course-oriented interface", "Responsive web application"], repo: "E-Learning" },
  { id: "learning-management-system", name: "Learning Management System", type: "Learning platform", year: "2025", description: "A learning management project focused on organizing digital courses and learning resources.", problem: "Learning content and progress are easier to manage when they have a dedicated digital home.", architecture: "A web project with a stylesheet-driven frontend and course-oriented platform structure.", technologies: ["HTML", "SCSS", "JavaScript"], features: ["Learning platform interface", "Course organization", "Web-first delivery"], repo: "Learning-Management-System" },
  { id: "voice-services", name: "Voice Services", type: "Voice-focused web project", year: "2025", description: "A web project exploring voice-oriented services and interactions.", problem: "Voice can offer an alternative, more direct way to interact with digital services.", architecture: "A standalone web interface built with HTML and browser technologies.", technologies: ["HTML", "CSS", "JavaScript"], features: ["Voice-service concept", "Browser-based experience", "Lightweight project"], repo: "Voice-Services" },
  { id: "travel-agency", name: "Travel Agency", type: "Travel website", year: "2025", description: "A travel agency website for presenting destinations and trip experiences.", problem: "Travelers need a clear way to discover destinations and explore trip ideas.", architecture: "A responsive, browser-based travel website built with HTML and frontend assets.", technologies: ["HTML", "CSS", "JavaScript"], features: ["Destination-focused presentation", "Travel-inspired visual design", "Responsive website"], repo: "Travel-Agency" },
  { id: "project", name: "Project", type: "Web development", year: "2025", description: "An earlier web project from a growing collection of frontend experiments.", problem: "Small projects provide a practical place to explore interface ideas and web fundamentals.", architecture: "A browser-based project built with HTML and supporting web assets.", technologies: ["HTML", "CSS", "JavaScript"], features: ["Standalone web build", "Interface experimentation", "Foundational frontend practice"], repo: "project" }
];

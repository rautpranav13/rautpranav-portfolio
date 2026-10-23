export interface Project {
  id: string;
  title: string;
  category: 'Flagship' | 'Systems & Tools' | 'Web & Platforms' | 'Hackathon & AI';
  tagline: string;
  description: string;
  problem: string;
  solution: string;
  highlights: string[];
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  badge?: string;
}

export interface DsaProfile {
  platform: 'LeetCode' | 'Codeforces' | 'HackerRank' | 'GeeksforGeeks';
  handle: string;
  profileUrl: string;
  stats: {
    label: string;
    value: string;
  }[];
  badgeText?: string;
  iconName: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  description: string;
  bullets: string[];
  badge?: string;
  link?: string;
}

export interface AwardItem {
  title: string;
  event: string;
  year: string;
  organizer: string;
  description: string;
  badge: string;
}

export const portfolioData = {
  personal: {
    name: "Pranav Raut",
    role: "Software Development Engineer",
    targetRole: "SDE Intern Candidate (Open for All Opportunities)",
    status: "Available for SDE Intern Roles",
    location: "Amravati, Maharashtra, India",
    education: {
      degree: "B.Tech in Computer Science and Engineering",
      institution: "Sipna College of Engineering & Technology, Amravati",
      period: "2022 - 2026",
    },
    bio: "Passionate C++ and systems programmer, Flutter engineer, and competitive problem-solver. Experienced in architecting offline-first desktop/mobile ERP engines, custom developer tooling (VS Code extensions), high-throughput university web platforms, and award-winning AI vision systems.",
    email: "rautpranav13@gmail.com",
    resumeUrl: "/resume.pdf",
    socialLinks: {
      github: "https://github.com/rautpranav13",
      linkedin: "https://www.linkedin.com/in/rautpranav13",
      leetcode: "https://leetcode.com/u/rautpranav/",
      codeforces: "https://codeforces.com/profile/rautpranav",
      hackerrank: "https://www.hackerrank.com/profile/rautpranav",
      geeksforgeeks: "https://www.geeksforgeeks.org/profile/rautpranav",
    },
  },

  dsaProfiles: [
    {
      platform: "LeetCode",
      handle: "rautpranav",
      profileUrl: "https://leetcode.com/u/rautpranav/",
      stats: [
        { label: "Focus", value: "DSA & Problem Solving" },
        { label: "Core Topics", value: "DP, Graphs, Trees, Arrays" },
        { label: "Profile", value: "Verified Active" },
      ],
      badgeText: "Problem Solving",
      iconName: "Code2",
    },
    {
      platform: "Codeforces",
      handle: "rautpranav",
      profileUrl: "https://codeforces.com/profile/rautpranav",
      stats: [
        { label: "Handle", value: "rautpranav" },
        { label: "Focus", value: "Competitive Programming" },
        { label: "Rounds", value: "Div. 2 & Div. 3 Contests" },
      ],
      badgeText: "Competitive C++",
      iconName: "Terminal",
    },
    {
      platform: "GeeksforGeeks",
      handle: "rautpranav",
      profileUrl: "https://www.geeksforgeeks.org/profile/rautpranav",
      stats: [
        { label: "Handle", value: "rautpranav" },
        { label: "Language", value: "C++ / Java" },
        { label: "Topics", value: "DSA & CS Core" },
      ],
      badgeText: "Core Fundamentals",
      iconName: "Cpu",
    },
    {
      platform: "HackerRank",
      handle: "rautpranav",
      profileUrl: "https://www.hackerrank.com/profile/rautpranav",
      stats: [
        { label: "Handle", value: "rautpranav" },
        { label: "Skills", value: "Problem Solving & C++" },
        { label: "Domain", value: "Algorithms & Math" },
      ],
      badgeText: "Algorithmic Logic",
      iconName: "Binary",
    },
  ] as DsaProfile[],

  projects: [
    {
      id: "opticals-erp",
      title: "Opticals ERP (v5.1)",
      category: "Flagship",
      tagline: "Production-grade offline-first multi-platform ERP with on-device edge AI",
      description:
        "Comprehensive retail enterprise suite engineered for optical dispensaries, featuring an immutable financial accounting engine, dynamic EAV attribute catalog, automated FIFO receivables allocation, and on-device edge AI intelligence.",
      problem:
        "Retail optical stores suffer from floating-point accounting drift, lost offline transactions, sluggish multi-vendor lens matrix lookups, and clumsy order tracking.",
      solution:
        "Built a modular offline-first architecture with strict integer-paise financial invariants, read-only append logs, debounced draft auto-recovery, and high-performance local SQLite caching with sub-millisecond query latency.",
      highlights: [
        "Integer-paise money invariant eliminates 100% of floating-point arithmetic errors across customer ledgers and GSTR-1 audits.",
        "Engineered Dynamic Attribute EAV (Entity-Attribute-Value) engine supporting multi-vendor lens rate cards with index/coating pricing.",
        "Built debounced draft order auto-recovery engine that maintains exact order identity through crashes without UI lockups.",
        "Engineered on-device edge AI assistant for instant inventory lookup and sales analytics without external cloud latency.",
      ],
      techStack: ["Flutter", "Dart", "SQLite", "Systems Architecture", "Edge AI", "Offline-First"],
      githubUrl: "https://github.com/rautpranav13",
      liveUrl: undefined,
      badge: "Production ERP",
    },
    {
      id: "termify",
      title: "Termify — VS Code Tooling",
      category: "Systems & Tools",
      tagline: "Create predefined, polished VS Code terminal sessions from a native picker",
      description:
        "A developer productivity extension for Visual Studio Code that streamlines terminal management. Allows developers to preconfigure multi-command environments, split panes, and custom shell setups directly from a fast keyboard picker.",
      problem:
        "Full-stack developers working with multiple microservices, backend servers, and watchers spend repetitive time manually opening and configuring terminal tabs upon workspace launch.",
      solution:
        "Leveraged VS Code Extension APIs and TypeScript to design an intuitive native picker that creates structured, parameterized terminal sessions defined per-workspace or globally.",
      highlights: [
        "Published open-source extension written in TypeScript interfacing directly with VS Code Terminal & QuickPick APIs.",
        "Supports persistent custom commands, environment variable injection, and automated split-panel layout triggers.",
        "Zero-latency keyboard workflow saving developers several minutes on each repository onboarding and context switch.",
      ],
      techStack: ["TypeScript", "VS Code Extension API", "Node.js", "Shell Scripting"],
      githubUrl: "https://github.com/rautpranav13/termify",
      badge: "VS Code Tooling",
    },
    {
      id: "vidyotan",
      title: "Vidyotan — National Symposium Platform",
      category: "Web & Platforms",
      tagline: "Official web portal for Sipna SCOET's National Level Technical Symposium",
      description:
        "High-performance responsive web platform serving thousands of engineering student participants across central India for registrations, event tracking, live schedules, and technical contests.",
      problem:
        "High traffic surges during registration deadlines traditionally caused legacy university portals to bottleneck and fail, frustrating participants and event coordinators.",
      solution:
        "Architected an ultra-fast modern web application with optimized static assets, smooth section routing, responsive event catalog, and Cloudflare CDN caching for flawless uptime.",
      highlights: [
        "Handled symposium registrations, event guidelines, and live updates with 100% uptime during peak announcement windows.",
        "Interactive schedule viewer and category filters for hackathons, paper presentations, and robotics events.",
        "Delivered responsive mobile-first UX with sub-second page loads across varied campus network conditions.",
      ],
      techStack: ["React", "Vite", "Tailwind CSS", "Cloudflare CDN", "JavaScript"],
      liveUrl: "https://vidyotan.sipnaengg.ac.in",
      githubUrl: "https://github.com/rautpranav13/treasure_hunt",
      badge: "Live University Platform",
    },
    {
      id: "aicte-vaani",
      title: "AICTE-VAANI Technical Workshop Portal",
      category: "Web & Platforms",
      tagline: "Official portal for the National Workshop on Quantum Technologies for Viksit Bharat",
      description:
        "Official digital portal developed for the national-level technical workshop organized by the Department of Computer Science & Engineering under the prestigious AICTE-VAANI scheme.",
      problem:
        "Required a distinguished, government/institutional-standard web presence to showcase workshop themes, national resource persons, syllabus, and participant registrations.",
      solution:
        "Designed and shipped a performant, accessible web portal adhering to institutional branding standards, optimized OpenGraph social previews, and streamlined agenda timelines.",
      highlights: [
        "Presented comprehensive 3-day workshop modules on Quantum Computing, Algorithms, and National Quantum Mission objectives.",
        "High-contrast accessible layout with instant mobile rendering and zero external runtime dependencies.",
        "Integrated dynamic speaker credentials and direct registration workflows for faculty and researchers.",
      ],
      techStack: ["React", "Tailwind CSS", "Semantic HTML5", "Web Performance"],
      liveUrl: "https://sipnaengg.ac.in/aicte-vaani/",
      badge: "AICTE Sponsored Portal",
    },
    {
      id: "aarogyam",
      title: "Aarogyam — Healthcare Tech Suite",
      category: "Hackathon & AI",
      tagline: "State-level 1st prize winning healthcare platform (DIPEX 2025)",
      description:
        "Award-winning healthcare coordination application bridging patient-clinician communication, medical diagnostics support, and resource telemetry. Built for the IBM SkillsBuild Hackathon and showcased at DIPEX 2025.",
      problem:
        "Lack of unified digital tracking for localized patient healthcare records and timely tele-consultation triage in tier-2/tier-3 regions.",
      solution:
        "Developed a full-stack patient care mobile application with Python backend services, Flutter mobile UI, and intelligent triage workflows.",
      highlights: [
        "Won First Prize in the Healthcare Technology sector at DIPEX 2025 hosted at COEP Technological University, Pune.",
        "Selected as top project at IBM SkillsBuild SkillUp Hackathon.",
        "Designed clean clinician dashboards and patient vitals history tracking with data privacy safeguards.",
      ],
      techStack: ["Python", "Flutter", "Dart", "Firebase", "REST APIs"],
      githubUrl: "https://github.com/rautpranav13/aarogyam-alpha",
      badge: "🏆 DIPEX 2025 Winner",
    },
    {
      id: "ai-virtual-input",
      title: "AI-Driven Virtual Input System",
      category: "Hackathon & AI",
      tagline: "Touchless vision-based human-computer interaction system (DIPEX 2024 1st Prize)",
      description:
        "Real-time computer vision input system that translates physical gestures and optical cues into operating system mouse and keyboard events without physical peripheral hardware.",
      problem:
        "Need for accessible, sterile computing input in sterile clinical environments and touchless public terminal interactions.",
      solution:
        "Built low-latency optical tracking pipelines using C++ and OpenCV that process video streams at 60 FPS and translate micro-gestures to OS-level hardware input interrupts.",
      highlights: [
        "Awarded First Prize in Open Innovation Sector at DIPEX 2024 among hundreds of state-level collegiate teams.",
        "Sub-15ms latency pipeline processing real-time video frames with minimal CPU utilization.",
        "Demonstrated working touchless typing, cursor positioning, and click emulation without physical markers.",
      ],
      techStack: ["C++", "OpenCV", "Computer Vision", "OS Interrupts", "Systems Programming"],
      githubUrl: "https://github.com/rautpranav13",
      badge: "🏆 DIPEX 2024 Winner",
    },
  ] as Project[],

  awards: [
    {
      title: "1st Prize — Healthcare Technology",
      event: "DIPEX 2025 State-Level Project Exhibition",
      year: "2025",
      organizer: "Hosted at COEP Technological University, Pune",
      description:
        "Awarded 1st place in the Healthcare category for Aarogyam, recognizing practical technological innovation and engineering execution in patient health workflows.",
      badge: "Winner (Healthcare)",
    },
    {
      title: "1st Prize — Open Innovation",
      event: "DIPEX 2024 State-Level Project Competition",
      year: "2024",
      organizer: "State Directorate of Technical Education & Srijan",
      description:
        "Secured first prize across collegiate innovators for developing an AI-driven virtual input system utilizing real-time computer vision and low-level C++ systems programming.",
      badge: "Winner (Open Innovation)",
    },
    {
      title: "Finalist — HackGenX 2025",
      event: "National HackGenX Hackathon",
      year: "2025",
      organizer: "Team ThreeBits",
      description:
        "Led mobile architecture and telemetry integrations for Sanitrax and Smart BMS public infrastructure monitoring systems.",
      badge: "National Finalist",
    },
  ] as AwardItem[],

  leadership: [
    {
      role: "Lead Platform Developer & Core Member",
      organization: "Sipna Coders Club",
      period: "2023 - Present",
      description:
        "Active leader in the collegiate developer community, mentoring peers in Data Structures & Algorithms, modern web frameworks, and building digital platforms for campus coding events.",
      bullets: [
        "Contributed to building and maintaining club web infrastructure (sipnacoders.club).",
        "Conducted problem-solving sessions and code walkthroughs for junior engineers focusing on C++ and algorithmic logic.",
        "Organized coding competitions and technical events including Vidyotan hackathons and treasure hunts.",
      ],
      badge: "Community Lead",
      link: "https://github.com/rautpranav13/sipnacoders.club",
    },
  ] as ExperienceItem[],

  skills: {
    languages: [
      { name: "C++", level: "Primary", detail: "STL, OOP, Competitive Programming, High Performance" },
      { name: "Dart", level: "Primary", detail: "Flutter architecture, Asynchronous streams, State machines" },
      { name: "TypeScript", level: "Proficient", detail: "Modern ESNext, Type systems, VS Code APIs, React" },
      { name: "JavaScript", level: "Proficient", detail: "DOM, Async/Await, Web standards, Node.js" },
      { name: "Python", level: "Working", detail: "Data analysis, ML/Vision prototyping, REST backends" },
      { name: "Java", level: "Core", detail: "OOP paradigms, Data Structures, Multithreading" },
      { name: "C", level: "Core", detail: "Memory models, pointers, low-level systems" },
      { name: "SQL", level: "Proficient", detail: "Schema design, SQLite, indexing, relational transactions" },
    ],
    frameworks: [
      { name: "Flutter", detail: "Cross-platform desktop/mobile, SQLite/drift, custom rendering" },
      { name: "React 19", detail: "Hooks, component composition, state management, modern patterns" },
      { name: "Tailwind CSS v4", detail: "Design systems, responsive utilities, custom CSS variables" },
      { name: "Node.js & Hono", detail: "Edge API endpoints, lightweight microservices" },
      { name: "Firebase", detail: "Firestore, Authentication, Cloud Functions, Realtime DB" },
    ],
    toolsAndInfra: [
      { name: "Git & GitHub", detail: "Version control, PRs, branch strategy, CI/CD" },
      { name: "Cloudflare Pages", detail: "Edge deployment, custom domains (rautpranav.dev), static asset caching" },
      { name: "Linux / Unix Shell", detail: "Bash scripting, process management, POSIX tools" },
      { name: "VS Code API", detail: "Extension development, custom pickers, command palettes" },
      { name: "Docker", detail: "Containerization fundamentals, isolated dev environments" },
      { name: "Figma", detail: "UI/UX wireframing, component tokens, visual design" },
    ],
    csFundamentals: [
      "Data Structures & Algorithms (DSA)",
      "Object-Oriented Programming (OOP)",
      "Operating Systems & Process Concurrency",
      "Database Management Systems (DBMS) & ACID",
      "Computer Networks & HTTP/REST Protocols",
      "Software Design Principles & Clean Code",
    ],
  },
};

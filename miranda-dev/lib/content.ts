/**
 * All portfolio copy lives here so you can adjust it in one place.
 *
 * Structure follows the reference portfolios (hero with rotating role, featured works,
 * tech stack, expertise, highlights, events & milestones, credentials, testimonials,
 * contact). Facts come from your existing content; anything in [brackets] is a
 * PLACEHOLDER you still need to fill in.
 */

export const CONTENT = {
  /* ---------- Overview / README ---------- */
  overview: {
    handle: "@JuliusNoelMiranda18",
    // Cycles after "I'm ..." (include the article; first one shows for reduced-motion users)
    roles: ["an AI Backend Engineer", "a Full-Stack Developer", "a Hackathon Builder", "a Project Lead"],
    location: "Metro Manila, PH",
    facts: [
      { label: "Status", value: "AI Backend Engineer Intern" },
      { label: "Education", value: "BS Computer Science, UP Manila" },
      { label: "Languages", value: "[Add your languages]" },
    ],
    ctas: [
      { label: "See projects", href: "#projects", primary: true },
      { label: "Tech stack", href: "#stack" },
      { label: "Reach out", href: "#connect" },
    ],
  },

  /* ---------- Projects: "GitHub Wrapped" ---------- */
  // Order = ranking. The first five are the "Top 5" trading cards (#1 first); the rest are
  // "the rest of the deck". media: short clip in /public/wrapped (null shows a placeholder).
  // stats: real numbers from each repo's git history (Dec 2026); null when there is no repo.
  projects: {
    title: "GitHub Wrapped",
    subtitle: "My year in projects, the way Spotify would tell it.",
    year: 2026,
    firstCommit: { date: "March 20", time: "3:07 PM", project: "GabAI" },
    items: [
      {
        id: "saliksi",
        name: "SaLiksi",
        repo: "JuliusNoelMiranda18/SaLiksi",
        url: "https://github.com/JuliusNoelMiranda18/SaLiksi",
        kind: "Personal",
        description:
          "An AI research platform for Filipino scholars: credible local sources, citations, an AI writer and thesis-defense practice.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Groq · LLaMA 3.3", "TipTap", "Leaflet"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/saliksi.mp4", poster: "/wrapped/saliksi.jpg" },
        stats: { commits: 6, contributors: 1, shipped: "Mar 2026" },
      },
      {
        id: "gabai",
        name: "GabAI",
        repo: "dandadanielll/InnOlympics",
        url: "https://github.com/dandadanielll/InnOlympics",
        kind: "Hackathon",
        description:
          "A health PWA that walks Filipino patients through the whole care journey, from symptom triage to recovery. Built for InnOlympics 2026.",
        stack: ["Next.js", "TypeScript", "Gemini AI", "Firebase", "Zustand", "PWA"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/gabai.mp4", poster: "/wrapped/gabai.jpg" },
        stats: { commits: 43, contributors: 5, shipped: "Apr 2026" },
      },
      {
        id: "konteksto",
        name: "KonTeksto",
        repo: "dandadanielll/hackercup",
        url: "https://github.com/dandadanielll/hackercup",
        kind: "Hackathon",
        description:
          "Contextualizes lesson plans for Philippine classrooms: mother-tongue translation and local cultural swaps, checked against MATATAG.",
        stack: ["Next.js", "TypeScript", "Groq", "Supabase", "Zod"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/konteksto.mp4", poster: "/wrapped/konteksto.jpg" },
        stats: { commits: 23, contributors: 3, shipped: "Jul 2026" },
      },
      {
        id: "aralkada",
        name: "AralKada",
        repo: "JuliusNoelMiranda18/AralKada",
        url: "https://github.com/JuliusNoelMiranda18/AralKada",
        kind: "Personal",
        description:
          "An all-in-one AI study companion for Filipino senior high and incoming college students: mock exams, smart notes, a college tracker.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Groq", "TipTap", "Leaflet"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/aralkada.mp4", poster: "/wrapped/aralkada.jpg" },
        stats: { commits: 3, contributors: 1, shipped: "Mar 2026" },
      },
      {
        id: "tiktok-streak-saver",
        name: "TikTok Streak Saver",
        repo: "",
        url: "",
        kind: "Personal",
        description:
          "A Telegram bot that sends each friend fresh TikToks from creators they like every day, so streaks never break.",
        stack: ["Telegram Bot API", "TikTok", "[Add language]", "[Add hosting]"],
        language: "[Language]",
        languageColor: "#8b949e",
        media: { video: "/wrapped/tiktok.mp4", poster: "/wrapped/tiktok.jpg" },
        stats: null,
      },
      {
        id: "medbook",
        name: "MedBook",
        repo: "UPM-CS121-26B/machine-problem-trinity",
        url: "https://github.com/UPM-CS121-26B/machine-problem-trinity",
        // TODO: confirm this notebook belongs to this project
        notebook: "https://colab.research.google.com/drive/1CA9hSrp7TVZg8n2rpEYs3cQEmr1NEDxZ",
        kind: "Coursework",
        description:
          "A doctor-appointment system for the Philippine General Hospital, with patient, doctor and secretary portals, emails and calendar sync.",
        stack: ["Next.js", "TypeScript", "Supabase", "Prisma", "Resend"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/trinity.mp4", poster: "/wrapped/trinity.jpg" },
        stats: { commits: 8, contributors: 3, shipped: "May 2026" },
      },
      {
        id: "ofw-remittance",
        name: "OFW Remittance Pipeline",
        repo: "Chrispy38/ofw-remittance-pipeline-simulator-cmsc125-mp",
        url: "https://github.com/Chrispy38/ofw-remittance-pipeline-simulator-cmsc125-mp",
        kind: "Coursework",
        description:
          "A JavaFX simulator of an OFW remittance pipeline: concurrent workers, race conditions vs. mutex, atomic and queue modes, plus fraud detection.",
        stack: ["Java", "JavaFX", "Concurrency", "CMSC 125"],
        language: "Java",
        languageColor: "#b07219",
        media: { video: "/wrapped/ofw.mp4", poster: "/wrapped/ofw.jpg" },
        stats: { commits: 105, contributors: 5, shipped: "May 2026" },
      },
      {
        id: "quine-mccluskey",
        name: "Quine-McCluskey Solver",
        repo: "ftsaturay-bit/quine-mccluskey-solver",
        url: "https://github.com/ftsaturay-bit/quine-mccluskey-solver",
        kind: "Coursework",
        description:
          "Minimizes Boolean expressions with the Quine-McCluskey method and shows every step, from minterm groups to the final POS form.",
        stack: ["React", "JavaScript", "Tailwind CSS", "Framer Motion"],
        language: "JavaScript",
        languageColor: "#f1e05a",
        media: { video: "/wrapped/quine.mp4", poster: "/wrapped/quine.jpg" },
        stats: { commits: 45, contributors: 4, shipped: "Jun 2026" },
      },
      {
        id: "social-media-manager",
        name: "Social Media Manager",
        repo: "",
        url: "",
        kind: "Personal",
        description: "[One line about the social media manager: what it automates and for whom.]",
        stack: ["[Add stack]"],
        language: "[Language]",
        languageColor: "#8b949e",
        media: null,
        stats: null,
      },
      {
        id: "opm",
        name: "OPM",
        repo: "",
        url: "",
        kind: "Personal",
        description: "[Placeholder] Details coming soon.",
        stack: ["[Add stack]"],
        language: "[Language]",
        languageColor: "#8b949e",
        media: null,
        stats: null,
      },
    ],
  },

  /* ---------- Tech stack + expertise ---------- */
  stack: {
    title: "Tools & technologies I build with",
    subtitle: "What I reach for, grouped by where it fits.",
    groups: [
      { name: "Languages", items: ["Python", "TypeScript", "JavaScript"] },
      { name: "Frontend", items: ["Next.js", "React", "Tailwind CSS"] },
      { name: "Backend & data", items: ["Supabase", "REST APIs", "Data pipelines"] },
      { name: "AI", items: ["AI backend microservices", "[Add AI/ML tools]"] },
      { name: "Tools", items: ["Git & GitHub", "[Add tools]"] },
    ],
  },
  expertise: {
    title: "How I bring ideas to life",
    subtitle: "The three kinds of work I do most.",
    items: [
      {
        id: "ai-backend",
        title: "AI Backend Engineering",
        tags: ["Python", "Microservices", "Data pipelines"],
        description:
          "Building AI backend microservices and data pipelines for automated search ranking and analytics, with solid database models and API integrations.",
        deliverables: ["AI microservices", "Data pipelines", "Database models", "API integrations"],
        proof: { label: "Flyrank internship", href: "#experiences" },
      },
      {
        id: "full-stack",
        title: "Full-Stack Web",
        tags: ["Next.js", "TypeScript", "Supabase"],
        description:
          "Leading and shipping web apps end to end with Next.js, TypeScript, Tailwind and Supabase, for research, education and healthcare.",
        deliverables: ["Next.js apps", "Supabase backends", "Hackathon MVPs", "Production deploys"],
        proof: { label: "SaLiksi", href: "#projects" },
      },
      {
        id: "management",
        title: "Project & Tech Management",
        tags: ["Planning", "Events", "Team coordination"],
        description:
          "Running technical programs from plan to delivery and coordinating teams, including tech events with 50+ participants.",
        deliverables: ["Program delivery", "Event organizing", "Hosting talks", "Team coordination"],
        proof: { label: "GDG UP Manila", href: "#experiences" },
      },
    ],
  },

  /* ---------- Experience & education headings ---------- */
  experience: {
    title: "Experience",
    subtitle: "Where I've worked, and what I built there.",
  },
  education: {
    title: "Education",
    subtitle: "Where I've studied.",
  },

  /* ---------- Achievements ---------- */
  achievements: {
    title: "Achievements",
    subtitle: "Hackathons, competitions and pitches, newest first.",
    // tier: champion | finalist | podium | invited | participant (drives badge color)
    items: [
      { event: "AppCon 2026: Virtual AI Matsuri", result: "Champion", tier: "champion", date: "September 2026", project: "Kith", detail: "Awarded 1st place among 10 teams for developing Kith, an AI parenting app, with a randomly assigned team of five.", image: "/achievements/appcon-2026.webp", pos: "50% 18%" },
      { event: "Innolympics 2026", result: "Top 3 · Health", tier: "podium", date: "April 2026", project: "GabAI", detail: "Competed against 20+ teams by developing GabAI, an AI-powered PWA that supports Filipino patients end to end, from facility discovery to post-visit recall and recovery follow-ups.", image: "", pos: "50% 50%" },
      { event: "HackFest 2026: AXIS", result: "Champion", tier: "champion", date: "March 2026", project: "SaLiksi", detail: "Secured 1st place out of 18 teams by building SaLiksi, an AI-powered academic research platform for Filipino scholars.", image: "/achievements/hackfest-2026.webp", pos: "50% 60%" },
      { event: "Techathlon 2026: Ideathon", result: "Champion", tier: "champion", date: "March 2026", project: "KalasagPetro", detail: "Clinched 1st place by proposing KalasagPetro, a fuel price prediction system built on time-series regression.", image: "/achievements/techathlon-ideathon.webp", pos: "50% 40%" },
      { event: "Techathlon 2026: Hackathon", result: "Top 5 Finalist", tier: "finalist", date: "March 2026", project: "AralKada", detail: "Advanced to the finals by developing AralKada, an AI-driven platform designed to help Filipino students prepare for their transition to higher education.", image: "/achievements/techathlon-hackathon.webp", pos: "50% 48%" },
      { event: "Philippine Junior Data Science Challenge 2025", result: "Participant", tier: "participant", date: "November 2025", project: "[Project name]", detail: "Metro Manila evacuation support: hazard-aware routing with Valhalla, flood and storm-surge overlays on geospatial layers, scenario modes (auto through super typhoon), deterministic safety scoring, evacuation center discovery, weather snapshots, and an SOS flow. Expo client with a Flask API and Supabase/PostGIS.", image: "/achievements/pjdsc-2025.webp", pos: "50% 30%" },
      { event: "Spark-A-Change Pitching Competition", result: "Participant", tier: "participant", date: "July 2025", project: "CrediFi", detail: "Proposed CrediFi, an alternative credit scoring platform for unbanked Filipino MSME owners, using XGBoost and K-Means clustering on e-wallet, e-commerce and employment data to generate a 0–100 credit score.", image: "/achievements/spark-a-change.webp", pos: "50% 30%" },
      { event: "iThink Hackathon", result: "Invited to International Level", tier: "invited", date: "June 2025", project: "CertiFI", detail: "Earned an international-level invitation (WCHL 2025) by developing CertiFI, a blockchain-based document verification platform built on ICP with Motoko smart contracts and SHA-256 hashing.", image: "/achievements/ithink-wchl.webp", pos: "50% 0%" },
    ],
  },

  /* ---------- Connect ---------- */
  connect: {
    title: "Let's build something together.",
    body: "[Placeholder] What you're open to: internships, collabs, hackathon teams. Email is the fastest way to reach me.",
    availability: "[Open to internships & projects]",
  },
} as const;

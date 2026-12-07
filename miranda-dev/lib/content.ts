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
  // stats: real numbers from each repo's git history (Dec 2026). features: shown on the card back.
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
        description: "An AI research platform for Filipino scholars: local sources, citations and thesis-defense practice.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Groq · LLaMA 3.3", "TipTap", "Leaflet"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/saliksi.mp4", poster: "/wrapped/saliksi.jpg" },
        stats: { commits: 6, contributors: 1, shipped: "Mar 2026" },
        features: ["Searches credible Philippine research", "Credibility scores and citations", "AI writer for papers", "Thesis Defenders: mock defense practice"],
      },
      {
        id: "gabai",
        name: "GabAI",
        repo: "dandadanielll/InnOlympics",
        url: "https://github.com/dandadanielll/InnOlympics",
        kind: "Hackathon",
        description: "A health PWA guiding Filipino patients from symptom triage to recovery. Built for InnOlympics 2026.",
        stack: ["Next.js", "TypeScript", "Gemini AI", "Firebase", "Zustand", "PWA"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/gabai.mp4", poster: "/wrapped/gabai.jpg" },
        stats: { commits: 43, contributors: 5, shipped: "Apr 2026" },
        features: ["Matches symptoms to the right clinic", "Explains the doctor's advice plainly", "Medicine and follow-up reminders", "Patient rights and visit history"],
      },
      {
        id: "kith",
        name: "Kith.ai",
        repo: "tayzonhannah/appcon2026-team-06-kith",
        url: "https://github.com/tayzonhannah/appcon2026-team-06-kith",
        kind: "Hackathon",
        description: "Kids earn screen time by finishing parent-set challenges, guided by an AI coach. AppCon 2026 champion.",
        stack: ["Next.js", "React 19", "TypeScript", "Tailwind CSS", "Groq", "RAG"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/kith.mp4", poster: "/wrapped/kith.jpg" },
        stats: { commits: 29, contributors: 3, shipped: "Sep 2026" },
        features: ["Parents assign actions and challenges", "Kids earn screen time from missions", "AI parenting coach grounded in 5 frameworks", "Kid Compass: a guided emotion check-in"],
      },
      {
        id: "tiktok-streak-saver",
        name: "TikTok Streak Saver",
        repo: "JuliusNoelMiranda18/TIKTOK-STREAK-SAVER",
        url: "https://github.com/JuliusNoelMiranda18/TIKTOK-STREAK-SAVER",
        kind: "Personal",
        description: "A Telegram bot that keeps TikTok streaks alive with fresh daily videos and reminders until you share.",
        stack: ["Python", "python-telegram-bot", "yt-dlp", "curl_cffi", "launchd"],
        language: "Python",
        languageColor: "#3572A5",
        media: { video: "/wrapped/tiktok.mp4", poster: "/wrapped/tiktok.jpg" },
        stats: { commits: 23, contributors: 1, shipped: "Nov 2026" },
        features: ["Daily picks from each friend's creators", "Playable videos in each friend's topic", "Reminders until shared, before midnight", "Runs as a Mac background service"],
      },
      {
        id: "opm",
        name: "OPM Breakout Tracker",
        repo: "JuliusNoelMiranda18/OPM-TRACKER",
        url: "https://github.com/JuliusNoelMiranda18/OPM-TRACKER",
        kind: "In progress",
        description: "A data pipeline that spots breakout OPM songs from the Spotify PH chart and YouTube stats.",
        stack: ["Python", "pandas", "Supabase Postgres", "Groq", "Looker Studio"],
        language: "Python",
        languageColor: "#3572A5",
        media: null,
        stats: { commits: 3, contributors: 1, shipped: "Dec 2026" },
        features: ["Reads the daily PH Spotify chart", "YouTube stats for each OPM track", "Planned: weekly Discord alerts and an AI recap"],
      },
      {
        id: "konteksto",
        name: "KonTeksto",
        repo: "dandadanielll/hackercup",
        url: "https://github.com/dandadanielll/hackercup",
        kind: "Hackathon",
        description: "Localizes lesson plans for Philippine classrooms: mother-tongue translation, checked against MATATAG.",
        stack: ["Next.js", "TypeScript", "Groq", "Supabase", "Zod"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/konteksto.mp4", poster: "/wrapped/konteksto.jpg" },
        stats: { commits: 23, contributors: 3, shipped: "Jul 2026" },
        features: ["Swaps foreign examples for local ones", "Translates into mother tongues", "Checks against MATATAG competencies", "Exports the contextualized plan"],
      },
      {
        id: "aralkada",
        name: "AralKada",
        repo: "JuliusNoelMiranda18/AralKada",
        url: "https://github.com/JuliusNoelMiranda18/AralKada",
        kind: "Personal",
        description: "An AI study companion for Filipino senior high students: mock exams, smart notes, a college tracker.",
        stack: ["Next.js", "TypeScript", "Tailwind CSS", "Groq", "TipTap", "Leaflet"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/aralkada.mp4", poster: "/wrapped/aralkada.jpg" },
        stats: { commits: 3, contributors: 1, shipped: "Mar 2026" },
        features: ["Entrance-exam mock tests", "AI study tools and smart notes", "Scholarship and college tracker", "Dialect learning and commute plans"],
      },
      {
        id: "medbook",
        name: "MedBook",
        repo: "UPM-CS121-26B/machine-problem-trinity",
        url: "https://github.com/UPM-CS121-26B/machine-problem-trinity",
        kind: "Coursework",
        description: "A PGH doctor-appointment system with patient, doctor and secretary portals and calendar sync.",
        stack: ["Next.js", "TypeScript", "Supabase", "Prisma", "Resend"],
        language: "TypeScript",
        languageColor: "#3178c6",
        media: { video: "/wrapped/trinity.mp4", poster: "/wrapped/trinity.jpg" },
        stats: { commits: 8, contributors: 3, shipped: "May 2026" },
        features: ["Booking, rescheduling and filters", "Doctor and secretary dashboards", "Email notifications and calendar sync"],
      },
      {
        id: "ofw-remittance",
        name: "OFW Remittance Pipeline",
        repo: "Chrispy38/ofw-remittance-pipeline-simulator-cmsc125-mp",
        url: "https://github.com/Chrispy38/ofw-remittance-pipeline-simulator-cmsc125-mp",
        kind: "Coursework",
        description: "A JavaFX simulator of OFW remittances: concurrent workers, race conditions vs. mutex, fraud detection.",
        stack: ["Java", "JavaFX", "Concurrency", "CMSC 125"],
        language: "Java",
        languageColor: "#b07219",
        media: { video: "/wrapped/ofw.mp4", poster: "/wrapped/ofw.jpg" },
        stats: { commits: 105, contributors: 5, shipped: "May 2026" },
        features: ["Race vs. mutex, atomic and queue modes", "Statistical fraud detection", "Pasko rush and flood-scam scenarios"],
      },
      {
        id: "quine-mccluskey",
        name: "Quine-McCluskey Solver",
        repo: "ftsaturay-bit/quine-mccluskey-solver",
        url: "https://github.com/ftsaturay-bit/quine-mccluskey-solver",
        kind: "Coursework",
        description: "Minimizes Boolean expressions with Quine-McCluskey, showing every step to the final POS form.",
        stack: ["React", "JavaScript", "Tailwind CSS", "Framer Motion"],
        language: "JavaScript",
        languageColor: "#f1e05a",
        media: { video: "/wrapped/quine.mp4", poster: "/wrapped/quine.jpg" },
        stats: { commits: 45, contributors: 4, shipped: "Jun 2026" },
        features: ["Groups minterms step by step", "Prime implicant table, essential PIs", "Final POS expression and K-map"],
      },
      {
        id: "greedy-algorithms",
        name: "Greedy Algorithms Lab",
        repo: "Google Colab notebook",
        url: "https://colab.research.google.com/drive/1CA9hSrp7TVZg8n2rpEYs3cQEmr1NEDxZ",
        kind: "Coursework",
        description: "A CMSC 123 notebook exploring nine greedy algorithms in Python, each explained, coded and visualized.",
        stack: ["Python", "matplotlib", "Google Colab", "CMSC 123"],
        language: "Python",
        languageColor: "#3572A5",
        media: { video: "/wrapped/greedy.mp4", poster: "/wrapped/greedy.jpg" },
        stats: null,
        features: ["Activity selection to Dijkstra's shortest path", "Kruskal and Prim spanning trees", "Huffman coding and fractional knapsack", "A matplotlib chart for each run"],
      },
      {
        id: "social-media-manager",
        name: "Social Media Manager",
        repo: "JuliusNoelMiranda18/SOCIALMEDIAMANAGER",
        url: "https://github.com/JuliusNoelMiranda18/SOCIALMEDIAMANAGER",
        kind: "Personal",
        description: "Turns one blog post into Instagram and X posts and publishes them on schedule, never twice.",
        stack: ["Python", "FastAPI", "PostgreSQL", "React", "TypeScript", "Docker"],
        language: "Python",
        languageColor: "#3572A5",
        media: null,
        stats: { commits: 10, contributors: 1, shipped: "Nov 2026" },
        features: ["One post becomes Instagram and X posts", "Idempotent publishing with retries", "Durable scheduler and signed status webhook", "Gemini captions with a template fallback"],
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
      { event: "AppCon 2026: Virtual AI Matsuri", result: "Champion", tier: "champion", date: "September 2026", project: "Kith", detail: "1st of 10 teams. Kith, an AI parenting app.", size: "a", image: "/achievements/appcon-2026.webp", pos: "50% 23%" },
      { event: "Innolympics 2026", result: "Top 3 · Health", tier: "podium", date: "April 2026", project: "GabAI", detail: "Top 3 of 20+ teams. GabAI, an AI health PWA.", size: "d", image: "", pos: "50% 50%" },
      { event: "HackFest 2026: AXIS", result: "Champion", tier: "champion", date: "March 2026", project: "SaLiksi", detail: "1st of 18 teams. SaLiksi, AI research for Filipino scholars.", size: "b", image: "/achievements/hackfest-2026.webp", pos: "50% 58%" },
      { event: "Techathlon 2026: Ideathon", result: "Champion", tier: "champion", date: "March 2026", project: "KalasagPetro", detail: "1st place. KalasagPetro predicts fuel prices.", size: "c", image: "/achievements/techathlon-ideathon.webp", pos: "50% 40%" },
      { event: "Techathlon 2026: Hackathon", result: "Top 5 Finalist", tier: "finalist", date: "March 2026", project: "AralKada", detail: "Finals with AralKada, AI college prep.", size: "e", image: "/achievements/techathlon-hackathon.webp", pos: "50% 53%" },
      { event: "PJDSC 2025", result: "Participant", tier: "participant", date: "November 2025", project: "[Project name]", detail: "Hazard-aware evacuation routing for Metro Manila.", size: "f", image: "/achievements/pjdsc-2025.webp", pos: "50% 30%" },
      { event: "Spark-A-Change Pitch", result: "Participant", tier: "participant", date: "July 2025", project: "CrediFi", detail: "CrediFi, credit scoring for unbanked MSMEs.", size: "g", image: "/achievements/spark-a-change.webp", pos: "50% 30%" },
      { event: "iThink Hackathon", result: "Intl. Invited", tier: "invited", date: "June 2025", project: "CertiFI", detail: "CertiFI, blockchain document verification on ICP.", size: "h", image: "/achievements/ithink-wchl.webp", pos: "50% 0%" },
    ],
  },

  /* ---------- Connect ---------- */
  connect: {
    title: "Let's build something together.",
    body: "[Placeholder] What you're open to: internships, collabs, hackathon teams. Email is the fastest way to reach me.",
    availability: "[Open to internships & projects]",
  },
} as const;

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

  /* ---------- Projects ("Featured works") ---------- */
  projects: {
    title: "Projects",
    subtitle: "Things I've built, from hackathon apps to coursework.",
    filters: ["All", "AI", "Web", "Coursework"] as const,
    items: [
      {
        id: "saleksi",
        name: "SaLeksi",
        url: "https://github.com/JuliusNoelMiranda18/SaLeksi",
        category: ["AI", "Web"],
        year: "[Year]",
        role: "[Your role]",
        description:
          "An AI-powered research platform for Filipino scholars: source discovery, citation generation, AI-assisted writing and thesis defense practice, built on Philippine academic databases.",
        language: "TypeScript",
        languageColor: "#3178c6",
        topics: ["ai", "research", "[add-topic]"],
      },
      {
        id: "aralkada",
        name: "AralKada",
        url: "https://github.com/JuliusNoelMiranda18/AralKada",
        category: ["Web"],
        year: "[Year]",
        role: "[Your role]",
        description:
          "A collaborative study room app for peer-to-peer learning and student productivity.",
        language: "JavaScript",
        languageColor: "#f1e05a",
        topics: ["education", "realtime", "[add-topic]"],
      },
      {
        id: "sipsip",
        name: "SIPSIP",
        url: "https://github.com/JuliusNoelMiranda18/SIPSIP",
        category: ["Web"],
        year: "[Year]",
        role: "[Your role]",
        description:
          "A directory and storefront for beverage shops: browse and order smoothies, cold brews, milk teas and more.",
        language: "TypeScript",
        languageColor: "#3178c6",
        topics: ["e-commerce", "[add-topic]"],
      },
      {
        id: "dsa-mini-exercises",
        name: "Data-Structure-and-Algorithm-Mini-Exercises-",
        url: "https://github.com/JuliusNoelMiranda18/Data-Structure-and-Algorithm-Mini-Exercises-",
        category: ["Coursework"],
        year: "[Year]",
        role: "Solo",
        description:
          "Lab exercises for CS123 (Data Structures): hands-on implementations of arrays, queues, linked lists, trees and graphs.",
        language: "Python",
        languageColor: "#3572A5",
        topics: ["data-structures", "cs123"],
      },
      {
        id: "lab7",
        name: "lab7",
        url: "https://github.com/JuliusNoelMiranda18/lab7",
        category: ["Coursework"],
        year: "[Year]",
        role: "Solo",
        description: "Algorithm implementations and data structure lab coursework.",
        language: "TypeScript",
        languageColor: "#3178c6",
        topics: ["algorithms"],
      },
      {
        id: "profile",
        name: "JuliusNoelMiranda18",
        url: "https://github.com/JuliusNoelMiranda18/JuliusNoelMiranda18",
        category: ["Coursework"],
        year: "[Year]",
        role: "Solo",
        description: "Config files and the profile README for my GitHub account.",
        language: "Markdown",
        languageColor: "#083fa1",
        topics: ["profile"],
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
        proof: { label: "SaLeksi", href: "#projects" },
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
    title: "Events & milestones",
    subtitle: "Moments from the last few years, newest first.",
    // GitHub-style activity feed, grouped by year
    activity: [
      {
        year: "2026",
        entries: [
          { kind: "work", title: "Joined Flyrank as an AI Backend Engineer intern", detail: "June – July 2026", },
          { kind: "event", title: "Hosted Info Session 2026: Beyond the Terminal", detail: "GDG UP Manila · two-hour thesis-sharing event · 50+ participants" },
          { kind: "event", title: "Co-organized Unlocking the Black Box: From Theory to Industry Practice", detail: "GDG UP Manila · 50+ participants" },
          { kind: "work", title: "Became Project Lead & Full Stack at The Horsemen", detail: "May 2026 – present · 5+ web apps led" },
          { kind: "award", title: "[Hackathon name] — [Finalist / Winner]", detail: "[Month 2026] · [One line about the project]" },
        ],
      },
      {
        year: "2025",
        entries: [
          { kind: "work", title: "Joined GDG UP Manila as Junior Project Manager", detail: "August 2025" },
          { kind: "award", title: "[Hackathon name] — [Finalist / Winner]", detail: "[Month 2025] · [One line about the project]" },
        ],
      },
      {
        year: "2024",
        entries: [
          { kind: "award", title: "University Scholar, UP Manila", detail: "AY 2024–2026 · GWA 1.2007" },
          { kind: "award", title: "Class Valedictorian, With Highest Honors", detail: "Las Piñas National High School · SHS STEM" },
          { kind: "education", title: "Started BS Computer Science at UP Manila", detail: "2024" },
        ],
      },
    ],
    // Credentials grid — all placeholders
    credentials: {
      title: "Credentials",
      subtitle: "Certificates and badges I've earned.",
      items: [
        { title: "[Certificate name]", issuer: "[Issuer]", date: "[Month Year]", href: "" },
        { title: "[Certificate name]", issuer: "[Issuer]", date: "[Month Year]", href: "" },
        { title: "[Certificate name]", issuer: "[Issuer]", date: "[Month Year]", href: "" },
      ],
    },
    // Testimonials, shown as GitHub-style comments — all placeholders
    testimonials: {
      title: "What teammates say",
      subtitle: "Kind words from people I've built with.",
      items: [
        { name: "[Teammate name]", role: "[Role · Team]", quote: "[A short quote about working with you.]" },
        { name: "[Mentor or lead]", role: "[Role · Organization]", quote: "[A short quote about working with you.]" },
      ],
    },
  },

  /* ---------- Connect ---------- */
  connect: {
    title: "Let's build something together.",
    body: "[Placeholder] What you're open to: internships, collabs, hackathon teams. Email is the fastest way to reach me.",
    availability: "[Open to internships & projects]",
  },
} as const;

export const siteUrl = "https://emi-portfolio.vercel.app";

export const profile = {
  name: "Emiliano Agüero",
  jobTitle: "Senior Full Stack Engineer",
  headline: "Senior Full Stack Engineer: Angular + .NET systems from code to production",
  eyebrow: "Angular · .NET · Fintech",
  // Public contact email. While it's empty, the site hides every email link.
  email: "emiaguero1997@gmail.com",
  linkedin: "https://www.linkedin.com/in/aguero-emiliano",
  cv: "/EA-CV-HV.pdf",
  description:
    "Full stack engineer with 5+ years of experience, most of it in Angular: online banking modules used by thousands of users, and complete Angular and .NET systems in production.",
  about: [
    "I'm a full stack engineer with 5+ years of experience, most of it in Angular. At Moby Digital I built the Investment, Credit Card, Recharges and Transfers modules of ICBC Online Banking, used by thousands of users in Argentina.",
    "Now I build complete systems. My latest is an Angular and .NET Core app that replaced an agro-export company's paper weigh tickets. I was the sole developer, from the first screen to the Docker and CI/CD setup that deploys every push.",
    "I'm the one teams come to when a complex Reactive Form or a microservice data flow breaks. I analyze the options, pick the most efficient one and fix it.",
  ],
};

export const experience = [
  {
    company: "Agro-export company (contract)",
    role: "Full Stack Engineer",
    dates: "Oct 2026 - Present",
    bullets: [
      "Built an Angular 17+ (signals, standalone components) and .NET Core management system that replaced paper- and photo-based weigh-ticket tracking; the company now runs its controls and calculations in the app.",
      "Deployed the system to production on a Linux VM with Docker and CI/CD pipelines and runners, automating a deploy on every push to master.",
      "Delivered the system as the sole developer, with a first production deploy within days to validate the pipelines and Docker images, using Cursor and Claude for AI-assisted development under project rules I defined.",
    ],
  },
  {
    company: "Moby Digital",
    role: "Frontend Developer (ICBC Mobile App Project)",
    dates: "May 2023 - Sep 2026",
    bullets: [
      "Built the Investment, Credit Card, Recharges and Transfers modules of ICBC Online Banking in Angular, used by thousands of users in Argentina.",
      "Cut load times in payment and account-selection flows by replacing cascading API calls with parallel RxJS requests, which also fixed race conditions.",
      "Built custom Reactive Forms with dynamic validators and real-time state sync, preventing UI errors on initial load.",
    ],
  },
  {
    company: "Folcode",
    role: "Full Stack Developer",
    dates: "Jul 2021 - May 2023",
    bullets: [
      "Built and extended Node.js API endpoints and redesigned the relational database schemas behind them, so the system could support the client's real requirements that the previous database design blocked.",
      "Built an Angular frontend from scratch and owned its full lifecycle (environments, project structure, DevOps test and production setup), taking it to production with problem-free deploys.",
      "Built the Angular UI and client-side logic for provincial government platforms (Tax Incentives program, Elegí Bien, Capacitur), all running in production.",
      "Built 6 reusable Angular components across 2 projects, removing 100+ lines of code, and 13 fully responsive screens with CSS Grid and media queries.",
    ],
  },
];

interface Project {
  name: string;
  description: string;
  tags: string[];
  demo?: string;
}

export const projects: Project[] = [
  {
    name: "Agro-export management system",
    description:
      "Replaced paper- and photo-based weigh-ticket tracking. The company now runs its controls and calculations in the app. Built and deployed as the sole developer.",
    tags: ["Angular", ".NET Core", "Docker", "CI/CD", "Linux"],
  },
  {
    name: "ICBC Online Banking modules",
    description:
      "Investment, Credit Card, Recharges and Transfers modules, built at Moby Digital. Parallel RxJS requests replaced cascading API calls, which cut load times in payment flows and fixed race conditions.",
    tags: ["Angular", "RxJS", "Reactive Forms", "Cypress"],
  },
  {
    name: "Elegí Bien",
    description:
      "Provincial government platform for San Juan, Argentina. I built Angular UI and client-side logic as part of the Folcode team.",
    tags: ["Angular", "TypeScript", "REST APIs"],
    demo: "https://elegibiencompramejor.gob.ar",
  },
  {
    name: "Capacitur",
    description:
      "Provincial government platform for San Juan, Argentina. I built Angular UI and client-side logic as part of the Folcode team.",
    tags: ["Angular", "TypeScript", "REST APIs"],
    demo: "https://capacitur.sanjuan.tur.ar",
  },
];

export const skills = [
  { group: "Languages & core", items: "TypeScript, JavaScript (ES6+), HTML5, CSS3, Sass/SCSS" },
  { group: "Frameworks & libs", items: "Angular (17+, signals, standalone components), React, Next.js, RxJS, Reactive Forms" },
  { group: "Backend", items: "Node.js, .NET Core" },
  { group: "Databases", items: "SQLite, relational database design" },
  { group: "DevOps", items: "Docker, CI/CD pipelines and runners, Jenkins, Linux (VM over SSH)" },
  { group: "Tools", items: "Git, GitHub, GitLab, Bitbucket, Jira, Postman" },
  { group: "Architecture & quality", items: "REST APIs, Axios, state management, Agile (Scrum/Kanban), Cypress, Karma/Jasmine, code reviews" },
  { group: "UI", items: "Responsive design, accessibility (ARIA, screen readers), Material UI, Bootstrap" },
  { group: "AI tooling", items: "Cursor, Claude" },
];

export const education = {
  title: "Coursework in Computer Science",
  school: "National University of San Juan",
  place: "San Juan, Argentina",
  dates: "2016 - 2022",
};

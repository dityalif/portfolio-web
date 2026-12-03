// Single source of truth for the site's content.
// Edit this file to update text; components only handle layout.
// Style: one line per item, start with a verb, keep a number when there is one.

export const profile = {
  name: "Muhammad Raditya Alif Nugroho",
  shortName: "Ditya",
  displayName: "Raditya Alif",
  role: "IT Business Analyst",
  roleAccent: "with an engineer’s toolkit.",
  tagline: "I help teams decide what to build, then make sure it ships right.",
  intro: "I turn stakeholder needs into clear requirements, and data into decisions.",
  current: {
    role: "IT Business Analyst Intern",
    org: "Adaro Mining Technologies",
  },
  email: "dityalif@gmail.com",
  linkedin: "https://www.linkedin.com/in/radityalif",
  github: "https://github.com/dityalif",
  cv: "/cv/CV-Muhammad-Raditya-Alif.pdf",
};

// Headline numbers for the accent band under the hero.
export const proof = [
  { value: "81", label: "members led at AUAV UI" },
  { value: "100+", label: "students mentored in lab courses" },
  { value: "1st", label: "place, FIRA Indonesia Open 2025" },
];

export const experiences = [
  {
    role: "IT Business Analyst Intern",
    org: "Adaro Mining Technologies",
    period: "Sep 2026 – Present",
    current: true,
    point: "Gathering requirements and mapping processes into system specs.",
    tags: ["Requirements", "Process Mapping", "Stakeholders"],
  },
  {
    role: "Research Assistant",
    org: "RT Lab, NTUST (Taiwan)",
    period: "Jul 2026 – Aug 2026",
    point: "Built a Python visualizer for 5G TRP/PRS positioning configs.",
    tags: ["Python", "Data Visualization", "5G Positioning"],
  },
  {
    role: "Software Engineer Intern",
    org: "DELOS",
    period: "Jan 2026 – Jul 2026",
    point: "Turned PRDs into dev tasks; fixed data discrepancies with SQL.",
    tags: ["SQL", "PRD", "Product Delivery"],
  },
  {
    role: "Network Laboratory Assistant",
    org: "Netlab DTE FTUI",
    period: "Jul 2025 – Present",
    current: true,
    point: "Mentored 100+ students across Networks, OS, and Database labs.",
    tags: ["Teaching", "Networking", "PostgreSQL"],
  },
  {
    role: "Vice President",
    org: "AUAV UI",
    period: "Nov 2024 – Nov 2025",
    point: "Led 81 members to 1st at FIRA Indonesia Open and the KRTI 2025 finals.",
    tags: ["Leadership", "Strategic Planning", "Robotics"],
  },
];

// summary: one line, max ~12 words.
// facts: short label/value pairs shown beside the summary. Add an
// { label: "Outcome", value: "..." } fact once you have a result to show.
export const projects = [
  {
    title: "Doctor Stroke",
    summary: "Rehab platform for post-stroke patients.",
    facts: [
      { label: "Role", value: "Project coordination, system design" },
      { label: "Built", value: "UML architecture, DB schema, weekly 3P syncs" },
    ],
    tags: ["System Design", "UML", "Project Management"],
  },
  {
    title: "Maling Pusing",
    summary: "2D stealth game with login and leaderboards.",
    facts: [
      { label: "Role", value: "Game architecture, backend integration" },
      { label: "Built", value: "Enemy logic, Unity ↔ Spring Boot over REST" },
    ],
    tags: ["Unity", "C#", "Spring Boot", "REST API"],
  },
  {
    title: "TRP/PRS Visualizer",
    summary: "Maps 5G positioning setups across urban, rural, and office scenarios.",
    facts: [
      { label: "Role", value: "Research assistant, RT Lab NTUST" },
      { label: "Built", value: "2D visualizer on Network Function datasets" },
    ],
    tags: ["Python", "Data Viz", "Networking"],
  },
  {
    title: "This Portfolio",
    summary: "The site you’re on.",
    facts: [
      { label: "Role", value: "Design and build" },
      { label: "Built", value: "Swiss grid, light/dark tokens, 5 hand-rolled animations" },
    ],
    tags: ["React", "Tailwind", "Design Systems"],
    link: "https://github.com/dityalif/portfolio-web",
  },
];

export const education = {
  degree: "B.Eng. Computer Engineering",
  school: "Universitas Indonesia",
  period: "2023 – Present",
  gpa: "3.53 / 4.00",
  focus: "Software & Networking",
};

export const certifications = [
  {
    title: "Google Project Management",
    issuer: "Google",
    summary: "Agile, Scrum, and end-to-end project planning.",
  },
];

export const achievements = [
  { title: "1st Place", event: "FIRA Indonesia Open 2025", detail: "As Vice President of AUAV UI" },
  { title: "Finalist", event: "KRTI 2025", detail: "National flying-robot contest" },
];

export const skills = [
  {
    group: "Business & Analysis",
    items: ["Requirements Gathering", "Process Mapping", "PRD Translation", "Descriptive Analysis", "Reporting", "Excel"],
  },
  {
    group: "Data",
    items: ["SQL", "PostgreSQL", "Neo4j", "Data Cleaning", "Database Design"],
  },
  {
    group: "Engineering & Tools",
    items: ["Python", "Java", "Spring Boot", "Docker", "Linux", "Git", "API Integration"],
  },
  {
    group: "Leadership",
    items: ["Strategic Planning", "Team Coordination", "Public Speaking", "Agile / Scrum", "Mentoring"],
  },
  {
    group: "Languages",
    items: ["English (fluent)", "Bahasa Indonesia (fluent)"],
  },
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Work", href: "#work" },
  { name: "Skills", href: "#skills" },
  { name: "Credentials", href: "#credentials" },
];

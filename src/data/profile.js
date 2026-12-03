// Single source of truth for the site's content.
// Edit this file to update text; components only handle layout.

export const profile = {
  name: "Muhammad Raditya Alif Nugroho",
  shortName: "Ditya",
  displayName: "Raditya Alif",
  role: "IT Business Analyst",
  roleAccent: "with an engineer’s toolkit.",
  tagline:
    "4th-year Computer Engineering student at Universitas Indonesia, working where data, systems, and people meet. I help teams decide what to build, and make sure it gets built right.",
  intro:
    "I sit between business and technology: turning stakeholder needs into clear requirements, data into decisions, and plans into shipped features. My background spans software engineering, databases, and networking, plus leading an 81-person robotics team.",
  current: {
    role: "IT Business Analyst Intern",
    org: "Adaro Mining Technologies",
  },
  email: "dityalif@gmail.com",
  linkedin: "https://www.linkedin.com/in/radityalif",
  github: "https://github.com/dityalif",
  cv: "/cv/CV-Muhammad-Raditya-Alif.pdf",
};

// Headline numbers for the proof strip under the hero.
export const proof = [
  { value: "81", label: "members led as Vice President of AUAV UI" },
  { value: "100+", label: "students mentored across three lab courses" },
  { value: "1st", label: "place at FIRA Indonesia Open 2025" },
];

export const experiences = [
  {
    role: "IT Business Analyst Intern",
    org: "Adaro Mining Technologies",
    period: "2026 – Present",
    current: true,
    points: [
      "Working with business users and IT teams to gather requirements, map processes, and translate needs into clear system specifications.",
    ],
    tags: ["Requirements", "Process Mapping", "Stakeholders"],
  },
  {
    role: "Research Assistant",
    org: "RT Lab, NTUST (Taiwan)",
    period: "Jul 2026 – Aug 2026",
    points: [
      "Developed a data-driven 2D visualizer to map spatial TRP/PRS configurations across use-case scenarios (urban, rural, office) using existing Network Function datasets.",
      "Documented daily technical logs and delivered weekly progress reports to mentors and supervising professors.",
    ],
    tags: ["Python", "Data Visualization", "5G Positioning"],
  },
  {
    role: "Software Engineer Intern",
    org: "DELOS",
    period: "Jan 2026 – Jul 2026",
    points: [
      "Supported the product lifecycle by translating PRDs into structured technical tasks, keeping features on time and aligned.",
      "Maintained data integrity and resolved system discrepancies with SQL, keeping data reliable for product and operational decisions.",
    ],
    tags: ["SQL", "PRD", "Product Delivery"],
  },
  {
    role: "Network Laboratory Assistant",
    org: "Netlab DTE FTUI",
    period: "Jul 2025 – Present",
    current: true,
    points: [
      "Mentored 100+ students across Computer Networks, Operating Systems, and Database Systems labs (Cisco Packet Tracer, Wireshark, Java, Linux, PostgreSQL).",
      "Revitalized lab modules and case studies to keep the curriculum aligned with current industry standards.",
    ],
    tags: ["Teaching", "Networking", "PostgreSQL"],
  },
  {
    role: "Vice President",
    org: "AUAV UI",
    period: "Nov 2024 – Nov 2025",
    points: [
      "Aligned technical and non-technical divisions (81 members) and external stakeholders (sponsors, university officials) around shared goals and timelines.",
      "Set and tracked team performance targets, driving 1st Place at FIRA Indonesia Open 2025 and a Finals spot at KRTI 2025.",
    ],
    tags: ["Leadership", "Strategic Planning", "Robotics"],
  },
];

// Each project can optionally carry case-study fields. When `problem` or
// `outcome` is set, the Work section shows Problem / My role / Outcome
// instead of `description`:
//   problem: "What was broken or missing, and for whom."
//   role:    "What you owned."
//   outcome: "What changed, ideally with a number."
export const projects = [
  {
    title: "Doctor Stroke",
    subtitle: "Post-stroke rehabilitation platform",
    description:
      "Led project scheduling and coordination across engineering and design with weekly 3P syncs (Progress, Problems, Plan). Designed the system architecture and database schema in UML to turn user requirements into a scalable solution.",
    tags: ["System Design", "UML", "Project Management"],
    glyph: "health",
  },
  {
    title: "Maling Pusing",
    subtitle: "2D stealth game",
    description:
      "Designed the game’s architecture and enemy behaviour logic with UML class diagrams, and integrated Unity (C#) with a Java Spring Boot backend over REST for authentication and leaderboards.",
    tags: ["Unity", "C#", "Spring Boot", "REST API"],
    glyph: "game",
  },
  {
    title: "TRP/PRS Visualizer",
    subtitle: "Research tool, RT Lab NTUST",
    description:
      "A 2D visualizer that maps spatial TRP/PRS positioning configurations for urban, rural, and office scenarios, built on existing Network Function datasets to make configuration trade-offs easy to see.",
    tags: ["Python", "Data Viz", "Networking"],
    glyph: "signal",
  },
  {
    title: "This Portfolio",
    subtitle: "Personal website",
    description:
      "Designed and built with React and Tailwind CSS on a Swiss-style grid, with light and dark themes from one set of tokens. Content lives in one data file so it stays easy to update.",
    tags: ["React", "Tailwind", "Design Systems"],
    glyph: "code",
    link: "https://github.com/dityalif/portfolio-web",
  },
];

export const education = {
  degree: "Bachelor of Engineering, Computer Engineering",
  school: "Universitas Indonesia",
  period: "2023 – Present",
  gpa: "3.53 / 4.00",
  focus: "Software & Networking",
};

export const certifications = [
  {
    title: "Google Project Management",
    issuer: "Google",
    points: [
      "End-to-end project management: initiation, planning, execution, and closing.",
      "Agile and Scrum: managing lifecycles, tracking milestones, and streamlining workflows.",
    ],
  },
];

export const achievements = [
  {
    title: "1st Place",
    event: "FIRA Indonesia Open 2025",
    detail: "Won with AUAV UI while serving as Vice President.",
  },
  {
    title: "Finalist",
    event: "KRTI 2025",
    detail: "Kontes Robot Terbang Indonesia, national flying-robot contest.",
  },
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
  { name: "Work", href: "#work" },
  { name: "Experience", href: "#experience" },
  { name: "Skills", href: "#skills" },
  { name: "Credentials", href: "#credentials" },
];

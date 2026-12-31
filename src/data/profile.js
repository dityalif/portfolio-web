// Single source of truth for the site's content.
// Edit this file to update text; components only handle layout.

export const profile = {
  name: "Muhammad Raditya Alif Nugroho",
  shortName: "Ditya",
  role: "IT Business Analyst",
  roleAccent: "with an engineer's toolkit.",
  graduation: { status: "Fresh graduate", asOf: "as of February 2027" },
  tagline:
    "I'm Ditya. I turn business needs into requirement documents and developer backlogs for enterprise systems, with a Computer Engineering background from Universitas Indonesia.",
  about: [
    "I'm an IT Business Analyst with hands-on experience turning business needs into requirement documents (BRD, PRD) and developer backlogs for enterprise systems at Adaro Mining Technologies.",
    "My background is in Computer Engineering at Universitas Indonesia, with software engineering work in React, TypeScript, and SQL, and a year leading an 81-member UAV team.",
  ],
  current: {
    role: "IT Business Analyst Intern",
    org: "Adaro Mining Technologies",
    since: "Sep 2026",
    summary: "Writing BRDs and PRDs, prototyping workflows, and sizing developer backlogs.",
  },
  email: "dityalif@gmail.com",
  linkedin: "https://www.linkedin.com/in/radityalif",
  github: "https://github.com/dityalif",
  cv: "/cv/CV-Muhammad-Raditya-Alif.pdf",
  coreStack: ["SQL", "React", "TypeScript", "Git", "Docker", "Linux", "Low-code", "Excel"],
};

export const stats = [
  { value: "Feb 2027", label: "fresh graduate, Computer Engineering" },
  { value: "3.53", label: "GPA out of 4.00, Universitas Indonesia" },
  { value: "81", label: "members led as Vice President of AUAV UI" },
  { value: "100+", label: "students mentored in lab courses" },
];

export const experiences = [
  {
    role: "IT Business Analyst Intern",
    org: "Adaro Mining Technologies",
    period: "Sep 2026 – Present",
    current: true,
    points: [
      "Supported requirement analysis and wrote the business requirement document (BRD) for a system that digitizes legal requests and correspondence.",
      "Prototyped its email workflow on an enterprise low-code platform, covering automatic request numbering, outbound emails, and reply tracking that updates request status.",
      "Contributed to the BRD and PRD for an IT asset rental management system, turning user needs into process flows and system requirements.",
      "Broke requirements into a developer backlog with story point and man-day estimates to size the team and timeline.",
    ],
    tags: ["BRD & PRD", "Low-code prototyping", "Backlog estimation"],
  },
  {
    role: "Research Assistant",
    org: "RT Lab, National Taiwan University of Science and Technology",
    period: "Jul 2026 – Aug 2026",
    points: [
      "Evaluated existing system architectures and designed a 2D visualizer for TRP/PRS selection backed by a Neo4j database.",
      "Documented technical logs and workflows, and delivered weekly progress reports to supervisors.",
    ],
    tags: ["System architecture", "Neo4j", "Documentation"],
  },
  {
    role: "Software Engineer Intern",
    org: "DELOS",
    period: "Jan 2026 – Jul 2026",
    points: [
      "Translated user requirements and business workflows into front-end interfaces with React and TypeScript.",
      "Supported quality testing and ran targeted SQL queries to investigate data discrepancies.",
    ],
    tags: ["React", "TypeScript", "SQL"],
  },
  {
    role: "Network Laboratory Assistant",
    org: "Netlab, Department of Electrical Engineering, Universitas Indonesia",
    period: "Jul 2025 – Dec 2026",
    points: [
      "Mentored over 100 students across Computer Networks, Operating Systems, and Database Systems labs.",
      "Updated lab modules and case studies to match current industry standards.",
    ],
    tags: ["Mentoring", "Networking", "Databases"],
  },
];

export const projects = [
  {
    title: "AUAV UI",
    subtitle: "Vice President, Nov 2024 – Nov 2025",
    description:
      "Led 81 active members of Universitas Indonesia's UAV team, coordinating technical and non-technical divisions and external stakeholders. Directed timelines and performance targets, guiding the team to 1st Place at FIRA Indonesia Open 2025 and the Finals of KRTI 2025.",
    tags: ["Leadership", "Stakeholders", "1st Place, FIRA 2025"],
    object: "drone",
  },
  {
    title: "Doctor Stroke",
    subtitle: "Post-stroke rehabilitation platform",
    description:
      "Managed project schedules and ran weekly progress syncs to resolve bottlenecks. Designed the system architecture and database schemas with UML diagrams.",
    tags: ["System Design", "UML", "Project Management"],
    object: "heart",
  },
  {
    title: "TRP/PRS Visualizer",
    subtitle: "Research tool, RT Lab NTUST",
    description:
      "A 2D visualizer for TRP/PRS selection, backed by a Neo4j database, that maps positioning configurations for urban, rural, and office scenarios.",
    tags: ["Neo4j", "Data Viz", "Networking"],
    object: "towers",
  },
  {
    title: "Maling Pusing",
    subtitle: "2D stealth game",
    description:
      "Designed the game's architecture and enemy behaviour logic with UML class diagrams, and integrated Unity (C#) with a Java Spring Boot backend over REST for authentication and leaderboards.",
    tags: ["Unity", "C#", "Spring Boot", "REST API"],
    object: "console",
  },
  {
    title: "This Portfolio",
    subtitle: "Personal website",
    description:
      "Designed and built with React, Tailwind CSS, and Framer Motion. Content lives in one data file so it stays easy to update.",
    tags: ["React", "Tailwind", "Framer Motion"],
    object: "monitor",
    link: "https://github.com/dityalif/portfolio-web",
  },
];

export const education = {
  degree: "Bachelor of Engineering in Computer Engineering",
  school: "Universitas Indonesia",
  period: "2023 – Feb 2027 (expected)",
  gpa: "3.53 / 4.00",
  thesis:
    "Development of a Kubernetes-Based Testbed for Measuring Inter-Network Function Communication Security Overhead in Free5GC: OAuth 2.0 versus Service Mesh mTLS",
};

export const certification = {
  title: "Google Project Management Certificate",
  detail: "Covers Agile and Scrum.",
};

export const skills = [
  {
    group: "Business Analysis",
    items: ["Requirement Gathering", "BRD & PRD", "User Stories", "Backlog Management", "Effort Estimation", "Workflow Documentation", "System Modeling (UML)"],
  },
  { group: "Methods", items: ["SDLC", "Agile", "Scrum"] },
  {
    group: "Technical",
    items: ["SQL (PostgreSQL)", "React", "TypeScript", "Git", "Docker", "Linux", "Low-Code Platform", "Microsoft Excel"],
  },
  {
    group: "Soft Skills",
    items: ["Leadership", "Strategic Planning", "Public Speaking", "Communication", "Team Management"],
  },
];

export const navLinks = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Education", href: "#education" },
  { name: "Skills", href: "#skills" },
];

import type { ExperienceItem } from "../types";

export const experiences: ExperienceItem[] = [
  {
    company: "Altiora Prest",
    role: "",
    period: "Aug – Dec 2026",
    description: "",
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "pgvector", "Redis", "arq", "Docker", "Microservice", "Gemini API", "pytest", "ruff", "coverage"],
    status: "current",
    projects: [
      {
        title: "Project Monitoring & Evaluation",
        role: "Backend Developer",
        description:
          "Development of an application dedicated to project monitoring and evaluation: backend design, data modelling and REST API development.",
        stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker"],
      },
      {
        title: "TALENTA — AI-Assisted Recruitment",
        role: "Full-Stack Developer",
        description:
          "Design and development of a microservices recruitment platform assisted by AI: job offer creation, automated CV analysis, justified pre-selection, interview tracking and generation of hiring documents.",
        stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Redis", "arq", "Docker", "Microservice", "Gemini API", "pytest", "ruff", "coverage"],
        site: "https://talenta.altiora-prest.com",
      },
    ],
  },
  {
    company: "ENI — École Nationale d'Informatique",
    role: "Full-Stack Developer",
    period: "Aug – Nov 2025",
    description:
      "Development of a secure messaging platform for ENI students and staff. Designed interfaces and APIs, and integrated search and data management.",
    stack: ["React", "FastAPI", "ElasticSearch", "SQLAlchemy", "PostgreSQL"],
    status: "done",
  },
  {
    company: "Douanes Toliara",
    role: "Full-Stack Developer Intern",
    period: "Sep – Dec 2024",
    description:
      "Development of an application to track visits made on goods imported at the Port of Toliara. Architecture and data design, responsive user interfaces, backend and API development, AI assistance to analyse and extract data from PDF and image files, security and user management, and real-time smart notifications.",
    stack: ["React", "Tailwind CSS", "ExpressJs", "Socket.IO", "PostgreSQL", "Sequelize"],
    status: "done",
  },
  {
    company: "Computer Store Fianarantsoa",
    role: "Full-Stack Developer Intern",
    period: "Sep – Nov 2023",
    description:
      "Development of an inventory management tool for computer hardware. Architecture design and daily stock reporting.",
    stack: ["VueJs", "Bootstrap", "ExpressJs", "MySQL", "Sequelize"],
    status: "done",
  },
  {
    company: "Natik Corporation",
    role: "Full-Stack Developer",
    period: "Dec 2022 – May 2023",
    description:
      "Design and development of a sales management tool. Feature development and interactive interface creation.",
    stack: ["Vue", "Bootstrap", "ExpressJs", "MySQL", "Sequelize"],
    status: "done",
  },
];

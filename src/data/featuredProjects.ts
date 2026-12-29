import { projects } from "./projects";
import type { ProjectItem } from "../types";

export const featuredProjects: ProjectItem[] = [
  {
    id: 12,
    title: "Talenta RH",
    description: "AI-assisted recruitment platform for job offers, CV analysis, interview tracking and hiring documents.",
    contribution: "Full-stack development",
    stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Redis", "Gemini API"],
    demo: "https://talenta.altiora-prest.com/",
    image: "/images/project/talenta-home.webp",
  },
  {
    id: 11,
    title: "ENAM Training",
    description: "AI-assisted learning platform for exam preparation, with an assistant, document library, quizzes and progress tracking.",
    contribution: "Full-stack development",
    stack: [
      "React", "TypeScript", "Vite",
      "Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Alembic",
      "pgvector", "Redis", "Celery", "MinIO", "FastEmbed",
      "PyMuPDF", "Tesseract OCR", "Docker",
    ],
    image: "/images/project/enam-training-home.webp",
  },
  ...projects.filter((project) => project.id === 10),
];

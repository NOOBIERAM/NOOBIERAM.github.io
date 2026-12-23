import type { ExperienceItem } from "../types";

export const experiences: ExperienceItem[] = [
  {
    company: "Altiora Prest",
    role: "",
    period: "Août – Déc 2026",
    description: "",
    stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "pgvector", "Redis", "arq", "Docker", "Microservice", "Gemini API", "pytest", "ruff", "coverage"],
    status: "current",
    projects: [
      {
        title: "Suivi & évaluation de projets",
        role: "Développeur Backend",
        description:
          "Développement d'une application de suivi et d'évaluation de projets : conception du backend, modélisation des données et développement des API.",
        stack: ["Python", "FastAPI", "SQLAlchemy", "PostgreSQL", "Docker"],
      },
      {
        title: "TALENTA — Recrutement assisté par IA",
        role: "Développeur FullStack",
        description:
          "Conception et développement d'une plateforme microservices de recrutement assisté par IA : création d'offres, analyse automatisée des CV, présélection justifiée, suivi des entretiens et génération des documents d'embauche.",
        stack: ["Python", "FastAPI", "PostgreSQL", "pgvector", "Redis", "arq", "Docker", "Microservice", "Gemini API", "pytest", "ruff", "coverage"],
        site: "https://talenta.altiora-prest.com",
      },
    ],
  },
  {
    company: "ENI — École Nationale d'Informatique",
    role: "Développeur FullStack",
    period: "Août – Nov 2025",
    description:
      "Développement d'une plateforme de messagerie sécurisée pour les étudiants et le personnel de l'ENI. Conception des interfaces et des API, intégration de la recherche et de la gestion des données.",
    stack: ["React", "FastAPI", "ElasticSearch", "SQLAlchemy", "PostgreSQL"],
    status: "done",
  },
  {
    company: "Douanes Toliara",
    role: "Stagiaire développeur FullStack",
    period: "Sept – Déc 2024",
    description:
      "Développement d'une application de suivi des visites effectuées sur les marchandises importées au port de Toliara. Conception de l'architecture et des données, création d'interfaces utilisateur responsives, gestion du backend et des API, intégration d'une assistance IA pour analyser et extraire des données dans des fichiers PDF et images, gestion de la sécurité et des utilisateurs, notifications intelligentes en temps réel.",
    stack: ["React", "Tailwind CSS", "ExpressJs", "Socket.IO", "PostgreSQL", "Sequelize"],
    status: "done",
  },
  {
    company: "Computer Store Fianarantsoa",
    role: "Stagiaire développeur FullStack",
    period: "Sept – Nov 2023",
    description:
      "Développement d'un outil de gestion des stocks de matériel informatique. Conception de l'architecture et réalisation de rapports journaliers des stocks.",
    stack: ["VueJs", "Bootstrap", "ExpressJs", "MySQL", "Sequelize"],
    status: "done",
  },
  {
    company: "Natik Corporation",
    role: "Développeur FullStack",
    period: "Juin 2023 - Août 2023",
    description:
      "Conception et développement d'un outil de gestion des ventes. Développement des fonctionnalités et création d'interfaces interactives.",
    stack: ["Vue", "Bootstrap", "ExpressJs", "MySQL", "Sequelize"],
    status: "done",
  },
];

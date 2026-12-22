import type { ProjectItem } from "../types";

export const projects: ProjectItem[] = [
  {
    id: 10,
    title: "Cloud Infrastructure — AWS",
    description:
      "Deployment and administration of an AWS Cloud infrastructure: Ubuntu EC2 instance, secure SSH access, Nginx hosting multiple web applications, networking (Security Groups, HTTP/HTTPS), domain names, DNS and SSL/TLS certificates.",
    contribution: "Cloud infrastructure deployment & administration",
    stack: ["AWS EC2", "Ubuntu", "Nginx", "SSH", "Security Groups", "DNS", "SSL/TLS"],
    image: "/images/project/aws.webp",
  },
  {
    id: 1,
    title: "Aquasense",
    description:
      "Embedded water-level measurement project using an ESP32 and HC-SR04 ultrasonic sensor. Readings are cleaned by a median filter to reject spikes and sent to ThingSpeak over Wi-Fi (ESP32) or GSM/GPRS (SIM800L).",
    contribution: "Embedded firmware & sensor integration",
    stack: ["Arduino", "ThingSpeak API", "ESP32", "HC-SR04", "SIM800L"],
    github: "https://github.com/NOOBIERAM/Aquasense-Pro---ESP32",
    image: "/images/project/aquasense.webp",
  },
  {
    id: 2,
    title: "Sudoku Solver",
    description:
      "Resolution and generation of 9×9 Sudoku puzzles through constraint programming (CSP): constraint propagation, backtracking and a Google OR-Tools solver.",
    contribution: "Constraint solver & interface",
    stack: ["React", "Tailwind CSS", "FastAPI", "Python", "Google OR-Tools"],
    github: "https://github.com/NOOBIERAM/Sudoku_solver",
    image: "/images/project/sudoku.webp",
  },
  {
    id: 3,
    title: "Project-IDEA",
    description: "An AI-assisted project idea generator for developers.",
    contribution: "Full-stack development",
    stack: ["React", "Tailwind CSS", "NestJS", "Prisma", "PostgreSQL", "Mistral AI"],
    demo: "https://noobieram.github.io/project-IDEA-front/",
    image: "/images/project/project_idea.webp",
  },
  {
    id: 4,
    title: "Mada TopUp",
    description: "A diamond top-up platform for Free Fire.",
    contribution: "Frontend & Supabase integration",
    stack: ["React", "Tailwind CSS", "Supabase"],
    demo: "https://noobieram.github.io/FF_TopUp/",
    github: "https://github.com/NOOBIERAM/FF_TopUp",
    image: "/images/project/ff_topup.webp",
  },
  {
    id: 6,
    title: "Kiddo Kids",
    description:
      "Educational application for children aged 5 to 8, with interactive games and tailored learning activities.",
    contribution: "Application development",
    stack: ["React", "Tailwind CSS"],
    image: "/images/project/kiddo.webp",
  },
  {
    id: 7,
    title: "Critical Path Method",
    description:
      "Automatic critical-path calculation and graphical display of the task network and its dependencies.",
    contribution: "Algorithm & visualization",
    stack: ["VueJS", "Bootstrap 5", "JavaScript", "Mermaid"],
    github: "https://github.com/NOOBIERAM/CPM-manager",
    image: "/images/project/cpm.webp",
  },
  {
    id: 8,
    title: "Co-Reservation",
    description: "A seat reservation website for a cooperative.",
    contribution: "Full-stack development",
    stack: ["VueJS", "Bootstrap 5", "Express", "Sequelize", "MySQL"],
    image: "/images/project/co-reservation.webp",
  },
  {
    id: 9,
    title: "Mon Portfolio",
    description: "This site: a personal portfolio redesigned with an editorial, Swiss-inspired interface.",
    contribution: "Design & development",
    stack: ["React", "Tailwind CSS", "TypeScript"],
    demo: "https://noobieram.github.io",
    image: "/images/project/portfolio.webp",
  },
];

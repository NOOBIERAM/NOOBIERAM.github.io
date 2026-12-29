import type { SkillCategory, SkillNode, FreeSkillGroup } from "../types";

export const skills: SkillCategory[] = [
  {
    title: "Languages",
    icon: "Code2",
    items: [
      { name: "JavaScript", logo: "https://img.icons8.com/color/48/javascript--v1.png" },
      { name: "TypeScript", logo: "https://img.icons8.com/color/48/typescript.png" },
      { name: "Python", logo: "https://img.icons8.com/color/48/python--v1.png" },
      { name: "PHP", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" },
      { name: "Java", logo: "https://img.icons8.com/color/48/java-coffee-cup-logo--v1.png" },
      { name: "Dart", logo: "https://img.icons8.com/color/48/dart.png" },
      { name: "SQL", logo: "https://img.icons8.com/color/48/sql.png" },
      { name: "Bash", logo: "https://images.icon-icons.com/2699/PNG/512/gnu_bash_official_logo_icon_169099.png" },
      { name: "HTML5", logo: "https://img.icons8.com/color/48/html-5--v1.png" },
      { name: "CSS3", logo: "https://img.icons8.com/fluency/48/css3.png" },
    ],
  },
  {
    title: "Frontend",
    icon: "Brackets",
    items: [
      { name: "React", logo: "https://img.icons8.com/color/48/react-native.png" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Vue.js", logo: "https://img.icons8.com/color/48/vue-js.png" },
      { name: "Tailwind CSS", logo: "https://img.icons8.com/color/48/tailwindcss.png" },
      { name: "Bootstrap 5", logo: "https://img.icons8.com/color/48/bootstrap.png" },
    ],
  },
  {
    title: "Backend",
    icon: "Layers3",
    items: [
      { name: "Node.js", logo: "https://img.icons8.com/color/48/nodejs.png" },
      { name: "Express", logo: "https://img.icons8.com/ios/50/express-js.png" },
      { name: "NestJS", logo: "/images/logos/nest.svg" },
      { name: "FastAPI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg" },
      { name: "Spring Boot", logo: "https://img.icons8.com/color/48/spring-logo.png" },
      { name: "Alembic", logo: "https://img.icons8.com/ios-filled/50/database--v1.png" },
      { name: "Prisma", logo: "https://img.icons8.com/ios/50/prisma-orm.png" },
      { name: "Sequelize", logo: "https://raw.githubusercontent.com/sequelize/sequelize/60b75189751e534b6853a56513df3453feb045b1/logo.svg" },
    ],
  },
  {
    title: "Mobile Development",
    icon: "Smartphone",
    items: [
      { name: "React Native", logo: "https://img.icons8.com/color/48/react-native.png" },
      { name: "Flutter", logo: "https://img.icons8.com/fluency/48/flutter.png" },
      { name: "Ionic", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg" },
    ],
  },
  {
    title: "Artificial Intelligence",
    icon: "Brain",
    items: [
      { name: "LLM" },
      { name: "RAG" },
      { name: "Prompt engineering" },
      { name: "AI agents" },
    ],
  },
  {
    title: "Databases",
    icon: "Database",
    items: [
      { name: "PostgreSQL", logo: "https://img.icons8.com/color/48/postgreesql.png" },
      { name: "MySQL", logo: "https://img.icons8.com/color/48/mysql-logo.png" },
      { name: "SQLite", logo: "https://img.icons8.com/color/48/sqlite.png" },
      { name: "Redis", logo: "https://img.icons8.com/color/48/redis--v1.png" },
      { name: "MongoDB", logo: "https://img.icons8.com/color/48/mongodb.png" },
      { name: "Supabase", logo: "/images/logos/supabase.webp" },
    ],
  },
  {
    title: "DevOps, Infrastructure & Quality",
    icon: "Settings2",
    items: [
      { name: "Git", logo: "https://img.icons8.com/color/48/git.png" },
      { name: "GitHub", logo: "https://img.icons8.com/glyph-neue/64/github.png" },
      { name: "GitLab", logo: "https://img.icons8.com/color/48/gitlab.png" },
      { name: "Docker", logo: "https://img.icons8.com/color/48/docker.png" },
      { name: "Nginx", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" },
      { name: "CI/CD", logo: "https://img.icons8.com/color/48/deployment.png" },
      { name: "GitHub Actions", logo: "https://img.icons8.com/color/48/github--v1.png" },
      { name: "GitLab CI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg" },
      { name: "Gitleaks" },
      { name: "Unit testing" },
      { name: "Jest", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" },
      { name: "Vitest", logo: "https://vitest.dev/logo.svg" },
      { name: "pytest", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg" },
    ],
  },
  {
    title: "Collaboration & Automation",
    icon: "Workflow",
    items: [
      { name: "Jira", logo: "/images/logos/jira.webp" },
      { name: "Trello", logo: "https://img.icons8.com/color/48/trello.png" },
      { name: "Miro", logo: "https://img.icons8.com/color/48/miro--v1.png" },
      { name: "Microsoft Teams", logo: "https://img.icons8.com/color/48/microsoft-teams.png" },
      { name: "n8n", logo: "https://cdn.simpleicons.org/n8n" },
    ],
  },
  {
    title: "Modelling & Methodology",
    icon: "Workflow",
    items: [
      { name: "UML" },
      { name: "MERISE" },
      { name: "Agile", logo: "https://img.icons8.com/color/48/agile.png" },
      { name: "Scrum", logo: "https://img.icons8.com/color/48/scrum.png" },
    ],
  },
  {
    title: "OS",
    icon: "Cpu",
    items: [
      { name: "Ubuntu", logo: "https://img.icons8.com/color/48/ubuntu--v1.png" },
      { name: "Ubuntu Server", logo: "https://img.icons8.com/color/48/ubuntu--v1.png" },
      { name: "Windows", logo: "https://img.icons8.com/fluency/48/windows-11.png" },
    ],
  },
  {
    title: "IoT",
    icon: "CircuitBoard",
    items: [
      { name: "Arduino", logo: "https://img.icons8.com/color/48/arduino.png" },
      { name: "ESP32", logo: "https://img.icons8.com/color/48/integrated-circuit.png" },
    ],
  },
];

// Hiérarchie arbre : parent → enfants (tree UX)
export const skillTree: SkillNode[] = [
  {
    name: "JavaScript",
    logo: "https://img.icons8.com/color/48/javascript--v1.png",
    icon: "Code2",
    children: [
      {
        name: "TypeScript",
        logo: "https://img.icons8.com/color/48/typescript.png",
      },
      { name: "React", logo: "https://img.icons8.com/color/48/react-native.png" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Vue.js", logo: "https://img.icons8.com/color/48/vue-js.png" },
      { name: "React Native", logo: "https://img.icons8.com/color/48/react-native.png" },
      { name: "Ionic", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/ionic/ionic-original.svg" },
      { name: "Node.js", logo: "https://img.icons8.com/color/48/nodejs.png" },
      { name: "Express", logo: "https://img.icons8.com/ios/50/express-js.png" },
      { name: "NestJS", logo: "/images/logos/nest.svg" },
      { name: "Prisma", logo: "https://img.icons8.com/ios/50/prisma-orm.png" },
      { name: "Sequelize", logo: "https://raw.githubusercontent.com/sequelize/sequelize/60b75189751e534b6853a56513df3453feb045b1/logo.svg" },

    ],
  },
  {
    name: "HTML & CSS",
    logo: "https://img.icons8.com/color/48/html-5--v1.png",
    icon: "Brackets",
    children: [
      { name: "Tailwind CSS", logo: "https://img.icons8.com/color/48/tailwindcss.png" },
      { name: "Bootstrap 5", logo: "https://img.icons8.com/color/48/bootstrap.png" },
    ],
  },
  {
    name: "Python",
    logo: "https://img.icons8.com/color/48/python--v1.png",
    icon: "Code2",
    children: [
      {
        name: "FastAPI",
        logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/fastapi/fastapi-original.svg",
      },
      { name: "Alembic", logo: "https://img.icons8.com/ios-filled/50/database--v1.png" },
    ],
  },
  {
    name: "PHP",
    logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    icon: "Code2",
  },
  {
    name: "Java",
    logo: "https://img.icons8.com/color/48/java-coffee-cup-logo--v1.png",
    icon: "Cpu",
    children: [{ name: "Spring Boot", logo: "https://img.icons8.com/color/48/spring-logo.png" }],
  },
  {
    name: "Dart",
    logo: "https://img.icons8.com/color/48/dart.png",
    icon: "Smartphone",
    children: [{ name: "Flutter", logo: "https://img.icons8.com/fluency/48/flutter.png" }],
  },
  {
    name: "SQL",
    logo: "https://img.icons8.com/color/48/sql.png",
    icon: "Database",
    children: [
      { name: "PostgreSQL", logo: "https://img.icons8.com/color/48/postgreesql.png" },
      { name: "MySQL", logo: "https://img.icons8.com/color/48/mysql-logo.png" },
      { name: "SQLite", logo: "https://img.icons8.com/color/48/sqlite.png" },
      { name: "MongoDB", logo: "https://img.icons8.com/color/48/mongodb.png" },
      { name: "Redis", logo: "https://img.icons8.com/color/48/redis--v1.png" },
      { name: "Supabase", logo: "/images/logos/supabase.webp" },
    ],
  },
  // {
  //   name: "Bash",
  //   logo: "https://images.icon-icons.com/2699/PNG/512/gnu_bash_official_logo_icon_169099.png",
  //   icon: "Cpu",
  // },
  {
    name: "IoT",
    logo: "https://img.icons8.com/color/48/processor.png",
    icon: "CircuitBoard",
    children: [
      { name: "Arduino", logo: "https://img.icons8.com/color/48/arduino.png" },
      { name: "ESP32", logo: "https://img.icons8.com/color/48/integrated-circuit.png" },
    ],
  },
];

// Nœuds libres = sans parent (écosystème, tooling, méthodologie, OS)
export const freeSkills: FreeSkillGroup[] = [
  {
    label: "DevOps & Outils",
    icon: "Settings2",
    items: [
      { name: "Git", logo: "https://img.icons8.com/color/48/git.png" },
      { name: "GitHub", logo: "https://img.icons8.com/glyph-neue/64/github.png" },
      { name: "GitLab", logo: "https://img.icons8.com/color/48/gitlab.png" },
      { name: "Docker", logo: "https://img.icons8.com/color/48/docker.png" },
      { name: "Nginx", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nginx/nginx-original.svg" },
      { name: "CI/CD", logo: "https://img.icons8.com/color/48/deployment.png" },
      { name: "GitHub Actions", logo: "https://img.icons8.com/color/48/github--v1.png" },
      { name: "GitLab CI", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg" },
      { name: "Gitleaks" },
      { name: "n8n", logo: "https://cdn.simpleicons.org/n8n" },
    ],
  },
  {
    label: "Tests",
    icon: "Workflow",
    items: [
      { name: "Jest", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/jest/jest-plain.svg" },
      { name: "Vitest", logo: "https://vitest.dev/logo.svg" },
      { name: "pytest", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/pytest/pytest-original.svg" },
    ],
  },
  {
    label: "Gestion & Méthodologie",
    icon: "Workflow",
    items: [
      { name: "Jira", logo: "/images/logos/jira.webp" },
      { name: "Trello", logo: "https://img.icons8.com/color/48/trello.png" },
      { name: "Miro", logo: "https://img.icons8.com/color/48/miro--v1.png" },
      { name: "Microsoft Teams", logo: "https://img.icons8.com/color/48/microsoft-teams.png" },
      { name: "Agile", logo: "https://img.icons8.com/color/48/agile.png" },
      { name: "Scrum", logo: "https://img.icons8.com/color/48/scrum.png" },
      { name: "UML" },
      { name: "MERISE" },
    ],
  },
  {
    label: "Environnement",
    icon: "Cpu",
    items: [
      { name: "Ubuntu", logo: "https://img.icons8.com/color/48/ubuntu--v1.png" },
      { name: "Ubuntu Server", logo: "https://img.icons8.com/color/48/ubuntu--v1.png" },
      { name: "Windows", logo: "https://img.icons8.com/fluency/48/windows-11.png" },
    ],
  },
];

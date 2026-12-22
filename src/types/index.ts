export type KeyDef = {
  label: string;
  code: string;
  width?: number;
};

export type Profile = {
  fullName: string;
  aliases: string[];
  title: string;
  greeting: string;
  nameShort: string;
  slogan: string;
  email: string;
  github: string;
  linkedin: string;
  whatsapp: string;
  whatsappLabel: string;
  site: string;
  cv: string;
  cvOld: string;
};

export type EducationItem = {
  period: string;
  degree: string;
  school: string;
  specialty: string;
  status: "current" | "done";
  highlight?: boolean;
  diplome?: null | {
    name: string;
    honors: string;
    period: string;
  };
};

export type ExperienceProject = {
  title: string;
  role?: string;
  description: string;
  stack: string[];
  site?: string;
};

export type ExperienceItem = {
  company: string;
  role: string;
  period: string;
  description: string;
  stack: string[];
  status: "current" | "done";
  site?: string;
  projects?: ExperienceProject[];
};

export type SkillCategory = {
  title: string;
  icon: string;
  items: SkillItem[];
};

export type SkillItem = {
  name: string;
  logo?: string;
  parent?: string;
};

export type SkillNode = {
  name: string;
  logo?: string;
  icon?: string;
  children?: SkillNode[];
};

export type SkillTreeCategory = {
  label: string;
  icon: string;
  nodes: SkillNode[];
};

export type FreeSkillGroup = {
  label: string;
  icon: string;
  items: SkillItem[];
};

export type ProjectItem = {
  id: number;
  title: string;
  description: string;
  contribution: string;
  stack: string[];
  demo?: string;
  github?: string;
  image: string;
};

export type CertificationItem = {
  title: string;
  issuer: string;
  date: string;
  verifyUrl: string;
  image: string;
};

export type QualityItem = {
  label: string;
  icon: string;
};

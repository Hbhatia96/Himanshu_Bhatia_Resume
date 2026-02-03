
export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  highlights?: string[];
  logo?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  techStack: string[];
  link?: string;
  links?: ProjectLink[];
  type: string;
}

export interface Achievement {
  title: string;
  description: string;
  award?: string;
}

export interface ProjectLink {
  label: string;
  url: string;
}

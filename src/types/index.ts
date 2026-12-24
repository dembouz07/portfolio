export interface Project {
  id: number;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  imageWidth?: number;
  imageHeight?: number;
  link?: string;
  status?: string;
}

export interface Skill {
  name: string;
  level: number; // 1-5
  category: 'frontend' | 'backend' | 'design' | 'other';
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface Competition {
  id: number;
  title: string;
  organizer: string;
  date?: string;
  rank: string;
  category: 'hackathon' | 'competition' | 'soutenance' | 'concours' | 'certification';
  description: string;
  technologies: string[];
  achievements?: string[];
  imageUrl: string;
  imageWidth?: number;
  imageHeight?: number;
  certificateUrl?: string;
}

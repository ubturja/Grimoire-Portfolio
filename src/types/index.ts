export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl: string;
}

export interface SideQuest {
  id: string;
  category: string;
  title: string;
  content: string;
  gallery: string[];
}

export type PageState = 'Cover' | 'Menu' | 'About' | 'Projects' | 'SideQuests';

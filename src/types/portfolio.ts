export type Lang = 'en' | 'bn';

export interface LocalizedText {
  en: string;
  bn: string;
}

export type ProjectCategory =
  | 'all'
  | 'saas'
  | 'erp'
  | 'networking'
  | 'mobile';

export interface ArchitectureLayer {
  layer: string;
  tech: string;
  detail: LocalizedText;
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: LocalizedText;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: LocalizedText;
  featured: boolean;
  status: LocalizedText;
  liveUrl?: string;
  repoType: LocalizedText;
  problem: LocalizedText;
  solution: LocalizedText;
  highlights: {
    en: string[];
    bn: string[];
  };
  metrics: {
    label: LocalizedText;
    value: string;
  }[];
  techStack: string[];
  architecture: ArchitectureLayer[];
}

export interface SkillGroup {
  id: string;
  index: string;
  title: LocalizedText;
  description: LocalizedText;
  items: string[];
}

export interface VentureItem {
  id: string;
  organization: string;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  url?: string;
  summary: LocalizedText;
  deliverables: {
    en: string[];
    bn: string[];
  };
}

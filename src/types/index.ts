export type Language = 'id' | 'en';

export interface LocalizedString {
  id: string;
  en: string;
}

export interface LocalizedList {
  id: string[];
  en: string[];
}

export interface SkillItem {
  name: string;
  level: string;
  linkedProjectSlugs?: string[];
}

export interface SkillGroup {
  id: string;
  name: LocalizedString;
  icon: string;
  description: LocalizedString;
  skills: SkillItem[];
}

export interface TimelineItem {
  id: string;
  role: LocalizedString;
  institution: string;
  period: LocalizedString;
  type: 'work' | 'leadership' | 'education' | 'certificate';
  description: LocalizedString;
  achievements?: LocalizedList;
  tags?: string[];
}

export interface ServiceItem {
  id: string;
  title: LocalizedString;
  tagline: LocalizedString;
  description: LocalizedString;
  deliverables: LocalizedList;
  techStack: string[];
  icon: string;
}

export interface WorkflowStep {
  step: number;
  title: LocalizedString;
  description: LocalizedString;
}

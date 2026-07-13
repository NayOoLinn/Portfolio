export type SimulatorType = 'launcher' | 'hlb' | 'getgo' | 'merak' | 'bombom';

export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  description?: string;
  technologies: string[];
  projects: {
    name: string;
    description: string;
    simulatorType?: SimulatorType;
    technologies: string[];
    link?: string;
    notes?: string;
    details: string[];
  }[];
}

export interface SkillGroup {
  category: string;
  skills: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  timestamp: string;
}

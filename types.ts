export interface Education {
  degree: string;
  institution: string;
  department: string;
  year: string;
}

export interface Position {
  title: string;
  institution: string;
  period: string;
}

export interface Project {
  year: string;
  role?: string;
  title: string;
  meta?: string;
}

export interface Publication {
  text: string;
  doi?: string;
}

export interface Reference {
  name: string;
  title: string;
  institution: string;
  email: string;
}

export interface CVData {
  personalInfo: {
    name: string;
    title: string;
    department: string;
    institution: string;
    address: string;
    email: string;
    phone: string;
  };
  education: Education[];
  researchInterests: string[];
  positions: Position[];
  projectsAndGrants: Project[];
  studentResearchGrants: Project[];
  publications: {
    journalArticles: Publication[];
    conferencePapers: Publication[];
  };
  awards: { title: string; organization: string; year: string }[];
  studentAchievements: string[];
  professionalService: string[];
  certificates: string[];
  references: Reference[];
}
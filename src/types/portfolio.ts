export type Locale = 'id' | 'en';

export interface Localized<T> {
  id: T;
  en: T;
}

export interface MediaAsset {
  src: string;
  alt: Localized<string>;
}

export interface ProjectEntry {
  slug: string;
  title: string;
  year: string;
  stackSummary: string;
  problem: Localized<string>;
  role: Localized<string>;
  stack: string[];
  result: Localized<string>;
  links: {
    demo: string | null;
    repo: string | null;
    docs: string | null;
  };
  image: MediaAsset | null;
  commandSnippet: {
    label: Localized<string>;
    code: string;
  } | null;
  overview: Localized<string>;
  implementation: Localized<string[]>;
  challenges: {
    challenge: Localized<string>;
    solution: Localized<string>;
  }[];
  limitations: Localized<string[]>;
}

export interface SkillMatrixRow {
  id: string;
  layer: Localized<string>;
  skills: string[];
  usedInProjects: string[];
  learningNote?: Localized<string>;
}

export interface EducationEntry {
  id: string;
  institution: string;
  program: Localized<string>;
  period: Localized<string>;
  note: Localized<string>;
}

export interface CertificateEntry {
  id: string;
  title: string;
  issuer: string;
  year: string;
  verificationUrl: string | null;
  image: MediaAsset | null;
  note: Localized<string>;
}

export interface PortfolioContent {
  profile: {
    name: string;
    studentStatus: Localized<string>;
    specificSentence: Localized<string>;
    seekingPositions: Localized<string>;
    availability: Localized<string>;
    aboutParagraphs: Localized<string[]>;
    email: string | null;
    githubUrl: string | null;
    linkedinUrl: string | null;
    cvUrl: string | null;
    closingNote: Localized<string>;
  };
  projects: ProjectEntry[];
  skillMatrix: SkillMatrixRow[];
  education: EducationEntry[];
  certificates: CertificateEntry[];
}

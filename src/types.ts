export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  githubLink: string;
  /** Id of a drawing in src/lib/covers.ts; empty means "pick by category". */
  cover?: string;
}

export interface Certificate {
  title: string;
  issuer: string;
  year: string;
  link: string;
}

export interface EducationItem {
  /** "Professional bootcamp", "Master’s degree (S2)" and so on. */
  type: string;
  program: string;
  school: string;
  period: string;
  score?: string;
  certificate?: string;
  sideLabel: string;
  tags: string[];
}

/** Shape of src/data/extras.json. */
export interface Extras {
  cv: string;
  skills: string[];
  certificates: Certificate[];
  education: EducationItem[];
}

export interface Project {
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  githubLink: string;
  /** Id of a drawing in src/lib/covers.ts; empty means "pick by category". */
  cover?: string;
  /** Page that runs the project live; shows a "Try it" button on its tile. */
  demo?: string;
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

export interface Skill {
  name: string;
  /** Title of the entry in "What I do best" it is listed under. */
  service: string;
}

/** Shape of src/data/extras.json. */
export interface Extras {
  cv: string;
  skills: Skill[];
  certificates: Certificate[];
  education: EducationItem[];
}

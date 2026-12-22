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

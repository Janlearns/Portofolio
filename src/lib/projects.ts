import type { Project } from "../types";
import { isCover } from "./covers.ts";

/** Documents uploaded with the admin form; served from public/docs. */
export const DOC_PATH = /^docs\/[a-z0-9-]+\.(pdf|pptx?|docx?|xlsx?|csv|ipynb|zip|txt|md|png|jpe?g)$/;

const LIMITS = { title: 120, category: 40, description: 3000, image: 2000, link: 2000, githubLink: 2000, cover: 30 } as const;

/** Validates one entry from public/projects.json (written by the local admin form). */
export function validateProject(value: unknown): Project {
  if (!value || typeof value !== "object") throw new Error("Invalid project");
  const source = value as Record<string, unknown>;
  const result = {} as Project;
  for (const [key, limit] of Object.entries(LIMITS) as [keyof Project, number][]) {
    const field = source[key] ?? "";
    if (typeof field !== "string" || field.trim().length > limit) throw new Error(`Invalid ${key}`);
    result[key] = field.trim();
  }
  if (!result.title || !result.description || !result.category) throw new Error("Missing fields");
  for (const key of ["image", "link", "githubLink"] as const) {
    if (key === "image" && /^uploads\/[a-f0-9]{32}\.(jpg|png|webp)$/.test(result.image)) continue;
    if (key === "link" && DOC_PATH.test(result.link)) continue;
    if (result[key] && !["https:", "http:"].includes(new URL(result[key]).protocol)) throw new Error(`Invalid ${key}`);
  }
  if (!result.cover || !isCover(result.cover)) delete result.cover;
  return result;
}

export function matchesQuery(item: Project, query: string) {
  const q = query.toLowerCase().trim();
  return (
    !q ||
    item.title.toLowerCase().includes(q) ||
    item.description.toLowerCase().includes(q) ||
    item.category.toLowerCase().includes(q)
  );
}

/** Uploaded files and Google Drive/Docs links are documents rather than live pages. */
export const isDocument = (item: Project) =>
  DOC_PATH.test(item.link) || /^https:\/\/(drive|docs)\.google\.com\//.test(item.link) || /\.(pdf|pptx?|docx?)($|\?)/i.test(item.link);

export const hasPage = (item: Project) => !!item.link && item.link !== "#";

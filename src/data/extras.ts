import type { Extras } from "../types";
import data from "./extras.json";
import { education as firstEducation, profile, services as firstServices } from "./profile";

/* Additions saved by the local admin form (extras.json), merged with profile.ts. */
const extras = data as Extras;

export const cvUrl = extras.cv || profile.cv;
export const services = firstServices.map((s) => ({
  ...s,
  tools: [...s.tools, ...extras.skills.filter((k) => k.service === s.title).map((k) => k.name)],
}));
export const certificates = extras.certificates;
export const education = [...extras.education, ...firstEducation];

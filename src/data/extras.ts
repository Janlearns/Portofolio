import type { Extras } from "../types";
import data from "./extras.json";
import { education as firstEducation, profile, skillRows } from "./profile";

/* Additions saved by the local admin form (extras.json), merged with profile.ts. */
const extras = data as Extras;

export const cvUrl = extras.cv || profile.cv;
export const tools = [...new Set([...skillRows.flat(), ...extras.skills])];
export const certificates = extras.certificates;
export const education = [...extras.education, ...firstEducation];

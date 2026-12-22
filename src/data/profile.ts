import type { IconName } from "../components/Icons";
import type { EducationItem } from "../types";

export const profile = {
  name: "Rayzan Fazri Ramdany",
  shortName: "Rayzan",
  lastName: "Ramdany",
  timeZone: "Asia/Jakarta",
  tzLabel: "GMT+7",
  role: "Data Scientist, ML and AI Engineer",
  photo: "https://cdn.corenexis.com/f/62XfbY2CcTp.jpeg",
  email: "rayzanfazriramdany@gmail.com",
  location: "Bandung, Indonesia",
  status: "Available for opportunities",
  cv: "https://drive.google.com/file/d/124bfYdIIaFq4nGSeZExfgCwmm0rpbPvQ/view?usp=sharing",
  interests: [
    "Natural Language Processing",
    "Large Language Models",
    "Deep Learning",
    "Data Science",
    "AI Engineering",
  ],
  socials: [
    { name: "LinkedIn", icon: "linkedin", handle: "Rayzan Fazri Ramdany", url: "https://www.linkedin.com/in/rayzan-fazri-ramdany-190063291/" },
    { name: "Instagram", icon: "instagram", handle: "@rayzan3_0", url: "https://www.instagram.com/rayzan3_0?igsh=NXdrdTRzcDRyazFt" },
    { name: "GitHub", icon: "github", handle: "Janlearns", url: "https://github.com/Janlearns" },
  ] satisfies { name: string; icon: IconName; handle: string; url: string }[],
};

export const skillRows: string[][] = [
  ["Python", "Machine Learning", "Deep Learning", "NLP", "PyTorch", "LLMs", "Data Science", "RAG", "Business Intelligence", "Data Analysis"],
  ["Exploratory Data Analysis (EDA)", "Statistical Analysis", "Data Visualization", "Tableau", "SQL", "PostgreSQL", "ETL", "Data Warehouse", "Data Governance", "Business Analysis"],
];

export const principles = [
  { title: "Stay curious", text: "Every dataset hides a question worth asking. I start there and pick the model later." },
  { title: "Data before opinions", text: "Explore, measure, then decide. I trust EDA and honest evaluation over a gut feeling." },
  { title: "Keep it simple", text: "If a small model solves the problem, I use the small model. It is easier to explain too." },
  { title: "Ship, learn, repeat", text: "I share small experiments early and improve them often." },
];

export const education: EducationItem[] = [
  {
    type: "Bachelor’s degree (S1)",
    period: "Semester 7",
    school: "Universitas Jenderal Achmad Yani (UNJANI)",
    program: "Informatics",
    sideLabel: "Relevant coursework",
    tags: ["Cloud Computing", "Object-Oriented Programming", "Database", "Project Management", "Software Implementation", "Multimedia", "SOLID / Design Principles", "Release Management"],
  },
  {
    type: "Professional bootcamp",
    period: "32 weeks, about 23 hours a week",
    school: "Dibimbing.id, Batch 40",
    program: "Data Science & AI Machine Learning Bootcamp",
    score: "85.58",
    certificate: "https://dibimbing.id/certificate-validation?cn=201029DSML63062724",
    sideLabel: "Focus areas",
    tags: ["Data Science", "Machine Learning", "Artificial Intelligence"],
  },
];

/** The first entry is the main focus and gets the big card. Tools only come from skillRows. */
export const services = [
  {
    title: "NLP & LLMs",
    text: "I teach machines to read: text classification, language models and retrieval-augmented generation.",
    tools: ["NLP", "LLMs", "RAG", "Deep Learning"],
  },
  {
    title: "Machine Learning",
    text: "Models that answer a real question, from feature engineering to honest evaluation.",
    tools: ["Python", "PyTorch", "Statistical Analysis"],
  },
  {
    title: "Data Analysis",
    text: "Exploratory analysis and statistics that turn messy data into findings you can defend.",
    tools: ["EDA", "Statistical Analysis", "Data Visualization"],
  },
  {
    title: "Business Intelligence",
    text: "Dashboards built around the questions the business asks.",
    tools: ["Tableau", "Business Analysis", "Data Visualization"],
  },
  {
    title: "Data Engineering",
    text: "Clean data flows, from SQL and ETL to a governed warehouse.",
    tools: ["SQL", "PostgreSQL", "ETL", "Data Warehouse", "Data Governance"],
  },
];

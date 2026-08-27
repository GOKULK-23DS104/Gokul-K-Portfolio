export type Certification = {
  name: string;
  issuer: string;
  score?: string;
  date?: string;
};

export const certifications: Certification[] = [
  { name: "IBM Data Science Professional Certificate", issuer: "IBM" },
  { name: "Naan Mudhalvan: Generative AI", issuer: "Google", score: "Scored 98/100" },
  { name: "NCVTE National Python Certification", issuer: "NCVTE", score: "Scored 94/100 (Distinction)" },
];

export const achievementStats = [
  { value: "80%", label: "Improvement in RAG answer relevance" },
  { value: "17", label: "Scam-detection heuristics engineered" },
  { value: "5+", label: "Production datasets analyzed" },
  { value: "40%", label: "Approx. reduction in data quality issues" },
];

export const achievementHonors = [
  { title: "First Class with Distinction", subtitle: "B.Sc. Computer Science with Data Science, University of Madras" },
  { title: "98 / 100", subtitle: "Naan Mudhalvan: Generative AI (Google)" },
  { title: "94 / 100 — Distinction", subtitle: "NCVTE National Python Certification" },
  { title: "A+ Grade", subtitle: "Advanced Program in Data Science & Data Exploration with Python" },
];


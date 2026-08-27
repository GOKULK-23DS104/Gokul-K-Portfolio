export type ExperienceEntry = {
  role: string;
  org: string;
  location?: string;
  period: string;
  bullets: string[];
};

export const experience: ExperienceEntry[] = [
  {
    role: "Data Analyst Intern",
    org: "Freshskills",
    location: "Bengaluru, India (Remote)",
    period: "May 2025 – Aug 2025",
    bullets: [
      "Cleaned and validated 5+ production datasets using Python (Pandas, NumPy) and SQL, cutting downstream data quality issues by approximately 40%.",
      "Built Power BI and Excel dashboards that automated KPI tracking, reducing weekly reporting turnaround for stakeholders.",
      "Ran exploratory data analysis (EDA) with Matplotlib and Seaborn to surface actionable trends supporting business decisions.",
    ],
  },
  {
    role: "Data Science Specialist (Training Program)",
    org: "Sudharsanam IT Academy",
    location: "On-site, Chennai / Tiruvallur",
    period: "Dec 2024 – Feb 2025",
    bullets: [
      "Completed an Advanced Program in Data Science & Data Exploration with Python, graduating with an A+ grade.",
      "Applied data wrangling, EDA, and machine-learning model-building on real-world datasets; independently built a QR Code Generator web application.",
    ],
  },
];


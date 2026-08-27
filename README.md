<div align="center">

# ⚡ Gokul K — 3D Cyberpunk AI Portfolio

[![Next.js](https://img.shields.io/badge/Next.js-14.2-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![React](https://img.shields.io/badge/React-18-61dafb?style=for-the-badge&logo=react)](https://reactjs.org/)
[![GSAP](https://img.shields.io/badge/GSAP-3.12-88CE02?style=for-the-badge&logo=greensock)](https://greensock.com/gsap/)

<p align="center">
  <b>AI / Agentic Developer</b> specializing in Generative AI, RAG Pipelines, Intelligent Automation, and Full-Stack AI Applications with Python.
</p>

[Explore Projects](#-featured-projects) • [Key Capabilities](#-technical-skills) • [Experience](#-experience) • [Get in Touch](#-connect)

</div>

---

## 🌟 Hero Section Innovations

A high-performance **3D Animated Cyberpunk Hero Introduction** engineered with interactive math, physics, and HTML5 canvas:

- 🎯 **Dual-Layer Canvas Spotlight Reveal**: Hidden offscreen HTML5 canvas calculating real-time radial gradient masks at smoothed cursor coordinates (`0.1 lerp`) to uncover a registered cybernetic exoskeleton layer over the base portrait.
- 📐 **Parallax SVG Grid**: 48px square pattern with mouse-driven physics easing (`0.06 lerp`).
- 💫 **Concentric SVG Stats Arcs**: Real-time polar-to-Cartesian calculated arcs centered at `(-110, 300)` featuring gradient fades, stroke drawing animations (`stroke-dasharray/offset`), indicator dots, and pulsing radar rings.
- 💊 **Frosted Glass Navigation**: Floating centered glassmorphic pill on desktop with custom geometric angular SVG logo, active scroll spy tracking, and responsive mobile drawer.
- ⚡ **Sleek Cyberpunk Aesthetic**: High-contrast typography in **JetBrains Mono**, obsidian dark background (`#0B0C0E`), and glowing neon rose (`#E11D48`) and cyan accents.

---

## 🚀 Featured Projects

### 1. [LLM-Powered Document Intelligence System](https://github.com/GOKULK-23DS104/LLM-Powered-Document-Intelligence-System-)
> **Stack:** `Python` · `RAG` · `LangChain` · `Pinecone` · `LLMs`
- Engineered a scalable Retrieval-Augmented Generation (RAG) pipeline utilizing **Pinecone vector database** for semantic search and context-aware Q&A over unstructured enterprise documents.
- Optimized document chunking, vector embeddings, and cosine-similarity top-k retrieval, achieving an **80% improvement in answer relevance**.

### 2. [Personal AI Scam Firewall](https://github.com/GOKULK-23DS104/personal-scam-firewall)
> **Stack:** `Python` · `LLMs` · `NLP` · `Streamlit` · `AI Security`
- Built an explainable, privacy-first phishing and scam detection agent for SMS, emails, and URLs.
- Combined **17 rule-based detection heuristics** with a cost-aware LLM reasoning layer.
- Designed a **0–100 multi-factor risk-scoring engine** deployed via an interactive Streamlit dashboard.

---

## 🛠️ Technical Skills

<table>
  <tr>
    <th align="left">Category</th>
    <th align="left">Technologies &amp; Frameworks</th>
  </tr>
  <tr>
    <td><b>AI &amp; Agentic Systems</b></td>
    <td>Generative AI, LLM Applications, AI Agents, RAG Pipelines, Prompt Engineering, Tool / Function Calling, LangChain, LangGraph, Claude Code, OpenAI Codex, Google AI Tools (Antigravity, AI Studio, Flow, Switch), OpenCode Go</td>
  </tr>
  <tr>
    <td><b>Programming &amp; Backend</b></td>
    <td>Python, SQL, FastAPI, REST APIs, Streamlit, API Integration</td>
  </tr>
  <tr>
    <td><b>AI/ML &amp; Data Science</b></td>
    <td>Scikit-learn, Pandas, NumPy, NLP, TF-IDF, Exploratory Data Analysis (EDA)</td>
  </tr>
  <tr>
    <td><b>Databases &amp; BI</b></td>
    <td>MySQL, PostgreSQL, SQLite, Firebase, Vector Databases (Pinecone, FAISS), Power BI, Excel (DAX), Matplotlib, Seaborn</td>
  </tr>
  <tr>
    <td><b>Tools &amp; Platforms</b></td>
    <td>Git, GitHub, Docker, Jupyter, VS Code, Google Colab, Android Studio</td>
  </tr>
</table>

---

## 💼 Experience

### **Data Analyst Intern** — Freshskills *(Bengaluru, India · Remote)*
`May 2025 – Aug 2025`
- Cleaned and validated 5+ production datasets using Python (Pandas, NumPy) and SQL, cutting downstream data quality issues by approximately **40%**.
- Built Power BI and Excel dashboards that automated KPI tracking, reducing weekly reporting turnaround for stakeholders.
- Ran exploratory data analysis (EDA) with Matplotlib and Seaborn to surface actionable trends supporting business decisions.

### **Data Science Specialist (Training Program)** — Sudharsanam IT Academy *(Chennai / Tiruvallur)*
`Dec 2024 – Feb 2025`
- Completed an Advanced Program in Data Science & Data Exploration with Python, graduating with an **A+ grade**.
- Applied data wrangling, EDA, and machine-learning model-building on real-world datasets; independently built a QR Code Generator web application.

---

## 🎓 Education & Certifications

- **B.Sc. Computer Science with Data Science** — *Dharmapuram Rao Bahadur CCC Hindu College, University of Madras*
  - **CGPA:** `7.22 / 10` (`72.18%`) — **First Class with Distinction** (2023 – 2026)
- **IBM Data Science Professional Certificate** — *IBM*
- **Naan Mudhalvan: Generative AI** — *Google* (Scored **98/100**)
- **NCVTE National Python Certification** — *NCVTE* (Scored **94/100, Distinction**)

---

## 💻 Tech Stack & Architecture

```
portfolio/
├── src/
│   ├── app/
│   │   ├── globals.css        # JetBrains Mono fonts, Cyberpunk keyframes & theme
│   │   ├── layout.tsx         # Metadata, SEO, Lenis smooth scrolling, ScrollReveal
│   │   └── page.tsx           # Single-page application root
│   ├── components/
│   │   ├── Hero.tsx           # 3D Animated Hero (Canvas spotlight mask, SVG arcs, Parallax)
│   │   ├── Navbar.tsx         # Glassmorphic pill navigation (Desktop + Mobile drawer)
│   │   ├── About.tsx          # Profile summary & capabilities
│   │   ├── Skills.tsx         # Skill categories with official SVG tech logos
│   │   ├── TechIcon.tsx       # Brand logo vector component
│   │   ├── Projects.tsx       # Featured AI projects & repo links
│   │   ├── ProjectCard.tsx    # Project card with tech badges & GitHub links
│   │   ├── Experience.tsx     # Professional experience timeline
│   │   ├── Education.tsx      # Academic credentials & distinction badge
│   │   ├── Certifications.tsx # Industry certifications with verified scores
│   │   ├── Achievements.tsx   # Measurable impact statistics & honors
│   │   ├── Contact.tsx        # Direct contact cards & social links
│   │   └── Footer.tsx         # Monospace footer
│   └── data/                  # Strongly typed content models
└── public/
    └── images/                # Studio portraits & assets
```

---

## ⚡ Getting Started Locally

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/GOKULK-23DS104/portfolio.git
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000).

### Build for Production

```bash
npm run build
npm start
```

---

## 📬 Connect

- 📧 **Email:** [ggokulk237@gmail.com](mailto:ggokulk237@gmail.com)
- 📱 **Phone / WhatsApp:** [+91 63852 84022](tel:+916385284022)
- 🐙 **GitHub:** [github.com/GOKULK-23DS104](https://github.com/GOKULK-23DS104)
- 💼 **LinkedIn:** [Gokul K on LinkedIn](https://www.linkedin.com/in/gokulkumar-k-20051410-da)
- 📍 **Location:** Chennai, India

---

<div align="center">
  <sub>© 2026 Gokul K. Built with Next.js, React, Tailwind CSS, and GSAP.</sub>
</div>

"# Gokul-K-Portfolio" 
# Gokul-K-Portfolio

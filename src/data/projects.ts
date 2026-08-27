export type Project = {
  name: string;
  value: string;
  highlights: string[];
  tech: string[];
  liveDemo?: string;
  repo?: string;
  compact?: boolean;
  needsInput?: string[];
};

export const projects: Project[] = [
  {
    name: "LLM-Powered Document Intelligence System",
    value:
      "A RAG pipeline engineered using a Pinecone vector database for semantic search and context-aware Q&A over unstructured documents.",
    highlights: [
      "Engineered a RAG pipeline using a Pinecone vector database for semantic search and context-aware Q&A over unstructured documents.",
      "Improved answer relevance by 80% through optimized chunking, embeddings, and cosine-similarity top-k retrieval.",
    ],
    tech: ["Python", "RAG", "LangChain", "Pinecone"],
    repo: "https://github.com/GOKULK-23DS104/LLM-Powered-Document-Intelligence-System-",
  },
  {
    name: "Personal AI Scam Firewall",
    value:
      "An explainable, privacy-first phishing-detection agent for SMS, email, and URLs, combining 17 rule-based heuristics with a cost-aware LLM layer.",
    highlights: [
      "Built an explainable, privacy-first phishing-detection agent for SMS, email, and URLs, combining 17 rule-based heuristics with a cost-aware LLM layer.",
      "Designed a 0–100 multi-factor risk-scoring engine, deployed via an interactive Streamlit dashboard.",
    ],
    tech: ["Python", "LLMs", "NLP", "Streamlit"],
    repo: "https://github.com/GOKULK-23DS104/personal-scam-firewall",
  },
];


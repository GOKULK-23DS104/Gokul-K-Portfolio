import React from "react";

interface TechIconProps {
  name: string;
  className?: string;
}

export default function TechIcon({ name, className = "h-4 w-4 shrink-0" }: TechIconProps) {
  const normalized = name.toLowerCase();

  // Python
  if (normalized.includes("python")) {
    return (
      <svg className={className} viewBox="0 0 128 128" fill="none">
        <path
          d="M63.078 1.002c-15.82 0-25.26 6.84-25.26 20.25v15.22h25.75v5.13H25.748C11.518 41.602 0 51.042 0 67.242c0 16.03 9.947 25.43 24.178 25.43h7.82v-11.45c0-14.78 12.39-24.97 27.18-24.97h25.43v-35c0-13.41-10.45-20.25-41.53-20.25zm-13.8 7.78a4.28 4.28 0 110 8.56 4.28 4.28 0 010-8.56z"
          fill="#387EB8"
        />
        <path
          d="M64.922 126.998c15.82 0 25.26-6.84 25.26-20.25v-15.22H64.432v-5.13h37.82c14.23 0 25.748-9.44 25.748-25.64 0-16.03-9.948-25.43-24.178-25.43h-7.82v11.45c0 14.78-12.39 24.97-27.18 24.97H43.392v35c0 13.41 10.45 20.25 21.53 20.25zm13.8-7.78a4.28 4.28 0 110-8.56 4.28 4.28 0 010 8.56z"
          fill="#FFE052"
        />
      </svg>
    );
  }

  // LangChain
  if (normalized.includes("langchain")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2L3 7v10l9 5 9-5V7l-9-5zm0 2.24L18.9 8 12 11.76 5.1 8 12 4.24zM4.8 9.57L11 12.95v6.92L4.8 16.5V9.57zm8.4 10.3v-6.92l6.2-3.38v6.93L13.2 19.87z"
          fill="#1C3C3C"
        />
        <circle cx="12" cy="12" r="3" fill="#22C55E" />
      </svg>
    );
  }

  // LangGraph
  if (normalized.includes("langgraph")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="6" cy="6" r="3" fill="#F43F5E" stroke="none" />
        <circle cx="18" cy="8" r="3" fill="#06B6D4" stroke="none" />
        <circle cx="12" cy="18" r="3" fill="#A855F7" stroke="none" />
        <path d="M8.5 7.5l7 1.5M7.5 8.5l3.5 7M16.5 10l-3.5 6" stroke="#9CA3AF" />
      </svg>
    );
  }

  // Claude / Anthropic
  if (normalized.includes("claude")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#D97706">
        <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z" />
      </svg>
    );
  }

  // OpenAI / Codex
  if (normalized.includes("openai") || normalized.includes("codex")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#10A37F">
        <path d="M22.28 9.37a5.98 5.98 0 00-.51-4.88 6.06 6.06 0 00-6.51-2.73A6.07 6.07 0 0010.8 0a6.04 6.04 0 00-5.76 4.19 6.03 6.03 0 00-4.01 2.91 6.06 6.06 0 00.73 7.02 5.98 5.98 0 00.52 4.88 6.06 6.06 0 006.5 2.73A6.07 6.07 0 0013.2 24a6.04 6.04 0 005.77-4.19 6.03 6.03 0 004.01-2.91 6.06 6.06 0 00-.7-7.53zM13.2 22.46c-1.42 0-2.76-.5-3.8-1.39l.19-.1 4.7-2.71a.98.98 0 00.49-.85v-6.6l1.98 1.14v5.67a4.46 4.46 0 01-3.56 4.84zm-8.8-3.92a4.46 4.46 0 01-.6-4.96l.17.1 4.7 2.71c.3.18.66.18.97 0l5.72-3.3v2.29l-4.9 2.83a4.46 4.46 0 01-6.06.33zm-1.8-10.4a4.46 4.46 0 013.88-2.6l-.02.2v5.42a.98.98 0 00.49.85l5.72 3.3-1.98 1.15-4.9-2.83a4.47 4.47 0 01-3.19-5.49zm14.63 2.82l-5.72-3.3 1.98-1.15 4.9 2.83a4.47 4.47 0 013.19 5.49 4.46 4.46 0 01-3.88 2.6l.02-.2v-5.42a.98.98 0 00-.49-.85zm2.97-2.64l-.17-.1-4.7-2.71a.98.98 0 00-.97 0l-5.72 3.3V6.5l4.9-2.83a4.46 4.46 0 016.66 4.65zm-9.4 4.5l-2.28-1.32 2.28-1.32 2.28 1.32-2.28 1.32z" />
      </svg>
    );
  }

  // Google AI / Gemini
  if (normalized.includes("google ai") || normalized.includes("antigravity") || normalized.includes("gemini")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path
          d="M12 2C12 7.5 7.5 12 2 12C7.5 12 12 16.5 12 22C12 16.5 16.5 12 22 12C16.5 12 12 7.5 12 2Z"
          fill="url(#gemini-grad)"
        />
        <defs>
          <linearGradient id="gemini-grad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
            <stop stopColor="#4285F4" />
            <stop offset="0.5" stopColor="#9B72CB" />
            <stop offset="1" stopColor="#D96570" />
          </linearGradient>
        </defs>
      </svg>
    );
  }

  // OpenCode Go
  if (normalized.includes("opencode")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
        <line x1="12" y1="2" x2="12" y2="22" stroke="#F43F5E" />
      </svg>
    );
  }

  // FastAPI
  if (normalized.includes("fastapi")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#009688">
        <circle cx="12" cy="12" r="11" />
        <path d="M12 2l-6 11h5l-1 9 8-12h-5l2-8h-3z" fill="#FFFFFF" />
      </svg>
    );
  }

  // Streamlit
  if (normalized.includes("streamlit")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#FF4B4B">
        <path d="M12 3.5l4.8 9.5-6.8 4.2-4.2-2.6L12 3.5zm8.5 7l2.5 5-8 5-2.5-1.5 8-8.5zM2 13l3.5-2 3.5 7-5.5 3.5L2 13z" />
      </svg>
    );
  }

  // SQL / PostgreSQL / MySQL / SQLite
  if (normalized.includes("postgresql")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#336791">
        <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 3c2.2 0 4 1.8 4 4 0 1.5-.8 2.8-2 3.5v2.5h-4V12.5C8.8 11.8 8 10.5 8 9c0-2.2 1.8-4 4-4z" />
      </svg>
    );
  }
  if (normalized.includes("mysql")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#00758F">
        <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9 9-4.03 9-9-4.03-9-9-9zm-1 14.5c-2.48 0-4.5-2.02-4.5-4.5S8.52 8.5 11 8.5c1.86 0 3.47 1.14 4.15 2.76l-1.85.76C12.95 11.23 12.06 10.5 11 10.5c-1.38 0-2.5 1.12-2.5 2.5s1.12 2.5 2.5 2.5c1.06 0 1.95-.73 2.3-1.52l1.85.76C14.47 16.36 12.86 17.5 11 17.5z" />
      </svg>
    );
  }
  if (normalized.includes("sqlite")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#003B57">
        <path d="M12 2C6.48 2 2 4.01 2 6.5v11C2 19.99 6.48 22 12 22s10-2.01 10-4.5v-11C22 4.01 17.52 2 12 2zm0 3c4.41 0 8 1.34 8 2s-3.59 2-8 2-8-1.34-8-2 3.59-2 8-2zm0 15c-4.41 0-8-1.34-8-2v-2.23c1.88 1.08 4.76 1.73 8 1.73s6.12-.65 8-1.73V18c0 .66-3.59 2-8 2z" />
      </svg>
    );
  }
  if (normalized.includes("sql")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
        <ellipse cx="12" cy="5" rx="9" ry="3" />
        <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
        <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
      </svg>
    );
  }

  // Firebase
  if (normalized.includes("firebase")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#FFA611">
        <path d="M4.5 17.5L7 3l3.5 6.5-6 8zm15 0L14 3l-2.5 5 4 4.5 4 5zM3.5 18l8 4.5 8-4.5L12 9 3.5 18z" />
      </svg>
    );
  }

  // Pinecone / FAISS / Vector Database
  if (normalized.includes("vector") || normalized.includes("pinecone") || normalized.includes("faiss") || normalized.includes("rag")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#22C55E" strokeWidth="2">
        <polygon points="12 2 2 7 12 12 22 7 12 2" fill="#22C55E" fillOpacity="0.2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    );
  }

  // Power BI
  if (normalized.includes("power bi")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#F2C811">
        <rect x="3" y="12" width="4" height="9" rx="1" />
        <rect x="10" y="7" width="4" height="14" rx="1" fill="#E89F12" />
        <rect x="17" y="3" width="4" height="18" rx="1" fill="#D27F08" />
      </svg>
    );
  }

  // Excel
  if (normalized.includes("excel")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#107C41">
        <rect x="3" y="3" width="18" height="18" rx="2" fill="#107C41" />
        <path d="M8 8l3.5 4-3.5 4h2l2.5-3 2.5 3h2l-3.5-4 3.5-4h-2l-2.5 3-2.5-3H8z" fill="#FFFFFF" />
      </svg>
    );
  }

  // Scikit-learn
  if (normalized.includes("scikit")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <circle cx="9" cy="9" r="6" fill="#F7931E" fillOpacity="0.8" />
        <circle cx="15" cy="15" r="6" fill="#3499CD" fillOpacity="0.8" />
      </svg>
    );
  }

  // Pandas
  if (normalized.includes("pandas")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="6" height="16" rx="2" fill="#150458" />
        <rect x="14" y="8" width="6" height="12" rx="2" fill="#E70488" />
      </svg>
    );
  }

  // NumPy
  if (normalized.includes("numpy")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#4DABCF">
        <path d="M4 4h4l8 12V4h4v16h-4L8 8v12H4V4z" />
      </svg>
    );
  }

  // Matplotlib / Seaborn
  if (normalized.includes("matplotlib") || normalized.includes("seaborn")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
        <path d="M3 18c3-6 6-9 9-3s6-9 9-3" />
        <circle cx="6" cy="14" r="2" fill="#F43F5E" stroke="none" />
        <circle cx="12" cy="15" r="2" fill="#F59E0B" stroke="none" />
        <circle cx="18" cy="9" r="2" fill="#10B981" stroke="none" />
      </svg>
    );
  }

  // Git
  if (normalized === "git") {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#F05032">
        <path d="M21.6 10.7l-8.3-8.3c-.8-.8-2.2-.8-3 0L8.6 4.1l3.8 3.8c.8-.3 1.8-.1 2.4.6.6.6.8 1.6.5 2.4l3.6 3.6c.8-.3 1.8-.1 2.4.6.9.9.9 2.3 0 3.2-.9.9-2.3.9-3.2 0-.7-.7-.9-1.7-.5-2.5L14 12.2v5.3c.3.2.6.5.7.8.9.9.9 2.3 0 3.2-.9.9-2.3.9-3.2 0-.9-.9-.9-2.3 0-3.2.3-.3.6-.6.9-.7v-5.4c-.3-.1-.6-.4-.9-.7-.7-.7-.9-1.7-.5-2.5L7.2 5.2 2.4 10c-.8.8-.8 2.2 0 3l8.3 8.3c.8.8 2.2.8 3 0l7.9-7.9c.8-.8.8-2.2 0-2.7z" />
      </svg>
    );
  }

  // GitHub
  if (normalized.includes("github")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#F3F4F6">
        <path
          fillRule="evenodd"
          clipRule="evenodd"
          d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
        />
      </svg>
    );
  }

  // Docker
  if (normalized.includes("docker")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#2496ED">
        <path d="M13 8h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm6-3h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm14.5 7.5c-.3-.2-1.3-.3-2.1.2-.2.1-.5.3-.7.6-.5-.3-1.4-.4-2.2-.2v-2.1h-11v4.5c0 .6.1 1.2.3 1.8.8 2.6 3.2 4.7 6.4 4.7 4.8 0 8.7-3 9.4-7.5.9.1 1.9-.3 2.3-.9.3-.4.3-.8.1-1.1z" />
      </svg>
    );
  }

  // Jupyter
  if (normalized.includes("jupyter")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#F37626">
        <circle cx="12" cy="12" r="4" fill="#767676" />
        <circle cx="12" cy="4" r="2.5" />
        <circle cx="12" cy="20" r="2.5" />
        <circle cx="19.5" cy="16" r="1.5" />
        <circle cx="4.5" cy="8" r="1.5" />
      </svg>
    );
  }

  // VS Code
  if (normalized.includes("vs code") || normalized.includes("vscode")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#007ACC">
        <path d="M17.5 2.2l-9.8 9.3 5.4 4.1 4.4-3.6V2.2zm-12.7 7.5l4.3 3.3-4.3 3.3-2.1-1.6c-.6-.5-.6-1.4 0-1.9l2.1-3.1zm12.7 2.3l-4.4-3.6-5.4 4.1 9.8 9.3V12z" />
      </svg>
    );
  }

  // Google Colab
  if (normalized.includes("colab")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none">
        <path d="M6.5 7.5a4.5 4.5 0 000 9 4.5 4.5 0 003.5-1.7l-1.5-1.5A2.5 2.5 0 116.5 9.5c.7 0 1.3.3 1.7.7l1.5-1.5A4.5 4.5 0 006.5 7.5z" fill="#F9AB00" />
        <path d="M17.5 7.5a4.5 4.5 0 00-3.5 1.7l1.5 1.5c.4-.4 1-.7 1.7-.7a2.5 2.5 0 110 5c-.7 0-1.3-.3-1.7-.7l-1.5 1.5a4.5 4.5 0 003.5 1.7 4.5 4.5 0 000-9z" fill="#E37400" />
      </svg>
    );
  }

  // Android Studio
  if (normalized.includes("android")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="#3DDC84">
        <path d="M6 18c0 .55.45 1 1 1h1v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h2v3.5c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5V19h1c.55 0 1-.45 1-1V8H6v10zM3.5 8C2.67 8 2 8.67 2 9.5v6c0 .83.67 1.5 1.5 1.5S5 16.33 5 15.5v-6C5 8.67 4.33 8 3.5 8zm17 0c-.83 0-1.5.67-1.5 1.5v6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-6c0-.83-.67-1.5-1.5-1.5zM7.5 6.5l-1.2-2.1c-.2-.3-.1-.7.2-.9.3-.2.7-.1.9.2l1.3 2.2C9.8 5.4 10.9 5 12 5s2.2.4 3.3.9l1.3-2.2c.2-.3.6-.4.9-.2.3.2.4.6.2.9L16.5 6.5C18 7.5 19 9.1 19 11H5c0-1.9 1-3.5 2.5-4.5z" />
      </svg>
    );
  }

  // Generative AI / NLP / EDA / Tools / REST
  if (normalized.includes("gen") || normalized.includes("ai")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#FB7185" strokeWidth="2">
        <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
      </svg>
    );
  }

  if (normalized.includes("prompt") || normalized.includes("api") || normalized.includes("eda") || normalized.includes("nlp") || normalized.includes("tf-idf")) {
    return (
      <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2">
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    );
  }

  // Default fallback chip icon
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="#A855F7" strokeWidth="2">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <rect x="9" y="9" width="6" height="6" />
      <line x1="9" y1="1" x2="9" y2="4" />
      <line x1="15" y1="1" x2="15" y2="4" />
      <line x1="9" y1="20" x2="9" y2="23" />
      <line x1="15" y1="20" x2="15" y2="23" />
      <line x1="20" y1="9" x2="23" y2="9" />
      <line x1="20" y1="15" x2="23" y2="15" />
      <line x1="1" y1="9" x2="4" y2="9" />
      <line x1="1" y1="15" x2="4" y2="15" />
    </svg>
  );
}

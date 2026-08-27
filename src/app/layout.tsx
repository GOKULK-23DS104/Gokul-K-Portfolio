import type { Metadata } from "next";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata: Metadata = {
  metadataBase: new URL("https://gokulk.dev"),
  title: "Gokul K — AI Engineer | AI Application Developer",
  description:
    "Gokul K is an AI Engineer and AI Application Developer focused on Generative AI, AI Agents, RAG, LLM applications, Python, intelligent automation, and data-driven systems.",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "Gokul K — AI Engineer | AI Application Developer",
    description:
      "Gokul K is an AI Engineer and AI Application Developer focused on Generative AI, AI Agents, RAG, LLM applications, Python, intelligent automation, and data-driven systems.",
    url: "https://gokulk.dev",
    siteName: "Gokul K",
    images: ["/og-image.png"],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gokul K — AI Engineer | AI Application Developer",
    description:
      "Gokul K is an AI Engineer and AI Application Developer focused on Generative AI, AI Agents, RAG, LLM applications, Python, intelligent automation, and data-driven systems.",
    images: ["/og-image.png"],
  },
  alternates: {
    canonical: "https://gokulk.dev",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-paper text-ink antialiased">
        <SmoothScroll />
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}

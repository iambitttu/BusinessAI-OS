import type { Metadata } from "next";
import "../styles/globals.css";

export const metadata: Metadata = {
  title: "BusinessAI OS | Enterprise AI Agent Workforce Orchestrator",
  description: "Create, deploy, and coordinate teams of specialized AI agents. Automate your startup, SMB, or enterprise workflows in a multi-tenant dashboard.",
  keywords: ["AI Agents", "SaaS", "Enterprise automation", "Multi-agent systems", "LangGraph", "Workflow automation"],
  authors: [{ name: "BusinessAI OS Team" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&family=Outfit:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased selection:bg-indigo-500/30 selection:text-indigo-200">
        {children}
      </body>
    </html>
  );
}

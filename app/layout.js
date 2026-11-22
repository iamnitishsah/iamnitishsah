import "@fontsource-variable/inter";
import "@fontsource-variable/jetbrains-mono";
import { profile } from "@/data/profile";
import "./globals.css";

const description =
  "Nitish Kumar Sah — AI and backend engineer. Agentic RAG, text-to-SQL, forecasting and verified-citation systems, built with evals, guardrails and real deployments. Live GitHub, LeetCode, Codeforces and CodeChef stats.";

export const metadata = {
  metadataBase: new URL(profile.site),
  title: "Nitish Kumar Sah · AI + Backend Engineer",
  description,
  keywords: [
    "Nitish Kumar Sah",
    "AI engineer",
    "machine learning engineer",
    "RAG",
    "LangGraph",
    "text-to-SQL",
    "FastAPI",
    "NIT Rourkela",
  ],
  openGraph: {
    title: "Nitish Kumar Sah · AI + Backend Engineer",
    description,
    url: profile.site,
    siteName: "Nitish Kumar Sah",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#0a0e1a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

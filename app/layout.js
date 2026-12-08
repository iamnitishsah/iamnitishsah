import "@fontsource-variable/archivo/wdth.css";
import { profile } from "@/data/profile";
import "./globals.css";
import "./projects.css";
import "./sections.css";

const description =
  "Nitish Kumar Sah is an AI engineer building LLM agents, retrieval and ML models that are measured before they ship. Projects: S.E.C.T.R.A, DeliveryOps, DemandOps and NorthStar.";

export const metadata = {
  metadataBase: new URL(profile.site),
  title: "Nitish Kumar Sah · AI Engineer",
  description,
  keywords: [
    "Nitish Kumar Sah",
    "AI engineer",
    "machine learning engineer",
    "RAG",
    "LangGraph",
    "text-to-SQL",
    "LightGBM",
    "NIT Rourkela",
  ],
  alternates: { canonical: "/" },
  openGraph: {
    title: "Nitish Kumar Sah · AI Engineer",
    description,
    url: profile.site,
    siteName: "Nitish Kumar Sah",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport = {
  themeColor: "#17181a",
  colorScheme: "dark",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

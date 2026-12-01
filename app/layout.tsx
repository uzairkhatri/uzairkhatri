import type { Metadata } from "next";
import SiteAnalytics from "@/components/SiteAnalytics";
import "@/app/globals.css";
import ScrollProgress from "@/components/ScrollProgress";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  metadataBase: new URL("https://uzairkhatri.com"),
  alternates: {
    canonical: "https://uzairkhatri.com",
  },
  title: {
    default: "Uzair Khatri — AI Solutions Architect & Technology Advisor",
    template: "%s | Uzair Khatri",
  },
  description:
    "Uzair Khatri is an AI Solutions Architect & Technology Advisor who helps businesses identify and solve valuable operational and growth problems through intelligent software architecture, multi-agent systems, and resilient engineering.",
  keywords: [
    "AI services",
    "web development",
    "SaaS application",
    "AI workflow",
    "AI Systems Architect",
    "AI Production Architect",
    "Agentic AI",
    "LangGraph Orchestration",
    "Multi-Agent Systems",
    "Full-Stack Next.js Developer",
    "SaaS Architecture",
    "FastAPI",
    "AWS",
    "Redis Redlock",
    "Stripe Connect",
    "RAG Architecture",
    "Uzair Khatri",
    "uzairkhatri",
    "Uzair Iqbal"
  ],
  authors: [{ name: "Uzair Khatri (Uzair Iqbal)" }],
  creator: "Uzair Khatri",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", type: "image/png", sizes: "32x32" },
      { url: "/favicon-16x16.png", type: "image/png", sizes: "16x16" },
    ],
    shortcut: "/favicon.ico",
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://uzairkhatri.com",
    siteName: "Uzair Khatri — AI Solutions Architect & Technology Advisor",
    title: "Uzair Khatri — AI Solutions Architect & Technology Advisor",
    description:
      "Enterprise AI architecture, multi-agent AI workflows, resilient SaaS systems, and technology advisory by Uzair Khatri. Don't bring me a technology requirement. Bring me a business problem.",
    images: [
      {
        url: "/img/og-image.png",
        width: 1200,
        height: 627,
        alt: "Uzair Khatri — AI Solutions Architect & Technology Advisor",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Uzair Khatri — AI Solutions Architect & Technology Advisor",
    description:
      "Enterprise AI architecture, multi-agent workflows, scalable systems, and technology advisory. Don't bring me a technology requirement. Bring me a business problem.",
    images: ["/img/og-image.png"],
  },
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&family=Inter:wght@400;500;600;700;800&family=Outfit:wght@500;600;700;800&family=Space+Mono:wght@400;700&display=swap"
        />
        <link
          rel="preload"
          as="image"
          href="/img/profile/hero-portrait.webp"
          type="image/webp"
          fetchPriority="high"
        />
        {/* Preconnect to Calendly to eliminate DNS/SSL handshake latency on review modal */}
        <link rel="preconnect" href="https://calendly.com" />
        <link rel="preconnect" href="https://assets.calendly.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://calendly.com" />
        <link rel="dns-prefetch" href="https://assets.calendly.com" />
        <JsonLd />
      </head>
      <body suppressHydrationWarning>
        <SiteAnalytics />
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}


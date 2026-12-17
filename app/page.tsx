import type { Metadata } from "next";
import Landing from "@/components/Landing";
import HomeOverview from "@/components/HomeOverview";
import Contact from "@/components/Contact";
import BookingModal from "@/components/BookingModal";
import { ProfilePageJsonLd } from "@/components/JsonLd";
import { CV_URL, EMAIL_URL, withBasePath } from "@/components/siteLinks";
import styles from "@/components/HomeOverview.module.css";

export const metadata: Metadata = {
  title: { absolute: "Uzair Khatri | AI Solutions Architect" },
  description: "Hands-on AI Solutions Architect with 14+ years in fintech, enterprise and SaaS. Ship production AI, fix architecture bottlenecks and prioritize fixes.",
  alternates: { canonical: "https://uzairkhatri.com/" },
};

export default function Home() {
  return (
    <main className={styles.home} data-home="minimal">
      <ProfilePageJsonLd />
      <Landing />
      <HomeOverview />
      <Contact />
      <footer className={styles.footer}>
        <span>© 2026 Uzair Khatri</span>
        <nav aria-label="Footer navigation">
          <a href={withBasePath("/services/ai-agents/")}>AI Agents</a>
          <a href={withBasePath("/library/")}>Problem Library</a>
          <a href={CV_URL} data-source="footer">CV</a>
          <a href="https://www.linkedin.com/in/uzair-khatri">LinkedIn</a>
          <a href="https://github.com/uzairkhatri">GitHub</a>
          <a href={EMAIL_URL}>Email</a>
        </nav>
      </footer>
      <BookingModal />
    </main>
  );
}

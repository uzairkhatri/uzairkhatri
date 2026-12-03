import type { Metadata } from "next";
import Landing from "@/components/Landing";
import HomeOverview from "@/components/HomeOverview";
import Contact from "@/components/Contact";
import BookingModal from "@/components/BookingModal";
import { CV_URL, EMAIL_URL, withBasePath } from "@/components/siteLinks";
import styles from "@/components/HomeOverview.module.css";

export const metadata: Metadata = { alternates: { canonical: "https://uzairkhatri.com/" } };

export default function Home() {
  return (
    <main className={styles.home} data-home="minimal">
      <Landing />
      <HomeOverview />
      <Contact />
      <footer className={styles.footer}>
        <span>© 2026 Uzair Khatri</span>
        <nav aria-label="Footer navigation">
          <a href={withBasePath("/insights/")}>Insights</a>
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

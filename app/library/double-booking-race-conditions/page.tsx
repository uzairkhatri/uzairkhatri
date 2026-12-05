import type { Metadata } from "next";
import styles from "@/app/library/library.module.css";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import AuthorBox from "@/components/AuthorBox";
import { withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";

const ogImage = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";
const canonicalUrl = "https://uzairkhatri.com/library/double-booking-race-conditions/";

export const metadata: Metadata = {
  title: "Why Two Customers Can Book the Same Slot (and Both Get Charged)",
  description:
    "Double bookings don't show up in testing. They show up at launch, when two customers click within milliseconds. How race conditions happen in booking and checkout flows, and how to stop them.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Why Two Customers Can Book the Same Slot — Uzair Khatri",
    description:
      "Two clicks 50 milliseconds apart, one seat, two charges. How to stop double bookings in marketplaces and checkout flows.",
    url: canonicalUrl,
    images: [{ url: ogImage, width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Two Customers Can Book the Same Slot — Uzair Khatri",
    description:
      "Two clicks 50 milliseconds apart, one seat, two charges. How to stop double bookings.",
    images: [ogImage],
  },
};

export default function DoubleBookingArticle() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "The Problem Library", url: "https://uzairkhatri.com/library/" },
          { name: "Why Two Customers Can Book the Same Slot", url: canonicalUrl },
        ]}
      />
      <TechArticleJsonLd
        title="Why Two Customers Can Book the Same Slot (and Both Get Charged)"
        description="How race conditions cause double bookings and double charges in marketplaces, and the reservation, locking and payment controls that prevent them."
        url={canonicalUrl}
        image={ogImage}
        datePublished="2026-12-04"
        dateModified="2026-12-04"
      />

      <SubPageNav backHref={withBasePath("/library/")} backLabel="Problem Library" />

      <header className={styles.articleHero}>
        <div className={styles.articleHeroInner}>
          <span className={styles.seriesTag}>What Would Uzair Do? · Issue #12</span>
          <h1 className={styles.articleTitle}>Why Two Customers Can Book the Same Slot (and Both Get Charged)</h1>
          <p className={styles.articleLead}>
            Imagine two customers click &ldquo;Book&rdquo; on the same slot, 50 milliseconds apart. Both see a confirmation.
            Both are charged. Only one of them gets the seat. Sequential tests can miss this race, because one person clicking repeatedly is not two people clicking at once.
          </p>
          <div className={styles.articleAuthorBar}>
            <span>By <strong>Uzair Khatri</strong> · AI Solutions Architect &amp; Technology Advisor</span>
            <span>·</span>
            <span>6 min read</span>
            <span>·</span>
            <time dateTime="2026-12-04">Published Dec 4, 2026</time>
          </div>
        </div>
      </header>

      <article className={styles.articleContent}>
        <div className={styles.articleInner}>
          <h2>1. Why It Passes Every Test</h2>
          <p>
            Most booking code does three things: check whether the slot is free, take the payment, then mark the slot
            as taken. With one customer that works every time. With two customers arriving together, both checks run
            before either booking is saved. Both see &ldquo;free&rdquo;. Both pay.
          </p>
          <p>
            The race may be brief and difficult to reproduce in sequential testing. It appears exactly when it hurts
            most: a launch, a flash sale, a popular instructor opening their calendar, a ticket release. The moments
            you care most about are the moments the bug comes out.
          </p>

          <h2>2. Where I Ran Into It</h2>
          <p>
            At <a href={withBasePath("/work/classflow/")}>ClassFlow</a>, a live tutoring marketplace, peak registration
            bursts created race conditions where multiple students tried to confirm the same teacher&apos;s time slot at
            the same moment. The failure we designed against was specific: two students clicking &ldquo;Book&rdquo;
            within 50ms of each other and both getting charged for a single instructor seat.
          </p>
          <p>
            A second, quieter version lived in payments. Unreliable networks dropped payment confirmations or delivered
            them twice, which could trigger a duplicate transfer, and instructor payouts were calculated by hand in
            spreadsheets every week.
          </p>

          <h2>3. How to Stop It</h2>
          <ol>
            <li>
              <strong>Reserve before you charge.</strong> Put a short, exclusive hold on the slot before the customer
              enters checkout. At ClassFlow, a distributed lock (Redis Redlock) held each slot for 45 seconds and
              released it when checkout completed.
            </li>
            <li>
              <strong>Tell the second customer immediately.</strong> The second request fails fast with &ldquo;this
              slot is being held by another student&rdquo;, before any payment is taken. A clear message beats a refund
              and an apology email.
            </li>
            <li>
              <strong>Have a fallback when the lock service is down.</strong> At ClassFlow the documented fallback was database row-level locking. For a new system, both the ordinary reservation path and fallback must enforce the same authoritative database invariant. A lease may expire before payment completes, so validate reservation ownership and expiry at commit, use a durable uniqueness constraint for confirmed bookings, and reconcile or refund late payments. Redis locks alone do not guarantee correctness across outages or expired leases.
            </li>
            <li>
              <strong>Make payments idempotent too.</strong> Verify payment webhook signatures and record each event ID
              atomically with the durable processing state, so duplicate confirmations can be acknowledged without triggering another payout. Handle dropped events through reconciliation and use provider idempotency for retries.
            </li>
          </ol>

          <h2>4. Questions to Ask Your Team This Week</h2>
          <ul>
            <li>If two customers book the last slot in the same second, who gets it, and is the other one charged?</li>
            <li>Do we hold inventory before payment, or check availability and hope?</li>
            <li>What happens to bookings if our cache or lock service goes down mid-sale?</li>
            <li>If our payment provider sends the same confirmation twice, do we pay out twice?</li>
            <li>Have we ever tested booking with many simultaneous users, or only one at a time?</li>
          </ul>
          <p>
            This applies well beyond tutoring: event tickets, appointment slots, limited stock, delivery windows, hotel
            rooms. Anywhere two people can want the last one of something, the race exists.
          </p>

          <p>
            Related reading:{" "}
            <a href={withBasePath("/library/duplicate-payments-webhook-retries/")}>Why Your System Pays the Same Customer Twice</a>,{" "}
            <a href={withBasePath("/library/growth-outpaces-software/")}>What to Do When Growth Outpaces Your Software</a>, and the{" "}
            <a href={withBasePath("/work/classflow/")}>ClassFlow marketplace case study</a>.
          </p>

          <AuthorBox />

          <div className={styles.inquiryCtaBox}>
            <h3 className={styles.inquiryCtaTitle}>Launching something people will rush to book?</h3>
            <p className={styles.inquiryCtaDesc}>
              A fixed-scope $250 Pre-Mortem examines one critical flow, such as booking, checkout or payouts, for race
              conditions and duplicate charges before launch day. You get 3–5 pages of findings and a 30-minute
              walkthrough.
            </p>
            <a className={styles.inquiryCtaBtn} href={withBasePath("/audit/")}>
              Explore The Architecture Pre-Mortem &rarr;
            </a>
          </div>
        </div>
      </article>

      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import styles from "@/app/library/library.module.css";
import SubPageNav from "@/components/SubPageNav";
import Footer from "@/components/Footer";
import AuthorBox from "@/components/AuthorBox";
import { withBasePath } from "@/components/siteLinks";
import { BreadcrumbJsonLd, TechArticleJsonLd } from "@/components/JsonLd";

const ogImage = "https://uzairkhatri.com/linkedin-featured/services.png?v=20260921";
const canonicalUrl = "https://uzairkhatri.com/library/duplicate-payments-webhook-retries/";

export const metadata: Metadata = {
  title: "Why Your System Pays the Same Customer Twice",
  description:
    "Payment partners retry webhooks, and every retry can credit a wallet again. How duplicate payouts happen on peak sale days, and the idempotency and ledger controls that stop them.",
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: "Why Your System Pays the Same Customer Twice — Uzair Khatri",
    description:
      "Duplicate webhooks turn into duplicate payouts on your busiest day. The controls that stop it, from a cashback platform pre-mortem.",
    url: canonicalUrl,
    images: [{ url: ogImage, width: 1734, height: 907 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Why Your System Pays the Same Customer Twice — Uzair Khatri",
    description:
      "Duplicate webhooks turn into duplicate payouts on your busiest day. The controls that stop it.",
    images: [ogImage],
  },
};

export default function DuplicatePaymentsArticle() {
  return (
    <div className={styles.page}>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://uzairkhatri.com/" },
          { name: "The Problem Library", url: "https://uzairkhatri.com/library/" },
          { name: "Why Your System Pays the Same Customer Twice", url: canonicalUrl },
        ]}
      />
      <TechArticleJsonLd
        title="Why Your System Pays the Same Customer Twice"
        description="How webhook retries become duplicate payouts on peak days, and the idempotency, ledger and settlement controls that prevent them."
        url={canonicalUrl}
        image={ogImage}
        datePublished="2026-12-04"
        dateModified="2026-12-04"
      />

      <SubPageNav backHref={withBasePath("/library/")} backLabel="Problem Library" />

      <header className={styles.articleHero}>
        <div className={styles.articleHeroInner}>
          <span className={styles.seriesTag}>What Would Uzair Do? · Issue #11</span>
          <h1 className={styles.articleTitle}>Why Your System Pays the Same Customer Twice</h1>
          <p className={styles.articleLead}>
            Nobody writes code that pays a customer twice. It happens because a partner sends the same message twice
            and your system politely believes it both times. It rarely shows up in testing. It shows up on your
            busiest day, when retries are most common and money moves fastest.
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
          <h2>1. How a Retry Becomes a Payout</h2>
          <p>
            Payment providers, affiliate networks and marketplaces tell your system about events through webhooks:
            &ldquo;this order was confirmed&rdquo;, &ldquo;this payment succeeded&rdquo;. If they don&apos;t receive a
            quick enough reply, they send the same message again. Some send it out of order. Under load, some send it
            several times.
          </p>
          <p>
            If your system treats every incoming message as new, each retry credits the wallet, issues the refund or
            triggers the payout again. On a normal day that might be a handful of cases a support agent catches. On a
            sale day, when partner traffic spikes and your servers reply more slowly, the retries multiply, and so do
            the duplicate payments.
          </p>

          <h2>2. Where I Ran Into It</h2>
          <p>
            At <a href={withBasePath("/work/savyour/")}>Savyour</a>, a cashback platform connecting affiliate networks to
            consumer wallets, mega-sale campaigns like 11.11 and Black Friday brought bursts of simultaneous webhooks
            from merchant partners. Those notifications arrived with unpredictable retries, out-of-order deliveries and
            duplicate payloads. Every one of them carried money. A single duplicate-processing bug would have credited
            real money to a user&apos;s wallet twice.
          </p>
          <p>
            A useful pre-mortem is to assume a duplicate credit on the busiest day, then work backwards to the ways it could happen. This is a hypothetical failure scenario, not a reported sale-day incident.
          </p>

          <h2>3. Four Controls That Stop Paying Twice</h2>
          <ol>
            <li>
              <strong>Prove the message is genuine.</strong> Verify each partner&apos;s cryptographic signature (HMAC)
              before doing anything else. Reject messages that fail signature validation before processing them.
            </li>
            <li>
              <strong>Remember what you have already processed.</strong> Give every event an idempotency key, check it
              atomically before processing, and keep it for longer than the partner&apos;s retry window. At Savyour,
              duplicates were answered with the same &ldquo;OK&rdquo; as the original, without touching the database,
              to avoid reprocessing known duplicates within the retention window. A Redis key alone is not a durable exactly-once guarantee: a worker can fail after taking the key or after committing a credit. Design the authoritative ledger transaction with a durable unique event or order identifier, atomic recording and reconciliation before acknowledging successful processing. Those are recommended safeguards, not additional claims about the historical implementation.
            </li>
            <li>
              <strong>Never overwrite a balance.</strong> Record every credit and debit as an immutable line in a
              double-entry ledger and compute balances from those lines. If something does go wrong, you can trace
              exactly where each rupee or dollar came from instead of running manual forensic queries.
            </li>
            <li>
              <strong>Don&apos;t pay before the money is real.</strong> Hold rewards in stages (Pending, Verified,
              Cleared) until the merchant&apos;s return window closes, to reduce payout exposure from returns. Late reversals still need reconciliation.
            </li>
          </ol>

          <h2>4. Questions to Ask Your Team This Week</h2>
          <ul>
            <li>If a partner sends the same payment webhook three times in one second, what happens? Has anyone tested it?</li>
            <li>How long do we remember processed event IDs, and is that longer than each partner&apos;s retry window?</li>
            <li>Can we rebuild any customer&apos;s balance from a list of recorded transactions, or only read a number from a column?</li>
            <li>Do we pay out before or after the refund or return window closes?</li>
            <li>Has our webhook handling been load-tested at sale-day volume, or only one request at a time?</li>
          </ul>
          <p>
            If any answer is &ldquo;I&apos;m not sure&rdquo;, you have found a financial risk worth investigating before customers encounter it.
          </p>

          <p>
            Related reading:{" "}
            <a href={withBasePath("/library/double-booking-race-conditions/")}>Why Two Customers Can Book the Same Slot</a>,{" "}
            <a href={withBasePath("/library/growth-outpaces-software/")}>What to Do When Growth Outpaces Your Software</a>, and the{" "}
            <a href={withBasePath("/work/savyour/")}>Savyour sale-day case study</a>.
          </p>

          <AuthorBox />

          <div className={styles.inquiryCtaBox}>
            <h3 className={styles.inquiryCtaTitle}>Not sure your payment flow survives a duplicate webhook?</h3>
            <p className={styles.inquiryCtaDesc}>
              A fixed-scope $250 Pre-Mortem examines one critical flow, such as webhook ingestion, payouts or balance
              updates, and identifies likely failure risks and recommended controls. You get 3–5 pages of findings and a 30-minute walkthrough.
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

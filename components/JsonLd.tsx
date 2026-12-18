const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": "https://uzairkhatri.com/#person",
  "name": "Uzair Khatri",
  "alternateName": ["uzairkhatri", "Uzair Iqbal", "Uzair Iqbal Khatri"],
  "jobTitle": "AI Solutions Architect & Technology Advisor",
  "url": "https://uzairkhatri.com",
  "image": "https://uzairkhatri.com/img/profile/hero-portrait.png",
  "email": "mailto:hello@uzairkhatri.com",
  "sameAs": [
    "https://www.linkedin.com/in/uzair-khatri",
    "https://github.com/uzairkhatri",
    "https://dev.to/uzairkhatri"
  ],
  "knowsAbout": [
    "AI Solutions Architecture",
    "Technology Advisory",
    "Business Problem Diagnosis",
    "Architecture Pre-Mortems",
    "Agentic AI Workflows",
    "LangGraph StateGraph Orchestration",
    "Web Development",
    "Next.js App Router & React 19",
    "SaaS Applications & Multi-Tenant Systems",
    "Retrieval-Augmented Generation (RAG)",
    "FastAPI & Python Microservices",
    "Redis Distributed Mutex & Locks (Redlock)",
    "Stripe Connect & Payout Ledgers",
    "Amazon Web Services (AWS)",
    "PostgreSQL & Database Scaling",
    "Java & Spring Boot",
    "PHP & Laravel",
    "IBM FileNet P8 Enterprise Content Management",
    "Magento, OpenCart & WordPress E-commerce",
    "ASP.NET & C#",
    "MongoDB, Redis & Cassandra",
    "Google Cloud Platform & Firebase",
    "Fintech & Cashback Platforms",
    "Life Insurance Workflow Automation",
    "Education & Tutoring Platforms"
  ],
  "description": "Uzair Khatri is an AI Solutions Architect & Technology Advisor with 14+ years of production engineering since 2012, across web and e-commerce, fintech, life insurance, education and production AI. He helps businesses solve valuable operational and growth problems through intelligent systems architecture, resilient automation, and production-grade AI."
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://uzairkhatri.com/#service",
  "name": "Uzair Khatri — AI Solutions Architecture & Technology Advisory",
  "url": "https://uzairkhatri.com",
  "image": "https://uzairkhatri.com/img/profile/hero-portrait.png",
  "email": "hello@uzairkhatri.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Karachi",
    "addressCountry": "PK"
  },
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Engineering Services & Architecture Reviews",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Production AI & Agentic Systems",
          "description": "AI agent orchestration, RAG architectures, evaluation, guardrails, failure recovery, and LLM cost controls."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Backend & Distributed Systems",
          "description": "Backend architecture, APIs, asynchronous processing, event-driven workflows, Redis Redlock concurrency, caching, and performance optimization."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Enterprise Architecture & Integrations",
          "description": "Enterprise integration architecture, workflow automation, system modernization, secure data flows, and technical delivery planning."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Production Architecture Pre-Mortem ($250)",
          "description": "Fixed-scope review of one agreed technical problem with 3–5 pages of prioritized findings, recommended remediation approaches, and a 30-minute walkthrough within 48 hours after scope acceptance, receipt of complete materials, and confirmed availability."
        }
      }
    ]
  }
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "What AI services does Uzair Khatri provide?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Uzair Khatri provides production-grade AI services including multi-agent runtime architecture (LangGraph), hybrid vector search & retrieval (RAG), deterministic guardrails, model failover strategies (OpenAI, Claude via AWS Bedrock), token cost control, and enterprise LLM observability."
      }
    },
    {
      "@type": "Question",
      "name": "How does Uzair Khatri build and scale SaaS applications?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Uzair architects SaaS applications with rock-solid data integrity, utilizing distributed locks (Redis Redlock) for concurrency safety, asynchronous worker queues (Celery/SQS), relational database optimization in PostgreSQL, and automated Stripe ledger reconciliation."
      }
    },
    {
      "@type": "Question",
      "name": "What web development technologies and frameworks are used?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "For web development, Uzair utilizes Next.js (App Router, Server Components), TypeScript, React 19, Tailwind CSS / Vanilla CSS Modules, and Cloudflare / AWS edge infrastructure."
      }
    },
    {
      "@type": "Question",
      "name": "What are agentic AI workflows and why are they necessary?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "AI workflows coordinate specialized autonomous agents (such as retrieval, summarization, and citation agents) with explicit memory contracts, retry limits, and dead-letter queues, ensuring that failure in one agent does not crash the entire customer-facing application."
      }
    },
    {
      "@type": "Question",
      "name": "How can I hire or consult with Uzair Khatri for AI or web projects?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "You can schedule a 30-minute architecture review session via Calendly at https://calendly.com/uz-khatri/30min or email directly at hello@uzairkhatri.com."
      }
    }
  ]
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://uzairkhatri.com/#website",
  "url": "https://uzairkhatri.com",
  "name": "Uzair Khatri — AI Solutions Architect & Technology Advisor",
  "description": "Portfolio and architecture case studies of Uzair Khatri — AI Solutions Architect & Technology Advisor.",
  "publisher": {
    "@id": "https://uzairkhatri.com/#person"
  }
};

export function FaqJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; url: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export function TechArticleJsonLd({
  title,
  description,
  url,
  image,
  datePublished = "2026-11-29",
  dateModified = "2026-11-29",
}: {
  title: string;
  description: string;
  url: string;
  image?: string;
  datePublished?: string;
  dateModified?: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "headline": title,
    "description": description,
    "url": url,
    "datePublished": datePublished,
    "dateModified": dateModified,
    "image": image || "https://uzairkhatri.com/linkedin-featured/case-studies.png?v=20260921",
    "author": {
      "@type": "Person",
      "@id": "https://uzairkhatri.com/#person",
      "name": "Uzair Khatri",
    },
    "publisher": {
      "@type": "Person",
      "@id": "https://uzairkhatri.com/#person",
      "name": "Uzair Khatri",
    },
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

const profilePageSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": "https://uzairkhatri.com/about/#profilepage",
  "url": "https://uzairkhatri.com/about/",
  "name": "Uzair Khatri — AI Solutions Architect & Technology Advisor",
  "isPartOf": {
    "@id": "https://uzairkhatri.com/#website"
  },
  "mainEntity": {
    "@id": "https://uzairkhatri.com/#person"
  }
};

/** ProfilePage describes the dedicated About page only. Person/WebSite remain site-wide. */
export function ProfilePageJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageSchema) }}
    />
  );
}

export default function JsonLd({ includeFaq = false }: { includeFaq?: boolean }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      {includeFaq && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
        />
      )}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}

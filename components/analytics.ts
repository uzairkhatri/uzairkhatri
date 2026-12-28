import { BASE_PATH, BOOKING_URL } from "./siteLinks";

export const MEASUREMENT_ID = "G-1LXS5Z6GJ6";
const OPT_OUT_KEY = "portfolio-analytics-disabled";
const ATTRIBUTION_KEY = "portfolio-attribution-v1";
const DEDUPE_STORAGE_KEY = "portfolio-conv-dedupe-v1";

export interface AttributionContext {
  landingPath: string;
  currentPath: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm: string;
  referrerHost: string;
}

declare global {
  interface Window {
    dataLayer?: any[];
    gtag?: (...args: any[]) => void;
    "ga-disable-G-1LXS5Z6GJ6"?: boolean;
    portfolioAnalyticsInitialized?: boolean;
    portfolioAttributionMemory?: AttributionContext;
    portfolioConvDedupe?: Record<string, number>;
  }
}

function sanitizeParam(value: string | null | undefined, maxLen = 80): string {
  if (!value) return "";
  return value.replace(/[\r\n\t]/g, " ").trim().slice(0, maxLen);
}

function getSafeReferrerHost(): string {
  if (typeof document === "undefined" || !document.referrer) return "";
  try {
    const refUrl = new URL(document.referrer);
    if (["uzairkhatri.com", "www.uzairkhatri.com"].includes(refUrl.hostname)) return "";
    return sanitizeParam(refUrl.hostname, 100);
  } catch {
    return "";
  }
}

/**
 * Captures and persists first-touch non-PII session attribution (pathname, UTM tags, referrer host).
 */
export function captureAttribution(): AttributionContext | null {
  if (typeof window === "undefined") return null;
  const params = new URLSearchParams(window.location.search);
  const currentPath = sanitizeParam(window.location.pathname || "/", 160) || "/";

  let existing: Partial<AttributionContext> | null = window.portfolioAttributionMemory || null;
  if (!existing) {
    try {
      const raw = window.sessionStorage?.getItem(ATTRIBUTION_KEY);
      if (raw) existing = JSON.parse(raw);
    } catch {
      existing = null;
    }
  }

  const incomingUtmSource = sanitizeParam(params.get("utm_source"), 80);
  const incomingUtmMedium = sanitizeParam(params.get("utm_medium"), 80);
  const incomingUtmCampaign = sanitizeParam(params.get("utm_campaign"), 80);
  const incomingUtmContent = sanitizeParam(params.get("utm_content"), 80);
  const incomingUtmTerm = sanitizeParam(params.get("utm_term"), 80);

  // Preserve the first landing, even when it was untagged. A later tagged
  // navigation must not rewrite the campaign that originally brought the visitor.
  const isFirstTouch = !sanitizeParam(existing?.landingPath, 160);
  const context: AttributionContext = {
    landingPath: sanitizeParam(existing?.landingPath, 160) || currentPath,
    currentPath,
    utmSource: isFirstTouch ? incomingUtmSource : sanitizeParam(existing?.utmSource, 80),
    utmMedium: isFirstTouch ? incomingUtmMedium : sanitizeParam(existing?.utmMedium, 80),
    utmCampaign: isFirstTouch ? incomingUtmCampaign : sanitizeParam(existing?.utmCampaign, 80),
    utmContent: isFirstTouch ? incomingUtmContent : sanitizeParam(existing?.utmContent, 80),
    utmTerm: isFirstTouch ? incomingUtmTerm : sanitizeParam(existing?.utmTerm, 80),
    referrerHost: sanitizeParam(existing?.referrerHost, 100) || getSafeReferrerHost(),
  };

  window.portfolioAttributionMemory = context;
  try {
    window.sessionStorage?.setItem(ATTRIBUTION_KEY, JSON.stringify(context));
  } catch {
    // Fallback to in-memory window storage when sessionStorage is restricted.
  }
  return context;
}

export function getAttributionContext(): AttributionContext | null {
  return captureAttribution();
}

function shouldDeduplicateConversion(dedupeKey: string, ttlMs = 30 * 60 * 1000): boolean {
  if (typeof window === "undefined") return false;
  const now = Date.now();
  const mem = (window.portfolioConvDedupe = window.portfolioConvDedupe || {});
  if (mem[dedupeKey] && now - mem[dedupeKey] < ttlMs) return true;

  try {
    const raw = window.sessionStorage?.getItem(DEDUPE_STORAGE_KEY);
    const stored: Record<string, number> = raw ? JSON.parse(raw) : {};
    if (stored[dedupeKey] && now - stored[dedupeKey] < ttlMs) {
      mem[dedupeKey] = stored[dedupeKey];
      return true;
    }
    stored[dedupeKey] = now;
    window.sessionStorage?.setItem(DEDUPE_STORAGE_KEY, JSON.stringify(stored));
  } catch {
    // Continue with in-memory dedupe when sessionStorage is unavailable.
  }
  mem[dedupeKey] = now;
  return false;
}

export function isAnalyticsAllowed() {
  if (typeof window === "undefined") return false;
  if (window.location.protocol !== "https:" ||
      !["uzairkhatri.com", "www.uzairkhatri.com"].includes(window.location.hostname)) return false;
  if (window["ga-disable-G-1LXS5Z6GJ6"]) return false;
  try {
    const params = new URLSearchParams(window.location.search);
    if (params.get("analytics") === "off" || params.get("test") === "true" || params.get("optout") === "true") {
      return false;
    }
    return window.localStorage.getItem(OPT_OUT_KEY) !== "true";
  } catch {
    // Fail closed when the browser cannot read a saved testing preference.
    return false;
  }
}

export function initializeAnalytics() {
  if (typeof window === "undefined") return false;
  captureAttribution();
  const params = new URLSearchParams(window.location.search);
  const preference = params.get("analytics");
  const isTest = params.get("test") === "true" || params.get("optout") === "true";
  try {
    if (preference === "off" || isTest) window.localStorage.setItem(OPT_OUT_KEY, "true");
    if (preference === "on" && !isTest) window.localStorage.removeItem(OPT_OUT_KEY);
  } catch {
    window["ga-disable-G-1LXS5Z6GJ6"] = true;
    return false;
  }
  if (!isAnalyticsAllowed()) {
    window["ga-disable-G-1LXS5Z6GJ6"] = true;
    return false;
  }
  if (!window.portfolioAnalyticsInitialized) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer!.push(arguments); };
    window.gtag("js", new Date());
    window.gtag("config", MEASUREMENT_ID);
    window.portfolioAnalyticsInitialized = true;
  }
  return true;
}

export function trackEvent(eventName: string, params?: Record<string, any>) {
  if (isAnalyticsAllowed() && typeof window.gtag === "function") {
    try {
      window.gtag("event", eventName, params);
    } catch {
      // Graceful fallback if adblockers block gtag
    }
  }
}

function buildAttributionEventFields(): Record<string, string> {
  const attr = getAttributionContext();
  if (!attr) return {};
  const fields: Record<string, string> = { landing_path: attr.landingPath };
  if (attr.utmSource) fields.utm_source = attr.utmSource;
  if (attr.utmMedium) fields.utm_medium = attr.utmMedium;
  if (attr.utmCampaign) fields.utm_campaign = attr.utmCampaign;
  return fields;
}

export function trackLeadSubmission(stage: string, method: string = "contact_form", referenceId?: string) {
  if (!isAnalyticsAllowed()) return;
  const dedupeKey = referenceId ? `lead:${referenceId}` : `lead:${stage}:${method}`;
  if (shouldDeduplicateConversion(dedupeKey, referenceId ? 24 * 60 * 60 * 1000 : 15 * 1000)) return;
  trackEvent("generate_lead", {
    event_category: "Conversion",
    event_label: stage,
    lead_type: stage,
    method,
    value: 1,
    ...buildAttributionEventFields(),
  });
}

export function trackAuditSubmission(stack: string, bottleneck: string, referenceId?: string) {
  if (!isAnalyticsAllowed()) return;
  const dedupeKey = referenceId ? `audit:${referenceId}` : `audit:${stack}:${bottleneck}`;
  if (shouldDeduplicateConversion(dedupeKey, referenceId ? 24 * 60 * 60 * 1000 : 15 * 1000)) return;
  trackEvent("audit_request", {
    event_category: "Conversion",
    event_label: `${stack} - ${bottleneck}`,
    stack,
    bottleneck,
    value: 1,
    ...buildAttributionEventFields(),
  });
}

export function trackBookingClick(source: string = "general") {
  if (!isAnalyticsAllowed()) return;
  trackEvent("booking_click", {
    event_category: "Conversion",
    event_label: source,
    source,
    page_path: window.location.pathname,
    value: 1,
    ...buildAttributionEventFields(),
  });
}

export function trackBookingScheduled(source: string = "calendly_modal_embed") {
  if (!isAnalyticsAllowed()) return;
  trackEvent("booking_scheduled", {
    event_category: "Conversion",
    event_label: source,
    source,
    page_path: window.location.pathname,
    value: 1,
    ...buildAttributionEventFields(),
  });
}

export function trackRecruiterCta(ctaAction: string, source: string = "page_link") {
  if (!isAnalyticsAllowed()) return;
  if (shouldDeduplicateConversion(`recruiter:${ctaAction}:${source}`, 10 * 1000)) return;
  trackEvent("recruiter_cta_click", {
    event_category: "Intent",
    cta_action: ctaAction,
    source,
    page_path: window.location.pathname,
    ...buildAttributionEventFields(),
  });
}

function normalizeUrlWithoutParams(url: URL): string {
  return `${url.origin}${url.pathname.replace(/\/$/, "")}`;
}

export function trackLinkClick(event: MouseEvent) {
  if (!isAnalyticsAllowed()) return;
  if (event.type === "click" ? event.button !== 0 : event.type !== "auxclick" || event.button !== 1) return;
  if (!(event.target instanceof Element)) return;
  const anchor = event.target.closest<HTMLAnchorElement>("a[href]");
  if (!anchor) return;
  if (
    anchor.getAttribute("role") === "tab" &&
    event.type === "click" &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  ) {
    return;
  }
  const source = anchor.getAttribute("data-source") ||
    anchor.closest("section[id], nav, footer")?.getAttribute("id") || "page_link";
  const destination = new URL(anchor.href, window.location.href);

  // 1. Calendly booking intent
  if (normalizeUrlWithoutParams(destination) === BOOKING_URL ||
      (destination.origin === window.location.origin &&
       [`${BASE_PATH}/book`, `${BASE_PATH}/book/`, `${BASE_PATH}/book/index.html`].includes(destination.pathname))) {
    trackBookingClick(source);
    return;
  }

  // 2. Outbound developer & recruiter network links (no query strings or PII)
  if (destination.hostname === "github.com") {
    trackEvent("github_outbound_click", {
      destination_path: destination.pathname,
      source,
      page_path: window.location.pathname,
    });
    return;
  }

  if (destination.hostname === "www.linkedin.com" || destination.hostname === "linkedin.com") {
    trackEvent("linkedin_outbound_click", {
      destination_path: destination.pathname,
      source,
      page_path: window.location.pathname,
    });
    return;
  }

  // 3. Explicit non-CV recruiter CTAs (never double-fire on CV links)
  const recruiterAction = anchor.getAttribute("data-recruiter-cta");
  // Current CV plus the legacy file name, which stays published so old links keep working.
  const cvFiles = ["Uzair-Khatri-AI-Solutions-Architect-CV.pdf", "Uzair-Iqbal-AI-Architect-CV.pdf"];
  const cvFile = cvFiles.find((f) => destination.pathname === `${BASE_PATH}/${f}`);
  if (destination.origin === window.location.origin && cvFile) {
    if (shouldDeduplicateConversion(`resume:${cvFile}:${source}`, 10 * 1000)) return;
    trackEvent("resume_download", {
      event_category: "Intent",
      file_name: cvFile,
      source,
      page_path: window.location.pathname,
      ...buildAttributionEventFields(),
    });
    return;
  }

  if (recruiterAction) {
    trackRecruiterCta(recruiterAction, source);
    return;
  }

  if (destination.origin !== window.location.origin) return;

  // A click is intent, not a submitted inquiry or a qualified lead.
  if (destination.pathname === `${BASE_PATH}/` && destination.hash === "#contact-card") {
    trackEvent("inquiry_cta_click", {
      source,
      page_path: window.location.pathname,
      ...buildAttributionEventFields(),
    });
    return;
  }

  // Audit landing-page and form intent are separate from an accepted request.
  // Ignore same-page plain navigation; only the form jump is a meaningful step.
  const auditPath = `${BASE_PATH}/audit`;
  const isAuditPath = (pathname: string) => pathname === auditPath || pathname === auditPath + "/";
  if (isAuditPath(destination.pathname)) {
    const requestForm = destination.hash === "#request-audit";
    if (requestForm || !isAuditPath(window.location.pathname)) {
      trackEvent("audit_cta_click", {
        source,
        page_path: window.location.pathname,
        audit_step: requestForm ? "request_form" : "offer_page",
        ...buildAttributionEventFields(),
      });
    }
    return;
  }

  // 4. Internal case study navigation
  const workPrefix = `${BASE_PATH}/work/`;
  if (!destination.pathname.startsWith(workPrefix)) return;
  const slug = destination.pathname.slice(workPrefix.length).replace(/\/$/, "");
  if (!/^[a-z0-9-]+$/.test(slug)) return;
  trackEvent("case_study_click", {
    case_study: slug,
    source,
    page_path: window.location.pathname,
    destination_path: destination.pathname,
  });
}

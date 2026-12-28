const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");
const { test } = require("node:test");
const ts = require("typescript");

// Run the actual client modules with an isolated browser and no network access.
function setup(url = "https://uzairkhatri.com/", options = {}) {
  const storage = options.storage || new Map();
  const session = options.session || new Map();
  const location = new URL(url);
  const win = {
    location,
    sessionStorage: {
      getItem: (key) => session.get(key) || null,
      setItem: (key, value) => session.set(key, value),
    },
    localStorage: {
      getItem: (key) => storage.get(key) || null,
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key),
    },
  };
  if (options.blockStorage) Object.defineProperty(win, "localStorage", { get() { throw new Error("Blocked"); } });
  class Element {
    constructor(href, source, parentId, role = null, recruiterCta = null) {
      this.href = href ? new URL(href, win.location.href).href : undefined;
      this.source = source;
      this.parentId = parentId;
      this.role = role;
      this.recruiterCta = recruiterCta;
    }
    closest(selector) {
      if (selector === "a[href]") return this.anchor || (this.href ? this : null);
      return this.parentId ? { getAttribute: () => this.parentId } : null;
    }
    getAttribute(name) {
      if (name === "data-source") return this.source;
      if (name === "role") return this.role;
      if (name === "data-recruiter-cta") return this.recruiterCta;
      return null;
    }
  }
  const effects = [];
  const listeners = new Map();
  const enabled = [];
  const context = vm.createContext({
    window: options.ssr ? undefined : win,
    Element, URL, URLSearchParams, Date,
    process: { env: { NEXT_PUBLIC_BASE_PATH: options.basePath || "" } },
    document: {
      addEventListener(type, listener, capture) { assert.equal(capture, true); listeners.set(type, listener); },
      removeEventListener(type, listener, capture) { assert.equal(capture, true); assert.equal(listeners.get(type), listener); listeners.delete(type); },
    },
  });
  const cache = new Map();
  function load(name) {
    if (cache.has(name)) return cache.get(name).exports;
    const filename = path.join(__dirname, "..", "components", name);
    const code = ts.transpileModule(readFileSync(filename, "utf8"), {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2017, jsx: ts.JsxEmit.ReactJSX },
    }).outputText;
    const module = { exports: {} };
    cache.set(name, module);
    const localRequire = (id) => {
      if (id === "react") return { useEffect: (fn) => effects.push(fn), useState: () => [false, (value) => enabled.push(value)], useRef: (v) => ({ current: v }) };
      if (id === "react/jsx-runtime") return require(id);
      if (id === "next/script") return { __esModule: true, default: () => null };
      if (id.endsWith(".module.css")) return { __esModule: true, default: {} };
      if (id.startsWith("./")) return load(id.slice(2) + ".ts");
      throw new Error(`Unexpected dependency: ${id}`);
    };
    vm.runInContext(`(function(require, module, exports) { ${code}\n})`, context, { filename })(localRequire, module, module.exports);
    return module.exports;
  }
  const api = load("analytics.ts");
  const events = () => (win.dataLayer || []).map((entry) => Array.from(entry)).filter((entry) => entry[0] === "event");
  function click(href, source, extra = {}) {
    api.trackLinkClick({ type: "click", button: 0, target: new Element(href, source), ...extra });
  }
  return { api, win, storage, events, click, Element, load, effects, listeners, enabled };
}

test("server rendering never starts analytics or throws for lead/booking events", () => {
  const { api } = setup(undefined, { ssr: true });
  assert.equal(api.initializeAnalytics(), false);
  api.trackLeadSubmission("prototype");
  api.trackBookingClick();
});

for (const url of ["http://localhost:3000/", "http://127.0.0.1:3017/", "http://[::1]:3000/", "https://preview.example.com/", "https://uzairkhatri.github.io/", "https://uzairkhatri.com.example.org/", "http://uzairkhatri.com/"]) {
  test(`no initialization or events on ${url}`, () => {
    const { api, win, events } = setup(url);
    assert.equal(api.initializeAnalytics(), false);
    api.trackLeadSubmission("test");
    api.trackBookingClick();
    assert.equal(win.gtag, undefined);
    assert.equal(events().length, 0);
  });
}

test("both production hostnames initialize once and queue events before the tag loads", () => {
  for (const host of ["uzairkhatri.com", "www.uzairkhatri.com"]) {
    const { api, win, events } = setup(`https://${host}/`);
    assert.equal(api.initializeAnalytics(), true);
    assert.equal(api.initializeAnalytics(), true);
    assert.equal(win.dataLayer.length, 2);
    api.trackLeadSubmission("production", "api_contact");
    assert.equal(events()[0][1], "generate_lead");
    assert.equal(events()[0][2].method, "api_contact");
  }
});

test("testing opt-out persists across pages, and an explicit on URL restores it on reload", () => {
  const first = setup("https://uzairkhatri.com/?analytics=off");
  assert.equal(first.api.initializeAnalytics(), false);
  assert.equal(first.win["ga-disable-G-1LXS5Z6GJ6"], true);
  const next = setup("https://uzairkhatri.com/work/efu-life/", { storage: first.storage });
  assert.equal(next.api.initializeAnalytics(), false);
  next.api.trackLeadSubmission("test");
  assert.equal(next.events().length, 0);
  const reset = setup("https://uzairkhatri.com/?analytics=on", { storage: first.storage });
  assert.equal(reset.api.initializeAnalytics(), true);
  assert.equal(setup("http://localhost:3000/?analytics=on").api.initializeAnalytics(), false);
});

test("QA query aliases disable analytics and persist without emitting lead events", () => {
  for (const query of ["test=true", "optout=true", "analytics=on&test=true"]) {
    const state = setup("https://uzairkhatri.com/?" + query);
    assert.equal(state.api.initializeAnalytics(), false);
    assert.equal(state.api.isAnalyticsAllowed(), false);
    assert.equal(state.win["ga-disable-G-1LXS5Z6GJ6"], true);
    state.api.trackLeadSubmission("Idea / MVP");
    const next = setup("https://uzairkhatri.com/", { storage: state.storage });
    assert.equal(next.api.initializeAnalytics(), false);
  }
});

test("blocked storage and existing GA disable preference fail closed", () => {
  const blocked = setup(undefined, { blockStorage: true });
  assert.equal(blocked.api.initializeAnalytics(), false);
  assert.equal(blocked.win.gtag, undefined);
  const disabled = setup();
  disabled.win["ga-disable-G-1LXS5Z6GJ6"] = true;
  assert.equal(disabled.api.initializeAnalytics(), false);
});

test("booking tracking covers ordinary, keyboard, modified, middle and modal-direct clicks", () => {
  const { api, click, events } = setup("https://uzairkhatri.com/work/efu-life/");
  api.initializeAnalytics();
  for (const extra of [{}, { detail: 0 }, { ctrlKey: true }, { metaKey: true }, { type: "auxclick", button: 1 }]) {
    click("https://calendly.com/uz-khatri/30min", "contact_section", extra);
  }
  click("https://calendly.com/uz-khatri/30min", "booking_modal_direct");
  assert.equal(events().length, 6);
  assert.ok(events().every((entry) => entry[1] === "booking_click"));
  assert.equal(events()[0][2].page_path, "/work/efu-life/");
  assert.equal(events()[5][2].source, "booking_modal_direct");
});

test("contact anchors, external links, right clicks and work index links are not booking/case-study events", () => {
  const { api, click, events } = setup();
  api.initializeAnalytics();
  for (const href of ["/#contact", "/work/", "/services/ai-audit/", "mailto:hello@uzairkhatri.com", "https://example.com/work/efu-life/"]) click(href);
  click("https://calendly.com/uz-khatri/30min", "test", { type: "auxclick", button: 2 });
  assert.equal(events().length, 0);
});

test("case-study links include slug/source, omit query strings, and support base paths and nested SVGs", () => {
  for (const basePath of ["", "/portfolio"]) {
    const { api, Element, events } = setup(undefined, { basePath });
    api.initializeAnalytics();
    const icon = new Element();
    icon.anchor = new Element(`${basePath}/work/efu-life/?private=value#architecture`, undefined, "work");
    api.trackLinkClick({ type: "click", button: 0, target: icon });
    assert.equal(events().length, 1);
    assert.equal(events()[0][1], "case_study_click");
    assert.equal(events()[0][2].case_study, "efu-life");
    assert.equal(events()[0][2].source, "work");
    assert.equal(events()[0][2].destination_path, `${basePath}/work/efu-life/`);
  }
});

test("ad blocker errors do not break navigation or form completion", () => {
  const { api, win } = setup();
  api.initializeAnalytics();
  win.gtag = () => { throw new Error("Blocked"); };
  assert.doesNotThrow(() => api.trackBookingClick());
  assert.doesNotThrow(() => api.trackLeadSubmission("test"));
});

test("root registers one capture listener per gesture and cleans up across Strict Mode remounts", () => {
  const state = setup();
  state.load("SiteAnalytics.tsx").default();
  const cleanup = state.effects[0]();
  assert.deepEqual(state.enabled, [true]);
  assert.equal(state.listeners.size, 2);
  const target = new state.Element("https://calendly.com/uz-khatri/30min", "contact_section");
  state.listeners.get("click")({ type: "click", button: 0, target });
  assert.equal(state.events().length, 1);
  cleanup();
  assert.equal(state.listeners.size, 0);
  state.effects[0]();
  assert.equal(state.win.dataLayer.length, 3);
  assert.equal(state.listeners.size, 2);
});

test("root does not enable a script or listeners for local previews or opted-out visitors", () => {
  for (const url of ["http://localhost:3000/", "https://uzairkhatri.com/?analytics=off"]) {
    const state = setup(url);
    assert.equal(state.load("SiteAnalytics.tsx").default(), null);
    state.effects[0]();
    assert.equal(state.enabled.length, 0);
    assert.equal(state.listeners.size, 0);
    assert.equal(state.win.gtag, undefined);
  }
});

test("unmodified Selected Work tab clicks do not fire case_study_click, while modified/middle clicks and CTA links do", () => {
  const { api, Element, events } = setup("https://uzairkhatri.com/");
  api.initializeAnalytics();
  const tabEl = new Element("/work/savyour/", undefined, "work", "tab");
  api.trackLinkClick({ type: "click", button: 0, target: tabEl });
  assert.equal(events().length, 0);

  api.trackLinkClick({ type: "click", button: 0, metaKey: true, target: tabEl });
  api.trackLinkClick({ type: "auxclick", button: 1, target: tabEl });
  const ctaEl = new Element("/work/savyour/", "selected-work", "work", null);
  api.trackLinkClick({ type: "click", button: 0, target: ctaEl });
  assert.equal(events().length, 3);
  assert.ok(events().every((entry) => entry[1] === "case_study_click"));
});

test("booking_click remains distinct from booking_scheduled and fails closed off production", () => {
  const { api, click, events } = setup("https://uzairkhatri.com/");
  api.initializeAnalytics();
  click("https://calendly.com/uz-khatri/30min", "contact_section");
  api.trackBookingScheduled("calendly_modal_embed");
  assert.equal(events().length, 2);
  assert.equal(events()[0][1], "booking_click");
  assert.equal(events()[1][1], "booking_scheduled");

  const local = setup("http://localhost:3000/");
  local.api.initializeAnalytics();
  local.api.trackBookingScheduled("calendly_modal_embed");
  assert.equal(local.events().length, 0);
});

test("booking_click handles UTM parameters and trailing slashes on Calendly links", () => {
  const { api, click, events } = setup("https://uzairkhatri.com/");
  api.initializeAnalytics();
  click("https://calendly.com/uz-khatri/30min/?utm_source=linkedin&email=secret@test.com", "hero_nav");
  assert.equal(events().length, 1);
  assert.equal(events()[0][1], "booking_click");
  assert.equal(events()[0][2].source, "hero_nav");
  assert.equal(JSON.stringify(events()[0][2]).includes("secret@test.com"), false);
});

test("CV downloads, recruiter CTAs, GitHub, and LinkedIn clicks emit distinct non-duplicate events without query/PII leakage", () => {
  const { api, Element, events } = setup("https://uzairkhatri.com/audit/");
  api.initializeAnalytics();

  api.trackLinkClick({
    type: "click",
    button: 0,
    target: new Element("/Uzair-Iqbal-AI-Architect-CV.pdf?token=ignore", "audit_recruiter_banner"),
  });
  api.trackLinkClick({
    type: "click",
    button: 0,
    target: new Element("/case-studies/", "engagement_recruiter", "services", null, "engagement_recruiter_case_studies"),
  });
  api.trackLinkClick({
    type: "click",
    button: 0,
    target: new Element("https://github.com/uzairkhatri/production-rag-reference?ref=private", "contact_section"),
  });
  api.trackLinkClick({
    type: "click",
    button: 0,
    target: new Element("https://www.linkedin.com/in/uzair-khatri/?trk=private", "contact_section"),
  });

  assert.equal(events().length, 4);
  assert.deepEqual(
    Array.from(events(), (e) => e[1]),
    ["resume_download", "recruiter_cta_click", "github_outbound_click", "linkedin_outbound_click"]
  );
  assert.equal(events()[0][2].file_name, "Uzair-Iqbal-AI-Architect-CV.pdf");
  assert.equal(events()[1][2].cta_action, "engagement_recruiter_case_studies");
  assert.equal(events()[2][2].destination_path, "/uzairkhatri/production-rag-reference");
  assert.equal(events()[3][2].destination_path, "/in/uzair-khatri/");
  assert.equal(JSON.stringify(events()).includes("token=ignore"), false);
  assert.equal(JSON.stringify(events()).includes("ref=private"), false);
});

test("Calendly scheduled message validator rejects untrusted origins, wrong source windows, and malformed payloads", () => {
  const { load } = setup("https://uzairkhatri.com/");
  const { validateCalendlyScheduledMessage } = load("BookingModal.tsx");
  const trustedWin = { name: "calendly-iframe" };
  const otherWin = { name: "spoof-window" };

  const validMsg = {
    origin: "https://calendly.com",
    source: trustedWin,
    data: {
      event: "calendly.event_scheduled",
      payload: {
        event: { uri: "https://api.calendly.com/scheduled_events/EV123" },
        invitee: { uri: "https://api.calendly.com/scheduled_events/EV123/invitees/INV456" },
      },
    },
  };
  const ok = validateCalendlyScheduledMessage(validMsg, trustedWin);
  assert.equal(ok.valid, true);
  assert.ok(ok.dedupeKey.includes("EV123"));

  // Spoofed origins
  assert.equal(validateCalendlyScheduledMessage({ ...validMsg, origin: "https://evil.com" }, trustedWin).valid, false);
  assert.equal(validateCalendlyScheduledMessage({ ...validMsg, origin: "http://calendly.com" }, trustedWin).valid, false);

  // Untrusted source window
  assert.equal(validateCalendlyScheduledMessage({ ...validMsg, source: otherWin }, trustedWin).valid, false);
  assert.equal(validateCalendlyScheduledMessage({ ...validMsg, source: null }, trustedWin).valid, false);
  assert.equal(validateCalendlyScheduledMessage(validMsg, null).valid, false);

  // Wrong event names & invalid payload structures
  assert.equal(validateCalendlyScheduledMessage({ ...validMsg, data: { event: "calendly.event_type_viewed", payload: {} } }, trustedWin).valid, false);
  assert.equal(validateCalendlyScheduledMessage({ ...validMsg, data: { event: "calendly.event_scheduled" } }, trustedWin).valid, false);
  assert.equal(validateCalendlyScheduledMessage({ ...validMsg, data: { event: "calendly.event_scheduled", payload: {} } }, trustedWin).valid, false);
  assert.equal(validateCalendlyScheduledMessage({ ...validMsg, data: "calendly.event_scheduled" }, trustedWin).valid, false);
});

test("First-touch UTM attribution persists across navigation and duplicate conversion submissions are suppressed", () => {
  const { load, win, events } = setup("https://uzairkhatri.com/library/reduce-operational-costs/?utm_source=devto&utm_medium=article&utm_campaign=launch_01");
  const api = load("analytics.ts");
  assert.equal(api.initializeAnalytics(), true);

  const attr = api.getAttributionContext();
  assert.equal(attr.landingPath, "/library/reduce-operational-costs/");
  assert.equal(attr.utmSource, "devto");
  assert.equal(attr.utmMedium, "article");
  assert.equal(attr.utmCampaign, "launch_01");

  // Simulate SPA/page navigation to contact without UTM params
  win.location = new URL("https://uzairkhatri.com/#contact");
  api.trackLeadSubmission("In Production", "api_contact", "INQ-1234ABCD");
  api.trackLeadSubmission("In Production", "api_contact", "INQ-1234ABCD"); // Duplicate referenceId must not emit again

  const leadEvents = events().filter((e) => e[1] === "generate_lead");
  assert.equal(leadEvents.length, 1);
  assert.equal(leadEvents[0][2].landing_path, "/library/reduce-operational-costs/");
  assert.equal(leadEvents[0][2].utm_source, "devto");
  assert.equal(leadEvents[0][2].utm_campaign, "launch_01");
});

test("a later tagged URL cannot overwrite session first-touch attribution, including an untagged first visit", () => {
  for (const tagged of [true, false]) {
    const session = new Map();
    const firstPath = "/library/ai-or-conventional-automation/";
    const first = setup("https://uzairkhatri.com" + firstPath + (tagged ? "?utm_source=linkedin&utm_medium=social&utm_campaign=episode_01" : ""), { session });
    first.api.initializeAnalytics();

    // Full page navigation creates a fresh browser JS context, keeping the tab's sessionStorage.
    const later = setup("https://uzairkhatri.com/?utm_source=tiktok&utm_medium=video&utm_campaign=episode_02#contact-card", { session });
    later.api.initializeAnalytics();
    const next = later.api.getAttributionContext();
    assert.equal(next.landingPath, firstPath);
    assert.equal(next.currentPath, "/");
    assert.equal(next.utmSource, tagged ? "linkedin" : "");
    assert.equal(next.utmMedium, tagged ? "social" : "");
    assert.equal(next.utmCampaign, tagged ? "episode_01" : "");
  }
});

test("homepage and library inquiry clicks emit a non-conversion event with first-touch fields and no destination query", () => {
  for (const basePath of ["", "/portfolio"]) {
    const page = basePath + "/library/ai-or-conventional-automation/";
    const { api, click, events } = setup("https://uzairkhatri.com" + page + "?utm_source=linkedin&utm_medium=social&utm_campaign=episode_01", { basePath });
    api.initializeAnalytics();
    click(basePath + "/?private=hidden%40example.invalid#contact-card", "library_ai_vs_automation");
    click(basePath + "/#contact-card", "homepage_hero", { type: "auxclick", button: 1 });
    click(basePath + "/#contact");
    click(basePath + "/other/#contact-card");
    click("https://example.com" + basePath + "/#contact-card");
    click(basePath + "/#contact-card", "homepage_hero", { type: "auxclick", button: 2 });
    assert.equal(events().length, 2);
    for (const [index, [, name, params]] of events().entries()) {
      assert.equal(name, "inquiry_cta_click");
      assert.equal(params.source, index ? "homepage_hero" : "library_ai_vs_automation");
      assert.equal(params.page_path, page);
      assert.equal(params.landing_path, page);
      assert.equal(params.utm_source, "linkedin");
      assert.equal(params.utm_medium, "social");
      assert.equal(params.utm_campaign, "episode_01");
      assert.deepEqual(Object.keys(params).sort(), ["landing_path", "page_path", "source", "utm_campaign", "utm_medium", "utm_source"]);
    }
  }
});

test("inquiry intent does not bypass opt-outs or preview analytics restrictions", () => {
  for (const url of ["https://uzairkhatri.com/?test=true", "https://preview.example.com/", "http://localhost:3000/"]) {
    const { api, click, events } = setup(url);
    assert.equal(api.initializeAnalytics(), false);
    click("/#contact-card", "homepage_hero");
    assert.equal(events().length, 0);
  }
});

test("booking intent and verified embed completion preserve first-touch campaign across navigation", () => {
  const first = setup("https://uzairkhatri.com/library/ai-or-conventional-automation/?utm_source=instagram&utm_medium=social&utm_campaign=workflow_01");
  first.api.initializeAnalytics();
  first.win.location = new URL("https://uzairkhatri.com/?utm_source=other&utm_campaign=later");
  first.click("https://calendly.com/uz-khatri/30min?email=private%40example.invalid", "hero");
  first.api.trackBookingScheduled();
  assert.deepEqual(Array.from(first.events(), e => e[1]), ["booking_click", "booking_scheduled"]);
  for (const [, , params] of first.events()) {
    assert.equal(params.landing_path, "/library/ai-or-conventional-automation/");
    assert.equal(params.utm_source, "instagram");
    assert.equal(params.utm_medium, "social");
    assert.equal(params.utm_campaign, "workflow_01");
    assert.equal(params.page_path, "/");
    assert.equal(JSON.stringify(params).includes("private"), false);
  }
});

test("same-origin booking shortlinks record intent only, including base paths, and exclude lookalikes", () => {
  for (const basePath of ["", "/portfolio"]) {
    const { api, click, events } = setup("https://uzairkhatri.com/?utm_source=github", { basePath });
    api.initializeAnalytics();
    for (const suffix of ["/book", "/book/", "/book/index.html"]) click(basePath + suffix + "?private=ignored");
    click("https://example.com" + basePath + "/book");
    click(basePath + "/book-other");
    assert.equal(events().length, 3);
    assert.ok(events().every(e => e[1] === "booking_click" && e[2].utm_source === "github"));
    assert.equal(JSON.stringify(events()).includes("ignored"), false);
  }
});


test("audit offer and form clicks record distinct intent steps without treating them as leads", () => {
  for (const basePath of ["", "/portfolio"]) {
    const { api, win, click, events } = setup("https://uzairkhatri.com" + basePath + "/?utm_source=linkedin&utm_medium=social&utm_campaign=architecture_review", { basePath });
    api.initializeAnalytics();
    click(basePath + "/audit/?private=ignored", "hero_premortem");
    click(basePath + "/audit/#request-audit", "case_study", {type:"auxclick",button:1});
    win.location = new URL("https://uzairkhatri.com" + basePath + "/audit/");
    click("#request-audit", "obituary");
    click(basePath + "/audit/", "nav");
    click("https://example.com" + basePath + "/audit/");
    click(basePath + "/audit-other/");
    click("#request-audit", "ignored", {type:"auxclick",button:2});
    assert.equal(events().length,3);
    assert.deepEqual(Array.from(events(),e=>e[1]),["audit_cta_click","audit_cta_click","audit_cta_click"]);
    assert.deepEqual(Array.from(events(),e=>e[2].audit_step),["offer_page","request_form","request_form"]);
    assert.ok(events().every(e=>e[2].utm_source==="linkedin" && e[2].landing_path===basePath+"/"));
    assert.ok(!JSON.stringify(events()).includes("ignored"));
    api.trackAuditSubmission("Python","Production Architecture Pre-Mortem ($250 Flat)","AUD-12345678");
    api.trackAuditSubmission("Python","Production Architecture Pre-Mortem ($250 Flat)","AUD-12345678");
    assert.equal(events().length,4);
    assert.equal(events()[3][1],"audit_request");
  }
});

test("audit intent respects production and analytics opt-out boundaries",()=>{
  for(const url of ["http://localhost:3000/","https://preview.example.com/","https://uzairkhatri.com/?analytics=off"]){
    const {api,click,events}=setup(url);
    assert.equal(api.initializeAnalytics(),false);
    click("/audit/","hero_premortem");
    click("/audit/#request-audit","case_study");
    assert.equal(events().length,0);
  }
});

test("homepage hero hiring CV link emits exactly one resume_download with its own source and no recruiter double-fire", () => {
  const { api, Element, events } = setup("https://uzairkhatri.com/");
  api.initializeAnalytics();
  api.trackLinkClick({ type: "click", button: 0, target: new Element("/Uzair-Iqbal-AI-Architect-CV.pdf", "hero_hiring_cv", null, null, "should_not_fire") });
  assert.equal(events().length, 1);
  assert.equal(events()[0][1], "resume_download");
  assert.equal(events()[0][2].source, "hero_hiring_cv");
  assert.equal(events().some((e) => e[1] === "recruiter_cta_click"), false);
  assert.equal(events()[0][2].file_name, "Uzair-Iqbal-AI-Architect-CV.pdf");
  assert.equal(events()[0][2].page_path, "/");
});

test("homepage hero hiring CV link sends nothing on non-production hosts", () => {
  for (const url of ["http://localhost:3000/", "https://preview.example.com/"]) {
    const { api, Element, events } = setup(url);
    api.initializeAnalytics();
    api.trackLinkClick({ type: "click", button: 0, target: new Element("/Uzair-Iqbal-AI-Architect-CV.pdf", "hero_hiring_cv") });
    assert.equal(events().length, 0, url);
  }
});

test("new Uzair Khatri CV file emits one resume_download with its own file name", () => {
  const { api, Element, events } = setup("https://uzairkhatri.com/about/");
  api.initializeAnalytics();
  api.trackLinkClick({ type: "click", button: 0, target: new Element("/Uzair-Khatri-AI-Solutions-Architect-CV.pdf", "about_page_cv", null, null, "should_not_fire") });
  assert.equal(events().length, 1);
  assert.equal(events()[0][1], "resume_download");
  assert.equal(events()[0][2].file_name, "Uzair-Khatri-AI-Solutions-Architect-CV.pdf");
  assert.equal(events()[0][2].source, "about_page_cv");
});

test("resume_download and recruiter_cta_click preserve first-touch attribution and deduplicate rapid clicks", () => {
  const { api, win, Element, events } = setup("https://uzairkhatri.com/?utm_source=linkedin&utm_medium=social&utm_campaign=payment_lab");
  api.initializeAnalytics();
  win.location = new URL("https://uzairkhatri.com/about/");
  const cvEl = new Element("/Uzair-Khatri-AI-Solutions-Architect-CV.pdf", "about_page_cv");
  api.trackLinkClick({ type: "click", button: 0, target: cvEl });
  api.trackLinkClick({ type: "click", button: 0, target: cvEl });
  api.trackRecruiterCta("hiring_inquiry", "hero_button");
  api.trackRecruiterCta("hiring_inquiry", "hero_button");
  assert.equal(events().length, 2);
  for (const [, name, params] of events()) {
    assert.ok(["resume_download", "recruiter_cta_click"].includes(name));
    assert.equal(params.event_category, "Intent");
    assert.equal(params.landing_path, "/");
    assert.equal(params.utm_source, "linkedin");
    assert.equal(params.utm_medium, "social");
    assert.equal(params.utm_campaign, "payment_lab");
  }
});

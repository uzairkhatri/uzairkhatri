"use client";

import React, { useRef, useState } from "react";
import styles from "./Contact.module.css";
import {
  BOOKING_URL,
  CV_URL,
  EMAIL_ADDRESS,
  EMAIL_URL,
  withBasePath,
} from "./siteLinks";
import { getAttributionContext, trackLeadSubmission, trackRecruiterCta } from "./analytics";

const inquiryOptions = [
  "Idea / MVP",
  "In Production",
  "$250 Pre-Mortem",
  "Hiring / Role",
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Contact() {
  const [projectStage, setProjectStage] = useState<string>("Idea / MVP");
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
    _gotcha: "",
  });
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [deliveryRef, setDeliveryRef] = useState("");
  const submitting = useRef(false);
  const recruiterIntentTracked = useRef(false);
  const [errorMessage, setErrorMessage] = useState("");
  const emailFallback = `mailto:${EMAIL_ADDRESS}?subject=${encodeURIComponent(
    "Inquiry (" + projectStage + ") from " + formState.name
  )}&body=${encodeURIComponent(
    "From: " +
      formState.name +
      " (" +
      formState.email +
      ")\n\n[Inquiry Type: " +
      projectStage +
      "]\n\n" +
      formState.message
  )}`;

  const messagePlaceholder =
    projectStage === "Hiring / Role"
      ? "Share the role title (e.g., Principal AI Architect / Staff Backend), team scope, location/remote model, and timeline..."
      : projectStage === "$250 Pre-Mortem"
      ? "Describe the one technical problem or bottleneck you want scoped for the $250 Pre-Mortem..."
      : "Describe your business problem: what is the operational bottleneck, what have you tried, and what outcome do you need?";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting.current) return;
    const trimmedEmail = formState.email.trim();
    if (!formState.name.trim() || !formState.message.trim()) {
      setErrorMessage("Please enter your name and inquiry details.");
      setStatus("error");
      return;
    }
    if (!EMAIL_RE.test(trimmedEmail)) {
      setErrorMessage("Please enter a valid work or contact email address.");
      setStatus("error");
      return;
    }

    // Honeypot check: If filled by automated bot, silently reset without triggering analytics or API
    if (formState._gotcha) {
      setDeliveryRef("");
      setStatus("success");
      setFormState({ name: "", email: "", message: "", _gotcha: "" });
      return;
    }

    submitting.current = true;
    setStatus("submitting");
    setErrorMessage("");
    setDeliveryRef("");

    const endpoint = withBasePath("/api/contact");
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 15000);

    try {
      const attribution = getAttributionContext();
      const response = await fetch(endpoint, {
        method: "POST",
        signal: controller.signal,
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: formState.name.trim().slice(0, 100),
          email: trimmedEmail.slice(0, 100),
          message: formState.message.trim().slice(0, 3000),
          stage: projectStage,
          _gotcha: formState._gotcha,
          attribution,
        }),
      });

      const result = await response.json();
      const referenceId =
        typeof result?.referenceId === "string" ? result.referenceId.trim() : "";
      if (
        response.ok &&
        result?.success === true &&
        result?.dispatched === true &&
        referenceId
      ) {
        setDeliveryRef(referenceId);
        trackLeadSubmission(projectStage, "api_contact", referenceId);
        setStatus("success");
        setFormState({ name: "", email: "", message: "", _gotcha: "" });
      } else {
        const apiError =
          response.status >= 400 &&
          response.status < 500 &&
          typeof result?.error === "string" &&
          result.error.trim()
            ? result.error.trim()
            : "Mail transport dispatch was not confirmed";
        throw Object.assign(new Error(apiError), { status: response.status });
      }
    } catch (err: unknown) {
      const errObj = err as { name?: string; status?: number; message?: string } | null;
      if (errObj?.name === "AbortError") {
        setErrorMessage(
          "The dispatch request timed out before confirmation. Your message is still intact—try again, or open an email draft directly."
        );
      } else if (errObj?.status && errObj.status >= 400 && errObj.status < 500 && errObj.message) {
        setErrorMessage(errObj.message);
      } else {
        setErrorMessage(
          "We couldn't confirm mail dispatch. Your message is still intact—try again, or open an email draft directly."
        );
      }
      setStatus("error");
    } finally {
      window.clearTimeout(timeout);
      submitting.current = false;
    }
  };

  return (
    <section className={styles.section} id="contact" aria-labelledby="contact-title">
      <div className={styles.container}>
        <div className={styles.dossierFrame}>
          <div className={styles.stageGrid}>
            <div className={styles.leftCol}>
              <h2 className={styles.heading} id="contact-title">Let's solve it.</h2>
              <p className={styles.subtitle}>Tell me what's holding your business back. I'll help you identify the risks and decide whether AI is the right answer.</p>
              <a href={BOOKING_URL} target="_blank" rel="noreferrer" data-booking-direct data-source="contact_section" className={styles.goldBtn}>Book a free 30-minute call &#8599;</a>
              <a href={EMAIL_URL} data-source="contact_section">{EMAIL_ADDRESS}</a>
            </div>
            <div className={styles.rightCol} id="contact-card">
              <div className={styles.formPanel}>
                <div className={styles.formHeader}>
                  <h3 className={styles.formHeading}>Send a message</h3>
                </div>

                {status === "success" ? (
                  <div className={styles.formSuccess} role="status">
                    <div className={styles.successIconStage}>
                      <svg
                        className={styles.successCheck}
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="20 6 9 17 4 12" />
                      </svg>
                    </div>
                    <strong>Message queued for delivery.</strong>
                    <p>
                      {deliveryRef
                        ? `Reference: ${deliveryRef}. Your inquiry comes directly to me. I'll respond as soon as possible.`
                        : "Your inquiry comes directly to me. I'll respond as soon as possible."}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setDeliveryRef("");
                        setStatus("idle");
                      }}
                      className={styles.resetFormBtn}
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubmit}
                    className={styles.form}
                    aria-busy={status === "submitting"}
                  >
                    {/* Honeypot field for anti-bot spam defense */}
                    <input
                      type="text"
                      name="_gotcha"
                      tabIndex={-1}
                      autoComplete="off"
                      style={{ display: "none" }}
                      value={formState._gotcha}
                      onChange={(e) =>
                        setFormState({ ...formState, _gotcha: e.target.value })
                      }
                      aria-hidden="true"
                    />

                    <div className={styles.formRow}>
                      <label className={styles.fieldGroup}>
                        <span className={styles.fieldLabel}>Name</span>
                        <input
                          type="text"
                          placeholder="Jane Doe"
                          aria-label="Name"
                          name="name"
                          autoComplete="name"
                          disabled={status === "submitting"}
                          required
                          maxLength={100}
                          value={formState.name}
                          onChange={(e) =>
                            setFormState({ ...formState, name: e.target.value })
                          }
                          className={styles.input}
                        />
                      </label>
                      <label className={styles.fieldGroup}>
                        <span className={styles.fieldLabel}>Work Email</span>
                        <input
                          type="email"
                          placeholder="jane@company.com"
                          aria-label="Work Email"
                          name="email"
                          autoComplete="email"
                          disabled={status === "submitting"}
                          required
                          maxLength={100}
                          value={formState.email}
                          onChange={(e) =>
                            setFormState({ ...formState, email: e.target.value })
                          }
                          className={styles.input}
                        />
                      </label>
                    </div>

                    <div
                      className={styles.stageTrack}
                      role="radiogroup"
                      aria-label="Inquiry type or system stage"
                    >
                      {inquiryOptions.map((stage) => {
                        const active = projectStage === stage;
                        return (
                          <button
                            key={stage}
                            type="button"
                            disabled={status === "submitting"}
                            className={`${styles.stageBtn} ${
                              active ? styles.stageBtnActive : ""
                            }`}
                            onClick={() => {
                              setProjectStage(stage);
                              if (stage === "Hiring / Role" && !recruiterIntentTracked.current) {
                                recruiterIntentTracked.current = true;
                                trackRecruiterCta("hiring_role_selected", "contact_section");
                              }
                            }}
                            aria-checked={active}
                            role="radio"
                          >
                            {stage}
                          </button>
                        );
                      })}
                    </div>

                    {projectStage === "$250 Pre-Mortem" && (
                      <div className={styles.contextHint}>
                        <span>
                          Fixed-scope review of one agreed technical problem (3–5 pages + 30-min walkthrough).
                        </span>
                        <a href={withBasePath("/audit/#pricing-tiers")}>
                          Compare Tiers &rarr;
                        </a>
                      </div>
                    )}

                    {projectStage === "Hiring / Role" && (
                      <div className={styles.contextHint}>
                        <span>
                          Open to Principal / Staff AI &amp; Backend Engineering roles (remote / Dubai / GCC).
                        </span>
                        <a
                          href={CV_URL}
                          target="_blank"
                          rel="noreferrer"
                          data-source="contact_hiring_hint"
                        >
                          Open CV (PDF) &rarr;
                        </a>
                      </div>
                    )}

                    <label className={styles.fieldGroup}>
                      <span className={styles.fieldLabel}>Inquiry details</span>
                      <textarea
                        placeholder={messagePlaceholder}
                        aria-label="Inquiry details"
                        name="message"
                        disabled={status === "submitting"}
                        required
                        maxLength={3000}
                        rows={4}
                        value={formState.message}
                        onChange={(e) =>
                          setFormState({ ...formState, message: e.target.value })
                        }
                        className={styles.textarea}
                      />
                    </label>

                    {status === "error" && (
                      <div className={styles.formError}>
                        <p role="alert">{errorMessage}</p>
                        <a href={emailFallback}>Open email draft &rarr;</a>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className={styles.goldBtn}
                    >
                      <span>
                        {status === "submitting"
                          ? "Dispatching..."
                          : status === "error"
                          ? "Try again"
                          : projectStage === "Hiring / Role"
                          ? "Send Hiring / Role Inquiry"
                          : projectStage === "$250 Pre-Mortem"
                          ? "Request Scope Confirmation"
                          : "Send Inquiry"}
                      </span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>

                    <p className={styles.formFootnote}>
                      Your message comes directly to me.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

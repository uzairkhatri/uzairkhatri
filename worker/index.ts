export interface EmailSendResult {
  messageId?: string;
}

export interface Env {
  ASSETS: {
    fetch: typeof fetch;
  };
  EMAIL: {
    send: (message: {
      to: string;
      from: string;
      subject: string;
      text: string;
      html?: string;
      replyTo?: string;
    }) => Promise<EmailSendResult>;
  };
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

interface RawAttribution {
  landingPath?: unknown;
  currentPath?: unknown;
  utmSource?: unknown;
  utmMedium?: unknown;
  utmCampaign?: unknown;
  referrerHost?: unknown;
}

function formatAttributionSummary(raw: unknown): string {
  if (!raw || typeof raw !== "object") return "Direct / Unspecified";
  const attr = raw as RawAttribution;
  const clean = (v: unknown, max = 100) =>
    typeof v === "string" ? v.replace(/[\r\n\t]/g, " ").trim().slice(0, max) : "";

  const landing = clean(attr.landingPath, 160);
  const current = clean(attr.currentPath, 160);
  const source = clean(attr.utmSource, 80);
  const medium = clean(attr.utmMedium, 80);
  const campaign = clean(attr.utmCampaign, 80);
  const referrer = clean(attr.referrerHost, 100);

  const parts: string[] = [];
  if (landing) parts.push(`Landing: ${landing}`);
  if (current && current !== landing) parts.push(`Page: ${current}`);
  if (source || medium || campaign) {
    parts.push(`UTM: ${[source || "-", medium || "-", campaign || "-"].join(" / ")}`);
  }
  if (referrer) parts.push(`Ref: ${referrer}`);
  return parts.length > 0 ? parts.join(" | ") : "Direct / Unspecified";
}

function jsonResponse(payload: Record<string, unknown>, status = 200): Response {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "Content-Type": "application/json" },
  });
}

async function parseJsonBody<T>(request: Request): Promise<T | null> {
  try {
    const parsed = await request.json();
    if (!parsed || typeof parsed !== "object") return null;
    return parsed as T;
  } catch {
    return null;
  }
}

function generatePublicRef(prefix: "INQ" | "AUD"): string {
  const uuid =
    typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
      ? crypto.randomUUID().replace(/-/g, "").slice(0, 8).toUpperCase()
      : Math.random().toString(36).slice(2, 10).toUpperCase();
  return `${prefix}-${uuid}`;
}

class MailTransportError extends Error {
  status: number;
  constructor(message: string, status = 500) {
    super(message);
    this.status = status;
  }
}

async function dispatchEmail(
  env: Env,
  route: string,
  referenceId: string,
  message: {
    to: string;
    from: string;
    subject: string;
    text: string;
    html?: string;
    replyTo?: string;
  }
): Promise<void> {
  if (!env?.EMAIL || typeof env.EMAIL.send !== "function") {
    throw new MailTransportError("Email delivery service is unavailable.", 500);
  }

  const sendResult = await env.EMAIL.send(message);
  const messageId =
    typeof sendResult?.messageId === "string" ? sendResult.messageId.trim() : "";

  if (!messageId) {
    throw new MailTransportError(
      "Mail transport did not confirm delivery acceptance.",
      502
    );
  }

  // Log only non-PII route and opaque public referenceId server-side.
  // Note: Cloudflare EMAIL.send resolution means transport accepted the message, not final inbox delivery.
  console.log("Email accepted by transport", { route, referenceId });
}

function handleDispatchError(err: unknown, route: string, fallback: string): Response {
  if (err instanceof MailTransportError) {
    console.error("Email dispatch rejected", { route, status: err.status });
    return jsonResponse({ success: false, error: err.message }, err.status);
  }

  const errObj = err as { code?: string; status?: number } | null;
  const status = typeof errObj?.status === "number" ? errObj.status : 500;
  console.error("Email dispatch failed", { route, code: errObj?.code, status });

  return jsonResponse({ success: false, error: fallback }, status);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);

    // Server-side /book shortlink redirect to Calendly (invoked before static assets via run_worker_first)
    if (url.pathname === "/book" || url.pathname === "/book/" || url.pathname === "/book/index.html") {
      return new Response(null, {
        status: 302,
        headers: {
          Location: `https://calendly.com/uz-khatri/30min${url.search}`,
          "Cache-Control": "no-store",
        },
      });
    }

    if ((url.pathname === "/api/audit" || url.pathname === "/api/contact") && request.method !== "POST") {
      return jsonResponse({ error: "Method not allowed." }, 405);
    }

    if (url.pathname === "/api/audit" && request.method === "POST") {
      try {
        const body = await parseJsonBody<{
          name?: string;
          email?: string;
          company?: string;
          stage?: string;
          stack?: string;
          bottleneck?: string;
          repoOrDiagram?: string;
          message?: string;
          _gotcha?: string;
          attribution?: unknown;
        }>(request);

        if (!body) {
          return jsonResponse({ error: "Invalid JSON request body." }, 400);
        }

        if (body._gotcha) {
          return jsonResponse({ success: true, dispatched: false });
        }

        const name = (body.name || "").trim().slice(0, 100);
        const email = (body.email || "").trim().slice(0, 100);
        const company = (body.company || "").trim().slice(0, 100);
        const stage = (body.stage || "Production").trim().slice(0, 80);
        const stack = (body.stack || "").trim().slice(0, 200);
        const bottleneck = (body.bottleneck || "").trim().slice(0, 200);
        const repoOrDiagram = (body.repoOrDiagram || "").trim().slice(0, 300);
        const rawMessage = (body.message || "").trim().slice(0, 4000);

        if (!name || !email || !rawMessage) {
          return jsonResponse(
            { error: "Name, email, and description are required." },
            400
          );
        }

        if (!EMAIL_RE.test(email)) {
          return jsonResponse(
            { error: "Please provide a valid email address." },
            400
          );
        }

        const nowFormatted = new Date().toUTCString();
        const referenceId = generatePublicRef("AUD");
        const attributionSummary = formatAttributionSummary(body.attribution);

        const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <title>AI Architecture Pre-Mortem Request</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0b0d0e; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #ffffff;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #0b0d0e; padding: 36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 640px; background-color: #131618; border: 1px solid rgba(216, 173, 100, 0.4); border-radius: 12px; overflow: hidden; box-shadow: 0 16px 40px rgba(0,0,0,0.6);">
          <tr>
            <td style="background: linear-gradient(90deg, #c59b53, #d8ad64, #c59b53); height: 4px;"></td>
          </tr>
          <tr>
            <td style="padding: 28px 32px 20px 32px; border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
              <span style="display: inline-block; font-family: 'SF Mono', Consolas, monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #d8ad64; margin-bottom: 8px;">UZAIRKHATRI.COM &bull; ARCHITECTURE TRIAGE DISPATCH</span>
              <h1 style="margin: 0; font-size: 22px; font-weight: 800; color: #ffffff;">🚨 New AI Architecture Pre-Mortem Request</h1>
            </td>
          </tr>
          <tr>
            <td style="padding: 24px 32px 16px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Client Name</td>
                  <td style="padding: 7px 0; font-size: 15px; color: #ffffff; font-weight: 600;">${escapeHtml(name)}</td>
                </tr>
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Work Email</td>
                  <td style="padding: 7px 0; font-size: 15px; color: #d8ad64; font-weight: 600;">
                    <a href="mailto:${escapeHtml(email)}" style="color: #d8ad64; text-decoration: none;">${escapeHtml(email)}</a>
                  </td>
                </tr>
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Company / URL</td>
                  <td style="padding: 7px 0; font-size: 14px; color: #ffffff;">${escapeHtml(company || "N/A")}</td>
                </tr>
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Primary Fire</td>
                  <td style="padding: 7px 0; font-size: 14px; color: #ff7675; font-weight: 700;">${escapeHtml(bottleneck || "N/A")}</td>
                </tr>
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Stack</td>
                  <td style="padding: 7px 0; font-size: 14px; color: #ffffff;">${escapeHtml(stack || "N/A")}</td>
                </tr>
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Repo / Spec</td>
                  <td style="padding: 7px 0; font-size: 14px; color: #74b9ff;">
                    ${repoOrDiagram ? `<a href="${escapeHtml(repoOrDiagram)}" style="color: #74b9ff; text-decoration: underline;" target="_blank">${escapeHtml(repoOrDiagram)}</a>` : "N/A"}
                  </td>
                </tr>
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Reference</td>
                  <td style="padding: 7px 0; font-size: 13px; color: #d8ad64; font-family: 'SF Mono', monospace; font-weight: 700;">${escapeHtml(referenceId)}</td>
                </tr>
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Received</td>
                  <td style="padding: 7px 0; font-size: 13px; color: #8e9594; font-family: 'SF Mono', monospace;">${nowFormatted}</td>
                </tr>
                <tr>
                  <td width="140" style="padding: 7px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', monospace; font-weight: 700;">Attribution</td>
                  <td style="padding: 7px 0; font-size: 12px; color: #b6c2c0; font-family: 'SF Mono', monospace;">${escapeHtml(attributionSummary)}</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding: 8px 32px 28px 32px;">
              <div style="font-size: 11px; font-family: 'SF Mono', monospace; text-transform: uppercase; letter-spacing: 0.08em; color: #8e9594; margin-bottom: 10px; font-weight: 700;">System Context &amp; Details:</div>
              <div style="background-color: #0b0d0e; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; padding: 20px; font-size: 14px; line-height: 1.65; color: #f0f3f2; white-space: pre-wrap; word-break: break-word;">${escapeHtml(rawMessage)}</div>
            </td>
          </tr>
          <tr>
            <td style="padding: 0 32px 32px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="center">
                    <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: AI Architecture Pre-Mortem - Uzair Khatri (${name})`)}" style="display: inline-block; width: 100%; text-align: center; background-color: #d8ad64; color: #111418; font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; padding: 14px 24px; border-radius: 999px; text-decoration: none; box-sizing: border-box; box-shadow: 0 4px 14px rgba(216, 173, 100, 0.3);">
                      Reply Directly to ${escapeHtml(name)} &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

        const text = `============================================================
🚨 UZAIRKHATRI.COM • NEW AI ARCHITECTURE PRE-MORTEM REQUEST
============================================================

CLIENT DETAILS
------------------------------------------------------------
Reference:     ${referenceId}
Name:          ${name}
Email:         ${email}
Company:       ${company || "N/A"}
Stage:         ${stage}
Stack:         ${stack || "N/A"}
Primary Fire:  ${bottleneck || "N/A"}
Repo / Link:   ${repoOrDiagram || "N/A"}
Attribution:   ${attributionSummary}
Timestamp:     ${nowFormatted}

DETAILS
------------------------------------------------------------
${rawMessage}

------------------------------------------------------------
Quick Reply: mailto:${email}?subject=${encodeURIComponent(`Re: AI Architecture Pre-Mortem - Uzair Khatri (${name})`)}
============================================================`;

        await dispatchEmail(env, "/api/audit", referenceId, {
          to: "uz.khatri@gmail.com",
          from: "hello@uzairkhatri.com",
          subject: `🚨 [AI Pre-Mortem Request] [${referenceId}]: ${name} (${company || stack || "Production"})`,
          text,
          html,
          replyTo: email,
        });

        return jsonResponse({
          success: true,
          dispatched: true,
          deliveryStatus: "accepted_by_transport",
          referenceId,
        });
      } catch (err: unknown) {
        return handleDispatchError(err, "/api/audit", "Failed to dispatch audit email");
      }
    }

    if (url.pathname === "/api/contact" && request.method === "POST") {
      try {
        const body = await parseJsonBody<{
          name?: string;
          email?: string;
          message?: string;
          stage?: string;
          _gotcha?: string;
          attribution?: unknown;
        }>(request);

        if (!body) {
          return jsonResponse({ error: "Invalid JSON request body." }, 400);
        }

        // Anti-bot honeypot check: If filled, return silent non-dispatched response
        if (body._gotcha) {
          return jsonResponse({ success: true, dispatched: false });
        }

        const name = (body.name || "").trim().slice(0, 100);
        const email = (body.email || "").trim().slice(0, 100);
        let rawMessage = (body.message || "").trim().slice(0, 3000);
        let stage = (body.stage || "").trim().slice(0, 50);

        if (!name || !email || !rawMessage) {
          return jsonResponse(
            { error: "Name, email, and message are required." },
            400
          );
        }

        if (!EMAIL_RE.test(email)) {
          return jsonResponse(
            { error: "Please provide a valid email address." },
            400
          );
        }

        // Parse project stage if embedded in message
        const stageMatch = rawMessage.match(/^\[Project Stage:\s*([^\]]+)\]\s*/i);
        if (stageMatch) {
          if (!stage) stage = stageMatch[1].trim();
          rawMessage = rawMessage.replace(stageMatch[0], "").trim();
        }
        if (!stage) stage = "General";

        const nowFormatted = new Date().toUTCString();
        const referenceId = generatePublicRef("INQ");
        const attributionSummary = formatAttributionSummary(body.attribution);

        // High-contrast, executive branded HTML email
        const html = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Architecture Inquiry from ${escapeHtml(name)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #0b0d0e; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased; color: #ffffff;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color: #0b0d0e; padding: 36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width: 620px; background-color: #131618; border: 1px solid rgba(216, 173, 100, 0.28); border-radius: 12px; overflow: hidden; box-shadow: 0 16px 40px rgba(0,0,0,0.6);">
          
          <!-- Gold Accent Top Bar -->
          <tr>
            <td style="background: linear-gradient(90deg, #c59b53, #d8ad64, #c59b53); height: 4px;"></td>
          </tr>

          <!-- Header -->
          <tr>
            <td style="padding: 28px 32px 20px 32px; border-bottom: 1px solid rgba(255, 255, 255, 0.08);">
              <span style="display: inline-block; font-family: 'SF Mono', Consolas, Monaco, monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.12em; text-transform: uppercase; color: #d8ad64; margin-bottom: 8px;">UZAIRKHATRI.COM &bull; ARCHITECTURE DISPATCH</span>
              <h1 style="margin: 0; font-size: 22px; font-weight: 800; color: #ffffff; line-height: 1.25;">New Architecture Inquiry</h1>
            </td>
          </tr>

          <!-- Sender Details Table -->
          <tr>
            <td style="padding: 24px 32px 16px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td width="130" style="padding: 9px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', Consolas, monospace; font-weight: 700; letter-spacing: 0.06em;">Client Name</td>
                  <td style="padding: 9px 0; font-size: 15px; color: #ffffff; font-weight: 600;">${escapeHtml(name)}</td>
                </tr>
                <tr>
                  <td width="130" style="padding: 9px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', Consolas, monospace; font-weight: 700; letter-spacing: 0.06em;">Client Email</td>
                  <td style="padding: 9px 0; font-size: 15px; color: #d8ad64; font-weight: 600;">
                    <a href="mailto:${escapeHtml(email)}" style="color: #d8ad64; text-decoration: none;">${escapeHtml(email)}</a>
                  </td>
                </tr>
                <tr>
                  <td width="130" style="padding: 9px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', Consolas, monospace; font-weight: 700; letter-spacing: 0.06em;">Project Stage</td>
                  <td style="padding: 9px 0;">
                    <span style="display: inline-block; padding: 4px 12px; border-radius: 999px; background-color: rgba(197, 155, 83, 0.16); border: 1px solid rgba(216, 173, 100, 0.45); color: #d8ad64; font-size: 12px; font-weight: 700; font-family: 'SF Mono', Consolas, monospace; letter-spacing: 0.05em;">
                      ${escapeHtml(stage)}
                    </span>
                  </td>
                </tr>
                <tr>
                  <td width="130" style="padding: 9px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', Consolas, monospace; font-weight: 700; letter-spacing: 0.06em;">Reference</td>
                  <td style="padding: 9px 0; font-size: 13px; color: #d8ad64; font-family: 'SF Mono', Consolas, monospace; font-weight: 700;">${escapeHtml(referenceId)}</td>
                </tr>
                <tr>
                  <td width="130" style="padding: 9px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', Consolas, monospace; font-weight: 700; letter-spacing: 0.06em;">Received</td>
                  <td style="padding: 9px 0; font-size: 13px; color: #8e9594; font-family: 'SF Mono', Consolas, monospace;">${nowFormatted}</td>
                </tr>
                <tr>
                  <td width="130" style="padding: 9px 0; font-size: 12px; color: #8e9594; text-transform: uppercase; font-family: 'SF Mono', Consolas, monospace; font-weight: 700; letter-spacing: 0.06em;">Attribution</td>
                  <td style="padding: 9px 0; font-size: 12px; color: #b6c2c0; font-family: 'SF Mono', Consolas, monospace;">${escapeHtml(attributionSummary)}</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Message Container -->
          <tr>
            <td style="padding: 8px 32px 28px 32px;">
              <div style="font-size: 11px; font-family: 'SF Mono', Consolas, monospace; text-transform: uppercase; letter-spacing: 0.08em; color: #8e9594; margin-bottom: 10px; font-weight: 700;">Project Scope &amp; Context:</div>
              <div style="background-color: #0b0d0e; border: 1px solid rgba(255, 255, 255, 0.1); border-radius: 8px; padding: 20px; font-size: 15px; line-height: 1.65; color: #f0f3f2; white-space: pre-wrap; word-break: break-word;">${escapeHtml(rawMessage)}</div>
            </td>
          </tr>

          <!-- Quick Reply Button -->
          <tr>
            <td style="padding: 0 32px 32px 32px;">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td align="center">
                    <a href="mailto:${escapeHtml(email)}?subject=${encodeURIComponent(`Re: Architecture Inquiry - Uzair Khatri (${stage})`)}" style="display: inline-block; width: 100%; text-align: center; background-color: #d8ad64; color: #111418; font-size: 14px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.05em; padding: 14px 24px; border-radius: 999px; text-decoration: none; box-sizing: border-box; box-shadow: 0 4px 14px rgba(216, 173, 100, 0.3);">
                      Reply Directly to ${escapeHtml(name)} &rarr;
                    </a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding: 16px 32px; background-color: #0d0f10; border-top: 1px solid rgba(255, 255, 255, 0.06); text-align: center;">
              <p style="margin: 0; font-size: 12px; color: #656b69;">
                Delivered via Cloudflare Workers API &bull; <a href="https://uzairkhatri.com" style="color: #8e9594; text-decoration: none;">uzairkhatri.com</a>
              </p>
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;

        // Clean Plain Text Fallback
        const text = `============================================================
UZAIRKHATRI.COM • NEW ARCHITECTURE INQUIRY
============================================================

CLIENT DETAILS
------------------------------------------------------------
Reference:     ${referenceId}
Name:          ${name}
Email:         ${email}
Project Stage: ${stage}
Attribution:   ${attributionSummary}
Timestamp:     ${nowFormatted}

PROJECT SCOPE & CONTEXT
------------------------------------------------------------
${rawMessage}

------------------------------------------------------------
Quick Reply: mailto:${email}?subject=${encodeURIComponent(`Re: Architecture Inquiry - Uzair Khatri (${stage})`)}
Delivered via Cloudflare Workers API (uzairkhatri.com)
============================================================`;

        // Dispatch directly through Cloudflare Email Service binding to your verified Gmail
        await dispatchEmail(env, "/api/contact", referenceId, {
          to: "uz.khatri@gmail.com",
          from: "hello@uzairkhatri.com",
          subject: `Architecture Inquiry [${referenceId}]: ${name} [${stage}]`,
          text,
          html,
          replyTo: email,
        });

        return jsonResponse({
          success: true,
          dispatched: true,
          deliveryStatus: "accepted_by_transport",
          referenceId,
        });
      } catch (err: unknown) {
        return handleDispatchError(err, "/api/contact", "Failed to dispatch email");
      }
    }

    // Forward all website traffic to static Next.js export assets
    return env.ASSETS.fetch(request);
  },
};

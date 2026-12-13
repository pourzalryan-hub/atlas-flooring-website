import { NextResponse } from "next/server";
import { dbConfigured, insertLead } from "@/lib/db";
import { HOLIDAY, holidayState } from "@/lib/holiday";

/**
 * Contact form handler.
 * - Emails the lead details to Atlas (so you get notified).
 * - Sends a personalized, branded welcome auto-reply to the customer.
 * Both via Resend (https://resend.com). Configure with env vars:
 *   RESEND_API_KEY       — your Resend API key (required)
 *   LEADS_FROM_EMAIL     — verified sender, e.g. "Atlas Rug & Design Centre <hello@atlasrugflooring.com>"
 *   LEADS_NOTIFY_EMAIL   — where lead notifications go, e.g. "info@atlasrugflooring.com"
 *   LEADS_WEBHOOK        — (optional, private) Apps Script web app URL that logs the
 *                          lead into the Google Sheet Pipeline. Called server-side so
 *                          the URL is never exposed to the browser.
 */

function esc(s: unknown): string {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Pull the bare email address out of a "Name <email>" string. */
function emailAddress(from: string): string {
  const m = from.match(/<([^>]+)>/);
  return m ? m[1].trim() : from.trim();
}

async function sendEmail(apiKey: string, payload: Record<string, unknown>) {
  return fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
}

export async function POST(req: Request) {
  let data: Record<string, string> = {};
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  const name = (data.name || "").trim();
  const email = (data.email || "").trim();
  const phone = (data.phone || "").trim();
  const address = (data.address || "").trim();
  const product = (data.product || "").trim();
  const message = (data.message || "").trim();
  // Where the lead came from (e.g. "Laminate Landing", "Carpet Landing").
  // Defaults to "Website" so older forms keep working unchanged.
  const source = (data.source || "Website").trim();

  // Honeypot: real users never fill the hidden "contact_time" field (it's not
  // a real field and is named so browser autofill ignores it). If it has any
  // value, this is a bot — return success so it moves on, but send nothing.
  if ((data.contact_time || "").toString().trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  if (!name || !email || !phone) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.LEADS_FROM_EMAIL || "Atlas Rug & Design Centre <onboarding@resend.dev>";
  const notifyEmail = process.env.LEADS_NOTIFY_EMAIL || "info@atlasrugflooring.com";

  if (!apiKey && !dbConfigured()) {
    return NextResponse.json(
      { ok: false, error: "Email is not configured. Please call us at (416) 533-3366." },
      { status: 500 }
    );
  }

  // 1) Notification to Atlas (the important one)
  // A clean, pre-filled email to the customer — opens a fresh message with
  // nothing quoted, so the internal alert is never shown to them.
  const customerSubject = "Thanks for reaching out — Atlas Rug & Design Centre";
  // First name only, and CRLF line breaks so phone mail apps keep the paragraphs.
  const firstName = String(name || "").trim().split(/\s+/)[0] || "there";
  const customerBody = `Hi ${firstName},\r\n\r\nThanks for reaching out to Atlas Rug & Design Centre${product ? ` about ${product}` : ""}.\r\n\r\nI'd be glad to help. What's a good time for a quick call?\r\n\r\nTalk soon,\r\nRyan Atlas Rug & Design Centre\r\nCell: 647 895 9393\r\nOff: 416 533 3366`;
  const customerMailto = `mailto:${email}?subject=${encodeURIComponent(customerSubject)}&amp;body=${encodeURIComponent(customerBody)}`;
  // Tap the address in the alert to open it in Google Maps (app on phones).
  const mapsUrl = esc(`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`);
  const notifyHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;color:#1C1C1C;max-width:600px;">
      <h2 style="margin:0 0 12px;">New website lead</h2>
      <table style="border-collapse:collapse;">
        <tr><td style="padding:4px 12px 4px 0;color:#6B6B6B;">Name</td><td style="padding:4px 0;"><strong>${esc(name)}</strong></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#6B6B6B;">Phone</td><td style="padding:4px 0;"><a href="tel:${esc(phone)}">${esc(phone)}</a></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#6B6B6B;">Email</td><td style="padding:4px 0;"><a href="mailto:${esc(email)}">${esc(email)}</a></td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#6B6B6B;">Address</td><td style="padding:4px 0;">${address ? `<a href="${mapsUrl}">${esc(address)}</a> <span style="color:#9a9a9a;font-size:13px;">(opens Google Maps)</span>` : "—"}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#6B6B6B;">Interested in</td><td style="padding:4px 0;">${esc(product) || "—"}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#6B6B6B;">Source</td><td style="padding:4px 0;">${esc(source)}</td></tr>
        <tr><td style="padding:4px 12px 4px 0;color:#6B6B6B;vertical-align:top;">Message</td><td style="padding:4px 0;">${esc(message).replace(/\n/g, "<br>") || "—"}</td></tr>
      </table>
      <div style="margin:18px 0 4px;">
        <a href="tel:${esc(phone)}" style="display:inline-block;background:#C9A84C;color:#ffffff;text-decoration:none;font-weight:bold;padding:11px 18px;border-radius:6px;margin:0 8px 8px 0;">📞 Call ${esc(name)}</a>
        <a href="${customerMailto}" style="display:inline-block;background:#1C1C1C;color:#ffffff;text-decoration:none;font-weight:bold;padding:11px 18px;border-radius:6px;margin:0 0 8px 0;">✉️ Email ${esc(name)}</a>
      </div>
      <p style="margin:10px 0 0;color:#9a9a9a;font-size:12px;">This is your lead alert — tap a button above to reach them. The Email button opens a clean message with nothing quoted. (Don't use your mail app's Reply button — it copies this whole alert to the customer.) Speed to lead wins jobs.</p>
    </div>`;

  // 2) Personalized welcome auto-reply to the customer.
  // Kept plain and personal (no images/buttons) so Gmail delivers it to the
  // Primary inbox instead of the Promotions tab.
  // During the holiday closure the auto-reply says so instead of promising
  // a call within one business day.
  const onHoliday = holidayState() === "closed";
  const holidayLine = `Thanks for reaching out — we've got your request. Our showroom is closed for the holidays (${HOLIDAY.label}) and open by appointment only, so someone from Atlas Rug & Design Centre will be in touch to set up a time for your in-home visit.`;
  const welcomeText =
`Hi ${name},

${onHoliday ? holidayLine : "Thanks for reaching out — we've got your request, and someone from Atlas Rug & Design Centre will call you within one business day to set up your in-home visit."}

We're a family-owned Toronto flooring store that's been on Bathurst Street since 1959. If you'd like to reach us sooner, just call (416) 533-3366 or reply to this email.

Talk soon,
Ryan
Atlas Rug & Design Centre`;

  const welcomeHtml = `
    <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:1.6;color:#222222;max-width:560px;">
      <p>Hi ${esc(name)},</p>
      <p>${onHoliday ? esc(holidayLine) : "Thanks for reaching out — we&apos;ve got your request, and someone from Atlas Rug &amp; Design Centre will call you within one business day to set up your in-home visit."}</p>
      <p>We&apos;re a family-owned Toronto flooring store that&apos;s been on Bathurst Street since 1959. If you&apos;d like to reach us sooner, just call (416) 533-3366 or reply to this email.</p>
      <p>Talk soon,<br>Ryan<br>Atlas Rug &amp; Design Centre</p>
    </div>`;

  try {
    // Notification first — this is the critical one
    const stamp = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Toronto",
      month: "short",
      day: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date());

    // 1) Save the lead FIRST, so an email hiccup (outage, sending limit, bad
    //    key) can never lose a customer. The Lead Manager is the source of truth.
    let saved = false;
    if (dbConfigured()) {
      try {
        const date = new Intl.DateTimeFormat("en-CA", {
          timeZone: "America/Toronto",
          year: "numeric",
          month: "2-digit",
          day: "2-digit",
        }).format(new Date());
        await insertLead({ name, email, phone, address, product, notes: message, source, status: "New", date });
        saved = true;
      } catch (err) {
        console.error("contact: could not save lead", err);
      }
    }

    // 2) Alert email to the store. If it fails but the lead was saved, still
    //    tell the customer it worked — the lead is in the Lead Manager.
    if (!apiKey) return NextResponse.json({ ok: true });
    const notify = await sendEmail(apiKey, {
      from: `🔔 New Lead · ${stamp} <${emailAddress(fromEmail)}>`,
      to: [notifyEmail],
      reply_to: notifyEmail,
      subject: `🔔 New lead: ${name}${product ? ` (${product})` : ""}`,
      html: notifyHtml,
    }).catch((err) => {
      console.error("contact: alert email unreachable", err);
      return null;
    });

    if (!notify || !notify.ok) {
      const detail = notify ? await notify.text() : "email service unreachable";
      console.error("contact: alert email failed", notify?.status ?? "unreachable", detail.slice(0, 300));
      if (saved) return NextResponse.json({ ok: true });
      return NextResponse.json(
        { ok: false, error: "Could not send your request. Please call us at (416) 533-3366.", detail },
        { status: 502 }
      );
    }

    // Auto-reply to the customer — best effort (don't fail the form if this hiccups)
    await sendEmail(apiKey, {
      from: fromEmail,
      to: [email],
      reply_to: notifyEmail,
      subject: `Thanks for reaching out, ${name}`,
      text: welcomeText,
      html: welcomeHtml,
    }).catch(() => {});

    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Please call us at (416) 533-3366.", detail: String(err) },
      { status: 500 }
    );
  }
}

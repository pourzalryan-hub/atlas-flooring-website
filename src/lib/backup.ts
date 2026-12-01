import { getSettings, listLeads, type LeadData } from "./db";

// Backups of everything in the Lead Manager, kept OUTSIDE the website and
// database so the business can keep running if either is ever lost:
//  - a spreadsheet (CSV, opens in Excel / Google Sheets) of every lead, and
//  - a full JSON file (every field, quotes, app settings) that can restore it.
// Used by the "Download backup" button and the nightly backup email.

const COLUMNS: [key: string, label: string][] = [
  ["row", "ID"],
  ["date", "Date added"],
  ["name", "Name"],
  ["phone", "Phone"],
  ["email", "Email"],
  ["address", "Address"],
  ["product", "Product"],
  ["status", "Stage"],
  ["source", "Source"],
  ["bookedDate", "Measure appointment"],
  ["installDate", "Install date"],
  ["value", "Job value"],
  ["deposit", "Paid so far"],
  ["balance", "Balance owing"],
  ["payment", "Payment method"],
  ["material", "Material cost"],
  ["install", "Install cost"],
  ["tasks", "To-do"],
  ["followUp", "Next follow-up"],
  ["lostReason", "Lost reason"],
  ["notes", "Notes"],
  ["quoteTotal", "Quote total (before tax)"],
  ["deleted", "Deleted"],
];

const money = (v: unknown) => {
  const n = parseFloat(String(v ?? "").replace(/[^0-9.]/g, ""));
  return Number.isFinite(n) ? n : 0;
};

function quoteSubtotal(q: unknown): number {
  const items = (q as { items?: { qty?: string; price?: string }[] } | undefined)?.items;
  if (!Array.isArray(items)) return 0;
  return items.reduce((s, it) => s + money(it.qty) * money(it.price), 0);
}

// One CSV cell: quoted, and a leading = + - @ is neutralised so a value like
// "=HYPERLINK(...)" typed into a form can't run as a formula in Excel.
function cell(v: unknown): string {
  let s = v === undefined || v === null ? "" : typeof v === "object" ? JSON.stringify(v) : String(v);
  if (/^[=+\-@\t\r]/.test(s)) s = "'" + s;
  return `"${s.replace(/"/g, '""')}"`;
}

export function leadsToCsv(leads: (LeadData & { row: number })[]): string {
  const header = COLUMNS.map(([, label]) => cell(label)).join(",");
  const lines = leads.map((l) => {
    const value = money(l.value);
    const paid = money(l.deposit);
    const derived: Record<string, unknown> = {
      balance: value > 0 ? Math.max(0, value - paid).toFixed(2) : "",
      quoteTotal: quoteSubtotal(l.quote) ? quoteSubtotal(l.quote).toFixed(2) : "",
      deleted: l.deleted ? "yes" : "",
    };
    return COLUMNS.map(([key]) => cell(key in derived ? derived[key] : (l as Record<string, unknown>)[key])).join(",");
  });
  // Leading BOM so Excel reads accents and dashes correctly.
  return "﻿" + [header, ...lines].join("\r\n") + "\r\n";
}

export type Backup = {
  createdAt: string;
  leads: (LeadData & { row: number })[];
  settings: Record<string, unknown>;
  csv: string;
  json: string;
};

export async function buildBackup(): Promise<Backup> {
  const [leads, settings] = await Promise.all([listLeads(), getSettings()]);
  const createdAt = new Date().toISOString();
  const json = JSON.stringify({ app: "Atlas Lead Manager", createdAt, leadCount: leads.length, leads, settings }, null, 2);
  return { createdAt, leads, settings, csv: leadsToCsv(leads), json };
}

/** Today's date in Toronto, for file names. */
export function torontoDate(d = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit" }).format(d);
}

const OPEN = ["sold", "booked", "completed"];
const stageOf = (l: LeadData) => String(l.status ?? "").trim().toLowerCase();

function esc(s: unknown): string {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c] as string);
}

export type BackupEmailResult = { ok: true; leads: number; openJobs: number } | { ok: false; error: string };

/**
 * Email the nightly backup (spreadsheet + full file attached). The body also
 * lists every open job in plain text, so even without opening the attachments
 * you can see who is waiting on work and what they owe.
 */
export async function emailBackup(): Promise<BackupEmailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return { ok: false, error: "RESEND_API_KEY is not set" };
  const from = process.env.LEADS_FROM_EMAIL || "Atlas Rug & Design Centre <onboarding@resend.dev>";
  const to = process.env.BACKUP_EMAIL || process.env.LEADS_NOTIFY_EMAIL || "info@atlasrugflooring.com";

  try {
    const b = await buildBackup();
    const day = torontoDate();
    const live = b.leads.filter((l) => !l.deleted);
    const open = live
      .filter((l) => OPEN.includes(stageOf(l)))
      .sort((a, z) => String(a.installDate || "9999").localeCompare(String(z.installDate || "9999")));
    const owed = open.reduce((s, l) => s + Math.max(0, money(l.value) - money(l.deposit)), 0);
    const rows = open
      .map((l) => {
        const bal = Math.max(0, money(l.value) - money(l.deposit));
        return `<tr>
          <td style="padding:4px 8px;border-bottom:1px solid #eee"><strong>${esc(l.name)}</strong><br><span style="color:#6B6B6B">${esc(l.phone)}</span></td>
          <td style="padding:4px 8px;border-bottom:1px solid #eee">${esc(l.address)}<br><span style="color:#6B6B6B">${esc(l.product)}</span></td>
          <td style="padding:4px 8px;border-bottom:1px solid #eee">${esc(l.status)}<br><span style="color:#6B6B6B">${l.installDate ? "Install " + esc(l.installDate) : "No install date"}</span></td>
          <td style="padding:4px 8px;border-bottom:1px solid #eee;text-align:right">${bal > 0 ? "$" + bal.toFixed(2) + " owing" : "Paid"}</td>
        </tr>`;
      })
      .join("");

    const html = `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#1C1C1C;max-width:720px">
      <h2 style="margin:0 0 6px">Lead Manager backup · ${esc(day)}</h2>
      <p style="margin:0 0 12px;color:#6B6B6B">${live.length} leads · ${open.length} open jobs · $${owed.toFixed(2)} owing.
      Attached: <strong>atlas-leads-${esc(day)}.csv</strong> (opens in Excel / Google Sheets) and a full backup file.
      Keep these emails — each one is a complete copy of the Lead Manager.</p>
      <h3 style="margin:16px 0 6px">Open jobs (sold, booked or completed but not fully paid)</h3>
      ${open.length ? `<table style="border-collapse:collapse;width:100%">${rows}</table>` : "<p>No open jobs.</p>"}
    </div>`;

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        subject: `Lead Manager backup · ${day} · ${open.length} open jobs`,
        html,
        attachments: [
          { filename: `atlas-leads-${day}.csv`, content: Buffer.from(b.csv, "utf8").toString("base64") },
          { filename: `atlas-full-backup-${day}.json`, content: Buffer.from(b.json, "utf8").toString("base64") },
        ],
      }),
    });
    if (!res.ok) return { ok: false, error: `Email failed (${res.status}): ${(await res.text()).slice(0, 300)}` };
    return { ok: true, leads: live.length, openJobs: open.length };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : String(err) };
  }
}

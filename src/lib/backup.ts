import { getSettings, listLeads, type LeadData } from "./db";

// Backups of everything in the Lead Manager, kept OUTSIDE the website and
// database so the business can keep running if either is ever lost:
//  - a spreadsheet (CSV, opens in Excel / Google Sheets) of every lead, and
//  - a full JSON file (every field, quotes, app settings) that can restore it.
// Used by the "Download backup" button in the Lead Manager.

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
  ["installer", "Installer"],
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

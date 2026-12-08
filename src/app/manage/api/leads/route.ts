import { NextResponse } from "next/server";
import { dbConfigured, listLeads } from "@/lib/db";

// Sample rows for local preview only (used when no database is configured and
// not in production). Lets you see the dashboard layout before wiring up the DB.
const pad = (n: number) => String(n).padStart(2, "0");
const iso = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const TODAY = iso(new Date());
const SOON = iso(new Date(Date.now() + 4 * 864e5)); // 4 days out

const SAMPLE_LEADS = [
  { row: 3, date: "2026-11-06", name: "Sarah M.", address: "Leaside, Toronto", phone: "(416) 555-0142", email: "sarah@example.com", product: "Carpet & Broadloom", status: "Appointment", bookedDate: `${TODAY} 9–10 AM`, value: "", material: "", install: "", deposit: "", payment: "", followUp: "", notes: "In-home measure this morning.", source: "Google Ads – Carpet" },
  { row: 4, date: "2026-11-05", name: "David K.", address: "Etobicoke", phone: "(416) 555-0199", email: "davidk@example.com", product: "Laminate Flooring", status: "Appointment", bookedDate: `${TODAY} 2–3 PM`, value: "4200", material: "1500", install: "900", deposit: "", payment: "", followUp: "Nov 12", notes: "Wants Nylon, 2 bedrooms + stairs.", source: "Google Ads – Laminate" },
  { row: 5, date: "2026-11-03", name: "Nina P.", address: "Forest Hill", phone: "(416) 555-0170", email: "nina@example.com", product: "Carpet — Instant Estimate", status: "Booked", bookedDate: `${SOON} 10–11 AM`, installDate: iso(new Date(Date.now() + 3 * 864e5)), value: "6800", material: "2600", install: "1400", deposit: "2000", payment: "e-transfer", followUp: "", notes: "Measure booked, 10am.", source: "Google Ads – Carpet", tasks: "order,binding", installer: "Memad" },
  { row: 6, date: "2026-10-30", name: "Tom R.", address: "North York", phone: "(416) 555-0133", email: "tomr@example.com", product: "Stair Runners", status: "Completed", bookedDate: "", value: "2100", material: "700", install: "500", deposit: "1000", payment: "credit", followUp: "", notes: "Installed — balance still owing.", source: "Organic – Google", tasks: "unpaid" },
  { row: 7, date: iso(new Date(Date.now() - 4 * 864e5)), name: "Mike T.", address: "The Beaches", phone: "(416) 555-0188", email: "miket@example.com", product: "Hardwood", status: "Quoted", bookedDate: "", value: "2800", material: "1000", install: "600", deposit: "", payment: "", followUp: "", notes: "Quote sent for living room hardwood.", source: "Referral – houzz.com" },
  { row: 8, date: "2026-11-01", name: "Jane L.", address: "Scarborough", phone: "(416) 555-0120", email: "janel@example.com", product: "Laminate Flooring", status: "Lost", bookedDate: "", value: "", material: "", install: "", deposit: "", payment: "", followUp: "", notes: "Went with a cheaper quote elsewhere.", source: "Google Ads – Laminate" },
  { row: 9, date: "2026-11-04", name: "Rachel B.", address: "Riverdale", phone: "(416) 555-0155", email: "rachelb@example.com", product: "Carpet & Broadloom", status: "Sold", bookedDate: "", installDate: "", value: "5200", material: "2000", install: "1100", deposit: "1500", payment: "e-transfer", followUp: "Call to schedule install", notes: "Signed! Need to book install date.", source: "Google Ads – Carpet", tasks: "schedule,order,pickup" },
  { row: 10, date: "2026-10-20", name: "Greg H.", address: "High Park", phone: "(416) 555-0144", email: "gregh@example.com", product: "Hardwood", status: "Paid", bookedDate: "", installDate: iso(new Date(Date.now() - 5 * 864e5)), value: "3400", material: "1200", install: "700", deposit: "3400", payment: "e-transfer", followUp: "", notes: "Installed & paid in full. Ask for review.", source: "Referral – houzz.com", tasks: "" },
];

// Reads every lead from the Postgres database. Behind Basic Auth (middleware).
export const dynamic = "force-dynamic";

export async function GET() {
  if (!dbConfigured()) {
    if (process.env.NODE_ENV !== "production") {
      return NextResponse.json({ ok: true, leads: SAMPLE_LEADS });
    }
    return NextResponse.json({ ok: false, error: "Database not configured (DATABASE_URL)" }, { status: 500 });
  }
  try {
    const leads = await listLeads();
    // Offer a one-time import if the DB is empty but the old sheet is still reachable.
    const canImport = leads.length === 0 && !!process.env.LEADS_WEBHOOK && !!process.env.SHEET_API_KEY;
    return NextResponse.json({ ok: true, leads, canImport });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 502 });
  }
}

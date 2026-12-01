import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { dbConfigured } from "@/lib/db";
import { buildBackup, torontoDate } from "@/lib/backup";
import { COOKIE_NAME, verifyToken } from "@/lib/manageAuth";

// "Download backup" — every lead as a spreadsheet (?format=csv, default) or the
// full backup file (?format=json). This hands out every customer record, so it
// checks the sign-in cookie itself as well as relying on the middleware.
export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const password = process.env.MANAGE_PASSWORD || "";
  const token = cookies().get(COOKIE_NAME)?.value;
  if (!password || !(await verifyToken(token, password))) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  if (!dbConfigured()) {
    return NextResponse.json({ ok: false, error: "Database not configured" }, { status: 500 });
  }

  const format = new URL(req.url).searchParams.get("format") === "json" ? "json" : "csv";
  try {
    const b = await buildBackup();
    const day = torontoDate();
    const isCsv = format === "csv";
    return new NextResponse(isCsv ? b.csv : b.json, {
      headers: {
        "Content-Type": isCsv ? "text/csv; charset=utf-8" : "application/json; charset=utf-8",
        "Content-Disposition": `attachment; filename="${isCsv ? `atlas-leads-${day}.csv` : `atlas-full-backup-${day}.json`}"`,
        "Cache-Control": "no-store",
      },
    });
  } catch (err) {
    return NextResponse.json({ ok: false, error: String(err) }, { status: 502 });
  }
}

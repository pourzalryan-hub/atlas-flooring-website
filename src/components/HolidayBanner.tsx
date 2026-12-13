"use client";

import { useEffect, useState } from "react";
import { HOLIDAY, holidayState } from "@/lib/holiday";

// Slim bar at the very top of every public page during the holiday closure.
// Decided in the browser (pages are pre-built), so it appears and disappears
// on the right dates without a redeploy.
export default function HolidayBanner() {
  const [state, setState] = useState<ReturnType<typeof holidayState>>(null);
  useEffect(() => setState(holidayState()), []);
  if (!state) return null;
  return (
    <a
      href="tel:4165333366"
      className="block bg-gold text-charcoal text-center text-xs sm:text-sm font-semibold px-3 py-2 leading-snug hover:bg-gold-dark hover:text-white transition-colors"
    >
      <span className="sm:hidden">Closed {HOLIDAY.label} · Open by appointment only</span>
      <span className="hidden sm:inline">
        Holiday hours: our showroom is closed {HOLIDAY.label} and open by appointment only. Call (416) 533-3366 to book.
      </span>
    </a>
  );
}

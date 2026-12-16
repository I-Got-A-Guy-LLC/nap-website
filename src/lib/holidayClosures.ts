export interface HolidayClosure {
  /** ISO date of the cancelled meeting */
  date: string;
  /** City slug matching cityData keys */
  citySlug: string;
  /** Display name */
  city: string;
  /** Normal meeting day */
  day: string;
  /** Short reason shown to visitors */
  reason: string;
}

export interface HolidayClosureConfig {
  /** Unique key for localStorage dismiss state */
  id: string;
  /** Full banner text */
  bannerText: string;
  /** Last date (inclusive, America/Chicago) the banner and notices display */
  showThrough: string;
  /** Cities whose meetings are cancelled */
  closures: HolidayClosure[];
}

// Set to null when no holiday closure is active.
export const ACTIVE_CLOSURE: HolidayClosureConfig | null = {
  id: "winter-break-2026",
  bannerText:
    "Happy holidays! NAP is on winter break: Manchester (Dec 22, Dec 29), Murfreesboro (Dec 23, Dec 30), Nolensville (Dec 24, Dec 31), Smyrna (Dec 25, Jan 1). All chapters are back the week of January 5.",
  showThrough: "2027-01-04",
  closures: [
    { date: "2026-12-22", citySlug: "manchester", city: "Manchester", day: "Tuesday", reason: "Winter break" },
    { date: "2026-12-23", citySlug: "murfreesboro", city: "Murfreesboro", day: "Wednesday", reason: "Winter break" },
    { date: "2026-12-24", citySlug: "nolensville", city: "Nolensville", day: "Thursday", reason: "Winter break" },
    { date: "2026-12-25", citySlug: "smyrna", city: "Smyrna", day: "Friday", reason: "Winter break" },
    { date: "2026-12-29", citySlug: "manchester", city: "Manchester", day: "Tuesday", reason: "Winter break" },
    { date: "2026-12-30", citySlug: "murfreesboro", city: "Murfreesboro", day: "Wednesday", reason: "Winter break" },
    { date: "2026-12-31", citySlug: "nolensville", city: "Nolensville", day: "Thursday", reason: "Winter break" },
    { date: "2027-01-01", citySlug: "smyrna", city: "Smyrna", day: "Friday", reason: "Winter break" },
  ],
};

/** Today in Central time as YYYY-MM-DD. */
export function todayInCentral(): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Chicago",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

/** True while the closure window is active (through showThrough inclusive). */
export function isClosureActive(): boolean {
  if (!ACTIVE_CLOSURE) return false;
  return todayInCentral() <= ACTIVE_CLOSURE.showThrough;
}

/** Next closure for a given city slug (date today or later, Central time), or undefined. */
export function closureForCity(slug: string): HolidayClosure | undefined {
  const today = todayInCentral();
  return ACTIVE_CLOSURE?.closures.find((c) => c.citySlug === slug && c.date >= today);
}

/** All closed ISO dates as a Set (for calendar use). */
export function closedDatesSet(): Set<string> {
  if (!ACTIVE_CLOSURE) return new Set();
  return new Set(ACTIVE_CLOSURE.closures.map((c) => c.date));
}

/** Closed dates for a city slug (for schema exceptDate). */
export function exceptDatesFor(citySlug: string): string[] {
  if (!ACTIVE_CLOSURE) return [];
  return ACTIVE_CLOSURE.closures
    .filter((c) => c.citySlug === citySlug)
    .map((c) => c.date);
}

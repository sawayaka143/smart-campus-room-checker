// Shared contract types and fictional data. See ../../CONTRACT.md.

export interface Booking {
  readonly id: string;
  readonly title: string;
  readonly start: string; // local "YYYY-MM-DDTHH:MM"
  readonly end: string;
}

export type ReasonCode =
  | "OK"
  | "INVALID_START"
  | "START_IN_PAST"
  | "INVALID_DURATION"
  | "ROOM_BLOCKED"
  | "OVERLAP";

export interface AvailabilityResult {
  available: boolean;
  reasonCode: ReasonCode;
  message: string;
}

export const ROOM = Object.freeze({
  name: "Aurora Hall",
  building: "North Wing",
  capacity: 40,
});

export const MAX_DURATION_MINUTES = 120;

export const BOOKINGS: readonly Booking[] = Object.freeze([
  Object.freeze({ id: "b1", title: "Intro to Algorithms", start: "2026-12-15T09:00", end: "2026-12-15T10:00" }),
  Object.freeze({ id: "b2", title: "Faculty Meeting", start: "2026-12-15T12:00", end: "2026-12-15T13:00" }),
  Object.freeze({ id: "b3", title: "Research Seminar", start: "2026-12-15T14:00", end: "2026-12-15T15:00" }),
]);

export const MESSAGES = {
  INVALID_START: "Enter a start date and time.",
  START_IN_PAST: "Start time must be in the future.",
  INVALID_DURATION: "Duration must be a whole number from 1 to 120 minutes.",
  DURATION_TOO_LONG: "Duration exceeds the 120-minute maximum. Enter 1 to 120 minutes.",
  ROOM_BLOCKED: `Unavailable: ${ROOM.name} is blocked.`,
} as const;

/** Parses "YYYY-MM-DDTHH:MM" or "YYYY-MM-DD HH:MM" as local time. Returns null when invalid. */
export function parseLocalDateTime(raw: string): Date | null {
  const m = raw.trim().match(/^(\d{4})-(\d{2})-(\d{2})[T ](\d{2}):(\d{2})$/);
  if (!m) return null;
  const [y, mo, d, h, mi] = m.slice(1).map(Number);
  const date = new Date(y, mo - 1, d, h, mi);
  // Reject roll-over values such as 2026-02-31 or 25:00.
  if (
    date.getFullYear() !== y ||
    date.getMonth() !== mo - 1 ||
    date.getDate() !== d ||
    date.getHours() !== h ||
    date.getMinutes() !== mi
  ) {
    return null;
  }
  return date;
}

export function formatDateTime(date: Date): string {
  const p = (n: number) => n.toString().padStart(2, "0");
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())} ${p(date.getHours())}:${p(date.getMinutes())}`;
}

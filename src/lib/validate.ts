// Input validation (AC1, AC2, AC6). No knowledge of bookings or the room status.
import { MAX_DURATION_MINUTES, ReasonCode, parseLocalDateTime } from "./contract";

export type ValidationResult =
  | { ok: true; start: Date; end: Date; durationMinutes: number }
  | { ok: false; reasonCode: Extract<ReasonCode, "INVALID_START" | "START_IN_PAST" | "INVALID_DURATION"> };

export function validateInput(startRaw: string, durationRaw: string, now: Date): ValidationResult {
  const start = parseLocalDateTime(startRaw);
  if (start === null) return { ok: false, reasonCode: "INVALID_START" };
  if (start.getTime() <= now.getTime()) return { ok: false, reasonCode: "START_IN_PAST" };

  const trimmed = durationRaw.trim();
  if (!/^\d{1,4}$/.test(trimmed)) return { ok: false, reasonCode: "INVALID_DURATION" };
  const durationMinutes = Number(trimmed);
  if (durationMinutes < 1 || durationMinutes > MAX_DURATION_MINUTES) {
    return { ok: false, reasonCode: "INVALID_DURATION" };
  }

  const end = new Date(start.getTime() + durationMinutes * 60_000);
  return { ok: true, start, end, durationMinutes };
}

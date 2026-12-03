// Availability calculation (AC3, AC4, AC5). Pure: reads the bookings, never writes them.
import {
  AvailabilityResult,
  Booking,
  MESSAGES,
  ROOM,
  formatDateTime,
  parseLocalDateTime,
} from "./contract";
import { validateInput } from "./validate";

export interface AvailabilityInput {
  startRaw: string;
  durationRaw: string;
  blocked: boolean;
  bookings: readonly Booking[];
  now: Date;
}

export function checkAvailability(input: AvailabilityInput): AvailabilityResult {
  const v = validateInput(input.startRaw, input.durationRaw, input.now);
  if (!v.ok) {
    return {
      available: false,
      reasonCode: v.reasonCode,
      message: v.message ?? MESSAGES[v.reasonCode],
    };
  }

  if (input.blocked) {
    return { available: false, reasonCode: "ROOM_BLOCKED", message: MESSAGES.ROOM_BLOCKED };
  }

  const s = v.start.getTime();
  const e = v.end.getTime();
  const overlap = [...input.bookings]
    .map((b) => ({ b, bs: parseLocalDateTime(b.start)!, be: parseLocalDateTime(b.end)! }))
    .sort((x, y) => x.bs.getTime() - y.bs.getTime())
    .find(({ bs, be }) => s < be.getTime() && e > bs.getTime());

  if (overlap) {
    return {
      available: false,
      reasonCode: "OVERLAP",
      message: `Unavailable: overlaps "${overlap.b.title}" (${formatDateTime(overlap.bs)} to ${formatDateTime(overlap.be)}).`,
    };
  }

  return {
    available: true,
    reasonCode: "OK",
    message: `Available: ${ROOM.name} is free from ${formatDateTime(v.start)} to ${formatDateTime(v.end)}.`,
  };
}

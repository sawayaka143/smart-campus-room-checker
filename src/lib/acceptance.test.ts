// The eight shared acceptance tests T1 to T8 from CONTRACT.md, plus edge cases.
import { describe, expect, it } from "vitest";
import { BOOKINGS } from "./contract";
import { checkAvailability } from "./availability";

// Fixed "now" equal to the test day, so results do not depend on the machine clock.
const NOW = new Date(2026, 10, 26, 11, 0);
const SNAPSHOT = JSON.stringify(BOOKINGS);

function run(startRaw: string, durationRaw: string, blocked = false) {
  return checkAvailability({ startRaw, durationRaw, blocked, bookings: BOOKINGS, now: NOW });
}

describe("shared acceptance tests", () => {
  it("T1 valid free interval is available", () => {
    expect(run("2026-12-15T10:30", "60")).toEqual({
      available: true,
      reasonCode: "OK",
      message: "Available: Aurora Hall is free from 2026-12-15 10:30 to 2026-12-15 11:30.",
    });
  });

  it("T2 overlap with an existing booking is unavailable", () => {
    expect(run("2026-12-15T09:30", "60")).toEqual({
      available: false,
      reasonCode: "OVERLAP",
      message: 'Unavailable: overlaps "Intro to Algorithms" (2026-12-15 09:00 to 2026-12-15 10:00).',
    });
  });

  it("T3 blocked room is unavailable", () => {
    expect(run("2026-12-15T10:30", "60", true)).toEqual({
      available: false,
      reasonCode: "ROOM_BLOCKED",
      message: "Unavailable: Aurora Hall is blocked.",
    });
  });

  it("T4 duration 0 is a validation error", () => {
    expect(run("2026-12-15T10:30", "0")).toEqual({
      available: false,
      reasonCode: "INVALID_DURATION",
      message: "Duration must be a whole number from 1 to 120 minutes.",
    });
  });

  it("T5 duration 121 is a validation error", () => {
    expect(run("2026-12-15T10:30", "121")).toEqual({
      available: false,
      reasonCode: "INVALID_DURATION",
      message: "Duration exceeds the 120-minute maximum. Enter 1 to 120 minutes.",
    });
  });

  it("T6 past start time is a validation error", () => {
    expect(run("2026-11-01T10:00", "60")).toEqual({
      available: false,
      reasonCode: "START_IN_PAST",
      message: "Start time must be in the future.",
    });
  });

  it("T7 adjacent non-overlapping interval is available", () => {
    expect(run("2026-12-15T10:00", "120")).toEqual({
      available: true,
      reasonCode: "OK",
      message: "Available: Aurora Hall is free from 2026-12-15 10:00 to 2026-12-15 12:00.",
    });
  });

  it("T8 booking data is unchanged after T1 to T7", () => {
    for (const [s, d, b] of [
      ["2026-12-15T10:30", "60", false],
      ["2026-12-15T09:30", "60", false],
      ["2026-12-15T10:30", "60", true],
      ["2026-12-15T10:30", "0", false],
      ["2026-12-15T10:30", "121", false],
      ["2026-11-01T10:00", "60", false],
      ["2026-12-15T10:00", "120", false],
    ] as const) {
      run(s, d, b);
    }
    expect(JSON.stringify(BOOKINGS)).toBe(SNAPSHOT);
    expect(Object.isFrozen(BOOKINGS)).toBe(true);
  });
});

describe("edge cases", () => {
  it("empty or malformed start gives INVALID_START", () => {
    expect(run("", "60").reasonCode).toBe("INVALID_START");
    expect(run("15.12.2026 10:30", "60").reasonCode).toBe("INVALID_START");
    expect(run("2026-02-31T10:00", "60").reasonCode).toBe("INVALID_START");
  });

  it("start equal to now is in the past", () => {
    expect(run("2026-11-26T11:00", "60").reasonCode).toBe("START_IN_PAST");
  });

  it("non-integer, negative or text duration is invalid", () => {
    for (const d of ["", "1.5", "-5", "abc", "60 min"]) {
      expect(run("2026-12-15T10:30", d).reasonCode).toBe("INVALID_DURATION");
    }
  });

  it("leading zeros are a whole number, a decimal point is not (contract note)", () => {
    expect(run("2026-12-15T10:30", "0060").reasonCode).toBe("OK");
    expect(run("2026-12-15T10:30", "60.0").reasonCode).toBe("INVALID_DURATION");
  });

  it("duration bounds 1 and 120 are accepted", () => {
    expect(run("2026-12-15T10:30", "1").available).toBe(true);
    expect(run("2026-12-15T10:00", "120").available).toBe(true);
  });

  it("validation wins over blocked, blocked wins over overlap", () => {
    expect(run("2026-12-15T09:30", "0", true).reasonCode).toBe("INVALID_DURATION");
    expect(run("2026-12-15T09:30", "60", true).reasonCode).toBe("ROOM_BLOCKED");
  });

  it("overlap reports the earliest overlapping booking", () => {
    const r = run("2026-12-15T11:30", "120"); // 11:30 to 13:30 hits only Faculty Meeting
    expect(r.message).toContain("Faculty Meeting");
    const r2 = run("2026-12-15T12:30", "120"); // 12:30 to 14:30 hits b2 and b3
    expect(r2.message).toContain("Faculty Meeting");
  });

  it("interval inside a booking and interval covering a booking overlap", () => {
    expect(run("2026-12-15T09:15", "30").reasonCode).toBe("OVERLAP");
    expect(run("2026-12-15T13:30", "120").reasonCode).toBe("OVERLAP");
  });

  it("interval crossing midnight is handled", () => {
    expect(run("2026-12-15T23:30", "60")).toMatchObject({
      available: true,
      message: "Available: Aurora Hall is free from 2026-12-15 23:30 to 2026-12-16 00:30.",
    });
  });

  it("markup in input is not echoed into the message", () => {
    const r = run("<script>alert(1)</script>", "60");
    expect(r.message).toBe("Enter a start date and time.");
  });

  it("regression (#2): duration > 120 gives specific over-limit feedback without altering bookings", () => {
    const overLimit = run("2026-12-15T10:30", "121");
    const upperBound = run("2026-12-15T10:00", "120");
    const zeroDuration = run("2026-12-15T10:30", "0");

    expect(overLimit).toEqual({
      available: false,
      reasonCode: "INVALID_DURATION",
      message: "Duration exceeds the 120-minute maximum. Enter 1 to 120 minutes.",
    });
    expect(overLimit.message).not.toBe(zeroDuration.message);
    expect(upperBound.available).toBe(true);
    expect(JSON.stringify(BOOKINGS)).toBe(SNAPSHOT);
  });
});

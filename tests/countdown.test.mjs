import assert from "node:assert/strict";
import test from "node:test";
import {
  DEFAULT_COUNTDOWN,
  getTimeRemaining,
} from "../src/lib/countdown.ts";

test("splits the remaining duration at day, hour and minute boundaries", () => {
  const now = Date.parse("2026-10-15T12:00:00Z");
  assert.deepEqual(getTimeRemaining("2026-10-17T15:04:05Z", now), {
    days: 2,
    hours: 3,
    minutes: 4,
    seconds: 5,
    isComplete: false,
  });
});
test("never ends a fractional second early", () => {
  assert.equal(
    getTimeRemaining(
      "2027-01-01T00:00:00Z",
      Date.parse("2027-01-01T00:00:00Z") - 1,
    ).seconds,
    1,
  );
});
test("stays at zero at and after the deadline", () => {
  for (const now of [
    Date.parse(DEFAULT_COUNTDOWN.targetDate),
    Date.parse(DEFAULT_COUNTDOWN.targetDate) + 86400000,
  ]) {
    assert.deepEqual(getTimeRemaining(DEFAULT_COUNTDOWN.targetDate, now), {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isComplete: true,
    });
  }
});
test("offsets refer to the same absolute instant", () => {
  const now = Date.parse("2026-12-31T21:00:00Z");
  assert.deepEqual(
    getTimeRemaining(DEFAULT_COUNTDOWN.targetDate, now),
    getTimeRemaining("2026-12-31T22:00:00Z", now),
  );
});
test("an invalid target cannot leak NaN into the UI", () => {
  assert.equal(getTimeRemaining("invalid", Date.now()).seconds, 0);
});

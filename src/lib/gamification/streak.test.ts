import assert from "node:assert/strict";
import { test } from "node:test";
import { applyDailyActivity } from "./streak";

const HARI_INI = new Date("2026-12-10T10:00:00Z");

test("aktivitas pertama menghasilkan streak 1", () => {
  const hasil = applyDailyActivity(
    { streakCount: 0, longestStreak: 0, lastActivityDate: null },
    HARI_INI,
  );
  assert.equal(hasil.streakCount, 1);
  assert.equal(hasil.isNewDay, true);
  assert.equal(hasil.lastActivityDate, "2026-12-10");
});

test("hari yang sama tidak menambah streak", () => {
  const hasil = applyDailyActivity(
    { streakCount: 3, longestStreak: 3, lastActivityDate: "2026-12-10" },
    HARI_INI,
  );
  assert.equal(hasil.streakCount, 3);
  assert.equal(hasil.isNewDay, false);
});

test("hari berurutan menambah streak", () => {
  const hasil = applyDailyActivity(
    { streakCount: 3, longestStreak: 3, lastActivityDate: "2026-12-09" },
    HARI_INI,
  );
  assert.equal(hasil.streakCount, 4);
  assert.equal(hasil.longestStreak, 4);
});

test("jeda mereset streak tapi longest tetap", () => {
  const hasil = applyDailyActivity(
    { streakCount: 9, longestStreak: 9, lastActivityDate: "2026-12-01" },
    HARI_INI,
  );
  assert.equal(hasil.streakCount, 1);
  assert.equal(hasil.longestStreak, 9);
});

test("longest streak diperbarui saat memecahkan rekor", () => {
  const hasil = applyDailyActivity(
    { streakCount: 9, longestStreak: 9, lastActivityDate: "2026-12-09" },
    HARI_INI,
  );
  assert.equal(hasil.streakCount, 10);
  assert.equal(hasil.longestStreak, 10);
});

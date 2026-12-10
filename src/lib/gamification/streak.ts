/**
 * Logika streak murni (tanpa database) supaya mudah di-test.
 * Tanggal memakai format "YYYY-MM-DD" yang sama dengan tipe DATE MariaDB.
 */

export function todayISO(now: Date = new Date()): string {
  return now.toISOString().slice(0, 10);
}

export function yesterdayISO(now: Date = new Date()): string {
  const d = new Date(now);
  d.setUTCDate(d.getUTCDate() - 1);
  return d.toISOString().slice(0, 10);
}

export interface StreakState {
  streakCount: number;
  longestStreak: number;
  lastActivityDate: string | null;
}

export interface StreakUpdate extends StreakState {
  /** True bila streak hari ini baru pertama kali dihitung. */
  isNewDay: boolean;
}

/**
 * Aturan streak:
 * - aktivitas pertama hari ini dan kemarin aktif: streak + 1
 * - aktivitas pertama hari ini tapi ada jeda: streak reset ke 1
 * - sudah aktif hari ini: streak tidak berubah
 */
export function applyDailyActivity(
  state: StreakState,
  now: Date = new Date(),
): StreakUpdate {
  const today = todayISO(now);
  const yesterday = yesterdayISO(now);
  const last = state.lastActivityDate;

  if (last === today) {
    return { ...state, isNewDay: false };
  }

  const nextStreak =
    last === yesterday ? state.streakCount + 1 : last === null ? 1 : 1;

  return {
    streakCount: nextStreak,
    longestStreak: Math.max(state.longestStreak, nextStreak),
    lastActivityDate: today,
    isNewDay: true,
  };
}

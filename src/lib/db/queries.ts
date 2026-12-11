import { and, desc, eq, gt } from "drizzle-orm";
import { db } from "@/lib/db";
import { badgesEarned, certificates, lessonProgress, sessions } from "./schema";

/** Query progress yang dipakai halaman katalog, path, dashboard, dan API. */

export async function getCompletedLessonIds(
  userId: string,
): Promise<Set<string>> {
  const rows = await db
    .select({ lessonId: lessonProgress.lessonId })
    .from(lessonProgress)
    .where(
      and(
        eq(lessonProgress.userId, userId),
        eq(lessonProgress.status, "completed"),
      ),
    );
  return new Set(rows.map((r) => r.lessonId));
}

export async function getCompletedByPath(
  userId: string,
  pathId: string,
): Promise<Set<string>> {
  const rows = await db
    .select({ lessonId: lessonProgress.lessonId })
    .from(lessonProgress)
    .where(
      and(
        eq(lessonProgress.userId, userId),
        eq(lessonProgress.pathId, pathId),
        eq(lessonProgress.status, "completed"),
      ),
    );
  return new Set(rows.map((r) => r.lessonId));
}

export async function getUserBadgeIds(userId: string): Promise<Set<string>> {
  const rows = await db
    .select({ badgeId: badgesEarned.badgeId })
    .from(badgesEarned)
    .where(eq(badgesEarned.userId, userId));
  return new Set(rows.map((r) => r.badgeId));
}

export async function getUserCertificatePathIds(
  userId: string,
): Promise<Set<string>> {
  const rows = await db
    .select({ pathId: certificates.pathId })
    .from(certificates)
    .where(eq(certificates.userId, userId));
  return new Set(rows.map((r) => r.pathId));
}

export async function getCertificateIssuedAt(
  userId: string,
  pathId: string,
): Promise<Date | null> {
  const rows = await db
    .select({ issuedAt: certificates.issuedAt })
    .from(certificates)
    .where(
      and(eq(certificates.userId, userId), eq(certificates.pathId, pathId)),
    )
    .limit(1);
  return rows[0]?.issuedAt ?? null;
}

/** Draft kode terakhir yang di-autosave untuk satu lesson. */
export async function getLessonDraft(
  userId: string,
  lessonId: string,
): Promise<Record<string, string> | null> {
  const rows = await db
    .select({ lastCode: lessonProgress.lastCode })
    .from(lessonProgress)
    .where(
      and(
        eq(lessonProgress.userId, userId),
        eq(lessonProgress.lessonId, lessonId),
      ),
    )
    .limit(1);

  const raw = rows[0]?.lastCode;
  if (!raw) return null;

  try {
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    const result: Record<string, string> = {};
    for (const [key, value] of Object.entries(parsed)) {
      if (typeof value === "string") result[key] = value;
    }
    return Object.keys(result).length > 0 ? result : null;
  } catch {
    // Draft lama atau korup: abaikan saja, user mulai dari starter code.
    return null;
  }
}

export interface ActiveSession {
  id: string;
  userAgent: string | null;
  ipAddress: string | null;
  createdAt: Date;
  lastUsedAt: Date;
  expiresAt: Date;
}

/** Sesi login yang masih aktif, untuk halaman riwayat login di dashboard. */
export async function getActiveSessions(userId: string): Promise<ActiveSession[]> {
  return db
    .select({
      id: sessions.id,
      userAgent: sessions.userAgent,
      ipAddress: sessions.ipAddress,
      createdAt: sessions.createdAt,
      lastUsedAt: sessions.lastUsedAt,
      expiresAt: sessions.expiresAt,
    })
    .from(sessions)
    .where(and(eq(sessions.userId, userId), gt(sessions.expiresAt, new Date())))
    .orderBy(desc(sessions.lastUsedAt))
    .limit(8);
}

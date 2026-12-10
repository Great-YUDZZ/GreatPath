import { and, eq } from "drizzle-orm";
import { db } from "@/lib/db";
import { badgesEarned, certificates, lessonProgress } from "./schema";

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

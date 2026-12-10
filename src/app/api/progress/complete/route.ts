import { and, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getCurrentUser, isSameOriginRequest } from "@/lib/auth/guards";
import { getCompletedLessonIds, getUserBadgeIds } from "@/lib/db/queries";
import { db } from "@/lib/db";
import {
  badgesEarned,
  certificates,
  lessonProgress,
  users,
  xpEvents,
} from "@/lib/db/schema";
import {
  computePathCompletion,
  findLesson,
  getPaths,
  isLessonUnlocked,
} from "@/lib/content/loader";
import { BADGES, type BadgeStats } from "@/lib/gamification/badges";
import { applyDailyActivity } from "@/lib/gamification/streak";
import { completeLessonSchema } from "@/lib/validation";

function computeBadgeStats(completed: Set<string>, streak: number): BadgeStats {
  let completedStages = 0;
  const completedPathIds: string[] = [];
  for (const path of getPaths()) {
    const completion = computePathCompletion(path, completed);
    completedStages += completion.completedStages;
    if (completion.isComplete) completedPathIds.push(path.id);
  }
  return {
    completedLessons: completed.size,
    completedStages,
    streak,
    completedPathIds,
  };
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origin request tidak valid." }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json(
      { error: "Kamu harus masuk dulu untuk menyimpan progress." },
      { status: 401 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request harus JSON." }, { status: 400 });
  }

  const parsed = completeLessonSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Data progress tidak valid." }, { status: 422 });
  }

  const { pathId, lessonId } = parsed.data;
  const found = findLesson(pathId, lessonId);
  if (!found) {
    return NextResponse.json({ error: "Lesson tidak ditemukan." }, { status: 404 });
  }

  const completedBefore = await getCompletedLessonIds(user.id);

  if (!isLessonUnlocked(found.path, lessonId, completedBefore)) {
    return NextResponse.json(
      { error: "Lesson ini masih terkunci. Selesaikan lesson sebelumnya dulu." },
      { status: 403 },
    );
  }

  if (completedBefore.has(lessonId)) {
    return NextResponse.json({
      ok: true,
      alreadyCompleted: true,
      xpGained: 0,
      streak: user.streakCount,
      badges: [],
    });
  }

  const xpGained = found.lesson.xpReward;
  const streakUpdate = applyDailyActivity(
    {
      streakCount: user.streakCount,
      longestStreak: user.longestStreak,
      lastActivityDate: user.lastActivityDate,
    },
    new Date(),
  );

  // Transaksi: kunci baris progress supaya XP tidak bisa diberikan dua kali
  // walau dua request datang bersamaan.
  let alreadyCompleted = false;
  await db.transaction(async (tx) => {
    const existing = await tx
      .select({ status: lessonProgress.status })
      .from(lessonProgress)
      .where(
        and(
          eq(lessonProgress.userId, user.id),
          eq(lessonProgress.lessonId, lessonId),
        ),
      )
      .for("update")
      .limit(1);

    if (existing[0]?.status === "completed") {
      alreadyCompleted = true;
      return;
    }

    if (existing.length > 0) {
      await tx
        .update(lessonProgress)
        .set({
          pathId,
          status: "completed",
          attempts: sql`${lessonProgress.attempts} + 1`,
          completedAt: new Date(),
        })
        .where(
          and(
            eq(lessonProgress.userId, user.id),
            eq(lessonProgress.lessonId, lessonId),
          ),
        );
    } else {
      await tx.insert(lessonProgress).values({
        userId: user.id,
        pathId,
        lessonId,
        status: "completed",
        attempts: 1,
        completedAt: new Date(),
      });
    }

    await tx
      .update(users)
      .set({
        xp: sql`${users.xp} + ${xpGained}`,
        streakCount: streakUpdate.streakCount,
        longestStreak: streakUpdate.longestStreak,
        lastActivityDate: streakUpdate.lastActivityDate,
      })
      .where(eq(users.id, user.id));

    await tx.insert(xpEvents).values({
      userId: user.id,
      amount: xpGained,
      source: `lesson:${lessonId}`,
    });
  });

  if (alreadyCompleted) {
    return NextResponse.json({
      ok: true,
      alreadyCompleted: true,
      xpGained: 0,
      streak: user.streakCount,
      badges: [],
    });
  }

  // Evaluasi badge dan sertifikat setelah progress tersimpan.
  const completedAfter = await getCompletedLessonIds(user.id);
  const earnedBefore = await getUserBadgeIds(user.id);
  const stats = computeBadgeStats(completedAfter, streakUpdate.streakCount);
  const newBadges = BADGES.filter(
    (badge) => !earnedBefore.has(badge.id) && badge.earned(stats),
  );

  if (newBadges.length > 0) {
    await db
      .insert(badgesEarned)
      .values(newBadges.map((badge) => ({ userId: user.id, badgeId: badge.id })))
      .onDuplicateKeyUpdate({ set: { earnedAt: sql`earned_at` } });
  }

  const pathCompletion = computePathCompletion(found.path, completedAfter);
  if (pathCompletion.isComplete) {
    await db
      .insert(certificates)
      .values({ userId: user.id, pathId })
      .onDuplicateKeyUpdate({ set: { pathId: sql`path_id` } });
  }

  return NextResponse.json({
    ok: true,
    alreadyCompleted: false,
    xpGained,
    streak: streakUpdate.streakCount,
    longestStreak: streakUpdate.longestStreak,
    badges: newBadges.map((badge) => ({
      id: badge.id,
      name: badge.name,
      description: badge.description,
      icon: badge.icon,
    })),
    pathCompleted: pathCompletion.isComplete,
  });
}

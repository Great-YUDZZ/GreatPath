import { and, eq, sql } from "drizzle-orm";
import { NextResponse } from "next/server";
import { getCurrentUser, isSameOriginRequest } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { lessonProgress } from "@/lib/db/schema";
import { findLesson } from "@/lib/content/loader";
import { saveProgressSchema } from "@/lib/validation";

/**
 * Autosave draft kode per lesson.
 * Kode disimpan sebagai JSON map exerciseId -> code di kolom last_code.
 * Status lesson tidak diubah (tetap in_progress / completed).
 */
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origin request tidak valid." }, { status: 403 });
  }

  const user = await getCurrentUser();
  if (!user) {
    return NextResponse.json({ error: "Kamu harus masuk dulu." }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request harus JSON." }, { status: 400 });
  }

  const parsed = saveProgressSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Draft kode tidak valid." }, { status: 422 });
  }

  const { pathId, lessonId, codes } = parsed.data;
  if (!findLesson(pathId, lessonId)) {
    return NextResponse.json({ error: "Lesson tidak ditemukan." }, { status: 404 });
  }

  const lastCode = JSON.stringify(codes);

  await db
    .insert(lessonProgress)
    .values({
      userId: user.id,
      pathId,
      lessonId,
      status: "in_progress",
      lastCode,
    })
    .onDuplicateKeyUpdate({
      set: { lastCode: sql`VALUES(last_code)` },
    });

  return NextResponse.json({ ok: true, savedAt: new Date().toISOString() });
}

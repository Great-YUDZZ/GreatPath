import { and, eq, lt } from "drizzle-orm";
import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth/cookies";
import { isSameOriginRequest } from "@/lib/auth/guards";
import { hashPassword, verifyPassword } from "@/lib/auth/password";
import { rateLimit } from "@/lib/auth/rate-limit";
import { SESSION_TTL_SECONDS } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { sessions, users } from "@/lib/db/schema";
import { loginSchema } from "@/lib/validation";

/**
 * Hash dummy untuk menyamakan waktu respons saat email tidak ditemukan,
 * sehingga penyerang tidak bisa menebak email mana yang terdaftar dari
 * perbedaan waktu (user enumeration via timing).
 */
let dummyHashPromise: Promise<string> | null = null;
function getDummyHash() {
  dummyHashPromise ??= hashPassword("greatpath-timing-dummy");
  return dummyHashPromise;
}

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origin request tidak valid." }, { status: 403 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request harus JSON." }, { status: 400 });
  }

  const parsed = loginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: "Email atau password salah." },
      { status: 401 },
    );
  }

  const { email, password } = parsed.data;

  const limit = rateLimit(`login:${ip}:${email}`, {
    limit: 8,
    windowSeconds: 600,
  });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan masuk. Tunggu beberapa menit." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  const rows = await db
    .select()
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  const user = rows[0];

  if (!user) {
    await verifyPassword(password, await getDummyHash());
    return NextResponse.json(
      { error: "Email atau password salah." },
      { status: 401 },
    );
  }

  const valid = await verifyPassword(password, user.passwordHash);
  if (!valid) {
    return NextResponse.json(
      { error: "Email atau password salah." },
      { status: 401 },
    );
  }

  // Bersihkan sesi kedaluwarsa milik user ini, lalu buat sesi baru.
  await db
    .delete(sessions)
    .where(and(eq(sessions.userId, user.id), lt(sessions.expiresAt, new Date())));

  const jti = crypto.randomUUID();
  await db.insert(sessions).values({
    id: jti,
    userId: user.id,
    userAgent: request.headers.get("user-agent")?.slice(0, 255) ?? null,
    ipAddress: ip.slice(0, 64),
    expiresAt: new Date(Date.now() + SESSION_TTL_SECONDS * 1000),
  });

  await setSessionCookie({ sub: user.id, name: user.name, jti });
  return NextResponse.json({
    ok: true,
    user: { id: user.id, name: user.name, email: user.email },
  });
}

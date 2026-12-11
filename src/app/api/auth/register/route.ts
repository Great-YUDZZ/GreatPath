import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { setSessionCookie } from "@/lib/auth/cookies";
import { isSameOriginRequest } from "@/lib/auth/guards";
import { hashPassword } from "@/lib/auth/password";
import { rateLimit } from "@/lib/auth/rate-limit";
import { SESSION_TTL_SECONDS } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { sessions, users } from "@/lib/db/schema";
import { registerSchema } from "@/lib/validation";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origin request tidak valid." }, { status: 403 });
  }

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  const limit = rateLimit(`register:${ip}`, { limit: 10, windowSeconds: 600 });
  if (!limit.allowed) {
    return NextResponse.json(
      { error: "Terlalu banyak percobaan daftar. Tunggu sebentar lalu coba lagi." },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSeconds) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Body request harus JSON." }, { status: 400 });
  }

  const parsed = registerSchema.safeParse(body);
  if (!parsed.success) {
    const issue = parsed.error.issues[0];
    return NextResponse.json(
      { error: issue?.message ?? "Data tidak valid.", field: issue?.path[0] },
      { status: 422 },
    );
  }

  const { name, email, password } = parsed.data;

  const existing = await db
    .select({ id: users.id })
    .from(users)
    .where(eq(users.email, email))
    .limit(1);
  if (existing.length > 0) {
    return NextResponse.json(
      { error: "Email sudah terdaftar. Coba masuk saja." },
      { status: 409 },
    );
  }

  const id = crypto.randomUUID();
  const passwordHash = await hashPassword(password);

  try {
    await db.insert(users).values({ id, name, email, passwordHash });
  } catch (err) {
    // Unique index jadi pengaman terakhir bila ada dua request bersamaan.
    const code = (err as { code?: string })?.code;
    if (code === "ER_DUP_ENTRY") {
      return NextResponse.json(
        { error: "Email sudah terdaftar. Coba masuk saja." },
        { status: 409 },
      );
    }
    throw err;
  }

  const jti = crypto.randomUUID();
  await db.insert(sessions).values({
    id: jti,
    userId: id,
    userAgent: request.headers.get("user-agent")?.slice(0, 255) ?? null,
    ipAddress: ip.slice(0, 64),
    expiresAt: new Date(Date.now() + SESSION_TTL_SECONDS * 1000),
  });

  await setSessionCookie({ sub: id, name, jti });
  return NextResponse.json(
    { ok: true, user: { id, name, email } },
    { status: 201 },
  );
}

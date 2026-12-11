import { eq } from "drizzle-orm";
import { NextResponse } from "next/server";
import { clearSessionCookie, readSession } from "@/lib/auth/cookies";
import { isSameOriginRequest } from "@/lib/auth/guards";
import { db } from "@/lib/db";
import { sessions } from "@/lib/db/schema";

/**
 * Logout menghapus baris sesi di database (jadi token tidak bisa dipakai
 * lagi walau cookie-nya sempat tersalin), lalu menghapus cookie.
 */
export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origin request tidak valid." }, { status: 403 });
  }

  const session = await readSession();
  if (session?.jti) {
    await db.delete(sessions).where(eq(sessions.id, session.jti));
  }

  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}

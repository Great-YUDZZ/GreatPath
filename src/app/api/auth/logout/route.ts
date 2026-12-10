import { NextResponse } from "next/server";
import { clearSessionCookie } from "@/lib/auth/cookies";
import { isSameOriginRequest } from "@/lib/auth/guards";

export async function POST(request: Request) {
  if (!isSameOriginRequest(request)) {
    return NextResponse.json({ error: "Origin request tidak valid." }, { status: 403 });
  }
  await clearSessionCookie();
  return NextResponse.json({ ok: true });
}

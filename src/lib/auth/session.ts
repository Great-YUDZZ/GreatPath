import { SignJWT, jwtVerify } from "jose";

/**
 * Session memakai JWT HS256 yang ditandatangani SESSION_SECRET lalu
 * disimpan di cookie httpOnly. Modul ini murni kriptografi supaya bisa
 * dipakai baik di Node runtime maupun Edge middleware.
 */

export const SESSION_COOKIE = "gp_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 hari

const ISSUER = "greatpath";
const AUDIENCE = "greatpath-web";

export interface SessionPayload {
  sub: string;
  name: string;
}

function getSecretKey(): Uint8Array {
  const secret = process.env.SESSION_SECRET;
  if (!secret || secret.length < 32) {
    throw new Error(
      "SESSION_SECRET belum diset atau terlalu pendek (minimal 32 karakter).",
    );
  }
  return new TextEncoder().encode(secret);
}

export async function signSessionToken(
  payload: SessionPayload,
): Promise<string> {
  return new SignJWT({ name: payload.name })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setSubject(payload.sub)
    .setIssuer(ISSUER)
    .setAudience(AUDIENCE)
    .setIssuedAt()
    .setExpirationTime(`${SESSION_TTL_SECONDS}s`)
    .sign(getSecretKey());
}

export async function verifySessionToken(
  token: string | undefined | null,
): Promise<SessionPayload | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      issuer: ISSUER,
      audience: AUDIENCE,
      algorithms: ["HS256"],
      clockTolerance: 5,
    });
    if (!payload.sub) return null;
    return { sub: payload.sub, name: String(payload.name ?? "") };
  } catch {
    return null;
  }
}

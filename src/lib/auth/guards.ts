import { eq } from "drizzle-orm";
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { users, type User } from "@/lib/db/schema";
import { readSession } from "./cookies";

/**
 * Lapisan penjaga akses. Semua halaman privat memanggil requireUser(),
 * API route memanggil getCurrentUser() dan mengembalikan 401 bila null.
 */

export async function getCurrentUser(): Promise<User | null> {
  const session = await readSession();
  if (!session) return null;
  const rows = await db
    .select()
    .from(users)
    .where(eq(users.id, session.sub))
    .limit(1);
  return rows[0] ?? null;
}

export async function requireUser(): Promise<User> {
  const user = await getCurrentUser();
  if (!user) redirect("/login");
  return user;
}

/**
 * Cek Origin untuk semua request mutasi (POST/PUT/PATCH/DELETE).
 * Cookie SameSite=Lax saja tidak cukup, jadi kita tolak request
 * lintas origin secara eksplisit (lapisan CSRF kedua).
 */
export function isSameOriginRequest(request: Request): boolean {
  const origin = request.headers.get("origin");
  const host = request.headers.get("x-forwarded-host") ?? request.headers.get("host");
  if (!host) return false;

  if (origin) {
    try {
      return new URL(origin).host === host;
    } catch {
      return false;
    }
  }

  // Beberapa klien tidak mengirim Origin; percayai Sec-Fetch-Site bila ada.
  const fetchSite = request.headers.get("sec-fetch-site");
  return fetchSite === "same-origin" || fetchSite === "none";
}

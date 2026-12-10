import bcrypt from "bcryptjs";

/**
 * Password selalu di-hash dengan bcrypt (cost 12).
 * Cost 12 cukup lambat untuk menahan brute force, masih nyaman di server lokal.
 */

const BCRYPT_COST = 12;
// bcrypt hanya memproses 72 byte pertama, jadi batas ini divalidasi juga di form.
export const MAX_PASSWORD_BYTES = 72;

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, BCRYPT_COST);
}

export async function verifyPassword(
  password: string,
  hash: string,
): Promise<boolean> {
  return bcrypt.compare(password, hash);
}

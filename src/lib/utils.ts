import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Gabungkan class Tailwind dengan aman (konflik di-resolve oleh tailwind-merge). */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Format angka XP dengan pemisah ribuan gaya Indonesia. */
export function formatNumber(value: number) {
  return new Intl.NumberFormat("id-ID").format(value);
}

/**
 * ID acak untuk kebutuhan client. crypto.randomUUID hanya tersedia di
 * secure context (HTTPS/localhost), padahal situs ini bisa dibuka lewat
 * http://IP-LAN, jadi selalu ada fallback.
 */
export function createId(): string {
  if (typeof crypto !== "undefined") {
    if (typeof crypto.randomUUID === "function") return crypto.randomUUID();
    if (typeof crypto.getRandomValues === "function") {
      const bytes = crypto.getRandomValues(new Uint8Array(9));
      const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
      return `${Date.now().toString(36)}-${hex}`;
    }
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

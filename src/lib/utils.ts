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

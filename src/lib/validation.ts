import { z } from "zod";

/**
 * Skema validasi input. Semua data dari client WAJIB melewati zod
 * sebelum menyentuh database atau logika bisnis.
 */

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(5, "Email terlalu pendek.")
  .max(190, "Email terlalu panjang.")
  .email("Format email tidak valid.");

export const passwordSchema = z
  .string()
  .min(8, "Password minimal 8 karakter.")
  .max(72, "Password maksimal 72 karakter.")
  .regex(/[A-Za-z]/, "Password harus mengandung huruf.")
  .regex(/[0-9]/, "Password harus mengandung angka.");

export const registerSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Nama minimal 2 karakter.")
    .max(80, "Nama maksimal 80 karakter."),
  email: emailSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password wajib diisi.").max(72),
});

export const completeLessonSchema = z.object({
  pathId: z.string().min(1).max(32),
  lessonId: z.string().min(1).max(64),
});

export const saveProgressSchema = z.object({
  pathId: z.string().min(1).max(32),
  lessonId: z.string().min(1).max(64),
  codes: z
    .record(z.string().max(64), z.string().max(20_000))
    .refine((value) => Object.keys(value).length <= 20, {
      message: "Terlalu banyak draft kode.",
    })
    .refine((value) => JSON.stringify(value).length <= 100_000, {
      message: "Draft kode terlalu besar.",
    }),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;

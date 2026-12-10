import assert from "node:assert/strict";
import { test } from "node:test";
import { passwordSchema, registerSchema, saveProgressSchema } from "./validation";

test("password lemah ditolak", () => {
  assert.equal(passwordSchema.safeParse("abc").success, false);
  assert.equal(passwordSchema.safeParse("abcdefgh").success, false); // tanpa angka
  assert.equal(passwordSchema.safeParse("12345678").success, false); // tanpa huruf
  assert.equal(passwordSchema.safeParse("abc12345").success, true);
});

test("password lebih dari 72 karakter ditolak", () => {
  assert.equal(passwordSchema.safeParse("a1".repeat(40)).success, false);
});

test("email dinormalisasi oleh registerSchema", () => {
  const hasil = registerSchema.safeParse({
    name: "  Yuda  ",
    email: "  Yuda@Example.COM ",
    password: "abc12345",
  });
  assert.equal(hasil.success, true);
  if (hasil.success) {
    assert.equal(hasil.data.email, "yuda@example.com");
    assert.equal(hasil.data.name, "Yuda");
  }
});

test("draft kode kebesaran ditolak", () => {
  const besar = "x".repeat(120_000);
  const hasil = saveProgressSchema.safeParse({
    pathId: "python",
    lessonId: "py-1-1",
    codes: { ex: besar },
  });
  assert.equal(hasil.success, false);
});

test("draft kode normal diterima", () => {
  const hasil = saveProgressSchema.safeParse({
    pathId: "python",
    lessonId: "py-1-1",
    codes: { "py-1-1-ex1": "print('halo')" },
  });
  assert.equal(hasil.success, true);
});

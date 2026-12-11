import assert from "node:assert/strict";
import { test } from "node:test";
import { signSessionToken, verifySessionToken } from "./session";

process.env.SESSION_SECRET = "test-secret-yang-panjangnya-lebih-dari-32-karakter";

test("token valid membawa sub, name, dan jti", async () => {
  const token = await signSessionToken({ sub: "user-1", name: "Yuda", jti: "sesi-1" });
  const payload = await verifySessionToken(token);
  assert.equal(payload?.sub, "user-1");
  assert.equal(payload?.name, "Yuda");
  assert.equal(payload?.jti, "sesi-1");
});

test("token tanpa jti tetap valid (kompatibilitas token lama)", async () => {
  const token = await signSessionToken({ sub: "user-2", name: "Rina" });
  const payload = await verifySessionToken(token);
  assert.equal(payload?.sub, "user-2");
  assert.equal(payload?.jti, undefined);
});

test("token rusak atau kosong ditolak", async () => {
  assert.equal(await verifySessionToken("bukan-token"), null);
  assert.equal(await verifySessionToken(undefined), null);
  assert.equal(await verifySessionToken(""), null);
});

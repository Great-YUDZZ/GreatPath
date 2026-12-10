import assert from "node:assert/strict";
import { test } from "node:test";
import { rateLimit, resetRateLimits } from "./rate-limit";

test("mengizinkan request di bawah limit", () => {
  resetRateLimits();
  const hasil = rateLimit("ip:1", { limit: 2, windowSeconds: 60 });
  assert.equal(hasil.allowed, true);
  assert.equal(hasil.remaining, 1);
});

test("memblokir setelah limit tercapai", () => {
  resetRateLimits();
  rateLimit("ip:2", { limit: 2, windowSeconds: 60 });
  rateLimit("ip:2", { limit: 2, windowSeconds: 60 });
  const ketiga = rateLimit("ip:2", { limit: 2, windowSeconds: 60 });
  assert.equal(ketiga.allowed, false);
  assert.ok(ketiga.retryAfterSeconds > 0);
});

test("key berbeda punya bucket terpisah", () => {
  resetRateLimits();
  rateLimit("ip:3", { limit: 1, windowSeconds: 60 });
  const blocked = rateLimit("ip:3", { limit: 1, windowSeconds: 60 });
  const other = rateLimit("ip:4", { limit: 1, windowSeconds: 60 });
  assert.equal(blocked.allowed, false);
  assert.equal(other.allowed, true);
});

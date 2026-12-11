import test from "node:test";
import assert from "node:assert/strict";
import { loadLatest } from "../src/latest.js";

test("a normal page load reads the newest revision and imports that version of the page", async () => {
  const calls = [];
  const revision = await loadLatest({
    now: () => 123456,
    fetchImpl: async (url, options) => {
      calls.push({ url, options });
      return { ok: true, text: async () => "abc1234fullrevision\n" };
    },
    importModule: async (url) => calls.push({ imported: url }),
  });

  assert.equal(revision, "abc1234fullrevision");
  assert.deepEqual(calls, [
    { url: "revision.txt?123456", options: { cache: "no-store" } },
    { imported: "./src/page.js?v=abc1234fullrevision" },
  ]);
});

test("a missing revision does not load potentially stale page code", async () => {
  let imported = false;
  await assert.rejects(
    loadLatest({
      fetchImpl: async () => ({ ok: false, text: async () => "" }),
      importModule: async () => { imported = true; },
    }),
    /no revision file/,
  );
  assert.equal(imported, false);
});

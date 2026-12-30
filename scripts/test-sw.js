// Regression test for service worker cache cleanup. Run: node scripts/test-sw.js
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

async function testCacheCleanup() {
  const source = fs.readFileSync(path.join(__dirname, "..", "sw.js"), "utf8");
  const currentCache = source.match(/const CACHE = "([^"]+)"/)[1];
  const oldCache = currentCache === "naripath-v0" ? "naripath-v1" : "naripath-v0";
  const handlers = {};
  const remaining = new Set([
    oldCache, currentCache, "naripath-voice", "naripath-ocr",
    "another-app-v1", "naripath-v28-backup"
  ]);
  let claimed = false;
  const self = {
    addEventListener(type, handler) { handlers[type] = handler; },
    clients: { async claim() { claimed = true; } }
  };
  const caches = {
    async keys() { return [...remaining]; },
    async delete(key) { return remaining.delete(key); }
  };
  vm.runInNewContext(source, { self, caches });
  let completion;
  handlers.activate({ waitUntil(promise) { completion = promise; } });
  assert.ok(completion, "activation must extend the event lifetime");
  await completion;
  assert.deepEqual([...remaining].sort(), [
    currentCache, "naripath-voice", "naripath-ocr",
    "another-app-v1", "naripath-v28-backup"
  ].sort());
  assert.equal(claimed, true, "activation should claim clients");
}

testCacheCleanup().then(() => console.log("Service worker cache cleanup passed"))
  .catch(error => { console.error(error); process.exitCode = 1; });

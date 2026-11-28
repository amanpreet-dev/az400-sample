import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { setTimeout as sleep } from "node:timers/promises";

let server;
before(async () => {
  server = spawn("node", ["src/server.js"], {
    env: { ...process.env, PORT: "18080" },
  });
  await sleep(500);
});
after(() => server.kill());

test("GET /health returns ok", async () => {
  const res = await fetch("http://localhost:18080/health");
  assert.equal(res.status, 200);
  assert.equal(await res.text(), "ok");
});

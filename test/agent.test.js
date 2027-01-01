import { test } from "node:test";
import assert from "node:assert";
import { seedTasks, sortByDeadline, scoreboard, answer, connectorCall } from "../agent.js";

test("sorts by deadline", () => {
  const s = sortByDeadline(seedTasks);
  assert.ok(new Date(s[0].deadline) <= new Date(s.at(-1).deadline));
});
test("honest scoreboard counts GTD", () => {
  const sc = scoreboard(seedTasks);
  assert.equal(sc.gtd, 2); assert.equal(sc.dollarsWon, 0);
});
test("answers next / gtd / sweater", () => {
  const now = new Date("2026-12-26T08:00:00+07:00");
  assert.match(answer("what's next", seedTasks, now), /Next up/);
  assert.match(answer("gtd score", seedTasks, now), /GTD secured: 2/);
  assert.match(answer("ugly sweater", seedTasks, now), /Ugliest Sweater/);
});
test("connector falls back locally without gateway", async () => {
  const r = await connectorCall("ping", {}, {});
  assert.equal(r.mode, "local-fallback");
});
test("connector calls gateway with key off-sprite", async () => {
  let seen = "";
  const fake = async (url) => { seen = url; return { ok: true, status: 200, json: async () => ({ login: "insan165" }) }; };
  const r = await connectorCall("ping", {}, { SPRITES_GATEWAY_URL: "http://sprite.internal/v1/gateway/github/abc", CONNECTOR_NAME: "github" }, fake);
  assert.equal(r.mode, "sprites-connector"); assert.equal(r.login, "insan165");
  assert.match(seen, /gateway\/github\/abc\/user/);
});

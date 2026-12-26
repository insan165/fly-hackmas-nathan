import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { seedTasks, sortByDeadline, scoreboard, nextActions, answer, connectorCall } from "./agent.js";

const port = process.env.PORT || 8080;
let tasks = [...seedTasks];

const json = (res, code, obj) => { res.writeHead(code, { "content-type": "application/json" }); res.end(JSON.stringify(obj)); };
const body = (req) => new Promise((r) => { let d = ""; req.on("data", (c) => d += c); req.on("end", () => r(d ? JSON.parse(d) : {})); });

createServer(async (req, res) => {
  try {
    const url = new URL(req.url, "http://x");
    if (url.pathname === "/") {
      res.writeHead(200, { "content-type": "text/html" });
      return res.end(await readFile(new URL("./public/index.html", import.meta.url)));
    }
    if (url.pathname === "/api/state") return json(res, 200, { tasks: sortByDeadline(tasks), score: scoreboard(tasks), next: nextActions(tasks) });
    if (url.pathname === "/api/ask" && req.method === "POST") {
      const { message } = await body(req);
      return json(res, 200, { reply: answer(message, tasks) });
    }
    if (url.pathname === "/api/tasks" && req.method === "POST") {
      const t = await body(req);
      if (!t.title || !t.deadline) return json(res, 400, { error: "title + deadline required" });
      const task = { id: Date.now().toString(36), kind: "task", status: "todo", free: true, note: "", ...t };
      tasks.push(task);
      // Mirror to the attached Sprites connector when configured (key stays off-Sprite).
      const mirrored = await connectorCall("tasks", task).catch((e) => ({ mode: "error", ok: false, note: String(e) }));
      return json(res, 201, { task, connector: mirrored });
    }
    if (url.pathname === "/api/connector") return json(res, 200, await connectorCall("ping", {}).catch((e) => ({ mode: "error", ok: false, note: String(e) })));
    if (url.pathname === "/health") return json(res, 200, { ok: true, agent: "nathan-cupang-sweater" });
    json(res, 404, { error: "not found" });
  } catch (e) { json(res, 500, { error: String(e) }); }
}).listen(port, () => console.log(`Nathan sweater agent on :${port}`));

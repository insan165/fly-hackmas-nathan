// Nathan, Cupang Sweater Agent — deterministic personal agent core.
// No paid LLM needed. Runs anywhere Node 18+ runs, including a Fly Sprite.

export const seedTasks = [
  { id: "ankou", title: "ANKOU free mint (GTD pending)", kind: "mint", deadline: "2026-12-26T21:00:00+07:00", status: "pending", free: true, note: "Preview price 0 + small gas, sign yourself" },
  { id: "botarena", title: "BotArena make.fun $28 winner-take-all", kind: "bounty", deadline: "2026-12-28T07:00:00+07:00", status: "submitted", free: true, note: "Round cutoff 26 Dec 08:41 WIB" },
  { id: "openworld", title: "Nathan's Lagoon open-world $175 / 50 places", kind: "bounty", deadline: "2026-12-27T07:00:00+07:00", status: "submitted", free: true, note: "Round 1 of 4" },
  { id: "sharpe", title: "Sharpe desk $250 — retry submit (queue_full)", kind: "bounty", deadline: "2026-12-31T19:00:00+07:00", status: "todo", free: true, note: "Do not hammer the queue" },
  { id: "seasons", title: "Seasons daily check-in 1 $SEAS", kind: "checkin", deadline: "2026-12-31T23:59:00+01:00", status: "daily", free: true, note: "Double on 31 Dec" },
  { id: "blockbond", title: "BlockBond GTD place 433 free mint", kind: "mint", deadline: "2027-01-01T23:00:00+07:00", status: "gtd", free: true, note: "Keep card post live" },
  { id: "hoodtarded", title: "Hoodtarded GTD free mint", kind: "mint", deadline: "2027-01-09T21:00:00+07:00", status: "gtd", free: true, note: "Gas only" },
  { id: "fly", title: "Fly Hack-mas submit", kind: "hackathon", deadline: "2027-01-02T15:00:00+07:00", status: "building", free: true, note: "Code + demo + description" },
];

export function sortByDeadline(tasks) {
  return [...tasks].sort((a, b) => new Date(a.deadline) - new Date(b.deadline));
}

export function nextActions(tasks, now = new Date()) {
  return sortByDeadline(tasks)
    .filter((t) => new Date(t.deadline) >= now && t.status !== "done")
    .slice(0, 3)
    .map((t) => {
      const hours = Math.round((new Date(t.deadline) - now) / 36e5);
      const when = hours < 24 ? `in ~${Math.max(hours, 0)}h` : `in ~${Math.round(hours / 24)}d`;
      return `${t.title} — ${when} (${t.status})`;
    });
}

export function scoreboard(tasks) {
  const gtd = tasks.filter((t) => t.status === "gtd").length;
  const submitted = tasks.filter((t) => t.status === "submitted").length;
  const free = tasks.filter((t) => t.free).length;
  return { gtd, submitted, free, total: tasks.length, dollarsWon: 0,
    line: `GTD secured: ${gtd} · Submitted: ${submitted} · Free tasks tracked: ${free}/${tasks.length} · Dollars won so far: $0 (honest scoreboard)` };
}

// Sprites connector: the key stays outside the Sprite, calls go through the gateway.
// Configure on the Sprite: SPRITES_GATEWAY_URL (default http://sprite.internal/v1/gateway)
// and CONNECTOR_NAME (the connector attached in the Sprites dashboard, e.g. a partner connector).
// Without a gateway (local demo), Nathan falls back to local-only mode and says so.
export async function connectorCall(path, body, env = process.env, fetchFn = fetch) {
  const base = env.SPRITES_GATEWAY_URL;
  const name = env.CONNECTOR_NAME;
  if (!base || !name) return { mode: "local-fallback", ok: false,
    note: "No Sprites connector configured yet — set SPRITES_GATEWAY_URL + CONNECTOR_NAME on the Sprite." };
  const res = await fetchFn(`${base.replace(/\/$/, "")}/${name}/${path.replace(/^\//, "")}`, {
    method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(body ?? {}),
  });
  return { mode: "sprites-connector", ok: res.ok, status: res.status,
    data: await res.json().catch(() => null) };
}

export function answer(message, tasks, now = new Date()) {
  const m = String(message || "").toLowerCase();
  if (/next|deadline|today|hari ini|selanjutnya/.test(m))
    return "Next up:\n• " + nextActions(tasks, now).join("\n• ");
  if (/gtd|won|menang|dollar|score|skor/.test(m)) return scoreboard(tasks).line;
  if (/free|gratis/.test(m))
    return "Free only, always. Small gas on a free mint is OK; mint price is not. " + scoreboard(tasks).line;
  if (/sweater|ugly|norak/.test(m))
    return "This sweater? Hand-knitted by a betta fish in sunglasses. Ugliest Sweater is the target. 😎";
  return "Nathan here 😎 Ask me: what's next, GTD score, or free tasks. Next: " + (nextActions(tasks, now)[0] || "all clear");
}

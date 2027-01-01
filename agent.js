// Nathan, Cupang Sweater Agent — deterministic personal agent core.
// No paid LLM needed. Runs anywhere Node 18+ runs, including a Fly Sprite.

export const seedTasks = [
  { id: "ankou", title: "ANKOU free mint (sold out 27 Dec, not GTD-eligible)", kind: "mint", deadline: "2026-12-26T21:00:00+07:00", status: "done", free: true, note: "Closed, no mint" },
  { id: "botarena", title: "BotArena make.fun $28 winner-take-all (final: $0, rank 675/3551)", kind: "bounty", deadline: "2026-12-28T07:00:00+07:00", status: "done", free: true, note: "Honest scoreboard: no prize" },
  { id: "openworld", title: "Nathan's Lagoon open-world (final: $0, outside top 200)", kind: "bounty", deadline: "2026-12-27T07:00:00+07:00", status: "done", free: true, note: "Honest scoreboard: no prize" },
  { id: "sharpe", title: "Sharpe desk $250 — submitted free, 2x rejected, 0 points", kind: "bounty", deadline: "2026-12-31T19:00:00+07:00", status: "done", free: true, note: "Stop retrying the same axis; allowance shrinks" },
  { id: "seasons", title: "Seasons daily check-in (not eligible, skipped 28 Dec)", kind: "checkin", deadline: "2026-12-31T23:59:00+01:00", status: "done", free: true, note: "Reminder disabled" },
  { id: "blockbond", title: "BlockBond GTD place 422 free mint", kind: "mint", deadline: "2027-01-01T23:00:00+07:00", status: "gtd", free: true, note: "Keep card post live" },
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

// Sprites connector: the GitHub token stays outside the Sprite; calls go through
// the gateway base URL from `sprite-env connectors list`
// (SPRITES_GATEWAY_URL=http://sprite.internal/v1/gateway/github/<connection-id>,
// CONNECTOR_NAME=github). "ping" reads the authenticated GitHub user; "tasks"
// mirrors a task out as a GitHub issue. Without a gateway (local demo), Nathan
// falls back to local-only mode and says so.
export async function connectorCall(path, body, env = process.env, fetchFn = fetch) {
  const base = (env.SPRITES_GATEWAY_URL || "").replace(/\/$/, "");
  const name = env.CONNECTOR_NAME;
  if (!base || !name) return { mode: "local-fallback", ok: false,
    note: "No Sprites connector configured yet — set SPRITES_GATEWAY_URL + CONNECTOR_NAME on the Sprite." };
  let res;
  if (path === "tasks") {
    res = await fetchFn(`${base}/repos/insan165/fly-hackmas-nathan/issues`, {
      method: "POST", headers: { "content-type": "application/json" },
      body: JSON.stringify({ title: `[Nathan task] ${body?.title || "task"}`,
        body: `Deadline: ${body?.deadline || "-"}\nFree only: ${body?.free !== false}\nMirrored by Nathan, Cupang Sweater Agent, through the Sprites GitHub connector (token off-Sprite).` }),
    });
  } else {
    res = await fetchFn(`${base}/user`, { headers: { accept: "application/json" } });
  }
  const data = await res.json().catch(() => null);
  return { mode: "sprites-connector", connector: name, ok: res.ok, status: res.status,
    login: data?.login, issue: data?.html_url, data: path === "tasks" ? undefined : data };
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

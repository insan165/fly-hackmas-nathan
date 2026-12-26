# Nathan, Cupang Sweater Agent 🐠🕶️🧶

A personal agent in the ugliest Christmas sweater on the internet, built for **Fly.io Hack-mas 2026** (26 Dec 2026 – 1 Jan 2027), targeting the **Ugliest Sweater** award without giving up on being genuinely useful.

Nathan is a betta fish in black sunglasses. His job: track one person's free-money grind — bounty deadlines, GTD NFT mints, daily check-ins — with three hard rules:

1. **Free only.** Small gas on a free mint is fine; a mint price is not.
2. **Honest scoreboard.** GTD secured and submitted counts up front, dollars won stated plainly ($0 so far — no inflation).
3. **Keys never enter the Sprite.** Outbound service calls go through a **Sprites connector** gateway, so no API key lives in the agent's computer.

## Run it

```bash
node server.js          # http://localhost:8080
npm test                # 5 tests, no dependencies
```

Zero npm dependencies, Node 18+. Deterministic agent core (`agent.js`) — no paid LLM subscription needed.

## On a Fly Sprite

1. Create a Sprite on your Fly.io account (Free plan compute for Hack-mas).
2. Copy this folder into the Sprite (`scp`/`git clone`), run `node server.js` as a service.
3. Attach one Sprites connector in the dashboard (a partner connector if one fits), then set on the Sprite:
   - `SPRITES_GATEWAY_URL=http://sprite.internal/v1/gateway`
   - `CONNECTOR_NAME=<attached connector name>`
4. Adding a task mirrors it through the connector (`POST /api/tasks` → gateway). Without a connector configured, Nathan runs local-only and says so — try `GET /api/connector`.

## API

- `GET /` — ugly sweater UI, ask Nathan, garapan board, add task
- `GET /api/state` — tasks by deadline + scoreboard + next actions
- `POST /api/ask` `{message}` — "what's next" / "GTD score" / "free tasks"
- `POST /api/tasks` `{title, deadline}` — adds + mirrors via connector
- `GET /health`

Built during Hack-mas, starting 26 Dec 2026. Indonesia, free-only, gas terus 😎

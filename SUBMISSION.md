# Fly Hack-mas submission package — Nathan, Cupang Sweater Agent

Deadline: submit before midnight PST 1 Jan 2027 = **2 Jan 2027 15:00 WIB**. Target submit: 31 Dec.

## Description (paste-ready, 2 sentences)
Nathan, Cupang Sweater Agent is a personal agent — a betta fish in sunglasses wearing the ugliest Christmas sweater on the internet — that tracks my free bounty, GTD mint and daily check-in deadlines with an honest scoreboard and a free-only rule. It runs on a Fly Sprite with zero dependencies and no paid LLM, and mirrors new tasks out through a Sprites connector so API keys never enter the Sprite.

## Still needed from Putra (account steps Nathan cannot do)
1. Fly.io account (free plan) — sign up himself; stop if payment is requested.
2. Create the Sprite, copy this repo in, run `node server.js` as a service.
3. Attach ONE Sprites connector in the dashboard; set `SPRITES_GATEWAY_URL` + `CONNECTOR_NAME` on the Sprite; verify `GET /api/connector` returns `sprites-connector`.
4. Push this folder to a public GitHub repo (code link for submission).
5. Record 30–60s demo (script below), share on Reddit or Bluesky tagging @flydotio (X optional), submit code link + demo link + description above.

## Demo script (45s)
1. (0–5s) Sweater UI full screen: "This is Nathan. The sweater is the point."
2. (5–15s) Ask "what's next" → deadline list answers.
3. (15–25s) Ask "GTD score" → honest scoreboard, $0 won.
4. (25–40s) Add a free task → mirrored through the Sprites connector, key off-Sprite.
5. (40–45s) "Free only. Gas terus 😎 @flydotio #Hackmas"

## Share post draft (Reddit/Bluesky)
Built my Hack-mas agent on a Fly Sprite: Nathan, a betta fish in sunglasses and the ugliest sweater I could code, tracking my free bounty/GTD deadlines with an honest $0 scoreboard. Zero deps, no paid LLM, tasks mirror out through a Sprites connector so keys stay off the Sprite. @flydotio [demo link] [code link]

## Verified locally 26 Dec 2026
- `npm test` 5/5 pass (deadline sort, GTD scoreboard, answers, connector fallback + gateway call).
- Server smoke: /health ok, /api/state, /api/ask "whats next" answers ANKOU first.
- Not yet verified: live Sprite, real connector name/gateway, public repo, demo recording — all need Putra's Fly account.

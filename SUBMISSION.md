# Fly Hack-mas submission package — Nathan, Cupang Sweater Agent

Deadline: submit before midnight PST 1 Jan 2027 = **2 Jan 2027 15:00 WIB**. Target submit: 31 Dec.

## Description (paste-ready, 2 sentences)
Nathan, Cupang Sweater Agent is a personal agent — a betta fish in sunglasses wearing the ugliest Christmas sweater on the internet — that tracks my free bounty, GTD mint and daily check-in deadlines with an honest scoreboard and a free-only rule. It runs on a Fly Sprite with zero dependencies and no paid LLM, and mirrors new tasks out through a Sprites connector so API keys never enter the Sprite.

## Status 26 Dec 2026
- ✅ Fly.io account created free (majid73715@gmail.com, org majid-insan-putra, $1 welcome credit, no card).
- ✅ Public code repo: https://github.com/insan165/fly-hackmas-nathan
- ✅ Sprite CLI installed locally (`~/.local/bin/sprite`).
- ✅ Sprite CLI login sukses 1 Jan 2027 (majid73715@gmail.com, org majid-insan-putra).
- ✅ Sprite `nathan-cupang` created 1 Jan 2027, repo cloned to `~/app` in Sprite, `npm test` 5/5 in Sprite, service `http` registered (port 8080, restart always, `node server.js`), URL public: https://nathan-cupang-calrb.sprites.app — verified `/` 200, `/health` ok, `/api/ask` GTD score answers.
- ✅ GitHub Sprites connector attached 1 Jan 2027 (connection uwT2kvFG1GgRV_gyai4fzg, account insan165, test OK). Service env set: SPRITES_GATEWAY_URL=http://sprite.internal/v1/gateway/github/uwT2kvFG1GgRV_gyai4fzg, CONNECTOR_NAME=github. Verified live: GET /api/connector -> sprites-connector ok login insan165; POST /api/tasks mirrored as GitHub issue https://github.com/insan165/fly-hackmas-nathan/issues/1. Code commit 6f8564a pushed.
- ✅ Demo video made: demo/demo.mp4 (40s) + demo/ui.png. ⏳ Share Reddit/Bluesky/LinkedIn tagging @flydotio (NOT X, no account on file), then submit Google Form https://docs.google.com/forms/d/e/1FAIpQLSfyfa0GMCBakU0rt54H54aFKYaVroS7R0yL96fNtbItREuRxg/viewform before 2 Jan 2027 15:00 WIB. Form fields: name Majid Insan Putra, email majid73715@gmail.com, agent Nathan Cupang Sweater Agent, connector GitHub, code https://github.com/insan165/fly-hackmas-nathan, demo https://nathan-cupang-calrb.sprites.app + demo.mp4 in repo, post link pending.

## Demo script (45s)
1. (0–5s) Sweater UI full screen: "This is Nathan. The sweater is the point."
2. (5–15s) Ask "what's next" → deadline list answers.
3. (15–25s) Ask "GTD score" → honest scoreboard, $0 won.
4. (25–40s) Add a free task → mirrored through the Sprites connector, key off-Sprite.
5. (40–45s) "Free only. Gas terus 😎 @flydotio #Hackmas"

## Share post draft (Reddit/Bluesky)
Built my Hack-mas agent on a Fly Sprite: Nathan, a betta fish in sunglasses and the ugliest sweater I could code, tracking my free bounty/GTD deadlines with an honest $0 scoreboard. Zero deps, no paid LLM, tasks mirror out through a Sprites connector so keys stay off the Sprite. @flydotio [demo link] [code link]

## Verified locally 26 Dec 2026, re-verified 28 Dec 2026 11:06 WIB
- `npm test` 5/5 pass (deadline sort, GTD scoreboard, answers, connector fallback + gateway call).
- Server smoke 28 Dec: /health ok, /api/state ok, /api/ask "whats next" answers Sharpe first (past tasks filtered), /api/connector = local-fallback (no gateway configured).
- Seed board refreshed 28 Dec: ANKOU sold out/not eligible, Lagoon final $0, BlockBond GTD place 422.
- Sprite CLI re-checked 28 Dec non-interactively: `sprite org list` = "No authentication found. Run 'sprite login' first."; `sprite list` = "no organizations configured". Login is still the blocker — it needs interactive browser approval, no payment.
- Not yet verified: live Sprite, real connector name/gateway, demo recording — all need the `sprite login` approval first. Public repo is done (above).

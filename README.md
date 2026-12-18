# Benny Boss Games (bennybossgames.com)

Astro static site with free browser arcade games.

## Add a game
1. `.\scripts\new-game.ps1 -Slug "my-game" -Title "My Game"`
2. Put the game in `public/games/my-game/play.html` (self-contained) and `cover.svg`.
3. Fill in `src/data/games/my-game.json` (description, how to play, goal, controls, tags).
4. `.\scripts\deploy.ps1 "Add My Game"`

## One-time setup
`.\scripts\setup.ps1` (GitHub + Cloudflare login, repo; already done). Publishing is `.\scripts\deploy.ps1`: Cloudflare Workers static assets, config in `wrangler.jsonc`, domains bennybossgames.com + www attached there.

## Local preview
`npm run dev` -> http://localhost:4321

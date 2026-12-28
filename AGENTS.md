# AGENTS.md

Guidance for coding agents working in this repo.

## Project

rogue2 is a 2D top-down multiplayer roguelike. `web/` is a TypeScript + Vite + WebGL client using bitecs; `rust/` is a Tokio WebSocket game server (`game-server` crate) using hecs. They talk over binary WebSocket messages defined in `schema/messages.fbs` (FlatBuffers). The server is authoritative and runs a fixed 60 Hz loop (`rust/src/game/loop.rs`). `prompts/setup.md` is the original design spec; treat it as intent, not as a description of what is implemented.

## Layout

- `schema/messages.fbs`: every network message. `generate.sh` writes `web/src/generated/` and `rust/src/generated/` (both gitignored).
- `rust/src/`: `network/` (server, client, message decode), `game/` (loop, state, delta sync, plus combat/AI/loot/etc. not yet called from the loop), `map/` (JSON loader, noise-based generator, biomes, chunks), `ecs/`, `ai/`, `config.rs` (env vars).
- `rust/data/maps/`: static map JSON, loaded relative to the working directory, so run the server from `rust/`.
- `web/src/`: `main.ts` (UI, connection, game loop), `config.ts`, `core/{ecs,input,map,network,rendering}`.
- `web/public/`: tileset atlas PNG and manifest JSON (large; avoid rewriting).
- `site/index.html`: GitHub Pages landing page (deployed by `.github/workflows/pages.yml`).
- `scripts/`: Python tileset tooling (`identify_tiles.py` calls the Anthropic API and reads the key from the environment).

## Commands

```bash
schema/generate.sh                    # required before any build; needs flatc 26.12.11 (see install-flatc.sh)
cd web && npm install
cd web && npm run type-check          # tsc --noEmit
cd web && npm run build               # tsc && vite build -> web/dist
cd web && npm run dev                 # http://localhost:3000
cd rust && cargo check
cd rust && cargo test
cd rust && cargo clippy --all-targets
docker build -f rust/Dockerfile -t game-server .   # from repo root
cd rust && USE_PROCEDURAL_MAP=true RUST_LOG=info cargo run   # port 8080
./start-dev.sh / ./stop-dev.sh        # both servers in tmux session rogue2-dev
```

CI (`.github/workflows/ci.yml`) runs the server build/test/clippy, `npm ci && npm run build`, and the Docker build on pushes to `main` and on PRs. Clippy warnings don't fail CI yet, but don't add new ones. Dependabot (`.github/dependabot.yml`) opens weekly update PRs. `rust/Cargo.lock` is committed; keep it in sync with `Cargo.toml`. When the `flatbuffers` crate's major version changes, bump `FLATC_VERSION`/`FLATC_SHA256` in `schema/install-flatc.sh` too and regenerate. The npm `flatbuffers` runtime has no 26.x release yet and stays on 25.9.23.

## Conventions

- Add features schema-first: edit `messages.fbs`, regenerate, implement on the server (validate all client input), then the client.
- New message type: add it to the `MessageType` union, handle it in `rust/src/network/messages.rs` and `web/src/core/network/MessageHandler.ts`.
- TypeScript is `strict` with `noUnusedLocals`/`noUnusedParameters`; no `any`; explicit return types; use the `@/` and `@generated/` path aliases.
- Rust: `anyhow::Result` for fallible functions, unit tests in `#[cfg(test)] mod tests` beside the code.
- Never commit generated code, `node_modules/`, `dist/`, `target/` or `.env` files.

## Verifying a change

1. Regenerate FlatBuffers if the schema changed.
2. `cargo test`, `cargo clippy --all-targets` and `npm run build` pass.
3. Run both servers and open two browser windows to check multiplayer behaviour.

## Changelog

`CHANGELOG.md` is maintained by hand. For notable changes, add a past-tense bullet under today's date (`## YYYY-MM-DD`, newest first), creating the heading if needed.

## Safety

- Never commit secrets (API keys, `.env`). `identify_tiles.py` must keep reading its key from the environment.
- Don't push to `main` directly or change repo settings; open a PR.

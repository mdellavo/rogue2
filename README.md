# rogue2

A 2D top-down multiplayer roguelike: a TypeScript/WebGL browser client talking to a server-authoritative Rust game server over binary WebSocket messages (FlatBuffers). Early-stage work in progress.

## What works today

- Character creation (name, species, class) and joining a shared world
- WASD movement, server-authoritative 60 Hz game loop with client-side input handling
- Procedurally generated overworld (Perlin noise biomes) or a static JSON map
- Chunked map streaming (32x32-tile chunks around the player)
- WebGL sprite rendering from a tileset atlas, camera follow, fog of war, health bars
- HUD showing player position and the tile type underfoot

Combat, AI, loot, equipment and progression modules exist in `rust/src/game/` (with unit tests) but are not yet wired into the game loop.

## Layout

| Path | Contents |
| --- | --- |
| `web/` | Client: TypeScript, Vite, bitecs (ECS), WebGL |
| `rust/` | Server (`game-server` crate): Tokio, tokio-tungstenite, hecs (ECS) |
| `schema/` | `messages.fbs` network protocol and `generate.sh` |
| `rust/data/maps/` | Static map JSON (`overworld_01.json`) |
| `web/public/` | Tileset atlas and manifest (`tileset_dungeon`) |
| `scripts/` | Tileset tooling (Python) |
| `docs/` | Procedural generation notes |
| `site/` | GitHub Pages landing page |
| `prompts/setup.md` | Original design specification |

## Requirements

- Rust (stable) and Cargo
- Node.js 20.19+ or 22.12+ (Vite 8)
- FlatBuffers compiler `flatc` 26.12.11, matching the Rust `flatbuffers` crate. On Linux x86_64, `schema/install-flatc.sh` installs the pinned release; on macOS use `brew install flatbuffers` or the release binary
- tmux (optional, for `start-dev.sh`)

## Quick start

Generated FlatBuffers code is not committed, so generate it first; neither side compiles without it.

```bash
schema/generate.sh               # writes web/src/generated and rust/src/generated
(cd web && npm install)
./start-dev.sh                   # server + client in a tmux session "rogue2-dev"
```

Then open http://localhost:3000. Stop with `./stop-dev.sh`.

Or run each side manually:

```bash
cd rust && USE_PROCEDURAL_MAP=true RUST_LOG=info cargo run   # ws://localhost:8080
cd web && npm run dev                                        # http://localhost:3000
```

Controls: `W` `A` `S` `D` to move. `Space` / left click send an attack action and `E` an interact action; the server does not act on them yet.

## Commands

| Where | Command | Purpose |
| --- | --- | --- |
| repo root | `schema/generate.sh` | Regenerate TS and Rust types after editing `messages.fbs` (also `npm run generate-types` in `web/`) |
| `web/` | `npm run dev` | Vite dev server on port 3000 |
| `web/` | `npm run type-check` | `tsc --noEmit` |
| `web/` | `npm run build` | Type-check and build to `web/dist` |
| `rust/` | `cargo run` | Start the server |
| `rust/` | `cargo test` | Unit tests |
| `rust/` | `cargo clippy --all-targets` | Lints |
| `rust/` | `cargo build --release` | Release build |
| repo root | `docker build -f rust/Dockerfile -t game-server .` | Server image (generates FlatBuffers code itself) |

## Configuration

Server (environment variables, see `rust/src/config.rs`):

| Variable | Default | Notes |
| --- | --- | --- |
| `HOST` / `PORT` | `0.0.0.0` / `8080` | Bind address |
| `USE_PROCEDURAL_MAP` | `false` | `true` to generate a map; otherwise loads `data/maps/overworld_01.json` |
| `PROCEDURAL_SEED` | current time | Same seed gives the same map |
| `PROCEDURAL_WIDTH` / `PROCEDURAL_HEIGHT` | `128` / `128` | Map size in tiles |
| `RUST_LOG` | unset | Log level (`env_logger`), e.g. `info` or `debug` |

Client (`web/.env`, see `web/.env.example`):

| Variable | Default |
| --- | --- |
| `VITE_WS_URL` | `ws://localhost:8080/game` |
| `VITE_ASSET_SERVER_URL` | `http://localhost:3000` |

Tilesets load at runtime from `${VITE_ASSET_SERVER_URL}/assets/tilesets/tileset_<name>.png` and `${VITE_ASSET_SERVER_URL}/manifests/tileset_<name>.json` (files under `web/public/`). The default tileset is set by `defaultTileset` in `web/src/config.ts`. Procedural generation is described in [docs/PROCEDURAL_GENERATION.md](docs/PROCEDURAL_GENERATION.md).

## CI

`.github/workflows/ci.yml` runs on pushes to `main` and on pull requests. It builds, tests and lints the server, builds the web client, and builds the Docker image. Dependabot opens weekly update PRs for Actions, Cargo and npm.

## Changelog

[CHANGELOG.md](CHANGELOG.md) is maintained by hand: add a bullet under the date when you make a notable change.

## License

Licensed under the GNU General Public License v3.0 or later. See [LICENSE](LICENSE).

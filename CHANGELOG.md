# Changelog

Notable changes by date. Add an entry under the date when you make a notable change.

## 2026-12-28

- Upgraded the Rust `flatbuffers` crate to 26.12.11 and the pinned `flatc` to 26.12.11 to match, regenerating the protocol code
- Upgraded `rand` and `rand_chacha` to 0.10; seeded procedural maps still come out the same for a given seed
- Ported the web client to bitecs 0.4
- Upgraded `thiserror` to 2 and `url`

## 2026-12-26

- Rewrote the README, added AGENTS.md (CLAUDE.md now points to it), a GitHub Pages landing page in `site/` and more `.gitignore` entries
- Licensed the project under the GNU General Public License v3.0 or later
- Fixed the web client build and upgraded Vite to 8 and TypeScript to 7, clearing all `npm audit` advisories
- Fixed the server Docker image so it builds from a clean checkout (run from the repo root) and committed `rust/Cargo.lock`
- Added CI for the server, web client and Docker image, plus weekly Dependabot updates
- Removed the unused `MAX_PLAYERS` and `LOG_LEVEL` settings and leftover Vite template files

## 2026-02-07

- Made the game fill the browser window, with the title and game info floating over the map
- Added the player's map position and the tile type underfoot to the game info box
- Blocked movement onto tiles not marked walkable in the tileset manifest, including mountains, snow peaks and deep water
- Fixed the player being able to step one tile onto unwalkable ground when moving east or south
- Fixed the player's position jumping when reversing direction

## 2025-12-03

- Minor maintenance commit

## 2025-11-28

- Initial import of the multiplayer roguelike client and server
- Added WebGL initialization, player movement and input handling

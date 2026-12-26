# Changelog

Notable changes by date. Add an entry under the date when you make a notable change.

## 2026-12-26

- Rewrote the README to match the current code and setup steps
- Added AGENTS.md with guidance for coding agents and pointed CLAUDE.md to it
- Added a GitHub Pages landing page in `site/` with a deploy workflow
- Added Python caches, virtualenvs and local `.env` variants to `.gitignore`
- Licensed the project under the GNU General Public License v3.0 or later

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

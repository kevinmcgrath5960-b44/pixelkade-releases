# pixelkade-releases

Downloads for the **Pixelkade Launcher**: built files only, no source code.

## engine/

Engine packs: the Pixelkade game engine as one file, which the launcher downloads
when a game needs a newer engine than it already has.

- `index.json`: every published pack and which is the latest. The launcher reads this.
- `engine-<version>.js`: the pack (sets `window.PixelkadeEngine`).
- `engine-<version>.json`: the pack's size and SHA-256 checksum, which the launcher checks before using it.

A game made in Pixelkade records the engine version it was written for. The
newest engine runs every older game, so the launcher only needs a pack at
least as new as the game.

Packs are built in Pixelkade with `npm run build:engine` and published here
whenever the engine version goes up.

## Launcher installers

Coming soon.

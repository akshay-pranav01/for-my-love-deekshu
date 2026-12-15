# AGENTS.md

## What this is
A static React + Vite single-page gift site ("Deekshu’s Magical Realm"). There is no backend, database or auth. Netlify builds it with `npm ci --include=dev && npm run build` and publishes `dist` (see `netlify.toml`, which also adds an SPA fallback).

## Structure
- `src/App.tsx`: app shell. It holds the curtain/seal opening state (`open`), the glass nav with a sliding `layoutId` tab pill, the music player, the page switcher (`home | wall | cards | slot | ask`, rendered one at a time inside a fixed, scrollable `main.page` with blur/fade transitions), the hero, and the Polaroid wall.
- `src/components/Sunflower.tsx`: the default `Sunflower` (small: seal and vinyl label) and `BloomSunflower` (the hero). In the hero, petals unfurl in three staggered layers once `open` is true, the head rotates (`.bloom-turn`), and children render, without rotating, inside the seed disk (`.bloom-core`). Text sizes there use container query units (`cqw`) relative to `.bloom`.
- `src/components/Curtain.tsx`: velvet curtain drawn on a canvas.
- `Jar.tsx` (voucher jar), `Games.tsx` (scratch `Card`, `Dodge` question game, `boom` confetti), `Arcade.tsx` (slot machine), `Lilies.tsx`, `Art.tsx` (pig, rabbit, voucher icons).
- `src/config/deekshuData.ts`: **all personal content**. Do not change the copy without the owner's say-so.
- `src/style.css`: the single design system (tokens in `:root`). Every component class name is styled here.

## Conventions and decisions
- The owner's features and copy are sacred. Restyle and enhance, but don't remove behaviour.
- Apple-like feel: glass (`backdrop-filter`), hairline inset borders, layered soft shadows, `--spring` easing, Inter for UI, Pinyon Script / Parisienne / Cormorant for romance.
- The seal (260px, centred) hands off to the hero sunflower, which starts at `scale:.28` and is also centred, so the bloom looks like the seal growing. Keep both centred in the viewport.
- Animated `filter` values on `main.page` are cleared with `transitionEnd` so that `position:fixed` overlays (the drawn-voucher modal) still cover the viewport.
- Slot reels rely on `.win` and `.win span` being exactly 150px tall (matched in `Arcade.tsx`).
- `prefers-reduced-motion` disables animations. Petals are only hidden while `.bloom:not(.open)`, so they stay visible when motion is reduced.

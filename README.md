# Deekshu’s Magical Realm 🌻

A handcrafted, interactive love letter from Achu (Kazhudha) to Deekshu (Mutta Bonda). It opens with a velvet curtain and a sunflower seal. When the curtain parts, the sunflower blooms into a giant, slowly turning flower with the welcome message inside it. From there the site moves through four chapters:

- **Our scrapbook**: draggable Polaroids that flip over to show a handwritten note, with a toggle between messy scrapbook and neat grid.
- **A jar of little promises**: shake the jar to draw one of 14 date vouchers, then scratch off the foil to reveal and claim it.
- **Why Achu adores Mutta Bonda**: a three-reel love machine with a pull lever. Every fifth spin is a jackpot.
- **The question**: “Do you love Achu sooo much?” The “No” button runs away, and “Yes” unlocks a letter.

There is also a vinyl music player in the navigation bar and a sparkle cursor trail.

## Tech
React 18, Vite 6, TypeScript, Framer Motion (springs, shared-layout transitions), canvas-confetti, and hand-written SVG and Canvas art. The visual system lives in one stylesheet (`src/style.css`): glass surfaces, soft layered shadows and spring easing on top of the Rarity pastel palette.

## Personalise
Everything personal is in `src/config/deekshuData.ts` (captions, notes, vouchers, reasons, song, WhatsApp number).

- Photos: `public/photos/deekshu-1.jpg` … `deekshu-12.jpg`
- Song: `public/music/song.mp3` (or paste a YouTube link into `song`)

## Run locally
```bash
npm install
npm run dev
```
Deploys on Netlify using `netlify.toml` (`npm run build` → `dist`).

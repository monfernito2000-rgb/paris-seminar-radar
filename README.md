# Paris seminar radar

An installable web app (PWA) listing upcoming mathematics seminars in greater Paris on
geometry, moduli spaces and dynamics. Claude collects the talks by hand whenever Adrian asks
for a refresh in the Claude project, and commits them to `data/seminars.json`.

The app has two views and no search:

- **Calendar**: a month grid, talks colour coded by area (blue geometry, red moduli spaces,
  orange dynamics). Tap a day to see its talks, tap a talk for the details.
- **List**: every upcoming talk in order, grouped by week, with the sources checked at the bottom.

It works offline once opened, and can be added to the phone's home screen.

## Stack

Vite, Svelte 5 and TypeScript. `vite-plugin-pwa` generates the web manifest and a Workbox
service worker that precaches the whole app (data and fonts included), so it opens with no
connection. New builds update in the background.

```
data/seminars.json        the talks, places, areas and sources (single source of truth)
src/App.svelte            header, legend, view switch
src/lib/Calendar.svelte   month grid + selected day
src/lib/TalkList.svelte   chronological list
src/lib/TalkSheet.svelte  talk details dialog
src/lib/data.ts           date helpers (dates are parsed as local days, never UTC)
public/icons/             favicon.svg and the PNG icons made from it (npm run icons)
```

## Develop

```sh
npm install
npm run dev       # local dev server
npm run check     # svelte-check + TypeScript
npm run build     # production build in dist/
npm run preview   # serve dist/ to test install and offline mode
```

Set `BASE_PATH` when the site lives under a sub-path, for example
`BASE_PATH=/paris-seminar-radar/ npm run build` for GitHub Pages.

## Deploy

`.github/workflows/deploy.yml` checks and builds every pull request, and on `main` deploys
`dist/` to GitHub Pages. It needs **Settings → Pages → Source: GitHub Actions**. GitHub Pages
on a private repository needs a paid GitHub plan; on a free plan, either make the repository
public or point any static host (Netlify, Cloudflare Pages, Vercel) at it with build command
`npm run build` and output folder `dist`.

## Add to the home screen

- **iPhone (Safari)**: open the site, tap Share, then **Add to Home Screen**.
- **Android (Chrome)**: open the site, then tap **Install app** in the menu.

## Refresh routine

1. Re-check every source in `data/seminars.json` → `sources` for the next 8 weeks.
2. Drop past talks, add new ones, fill in titles that were "to be announced".
3. Bump `updated` and `window`, commit to `main`. The workflow rebuilds and redeploys, and
   installed apps pick up the new data the next time they are opened online.

Each talk has: `id`, `date` (Paris date), `start`/`end` (Paris time), `type`
(`seminar` or `conference`), `area` (colour), `tags`, `title`, `speaker`, `affiliation`,
`series`, `place` (key into `places`), `room`, `abstract`, `url`.

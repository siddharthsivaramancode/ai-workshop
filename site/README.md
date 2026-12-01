# Coworkshop website

The website for "Build it. Ship it. Question it." It is a static [Astro](https://astro.build) site, published to GitHub Pages at
<https://siddharthsivaramancode.github.io/ai-workshop/>.

It collects nothing: no analytics, cookies, forms or third-party requests. Fonts are served from the site itself.

## Run it

Needs Node 22.12 or newer.

```bash
cd site
npm ci
npm run dev          # local preview with live reload
npm run build        # writes the site to site/dist
npm run check:links  # checks every internal link and #anchor in dist (build first)
npm run preview      # serves the built site
```

Local address: `http://localhost:4321/ai-workshop/` (keep the `/ai-workshop/` part).

## Edit the words

All copy is in [`src/content/site.ts`](src/content/site.ts): page text, sessions, FAQ, safety sections and the age-rule table.
A few single sentences and link labels live in the page files in `src/pages/`.

**When you recheck age rules:** open each source link, update the rule in `ageRows`, then change `checked` and `checkedISO`.

## Add the proposal PDF

Put a copy **with personal contact details removed** at `site/public/proposal.pdf` and rebuild. The "Coming soon"
button on the Library page becomes a download button on its own.

## Publish

Pushing a change under `site/` to `main` runs `.github/workflows/deploy-site.yml`, which builds, checks links and deploys.
Pull requests are built and link-checked but not deployed. One-time setup: repo **Settings → Pages → Source: GitHub Actions**.

## Where things are

| Path | What it is |
|---|---|
| `src/content/site.ts` | The copy |
| `src/pages/` | One file per page |
| `src/layouts/Base.astro` | Top bar, menu, search, safety promise strip, footer |
| `src/scripts/app.ts` | Keyboard shortcuts, search, tabs, sound, cursor |
| `src/scripts/world.ts` | The 3D hero |
| `src/styles/` | Colors, type, layout and print styles |
| `NOTES.md` | Decisions, and things to confirm |

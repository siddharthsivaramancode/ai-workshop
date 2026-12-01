# Notes

## Redesign: "The Thinker and the Machine" (first checkpoint: Home, menu, Home to Safety)

### Why the previous design looked generic

Status after this checkpoint: **fixed** = gone on Home, the frame and the menu; **later** = still true on the inner pages until they are restyled.

1. A row of pill buttons as the top navigation, the most common SaaS pattern. **Fixed**: a minimal frame with Menu and a mint Safety button.
2. The 3D was three small abstract shapes in a half-width box. Nothing connected them to the program. **Fixed**: one full-bleed scene with the bust, the figure and the headline.
3. Every page was a stack of text sections divided by hairlines, so no page felt different. **Later**.
4. A refined serif for headlines, a look used by countless editorial templates, with an accent colour that changed per page (mint, amber, coral). That diluted the one colour that should mean safety. **Fixed**: one display face, and mint only for Ethics and safety.
5. Three equal bordered columns for the pillars, a card grid in all but name. **Fixed**: three huge outlined words.
6. A row of five icon-and-text promises. The icons added nothing. **Fixed** here: text only, still linked to Safety.
7. A generic ring preloader that said nothing about the course. **Fixed**: LED dots that gather into the figure's face.
8. A plain left-to-right wipe between pages, the same as any site using view transitions. **Fixed** for Home to Safety (camera push, then marble dissolve). **Later** for the other pages.
9. Two overlays, a menu and a separate search palette, for a task that is one idea. **Fixed**: one overlay.
10. The room index, previous and next sat in a normal page footer and were easy to miss. **Fixed**: fixed corners of the frame.

### The three Spline scenes, rendered and inspected

Loaded in headless Chrome with `@splinetool/runtime` 2.0.225, listing every object and rendering from the default camera. **Two of the three are not what the brief's table assumed.**

| File | What is really in it | Used? |
|---|---|---|
| `machine-figure.splinecode` (115 objects, 12 start events, 2 look-at events) | A glossy black humanoid with two dot-matrix "eyes" on a dark visor. The default scene has a light grey backdrop and a large **NEXBOT** logo (object `logo`). The face video appears as dots, not hexagons. Matcap-style materials. | Yes, as a lit still: logo hidden, background removed, turned toward the bust, rim light added. |
| `chrome-objects.splinecode` (22 objects, 3 events) | **Not chrome instruments.** A small cute robot (objects `Cuerpo`, `Cabeza`, `Ears`, `Ojos`) on a cube, under a purple and pink spotlight, with a pink-to-blue gradient "Get in touch" button (`Button`, `Text`, `Botón`) that links to a third-party designer's LinkedIn profile. | **Yes, as the little bot** on Families and the 404 page. Rendered as a still with the button hidden and the colours graded to marble greys. The real "Get in touch" button is HTML and opens an email to the workshop address, not the LinkedIn link. |
| `type-layout.splinecode` (47 objects) | As described: giant outlined "TICK TOCK" (object `Tick Tock`, Mohave), a rotating "Scroll Down" badge, a globe icon, plus a prism-like glass cube and sparkle marks. | Reference only. The badge and globe are redrawn in SVG with our own words. |

The chrome instruments on Home (spheres, a ring, a capsule) are modelled in code with a painted matcap.

### Third-party requests (a rule of this site: none)

Opening these scenes with Spline's runtime makes **requests to other companies' servers**: fonts from `fonts.gstatic.com` (named inside two of the files), the runtime's `.wasm` files from unpkg and Spline's CDN, and the Draco decoder from Google. Some can be redirected (`wasmPath`), but the font addresses are stored in the scene files. So **no Spline file or runtime is shipped**. The three `.splinecode` files were moved from `public/3d/` to `assets-src/3d/` so they are not published (they contain another person's LinkedIn link and Google font addresses).

### Licences and credits (please confirm)

- Spline's documentation says community files are **CC BY 4.0**; its terms name a "Standard Commercial License". CC BY needs the creator credited. The files carry **no creator or licence text**, so I cannot name creators.
- `machine-figure` shows a NEXBOT logo, and Spline's community page lists a scene called "NEXBOT - robot character concept". I could not confirm it is the same file. **Please send me the Spline Community link for each file you used** so the footer can credit the right creator. The footer says only "a scene from the Spline Community". It names no creator and claims no licence, because neither could be verified. The owner says Spline told them credit is not required; if the file's own licence label confirms that, delete that sentence from `footer.credits` in `site.ts`.
- Spline's terms require account holders to be 18 or older. Anyone exporting from Spline needs to meet that.
- Marble bust: Poly Haven `marble_bust_01`, **CC0** (no credit needed; credited anyway). Downloaded at 1K, compressed with meshopt and WebP to 352 KB as `public/3d/marble-bust.glb`.

### One WebGL engine at a time

I used a hybrid, not either option in the brief:

- **Live:** one three.js renderer draws the bust, the LED floor and the chrome instruments, with a grain, colour-split and vignette pass.
- **Offline:** the figure is rendered once from the Spline scene into a lit transparent still (`src/assets/figure.webp`). Its eyes are a small HTML dot overlay that follows the cursor.
- **Why:** the figure and the bust must be on screen together, so "Spline per page plus three.js only where the bust appears" cannot work. The Spline runtime also needs the third-party requests above.
- **The transition** creates its own WebGL context only after the scene's context has been destroyed, so there is never more than one.
- **To make the figure live** (turning its head and eyes), export the figure's objects from Spline as GLB. That would let the three.js scene host it. This needs your decision and your Spline account.
- Capture tools (`tools/`): render the figure, grade it, and render the scene stills. Chrome is driven directly; no server is started.

### One model per page (third round: the owner's three new scenes)

The owner lifted the rule to show the scenes untouched, so each scene is fitted to the site: recoloured, resized, cleared of backdrops and unknown logos. **The new files are not what their names and descriptions say**, so each is used for what it really is:

| File | What it really is | Where | Edits |
|---|---|---|---|
| `data-flow` | A small white creature in rippling rings, with a "Click Me" button and a draggable handle. Clicking opens a data-pipeline view. | **Program**, top right beside the heading | Greyed (the scene has a purple-blue glow after a click). No zoom: the click view needs the default framing. |
| `earth-globe` | A grey Earth with relief texture (not coloured) | **Library**, top right beside the heading | Backdrop cleared; zoomed out so the whole globe fits a small frame. |
| `earth-clouds` | **Not an Earth.** An orange AI chip on a circuit board, with an "AI" mark and a logo. | **About**, top right beside the heading | Logo hidden, light made white, greyed to chrome, zoomed out a little. |
| `chrome-objects` | The little silver-ish robot | **FAQ**, large beside the heading, follows the cursor anywhere on the page | "Get in touch" button hidden (it linked to someone else's page); lights white; greyed; backdrop cleared. |
| Marble bust (three.js) | | **Home** (with the original NEXBOT) and **Safety** (alone, live) | |
| NEXBOT | | **Home** (original, unchanged) and **Families** (the smiling copy) | |
| 404 | none | | |

Nothing repeats on a page, and nothing repeats across pages except the bust (Home, Safety) and NEXBOT (Home, Families), each with a different role.

**Layout rule:** every scene sits at the top of its page, so no page has an empty spot beside its heading. On phones it sits above the heading.

**Bios (About):** each leader now has a short list under their name. Siddharth: builds websites and interface tools and shares them on GitHub (wording from the earlier slide 2 commit), designs how the workshop looks and feels, cares about pages that work for everyone. Sai: builds tools and shares them on GitHub; AI geolocation defined in one plain sentence. **Please confirm both**, especially the GitHub lines and Sai's. Neither bio compares the two, claims a paper, or names a school.

**What the owner asked for and how it was met**
- *One WebGL scene at a time:* each Spline scene loads when its frame scrolls into view and is disposed when it leaves. The hero and Safety bust (three.js) never share a page with a Spline scene.
- *Pause:* scenes stop while the tab is hidden.
- *Fallbacks:* each frame shows a still rendered from the live, edited scene (`public/stills/`). Reduced motion, data saver, low-memory devices and no-WebGL devices keep the still.
- *No words over a scene:* all captions are HTML around the frame.
- *Contact:* the old "Get in touch" button did nothing without a mail app. Every page now ends with a **Reach out** block with a Gmail compose link (opens in a new tab), plus the plain address to copy. The FAQ bot has the same Gmail button.

**Third-party requests: still none.** Three of the five scenes name Google font files inside themselves (Roboto, Inter x3, Rubik, Manrope). The page answers those addresses from copies of the same files in `public/fonts/spline/`. Spline's runtime is copied from `node_modules` into `public/rt/` at build time (`scripts/sync-runtime.mjs`; not committed), so its code, wasm helpers and the Draco decoder also come from this site. A browser test with every off-site request blocked showed zero blocked requests.

**Open questions for the owner**
- **Runtime licence:** `@splinetool/runtime` states no licence in its package, and its repository pages could not be reached. Using and bundling it is what the package is for, but redistribution terms are unconfirmed.
- **Scene credits:** none of the five Spline files names its creator. The footer says "from the Spline Community" and claims no licence. Please send the Community links.
- **Font licences:** Inter, Rubik and Manrope are SIL OFL; Roboto is Apache 2.0. All are served unmodified.
- **Served scene file:** `public/3d/chrome-objects.splinecode` contains another designer's profile address as data (not shown, not linked: the button is hidden). If you would rather it not be downloadable, the scene can be replaced by a re-export without that button.
- **The orange chip** had a clover-like logo; it is hidden because its owner is unknown. Tell me if it is yours and you want it back.

### Decisions at this checkpoint

- Display type is **Bebas Neue** (SIL OFL), not Mohave: Mohave's outlines show internal overlap lines in K, W, N and G at this size.
- Headline: outline lines draw in, then "Question it." fills solid. Only the Home hero and the pillar words use outline type at large sizes.
- Bottom-of-frame controls sit over a soft fade so they never fight page text.
- Not run in this pass: Lighthouse (it needs a local server, and the machine was low on memory), real-device checks, and the Safety page's marble texture. Those come after your feedback.

## To do

- [ ] **Proposal PDF.** Add `public/proposal.pdf` (personal contact details removed). Until then the Library page says "coming soon".
- [ ] Recheck every age rule before each session (last checked November 30, 2026).

## Please confirm (written by the site builder, not found in the repo)

1. **If something goes wrong:** stop → tell the adult sponsor → tell the family → follow library policy. Also the promise that "a teen will never be in trouble for reporting". Confirm with the sponsor and library. No timeline for telling families is stated.
2. **About page:** "Why we started" is adapted from the root README and `docs/decisions.md`. The five "What we believe" lines are drafted from the curriculum. Rewrite them in your own words.
3. **"Teens never use 18+ AI tools."** The leaders are teens too. Before publishing, make sure this is true of everything done for the program, including preparing materials and building this website.
4. **AI credit in the footer** says "AI tools helped write this site's code and draft its text." Decide whether to name the tools.
5. **Adult sponsor** is described as the only person who runs Claude and as "the first call". Confirm once someone is chosen.
6. **Supervision:** "An adult sponsor will be at every session" is a commitment. Do not run a session without one.
7. **Time slot:** the proposal says 5:30–7:00 PM (90 minutes) while sessions run about 70. Say what the other 20 minutes are for, if the library asks.
8. **Demo scores:** the Safety page says scores kept for program data are never shared as grades (from the Session 6 plan).

## Where the repo and the brief disagreed

| Topic | What the site says | Detail |
|---|---|---|
| Replit | 13+ with parent permission under 18; teens still do not sign up | Replit's terms (updated August 3, 2026) changed. The Session 1 plan and research notes still say adults only. |
| Lovable | Reports both statements in its terms | The terms say 18+ or age of majority, and also mention parent permission under 18. The site does not say who would demo it, because leaders under 18 may not meet the rule. |
| Demo length | "About 3 minutes" | The brief says 2–3; the Session 5 and 6 plans say 2.5–3 or about 3. |
| Project menu | Everyday and stretch projects only | `curriculum/README.md` also lists an Advanced tier (Chrome extension, small local tool). `CLAUDE.md` says static sites only, and the site follows that. Decide whether to drop the Advanced tier from the curriculum. |
| Minimum age and sponsor | 13+, sponsor required | `docs/open-questions.md` still lists these as undecided (and mentions 2-hour sessions and 15–20 teens). `docs/decisions.md` says ages about 11–18. Update the docs. |
| CS50 Duck | "No age rule found" | CS50's pages state none. The GitHub sign-in detail comes from the curriculum and was not rechecked. |
| Codex | Listed in the age table | It is in the curriculum as an advanced stretch. |
| GitHub Copilot | Not listed | Only on the take-home sheet; its age rule was not rechecked. |

## Design decisions

- **Look:** sibling of the Session 1 deck. Near-black, off-white, hairline rules. Mint (Ethics and safety), amber (Knowledge), coral (Building) as light and state only.
- **Type:** Newsreader for headlines. It was drawn for long reading, so it suits a library audience and sounds calmer than a tech display face. Inter for text, IBM Plex Mono for page and session numbers. All SIL Open Font License, self-hosted.
- **Hero:** a ring (Ethics, a lens for looking closely) in front, a faceted gem (Knowledge) and a rounded block (Building) behind.
- Secondary text is `#929299`, slightly lighter than the brief's `#86868B`, for more contrast margin.

## Technical choices that differ from the brief

- **No React.** The palette, tabs and FAQ search are small plain TypeScript, which keeps pages light.
- **No GSAP or Motion.** CSS animations and View Transitions cover the motion.
- **Intro, tip and shortcut setting** use `sessionStorage`. Nothing is sent anywhere; the Safety page says so.
- **Single-key shortcuts** can be turned off in the menu (WCAG 2.1.4).
- **3D** loads after the page on desktop and only after a first touch on phones. It is skipped for reduced motion, data saver, low-end devices or when WebGL would run in software.
- **Switching tabs** does not add history entries, so Back leaves the page instead of replaying tabs. Links to a section do add one.

## Test results

**Lighthouse mobile on the live site, December 1, 2026:** Performance 99 on Home and 100 on the other seven pages; Accessibility, Best Practices and SEO 100 on all eight. (Earlier local runs scored lower because the test laptop was busy.)

**Local build, November 30, 2026:** no horizontal overflow at 360, 390, 768, 1024, 1440 and 1920 px, no console errors, no third-party requests. Not tested: real screen readers, Safari, Firefox, physical phones.

## Revised brief, December 1, 2026

- **Siddharth's bio:** frontend designer only, following `CLAUDE.md`.
- **"Demoed by leaders only" (Lovable, Replit):** the site does not promise this. See the Lovable row above.
- **GSAP, Motion and React islands:** still not used (see Technical choices).
- **Added:** the "Think twice" list from the Session 2 privacy sort, the full third outcome from `curriculum/README.md`, and the corner page index on screens 1100px and wider. The workflow is now `.github/workflows/pages.yml`.
- **Suggestion, not on the site:** the research report recommends that an adult check every teen site before it is shared. No session plan includes this yet. Consider adding it, then say so on the Safety page.
- **Privacy:** keep the home street name, phone number and leaders' full first names out of every file in this public repo, including search patterns and prompts.

## Brief audit, December 1, 2026

Closed in this pass: background section with sources on About; Families split into tabs; hero overlap at 768px; leader-demo wording for Lovable and Replit; full read of the report and research notes.

Still not done as written in the brief:

| Brief asks | What the site does |
|---|---|
| React islands | Plain TypeScript |
| GSAP and/or Motion | CSS animations |
| Split-text rise-ins | Headline lines rise on Home only |
| 12-column grid | Per-section column ratios, not a shared 12-column grid |
| Secondary text `#86868B` | `#929299` |
| `motion` and `web-artifacts-builder` skills | Not used (`motion` was not available) |
| Proposal PDF | "Coming soon" until `public/proposal.pdf` is added |
| Screen readers, Safari, Firefox, real phones | Not tested |

Research on the About page was checked against the three papers. None studied a program like this one, and the page says the studies are limited.

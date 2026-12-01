# Prompt: Coworkshop website redesign (v3): "The Thinker and the Machine"

> Paste this into Claude Code opened in this repo (`ai-workshop`) on an up-to-date `main`. It needs `npm install`, internet (to download one 3D model) and headless Chrome.
>
> **v3 = v2 + the owner's own 3D assets + a narrower scope.** Read `prompts/coworkshop-site-redesign-v2.md` first. Its research brief (§1), navigation rules (§3), "keep all of v1's guarantees" (§6) and quality gates (§7) **all still apply**. v3 **replaces** v2's concept ("The Lens"), its asset plan, its palette and its scope.

---

You are the creative director and lead creative developer redesigning **Coworkshop: Build it. Ship it. Question it.** It's a free, peer-led AI ethics + building workshop for teens 13–18, proposed to the Burch Library in Collierville, TN, and led by Siddharth and Sai. The site lives in `site/` (Astro, deployed to GitHub Pages by `.github/workflows/deploy-site.yml` on every push to `main`). Library staff judge it. It has to feel like an award-winning studio site **and** make every reader more confident that ethics and safety come first.

**The vibe the owner wants: philosophical × techy.** It should feel like a quiet gallery where classical thought meets machine intelligence: marble, chrome, LED light, huge editorial type, and a lot of black space.

## 1. The owner's assets (use them; they are the heart of the design)

| File | What's in it (from inspecting the file) | Role on the site |
|---|---|---|
| `site/public/3d/machine-figure.splinecode` | A Spline character (objects named "Top part", "Hand LEFT", "Leg Left", …) whose face is an **LED dot-matrix screen** playing a video of two glowing hexagon "eyes"; ellipses and rectangles; matcap materials | **The Machine**: AI, curious and friendly, never menacing |
| `site/public/3d/chrome-objects.splinecode` | Chrome/silver objects (spheres, cylinder, boolean cut shapes), "Silver Roughness" and "Matcap Roughness" materials, studio lighting, a "Get in touch" text and **a link to a third-party designer's LinkedIn** | **The tech layer**: polished instruments orbiting the scene, contact/footer moments |
| `site/public/3d/type-layout.splinecode` | A landing-page layout: giant **outlined block type reading "TICK TOCK"** (Mohave font) in stacked rows, a rotating circular **"Scroll Down" badge**, a wireframe **globe icon**, image layers | **Editorial reference**: the outlined-type language, the badge and the globe |
| Poly Haven **`marble_bust_01`** (CC0) | A classical marble bust. The owner has the 4K Blender file, which is far too heavy for the web. | **The Thinker**: philosophy, human judgment, "Question it" |

**Asset steps you must do:**
1. **Inspect every Spline scene before designing.** Install `@splinetool/runtime`, load each file in headless Chrome, list every object (`app.getAllObjects()` → name, type, visibility, states and events), screenshot each scene from its default camera, and record the findings in `site/NOTES.md`. Build the design around what's *actually* there. The table above is based on file inspection without rendering, so confirm or correct it.
2. **Get the bust in web form.** Download `marble_bust_01` from Poly Haven as **glTF at 1K** (2K only if 1K looks soft at hero size). Compress it (Draco or Meshopt geometry, WebP or KTX2 textures) to **under ~3 MB total**. Put it at `site/public/3d/marble-bust.glb`. Poly Haven assets are CC0. Credit Poly Haven in the footer anyway.
3. **Remove other people's branding.** Hide or delete the "Get in touch" text and **any link to the third-party LinkedIn** in `chrome-objects`, and never show the "TICK TOCK" text from `type-layout`. All real words on the site are **HTML text layered over the 3D** (for accessibility, SEO and editability). Use the runtime (`findObjectByName(...).visible = false`) or ask the owner to edit the scene in Spline if the runtime can't do it. **List each Spline file's original creator and license in `site/NOTES.md`,** and add footer credit where the license asks for it. If a file's license doesn't allow use on a public site, stop and tell the owner.
4. **One WebGL engine at a time per view.** Pick one approach and note why in NOTES.md:
   - **A (preferred if it looks right):** ask the owner to export the Spline objects as **GLB** from Spline, then run everything (bust + Spline GLBs) in one persistent **three.js** renderer with your own camera flights, matcaps and post pass.
   - **B:** use `@splinetool/runtime` for the Spline scenes, lazy-loaded per page, and three.js only where the bust appears. **Never run two WebGL contexts at once.** Dispose one before mounting the next.

## 2. Concept: "The Thinker and the Machine"

One image carries the whole program: **a marble bust and an AI figure facing each other across a dark gallery, with a huge outlined headline between them.** The human questions; the machine answers; the space between them is the course. Chrome objects drift slowly in orbit like instruments. A field of LED dots (the same language as the figure's face) forms the floor or horizon.

**Palette:** black `#0A0A0B` → graphite `#151517`, marble white `#EDEBE6`, chrome greys `#9C9CA3` / `#C9C9CF`, LED white with a soft bloom. **One accent: mint `#8FD3A5` for Ethics and every safety element.** Knowledge amber `#FFAE4D` and Building coral `#F08A8A` appear only as tiny indicators (session dots, active states). Nothing is colorful except safety. That alone makes safety the thing your eye finds.

**Type:** take the outlined block-type language from `type-layout`. Huge condensed display caps in **outline (stroke only)** that **fill solid as they come into focus**, plus a refined serif italic for single "philosophical" words, plus a mono for indices and labels. **Mohave** (SIL OFL, Google Fonts) is a valid display choice since it's what the layout uses. Alternatives: Anton or Bebas Neue. Pair it with **Instrument Serif** italic and **Geist Mono** or **IBM Plex Mono**. Self-host all fonts.

**Copy tone:** short, philosophical lines next to plain facts. Examples (refine them, keep them honest): *"Before we build with it, we question it."* · *"Every teen leaves with one thing the AI got wrong."* · *"The machine is fast. Judgment is ours."* Facts (dates, ages, cost, sponsor status) stay plain and exact.

## 3. Scope: make two moments unforgettable, keep the rest elegant

### 3.1 Home (the hero must be the best thing on the site)
- **Opening:** a real-time intro (no video). LED dots light up across the black and resolve into the figure's face. The bust fades up from darkness on the opposite side. The headline **BUILD IT. SHIP IT. QUESTION IT.** draws in outline across the middle, line by line, and **"QUESTION IT." fills solid** last. Under 3 s, skippable, and skipped on repeat visits within the session.
- **Interaction:** the bust slowly turns its gaze toward the cursor; the figure's LED eyes react (pulse, or shift if the scene allows it). Chrome objects drift with gentle parallax. On touch devices: a slow ambient sway, no cursor logic.
- **The rotating "Scroll Down" badge** (rebuilt in HTML/SVG with our own text, e.g. "Ethics first ✦ Scroll ✦") sits bottom-right.
- **Quick facts** in mono under the headline: Free · Ages 13–18 · 6 Tuesdays · Summer 2027 (proposed) · Burch Library.
- **Three pillars:** Ethics → Knowledge → Building as three huge outlined words. Hovering or focusing one fills it and shows a one-line explanation plus a link. Ethics is first and fills mint.
- The Safety promise strip and the footer (v1/v2 rules).

### 3.2 Home → Safety & Ethics (the signature transition)
- When the visitor opens Safety, **the camera pushes in on the bust's face** until the marble fills the screen. The marble texture dissolves into the mint-lit Safety page (displacement plus a little chromatic aberration, under 900 ms). The meaning: *safety is a human judgment, not a feature.*
- The Safety page itself is the calmest page: mostly typography, with a subdued marble or LED texture behind a scrim. Its sections are the eight from v1 §5, in tabs or anchors. A slow mint **scan line** passes once over each section's heading as it enters (a nod to Crosswire). The age-rules table is crisp and printable.

### 3.3 Every other page: elegant, lighter
Program, Families, Library, About and FAQ use **the same type system and frame**, with **one small 3D accent each, reusing the assets:**
- **Program:** six large numerals with the session switcher; the figure's LED-dot motif lights the active week.
- **Families:** warm, quiet, almost no 3D. A single slowly rotating chrome sphere.
- **Library:** a printable spec sheet with the wireframe globe icon.
- **About:** the bust and figure side by side, small. Siddharth and Sai by first name only, no photos. **Bios follow the current `CLAUDE.md`, which overrides v1:** Siddharth is a *frontend designer* (make **no** research claim for him). Sai is a tool builder *conducting research* in AI geolocation (never "wrote" or "published" a paper). Fix any older wording in `site/src/content/site.ts`.
- **FAQ:** search highlights the answer with an LED-dot sweep.

Page changes use Astro View Transitions with an outline-type wipe (the next page's title draws in outline, then fills), never a white flash. On desktop, Home and Safety share the persistent canvas for the camera push.

## 4. Navigation (v2 §3, restated briefly)
A minimal fixed frame: logo top-left; **Menu** (⌘K) and an always-visible mint **Safety** button top-right; the room index (`03 / 07 — Safety & Ethics`) bottom-left; the sound toggle (off by default) and previous/next arrows bottom-right. The full-screen menu shows all 7 pages as huge outlined words that fill on hover. Every fact is one click away; deep links and the back button work.

## 5. Performance and fallbacks (critical with these assets)
- Spline scenes are 0.15–1.3 MB each, plus the runtime. **Lazy-load everything 3D after first paint.** Home shows a designed **static still** of the hero (rendered by you from the real scene) immediately, then crossfades to live 3D when ready.
- **Low-power devices, reduced motion, data saver or no WebGL:** keep the static stills on every page, with the same layout and simple fades. The site must look finished without any live 3D, because library staff may be on older office computers.
- The machine-figure's embedded face video must not autoplay sound (it's silent, but confirm), and it should pause when off-screen or the tab is hidden.
- Targets: Lighthouse mobile ≥ 85 Performance on the static tier; 100 for Accessibility / Best Practices / SEO; 60 fps hero on a mid-range laptop.

## 6. Process
1. Do the §1 asset steps and write a short **"Why the current site looks generic"** audit (v2 §0) into `site/NOTES.md`.
2. Build **Home + the menu + the Home → Safety transition first.** Take screenshots at 1440 and 390 px, plus a frame sequence of the transition. **Stop and show the owner.** Expect two or three rounds of "make it feel more like X." This checkpoint is where the quality comes from.
3. Then build Safety fully and restyle the remaining pages.
4. Run every v2 §7 quality gate, including the privacy greps and the link check.
5. Commit and push to `origin/main` (the owner asked for direct-to-main; see CLAUDE.md). The GitHub Action redeploys automatically. Confirm the live URL loads and report it with before/after screenshots.

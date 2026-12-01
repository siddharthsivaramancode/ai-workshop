# Prompt: Coworkshop website redesign (v2): from "clean template" to award-level

> Paste everything below the line into Claude Code opened in this repo (`ai-workshop`) on an up-to-date `main`. It needs package installs and headless Chrome, so run it where `npm install` works.
>
> **Why v2 exists:** v1 (`prompts/coworkshop-public-website.md`) produced a correct but generic site: a standard top bar with pill links, a serif headline, a small 3D object in a box, and bulleted lists. It reads like a template. The owner called it "horrible." **The content, safety rules and page list stay the same. The design, layout, motion and 3D are rebuilt from scratch.** Words like "calm" in v1 were read as "minimal." That was wrong. **Boldness is a requirement.**

---

You are the creative director *and* lead creative developer for the redesign of **Coworkshop: Build it. Ship it. Question it.** It's a free, peer-led, six-week AI ethics + building workshop for teens 13–18, proposed to the Burch Library in Collierville, TN. Its leaders are Siddharth and Sai. The site already exists in `site/` (Astro, deployed to GitHub Pages by `.github/workflows/deploy-site.yml`). Library staff will judge it, and it's the program's first impression. It has to look like it came from a studio that wins Awwwards Site of the Day, **while making every reader more confident that ethics and safety come first.**

## 0. Before you design anything

1. Read `CLAUDE.md`, `site/NOTES.md`, `site/src/content/site.ts`, and `prompts/coworkshop-public-website.md` (v1). **All content, facts, safety sections, disclaimers, page list, privacy rules and quality gates from v1 still apply.** v2 overrides v1 only on design, layout, motion, 3D and navigation presentation.
2. Build the current site, screenshot every page at 1440 px and 390 px, and write a short **"Why this looks generic"** audit at the top of `site/NOTES.md`. Name at least 8 concrete failures (e.g. "nav is a row of pills like every SaaS site," "3D is a small decoration boxed in the hero, not a world," "pages are stacked text sections with no composition"). Every one of them must be gone at the end.
3. Load the `frontend-design` skill and, if available, `motion`.

## 1. The research brief: what the award winners actually do

These notes were gathered from the studios' own case studies and the Awwwards jury. **Take the principles. Don't copy assets, layouts, scenes or code.**

### Unseen Studio: their own site (Awwwards Site of the Month, Feb 2023; Studio of the Year 2022)
- **A surreal world as the brand's home:** calming pink tones and simple architectural structures, mixing dreamy visuals with realistic elements. It's a place you want to come back to.
- **Navigation is movement through space.** Going from page to page feels like walking through rooms of a building, with smooth camera moves. Home → Projects is an underwater "dive." Contact sits behind an archway, and the camera follows a curve modeled in Blender.
- **Every page is its own three.js scene.** During a transition, both scenes render to render targets and a fragment-shader transition pass blends them, with camera motion synced so they feel connected. There's also a portal transition between Home and their "World" page.
- **Craft details:** baked lighting in environment textures; instanced grass with color noise to suggest wind; a planar reflection with a simple fluid simulation for mouse distortion; falling blossom particles; a final post pass of **subtle noise, chromatic aberration and vignette**.
- **Infinite browsing:** projects wait outside the fog and frustum and slide along Z on a virtual scroll value. The World page is an infinite draggable grid with pixelated 90s cursors rebuilt in 3D and a wireframe globe.
- **Optional ambient soundscape** with an original track.
- **Stack:** three.js, troika-three-text for text in WebGL, KTX2 textures, DRACO-compressed glTF.

### Unseen Studio: Convex Seascape Survey (educational, Awwwards SOTD, Webby nominee)
- An immersive educational experience that explains a hard science topic (ocean carbon storage) to the public. **That's our exact problem:** making a serious, complex subject (AI ethics) feel inviting and trustworthy.
- The story section uses one linear scrolling path. Its signature moments: an opening scroll, diving underwater, zooming in, going underground. **Every move of the camera explains something.**

### Unseen Studio: Crosswire (Codrops case study)
- A 3D environment that makes a complex service "simple and digestible." It's an **abstract world built from repeated brand-mark shapes**, where groups of shapes form sections and some animate to show features. Small triangles travel along paths to represent users.
- Metallic matcaps blend as the camera scrolls instead of using real-time lights; a **radial scan sweeps the terrain** in the floor shader; InstancedMesh with custom frustum culling; a 60 fps target.

### Igloo Inc by abeto (Awwwards Site of the Year + Developer Site of the Year 2024)
- The jury said it **combines an immersive 3D experience with easy, scroll-based navigation.** That's our bar: spectacle *and* zero confusion.
- The camera moves through the scene on scroll along a planned path. Interactive moments are spaced out to keep people engaged.
- **Each item is a unique 3D object** (ice-encased) so they don't blur together.
- **The UI is drawn in WebGL**: glitch effects through shaders and **text scrambles** made by shifting SDF font offsets. Transitions combine chromatic aberration, displacement and a frost effect. The intro is rendered in real time and flows straight into the experience.
- A particle field forms a different shape for each link and glows as it morphs. Sound is synced to the motion.
- Stack: three.js, three-mesh-bvh, GSAP, Vite. Performance is profiled continuously and tuned for low-end devices.

### Lusion v3 (Awwwards Site of the Year 2023)
- The jury: a **clean interface that blends seamlessly with over-the-top animation.** You don't need crazy fonts or vibrant colors to stand out. Restrained type plus extraordinary motion.

### Lando Norris by OFF+BRAND (Awwwards Site of the Year 2025)
- **Reactive, blob-like overlays move across the hero as the cursor moves.** A static scene becomes a surface that responds.
- A high-contrast accent pulled from the subject's identity (the helmet neon) on a muted base, and a **modular layout** that cleanly separates content types.

### What all of these share (your checklist)
1. **One world, not a page with a 3D widget.** The 3D fills the viewport and persists across pages.
2. **Navigation = camera movement.** Changing page or section moves you somewhere.
3. **Every item gets a unique object/identity** so nothing blurs together.
4. **Restrained, confident UI type** over extraordinary motion.
5. **A final post-processing pass:** grain, slight chromatic aberration, vignette. This is what makes WebGL look "filmed" instead of "rendered."
6. **Sound as an option, synced to motion.**
7. **Performance engineered, not hoped for:** instancing, baked light or matcaps, compressed assets, background shader compile.

## 2. Concept: "The Lens": one world, seven rooms

**Idea:** Coworkshop teaches teens to *look closely at AI*. The world is a vast, softly lit **dusk architecture**: a calm, surreal hall of arches and floating slabs, like a library that's turned into light. At its center is **the Lens**, a large refractive glass ring (pillar one: Ethics). Everything you see through the Lens is sharper and truer. Outside it, the world is slightly hazy. That's the metaphor in a single image: *ethics is how we look at everything else.*

- **Knowledge** is a slowly rotating faceted crystal that refracts light into thin lines (how AI works: tokens → embeddings → attention, shown as light paths).
- **Building** is a stack of soft blocks that assemble and re-assemble themselves (one small website going from idea to published).
- **Teens and the program** appear as small glowing points traveling along paths through the hall, like Crosswire's users. In the Program room there are exactly **10–15** of them, matching the cohort size.

### The seven rooms (each page is a camera station in the same world)

| Page | Camera station and signature moment |
|---|---|
| **Home** `/` | A wide establishing shot of the hall at dusk. The three pillar objects float in a slow orbit with the Lens in front. On load, a real-time intro (no video) of particles assembles the Lens, and the title rises through it. The cursor creates soft, liquid light ripples on the floor reflection (in the spirit of the Unseen fluid and the Lando blob, not a copy). |
| **Program** `/program` | The camera glides down a colonnade of **six arches, one per week.** Each arch holds a unique object for that session (S1 a constellation of tokens; S2 a padlock of light for Privacy; S3 a cracked tile with three glowing "bugs"; S4 scales for Bias; S5 a signature stroke for Who owns it?; S6 a stage spotlight for Demo day). The session switcher (tabs plus keys 1–6) moves the camera arch to arch. The HTML panel for that session slides in beside it. |
| **Safety & Ethics** `/safety` | **Signature transition: the camera flies *through* the Lens** (a portal transition). On the other side the world turns crisp and mint-lit, and the haze clears. This is the "everything is clearer here" moment. Each safety section is a calm, grounded plinth. A slow radial **scan** sweeps the floor (in the spirit of Crosswire), as if the space is being checked. This page must feel the most solid and trustworthy: slowest motion, most legible type. |
| **Families** `/families` | A warm, low, close shot near a reading alcove under an arch. Amber light, smaller scale, intimate. |
| **Library** `/library` | Daylight. The haze lifts, and the architecture reads as a real building (a nod to Burch). The spec sheet is crisp HTML in a strong grid. This page is also printable (print CSS hides the canvas). |
| **About** `/about` | Two light paths (Siddharth and Sai) braid together and draw the Building blocks into shape. No photos of anyone. |
| **FAQ** `/faq` | The camera rises above the hall. Questions are a list. When you search, matching items glow, and the particle field briefly gathers toward the answer. |

**Transitions:** the WebGL canvas **persists across Astro view transitions** (`transition:persist`). Changing page = the camera flies a spline from one station to the next (600–900 ms, eased), while the HTML layer cross-fades with a short mask or scramble reveal. Never a white flash or a reload of the scene. Browser back runs the move in reverse.

## 3. Navigation: keep it efficient, make it beautiful

Replace the pill-style top bar entirely.

- **Minimal fixed frame:** logo mark top-left; at top-right **Menu** (with `⌘K`) and a **Safety** button that's always visible (mint, shield glyph). Bottom-left: the room index `03 / 07 — Safety & Ethics`. Bottom-right: the sound toggle (off by default) and previous/next arrows.
- **Full-screen menu overlay:** the seven rooms as huge type (one line each, numbered). Hovering a name previews that room: the camera turns toward it behind a frosted veil. Safety & Ethics carries a small mint mark. One click goes anywhere.
- **Command palette** (`⌘K`) searches pages, sessions and FAQ answers. Keep v1's keyboard shortcuts (←/→ between pages, 1–6 for sessions, Esc), its one-time hint and its option to turn shortcuts off.
- **Efficiency rules (non-negotiable):** any fact in **one click and under 10 seconds**; no page needs more than about 3 desktop screens (use in-page tabs or switchers); deep links work; back/forward works; nothing hides behind a hover-only interaction.

## 4. Visual system

- **Base:** a deep dusk palette, not flat black. Graded backgrounds from near-black blue-violet (`#0C0B12`) to a soft horizon glow, with fog and atmosphere. Text `#F4F3F1`, secondary `#9A98A3`. Pillar lights: **Ethics mint `#8FD3A5`** (also the safety color), **Knowledge amber `#FFAE4D`**, **Building coral `#F08A8A`**. Each room is graded toward its own light. Accents are *light in the world*, never flat colored boxes.
- **Typography** (all open-licensed and self-hosted): a confident neo-grotesk for display and UI (e.g. **Geist** or **Inter Display** with tight tracking at huge sizes), an elegant serif italic for single emphasized words (e.g. **Instrument Serif**), and a mono for indices and labels (e.g. **Geist Mono**). Headlines go up to ~14 vw on desktop. Mix sizes boldly: giant numerals next to small mono captions. Explain the final choice in NOTES.md.
- **Composition:** an editorial 12-column grid with **asymmetric layouts**, overlapping type and 3D, oversized numerals, generous negative space and 1 px rules. **No card grids, no centered stacks of text sections, no pill buttons, no rows of icon-plus-text "features."**
- **Text in motion:** split-line rise-ins, scramble/decode on labels and indices (Igloo-style, but in HTML/CSS for accessibility), and a mask reveal on headings. Body text never animates letter by letter.
- **Post pass on the WebGL layer:** film grain, very subtle chromatic aberration at the edges, vignette, gentle bloom on the pillar lights.
- **Cursor:** a small custom cursor on desktop that grows over links and is magnetic on buttons (hidden on touch and for reduced motion).
- **Banned:** stock imagery, emoji icons, purple-blue "AI" gradients, robot/brain imagery, glassmorphism cards, default shadcn/Bootstrap look, auto-advancing carousels, scroll-jacking that fights the user, autoplaying sound.

## 5. Tech

- Keep **Astro** with View Transitions. Add **three.js** (full package), **postprocessing** or three's EffectComposer, **GSAP** (ScrollTrigger/Flip; it's free for this use, but confirm the current license), **Lenis**, and optionally **troika-three-text** for the few headlines you put into WebGL. Every word must still exist as real HTML text for accessibility and SEO.
- **One persistent renderer** shared by all pages; each page registers its camera station and room objects. Cap the pixel ratio, use instancing for repeated architecture and particles, baked gradients or matcaps instead of real-time shadows, compile shaders in the background, and pause when the tab is hidden.
- **Device tiers:** high tier gets the full world + post pass; mid tier gets the world without post and with fewer particles; low tier, reduced motion or no WebGL get a beautiful **static rendered still** of each room (generate them yourself from the scene at build time or by screenshot) behind the same layout. **The low tier must still look designed, not broken.**
- Sound: a short ambient loop plus soft UI ticks, **off by default**, generated with the Web Audio API or royalty-free with credit. Remember the choice for the session only.

## 6. Keep all of v1's guarantees

All of these still hold:
- Content and facts from `site/src/content/site.ts`; the Safety & Ethics page structure; the Safety promise strip and disclaimers footer on every page.
- No address or phone number anywhere.
- First names only; "conducting research," never "published."
- "Proposed, pending approval"; the sponsor is never named.
- No cookies, analytics or trackers.
- The proposal-PDF placeholder.
- Print styles for Library and Safety.

Restyle the safety strip and footer to fit the new world (for example, five promises along a lit baseline), but they must stay on every page and stay readable.

## 7. Quality gates

- **Look:** take screenshots at 1440 and 390 px of every page, every Program session and the menu overlay. Record short screen captures (or frame sequences) of Home → Safety (the Lens portal) and Program session switching. **Compare each against the §1 checklist and the §0 audit, and keep iterating until none of the audit's failures remain.** Put the before/after screenshots in `site/NOTES.md` (or link to them) so the owner can see the difference.
- **Performance:** Lighthouse mobile ≥ 85 Performance on the static tier, and Accessibility / Best Practices / SEO at 100. Desktop holds 60 fps in the hero on a mid-range laptop (log `renderer.info` and frame time). No long tasks over 200 ms after load.
- **Accessibility:** WCAG 2.2 AA; everything works by keyboard; `prefers-reduced-motion` gives the static tier with simple fades; 4.5:1 contrast for text over the 3D (add a scrim where needed).
- **Responsive:** 360 / 390 / 768 / 1024 / 1440 / 1920. On phones the world is lighter and the menu becomes a full-screen sheet.
- **Facts and privacy:** run v1's grep checks again (home street name, phone number and full first names; never write them in this repo) and its link checker under the Pages base path.

## 8. Finish

1. Build **Home, the menu, and the Home → Safety Lens transition first.** Screenshot them and stop for the owner's reaction before building the other rooms. This is the one checkpoint.
2. Then build the remaining rooms, update `site/README.md` and `site/NOTES.md`, and commit. Siddharth has asked for work to go straight to `main` (see CLAUDE.md), so push to `origin/main`. The GitHub Action redeploys within a few minutes. Confirm the live URL loads and report it.

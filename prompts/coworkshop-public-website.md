# Prompt: Coworkshop public website ("first impression" site for the library)

> Paste everything below the line into a new Claude Code chat opened in this repo (`ai-workshop`), on an up-to-date `main`. Use the strongest model you have.
>
> **Assumptions baked in (change them here before pasting if they're wrong):** the library is Burch Library in Collierville, TN; leaders are shown by first name only (repo rule); the public contact is the email address only; the site is published to GitHub Pages from this repo.

---

You are the lead design engineer and UX lead for **Coworkshop: Build it. Ship it. Question it.** It's a free, peer-led, six-week AI workshop for teens aged 13–18, proposed to the **Lucius E. and Elsie C. Burch, Jr. Library** in Collierville, TN. Two high-school students run it: **Siddharth** and **Sai**.

The library asked us for a website that explains what the workshop is, how it runs, who we are, and the background behind it. The people judging it are library staff. They'll decide whether to host us, and parents will decide whether to sign their teens up. **Your job is to make the best first impression possible.** It should look like a studio built it, and every page should make the reader *more* confident that we take AI safety and ethics seriously.

## 0. The one thing this site must achieve

The biggest risk isn't that the site looks bad. The risk is that a reviewer skims it, thinks "teens + AI = risk," and says no. So the site's job is to show that **safety and ethics are the core of the program, not a disclaimer at the bottom:**

- Ethics is the **first** of our three pillars (Ethics → Knowledge → Building), everywhere they appear.
- **Safety & Ethics** is a top-level page with its own highlighted nav item. Every other page links to it.
- Every page ends with the same short **Safety promise strip** (§6.2) and the **disclaimers footer** (§6.3).
- Claims are specific and checkable: name the tool, the age rule and the source. Don't write things like "we take safety seriously."
- **Never overclaim.** Don't say "100% safe," "guaranteed" or "approved." The program is *proposed*, the adult sponsor is *not chosen yet*, and the site has to say so honestly. Being honest is what makes reviewers trust us.

## 1. Load these first

- **Skills:** `frontend-design` (read it before designing anything). If they're available, also load `motion` and `web-artifacts-builder`.
- **Read the repo:** `CLAUDE.md`, `README.md`, `docs/decisions.md`, `docs/open-questions.md`, `curriculum/README.md`, every `curriculum/session-0N-*.md`, `reports/Teen AI builder workshop Collierville.md`, and the files in `research_notes/`, especially `tools_age_safety.md`.
- **Look at the Session 1 deck** (`slideshows/session-01-kickoff.html`). The site's visual identity should feel like a sibling of it. It's ~1 MB with huge inlined lines, so **never read the whole file**. Grep for the `:root` CSS variables, `data-title=` and the `BASE` color array.
- **Don't contradict the repo.** If the repo and this prompt disagree on a fact, the repo wins, and you note the difference in `site/NOTES.md`.

## 2. Inspiration: Unseen Studio (unseen.co)

Unseen Studio won Awwwards Studio of the Year. Study what makes their sites feel premium, and **adapt the principles. Don't copy their assets, layouts or code:**

- **A calm, surreal world, not a busy page.** Soft light, depth, slow ambient motion. The 3D supports the content instead of shouting over it.
- **A preloader that sets the mood.** It's short (under 2.5 s, and skipped on repeat visits within the session) and resolves into the hero.
- **Full-screen menu overlay** with big type and a hover preview for each destination.
- **Page transitions that feel like moving through one world.** A shared WebGL canvas or a clip-path/mask wipe, under 700 ms. No white flashes.
- **Confident, oversized typography,** generous negative space, small mono labels and indices (`01 / 07`).
- **Micro-interactions:** a magnetic custom cursor on desktop (hidden on touch), hover states that reveal, and text that splits and rises in.
- **An optional soundscape,** **muted by default**, with a visible toggle. It must never autoplay audio.

**What we add that Unseen doesn't need:** clarity. A reviewer must be able to find any fact (dates, age rules, the adult sponsor, cost, contact) **in one click and under 10 seconds**. Craft never gets in the way of information.

## 3. Information architecture: separate pages with fast switching

**This is not one long scrolling page.** Build it as a set of short, focused pages that are quick to move between.

| # | Route | Page | Purpose |
|---|---|---|---|
| 01 | `/` | **Home** | What it is in one screen. Three pillar "doors," the safety promise, quick facts, and where to go next. |
| 02 | `/program` | **The Program** | The six weeks, the 4 habits, what "shipped" means, and what teens leave with |
| 03 | `/safety` | **Safety & Ethics** | The centerpiece. Highlighted in the nav. See §5. |
| 04 | `/families` | **For Families** | What to expect, permission forms, devices, accounts teens will create, family FAQ |
| 05 | `/library` | **For the Library** | Logistics, what we need, the co-sponsorship request, proposal download, contact |
| 06 | `/about` | **About Us** | Siddharth and Sai, why we started this, what we believe about AI |
| 07 | `/faq` | **FAQ** | Searchable. Every answer links to the page that covers it in full. |

**Navigation requirements (efficiency is a hard requirement):**
- A **persistent top bar** on every page lists all 7 pages and the current page. "Safety & Ethics" gets a subtle accent (a small shield glyph plus the ethics color) so it's always the easiest thing to find.
- **Command palette** (`⌘K` / `Ctrl+K`, plus a visible search button) that searches pages, sessions and FAQ answers.
- **Keyboard:** `←` / `→` moves to the previous or next page in the order above, `1`–`6` on `/program` switches sessions, and `Esc` closes overlays. Show a one-time hint ("Tip: press ⌘K").
- A **page index** in a corner (`03 / 07 — Safety & Ethics`) with previous/next links at the bottom of every page.
- **Deep links:** `/program#session-4`, `/safety#age-rules` and so on. The browser back and forward buttons must work, and transitions must never break them.
- Each page is short. If a page needs more than about 3 screens on desktop, split it into **in-page tabs or a section switcher**. Don't make the reader scroll endlessly.
- `/program` uses a **session switcher**: six numbered tabs (or a horizontal rail). Each session is one panel with Main lesson / AI Checkpoint / Build Lab / "You'll leave able to." Switching panels animates in under 400 ms.

## 4. Tech stack and hosting

- **Astro** (static output, one real HTML page per route, good for SEO and fast first load) with **View Transitions** for page-to-page motion. Use **React islands** only where they're needed: the command palette, session switcher, 3D scene and FAQ search.
- **three.js** (or React Three Fiber inside an island) for the hero world, **GSAP** (ScrollTrigger and SplitText-style text reveals; check the license) and/or **Motion** for UI animation, and **Lenis** for smooth scrolling *within* pages.
- Put everything in a new **`site/`** folder. Publish to **GitHub Pages** with a GitHub Actions workflow (`.github/workflows/pages.yml`). Set Astro's `site` and `base` for `https://siddharthsivaramancode.github.io/ai-workshop/`, and test that every link works under that base path.
- **The site collects nothing:** no analytics, cookies, trackers, forms or third-party embeds. Self-host all fonts. Say this on the Safety page and in the footer. It's a real trust signal and it matches what we teach.
- Keep all copy in **one content file** (`site/src/content/site.ts` or Markdown collections) so we can edit text without touching components.

## 5. The Safety & Ethics page (build this one most carefully)

Split it into tabs or anchored sections, each one short and specific:

1. **Our position.** We teach AI *critically*: how it works, where it fails, and when not to trust it. Ethics is pillar one. Every session has an **AI Checkpoint**, and each Checkpoint goes deeper on one ethics topic. Show the six Checkpoints as a row: How AI works + ethics overview → Privacy → Bug bounty → Bias → Who owns it? → "One thing the AI got wrong."
2. **Age rules for each tool** (`#age-rules`). A table with columns Tool / What teens use it for / Age rule / Source link / Last checked date. **Recheck every age rule on the official terms pages before writing it** (CLAUDE.md requires this), and link each source. Teens use ChatGPT (13+, parent permission under 18), Gemini teen accounts, learning modes (ChatGPT Study mode, Gemini Guided Learning, CS50 Duck) and GitHub/GitHub Pages (13+). **Claude and Claude Code are 18+:** teens never log in, and only the adult sponsor demos them on the projector. Tools that are adults-only or need a parent (e.g. Lovable, Replit) are demoed by leaders only.
3. **Adult supervision.** We'll have an adult sponsor at every session, following the library's requirements. Say plainly that **the sponsor hasn't been confirmed yet** and that we're working with the library on it. Don't invent a name.
4. **What teens build.** Simple **static websites** only: no logins, databases, API keys, or collecting anyone's information. Projects are chosen from a reviewed menu (see `curriculum/README.md`), with a "Not allowed" list.
5. **Protecting teens' privacy.** Parent permission is required, and photo releases are separate. Teens use first names only and never use their real name as their GitHub username. This website shows no photos of teens, and no teen will ever be named on it. There's a "never put this in a prompt" list (from the Session 2 privacy Checkpoint).
6. **Honesty and learning.** The **4 habits** (Explain-back, Tutor mode, Pair up, Prompt journal), plus the **"AI credits" README** where every teen writes down what the AI did and what they did. Leaders never take over a teen's keyboard.
7. **If something goes wrong.** What leaders do if a teen hits harmful AI output or breaks a rule: stop, tell the adult sponsor, tell the family. Include a contact (email). Base it on the contingency notes in the session plans. If the repo doesn't cover it, write a simple, reasonable version and flag it in `NOTES.md` for us to confirm.
8. **What we're *not*.** We're not certified teachers. We don't give school credit or grades. We're not affiliated with any AI company. AI output can be wrong, and that's a skill we teach.

Every number or claim needs a source from the repo (`curriculum/session-01-kickoff.md` "Sources for the facts", or the report). **Don't add a statistic that has no source.**

## 6. Content for the other pages

### 6.1 Facts to use exactly (from the submitted proposal)

- **Title:** Coworkshop: Build It. Ship It. Question It. A Teen AI Ethics Workshop
- **Cost:** Free. No fee requested.
- **Who:** Teens 13–18 (middle and high school). Beginners welcome. **Minimum 10, maximum 15.**
- **When (proposed):** Tuesdays, **June 1 to July 6, 2027** (6 weeks), **5:30–7:00 PM**. Sessions are ~70 min; demo day is ~75. Label the dates "proposed, pending library approval."
- **Where:** Burch Library, 501 Poplar View Parkway, Collierville, TN 38017 (a public building, so it's fine to show)
- **Sessions:** 1) How AI works + ethics overview 2) Privacy; plan and start a project 3) Finding bugs in AI-written code 4) Bias; debugging 5) Who owns AI work?; testing and accessibility 6) Demo day for families and library staff. Get the full details for each session from `curriculum/README.md` and the session plans.
- **What we need from the library:** a meeting room with tables, power and a projector; Wi-Fi that allows GitHub, ChatGPT and browser dev tools; loaner laptops if available; help with listing, registration and holding the permission and photo-release forms; guidance on the adult-sponsor requirement. We also ask the library to **consider co-sponsoring**, because we have no budget for room fees.
- **Leaders:** Siddharth (frontend designer, *conducting research* in AI ethics) and Sai (tool builder, *conducting research* in AI geolocation). **Never say either of them wrote or published a paper. Always use "Sai."**
- **Contact:** email only, `ultimateblooko@gmail.com`. **Never publish the home address or phone number from the proposal.**

### 6.2 Safety promise strip (on every page, above the footer)

Five short promises with icons, each linking to its section on `/safety`: *Ages 13+ with parent permission · An adult at every session · Teens never use 18+ AI tools · Websites only: no logins, no personal data · We teach where AI goes wrong.*

### 6.3 Disclaimers footer (on every page)

- Coworkshop is an independent, student-led program. It isn't affiliated with or endorsed by OpenAI, Google, GitHub, Anthropic or any other company named on this site. Trademarks belong to their owners.
- The program is proposed to the Burch Library and is pending approval. Dates and details may change.
- Tool age rules were checked on [date] and can change. We recheck them before each session.
- AI tools can produce wrong or biased output. Teaching teens to catch it is part of the course.
- This site uses no cookies, analytics or trackers, and collects no information.
- There's an accessibility statement and a contact email. Credit any MIT/open-source libraries used.

### 6.4 Home page

- **Hero:** the title over a calm 3D world. Suggested concept: three soft, glassy objects for Ethics, Knowledge and Building orbiting slowly in a dim room. Ethics sits in front and glows a little brighter. They react gently to the cursor. Underneath: "A free, six-week AI workshop for teens, led by teens. Ethics first." Then a quick-facts bar (Free · Ages 13–18 · 6 Tuesdays · Summer 2027 · Burch Library).
- **Three pillar doors:** clicking one opens a short overlay and links to the page that covers it.
- **"By the end, every teen has"** the three outcomes from `curriculum/README.md`.
- The safety promise strip and three big next steps: *See the program · Read our safety approach · For the library.*

### 6.5 For the Library

A clean "spec sheet" layout that a staff member could print. Add a **print stylesheet** for this page and for Safety. Include a **"Download the proposal (PDF)"** button pointing to `site/public/proposal.pdf`. **Don't add that file yourself.** We'll add a copy with the home address and phone number removed. Until it exists, show the button as "Coming soon" and list it in `NOTES.md`.

## 7. Design system

Make it a sibling of the Session 1 deck: dark, keynote-like, precise, with **one soft accent color for each pillar**.

- **Colors** (from the deck; check them against its `:root`): background near-black (`#0B0B0E` to `#15151A`), main text `#F5F5F7`, secondary text `#86868B`, lines `#2A2A30`. Pillar accents: **Ethics = mint `#8FD3A5`** (also the safety color), **Knowledge = amber `#FFAE4D`**, **Building = coral `#F08A8A`**. Use accents for light, glows, active states and small details. Never use them for big flat fills or rainbow gradients.
- **Type:** Inter (self-hosted, variable) for UI and body text, with a characterful display face for big headlines. Pick one with a good open license (e.g. from Google Fonts or Fontshare) and say why in `NOTES.md`. Use a mono face for labels and indices. Use fluid type scales, and let headlines go very large on desktop.
- **Layout:** a 12-column grid, generous margins, and fine 1px rules. Cards are rare. Use space and lines instead.
- **Banned:** default-looking shadcn/Bootstrap UI, stock photos, emoji as icons, purple-blue "AI" gradients, glowing robot or brain imagery, autoplaying sound, scroll-jacking that fights the user, and carousels that move on their own.

## 8. Quality gates (check every one before you're done)

- **Performance:** Lighthouse on mobile ≥ 90 for Performance and **100 for Accessibility, Best Practices and SEO**. The 3D scene lazy-loads after the first paint, drops to a static image on low-power devices or when WebGL fails, and pauses when the tab is hidden.
- **Accessibility:** WCAG 2.2 AA. Everything works by keyboard with visible focus, has proper landmarks and alt text, and meets contrast on every text color. `prefers-reduced-motion` turns off the preloader, cursor, 3D motion and transitions, and the site must still look intentional with them off.
- **Responsive:** check at 360, 390, 768, 1024, 1440 and 1920 px wide. On phones the menu becomes the full-screen overlay, the 3D gets lighter, and nothing overflows.
- **Facts:** every age rule has a source link and a checked date. Every statistic is sourced from the repo. The program is never called "approved." The sponsor is never named. The address and phone number never appear (grep the built output for the home street name, home phone number and full first names, without writing them in this repo, and confirm there are zero matches).
- **Visual check:** run the built site in headless Chrome. Screenshot every page at desktop and mobile widths, plus each `/program` session panel. Look at every screenshot and fix anything off. Check the console for errors.
- **Links:** run a link checker on the built output under the GitHub Pages base path.

## 9. Finish

- Build the Home page and the Safety page fully first, screenshot them, and send them for review. Then build the rest without waiting, unless you're truly blocked.
- Write `site/README.md` (how to run, build and edit copy) and `site/NOTES.md` (decisions you made, anything you flagged for us to confirm, and the proposal-PDF TODO).
- Work on a branch and open a pull request, or commit to `main` if Siddharth tells you to (see CLAUDE.md). Report the live GitHub Pages URL once it's deployed.

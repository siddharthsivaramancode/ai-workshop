# Notes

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

## Test results (local build, November 30, 2026)

- Lighthouse mobile: Accessibility, Best Practices and SEO 100 on all eight pages.
- Lighthouse mobile Performance varied between runs on the test laptop: roughly 85–95, with one outlier of 71 before the last 3D change. **The "≥ 90 on every page" target is not reliably met.** Re-measure the live site.
- No horizontal overflow at 360, 390, 768, 1024, 1440 and 1920 px. No console errors. No third-party requests.
- Not tested: real screen readers, Safari, Firefox, physical phones.

## Revised brief, December 1, 2026

- **Siddharth's bio:** the brief says "conducting research in AI ethics"; `CLAUDE.md` now says frontend designer only. The repo wins, and the site follows it.
- **"Demoed by leaders only" (Lovable, Replit):** the site does not promise this. See the Lovable row above.
- **GSAP, Motion and React islands:** still not used (see Technical choices).
- **Added:** the "Think twice" list from the Session 2 privacy sort, the full third outcome from `curriculum/README.md`, and the corner page index on screens 1100px and wider. The workflow is now `.github/workflows/pages.yml`.
- **Suggestion, not on the site:** the research report recommends that an adult check every teen site before it is shared. No session plan includes this yet. Consider adding it, then say so on the Safety page.
- **Privacy:** keep the home street name, phone number and leaders' full first names out of every file in this public repo, including search patterns and prompts.

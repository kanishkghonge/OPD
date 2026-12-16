# OPD — doctor & clinic websites

This repo holds client websites for doctors and clinics, one folder per client. The whole repo is **one** GitHub Pages site at `opd.medcortico.com`; each folder is served at its own path, e.g. `opd.medcortico.com/drshresthmanglik/`.

## Hosting rules

- **One repo, no nested repos or submodules.** Never put a `.git` folder inside a site folder; GitHub Pages fails on submodule links without a `.gitmodules`.
- **Folder name = URL slug**: lowercase, no spaces (`childbonedoc`, `drshresthmanglik`). Pages paths are case-sensitive, while the local Windows server isn't, so check case in links.
- **Only relative links inside a site** (`book.html`, `assets/site.css`, `photos/x.jpg`). Never root-absolute (`/book.html`), which would point outside the site's folder.
- **Repo root** holds `CNAME` (`opd.medcortico.com`), `.nojekyll`, `index.html` (portfolio list of all sites) and `404.html`. No `CNAME` inside site folders.
- **Adding a site:** create the lowercase folder, add a card to the root `index.html` and its slug to the list in `404.html`.
- **Run `git pull` before starting work.**

## How we work

- **Full SEO & performance pass: `SEO-PERFORMANCE-GUIDE.md`, only when the user asks for it on a named site.** Never run it across all sites or as part of a normal build.
- **Building a new site? Follow `SITE-SPEC.md`**: kickoff questions, required pages, booking, reel-funnel tools, NMC rules, SEO checklist and definition of done.

- **The user's own instructions come first.** Each new site starts from a client intake form (practice name, doctors, specialisation, fees, schedules, socials, existing site). Treat that form as the source of truth for facts like fees and timings.
- **Older sites are reference only** for general structure: `evidencehealthcareclinic/` (the most complete; built under the MedCortico / "MC web" banner), `cherishclinics/`, `childbonedoc/`. Borrow patterns, not content or palettes.
- **Existing client sites are content sources.** Rewrite the content into our design; don't copy their look. When two sources disagree, the intake form wins, then the better existing site. Flag any conflict to the user rather than silently picking.
- **Never invent facts**: no made-up patient names, stats, awards or prices. Reviews only if real (Google or supplied by the user); sample reviews only on a pitch build, with the user's OK, marked for replacement (see SITE-SPEC §6). If a client site has testimonials that look like placeholders, leave them out and say so.
- **Every site gets useful patient tools** relevant to the specialty (symptom checkers, calculators, planners, quizzes), not generic filler.

## Design principles (all sites)

- Static HTML/CSS/vanilla JS. No build step, no framework. Open any page straight from disk or with `py -m http.server`.
- One folder per site: `index.html` + pages, `assets/site.css`, `assets/site.js`, `photos/`.
- Shared CSS/JS in `assets/`, not huge per-page `<style>` blocks. Keep clinic facts (phone, fees, schedule) in one config object in `site.js` so they're changed in one place.
- Look: premium and calm. Soft gradient hero, blurred colour orbs, glass cards, pill buttons, scroll-reveal animations, a strong single accent colour. Palette chosen per client to suit the specialty.
- Mobile first: sticky bottom action bar (Call / WhatsApp / Book), real `<button>` hamburger menu, 16px inputs, orbs and blur off on phones.
- Accessibility: visible focus rings, `prefers-reduced-motion` respected, alt text, labels on inputs.
- SEO: descriptive `<title>` and meta description per page, Open Graph tags, `schema.org` JSON-LD (Physician / MedicalClinic) on the home page.
- Booking: a step-by-step flow (mode → date → slot → details) driven by the doctor's real schedule. Without a backend it either hands off to WhatsApp with a pre-filled message or shows a mock payment screen; ask the user which for each build, and flag that a mock payment must be replaced before real patients use it.
- Medical tools always carry a short "not a diagnosis" note and red-flag / emergency guidance where it matters.
- Footer credit: "Built by MedCortico".

## Preview

Serve the repo root with `py -m http.server 8091` (see `.claude/launch.json`) and open `http://localhost:8091/<slug>/`, which mirrors the live URLs.

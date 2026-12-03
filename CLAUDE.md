# OPD — doctor & clinic websites

This repo holds client websites for doctors and clinics, one folder per client. Each site is built to showcase to the client and then hosted as a static site (GitHub Pages with a `CNAME`).

## How we work

- **The user's own instructions come first.** Each new site starts from a client intake form (practice name, doctors, specialisation, fees, schedules, socials, existing site). Treat that form as the source of truth for facts like fees and timings.
- **Older sites are reference only** for general structure: `evidencehealthcareclinic/` (the most complete; built under the MedCortico / "MC web" banner), `CherishClinics/`, `ChildBoneDoc/`. Borrow patterns, not content or palettes.
- **Existing client sites are content sources.** Rewrite the content into our design; don't copy their look. When two sources disagree, the intake form wins, then the better existing site. Flag any conflict to the user rather than silently picking.
- **Never invent facts**: no made-up reviews, patient names, stats, awards or prices. If a client site has testimonials that look like placeholders, leave them out and say so.
- **Every site gets useful patient tools** relevant to the specialty (symptom checkers, calculators, planners, quizzes), not generic filler.

## Design principles (all sites)

- Static HTML/CSS/vanilla JS. No build step, no framework. Open any page straight from disk or with `py -m http.server`.
- One folder per site: `index.html` + pages, `assets/site.css`, `assets/site.js`, `photos/`, `CNAME`.
- Shared CSS/JS in `assets/`, not huge per-page `<style>` blocks. Keep clinic facts (phone, fees, schedule) in one config object in `site.js` so they're changed in one place.
- Look: premium and calm. Soft gradient hero, blurred colour orbs, glass cards, pill buttons, scroll-reveal animations, a strong single accent colour. Palette chosen per client to suit the specialty.
- Mobile first: sticky bottom action bar (Call / WhatsApp / Book), real `<button>` hamburger menu, 16px inputs, orbs and blur off on phones.
- Accessibility: visible focus rings, `prefers-reduced-motion` respected, alt text, labels on inputs.
- SEO: descriptive `<title>` and meta description per page, Open Graph tags, `schema.org` JSON-LD (Physician / MedicalClinic) on the home page.
- Booking: a step-by-step flow (mode → date → slot → details) driven by the doctor's real schedule. Without a backend, it hands off to WhatsApp with a pre-filled message; no fake payment screens on a site meant to go live.
- Medical tools always carry a short "not a diagnosis" note and red-flag / emergency guidance where it matters.
- Footer credit: "Built by MedCortico".

## Preview

Each site can be served with `py -m http.server <port>` from its folder (see `.claude/launch.json`).

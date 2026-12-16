# New site spec: what every doctor/clinic site ships with

The checklist for one-shotting a new client site. CLAUDE.md has the hosting rules and design principles; this file is **what to build and in what order**. Decided with the user on 2026-12-17.

---

## 1. Kickoff (before writing any code)

1. `git pull`.
2. Read the client intake form (source of truth) and the client's existing site, if any.
3. Look up the doctor's Google Business Profile for reviews, hours and address (see §6).
4. Send the user **one** confirmation message, then build everything in one go. It covers:
   - **Build level** (always ask): **3** = go all out; **2** = fine, reuse existing tools and pages freely; **1** = absolute bare minimum (home, about, book, one reused tool). For now these are demos to mass-produce: skip `sitemap.xml`, `robots.txt`, `GOOGLE-BUSINESS-PROFILE.md`, `LAUNCH-KIT.md` and per-tool OG images unless the user asks.
   - **Tools to build:** propose 2–4 specialty tools, each with a one-line "reel hook" (§4). Check `TOOLS.md` first and reuse a tool when the specialty repeats; add any new tool to `TOOLS.md`. Always ask; never pick silently.
   - **Blog topics:** the 2 starter articles.
   - **Booking finish:** mock payment screen or WhatsApp handoff (§3). Ask every time.
   - **Palette + fonts** chosen for the specialty.
   - **Reviews:** what was found on Google, or "none found, use sample reviews? yes/no" (§6).
   - **Conflicts** between intake form and existing site, and **missing facts** (fees, timings, registration no., photos).

Don't start building until the user answers.

---

## 2. Pages (every site)

| File | What it is |
|---|---|
| `index.html` | Home: hero, about-the-doctor teaser, what we treat, tools teaser, consult modes + timings, FAQ, visit/contact with map, final CTA. Physician/MedicalClinic + FAQPage JSON-LD. |
| `about.html` (single doctor) or `dr-<name>.html` (one per doctor, 2+ doctors) | Bio, qualifications, registrations, experience, hospital affiliations, memberships, photo. |
| `book.html` | Booking flow (§3). |
| `tools.html` | Tools hub: card per tool with its hook line. |
| `<tool-slug>.html` × 2–4 | One page per tool (§4). |
| `resources.html` | Knowledge hub: tools + blog posts + patient guides (pre-op instructions, what to bring), like Evidence's. |
| `blog-<topic>.html` × 2 | Starter articles (§5). |
| `sitemap.xml` | Every page of the site, absolute URLs. |

**Not built:** pricing page (fees appear only in the booking flow and consult-mode cards), testimonials page.

Optional, if the intake lists major conditions: per-condition pages like `drshresthmanglik/piles-fissure-fistula.html` (MedicalWebPage schema). Propose them in the kickoff.

### Folder layout
```
<slug>/
  index.html, about.html, book.html, tools.html, resources.html, <tool>.html, blog-*.html
  sitemap.xml
  GOOGLE-BUSINESS-PROFILE.md   (§7)
  LAUNCH-KIT.md                (§8)
  assets/site.css, assets/site.js, assets/icons.svg (SVG sprite)
  photos/   (lowercase-hyphenated .webp, no spaces)
```

---

## 3. Booking

**UI: follow `evidencehealthcareclinic/book.html`.** Steps: mode (in-clinic / online) → doctor (skipped when there is one) → date → slot → patient details → confirm.

- Driven entirely by `CLINIC` in `site.js`, which supports **N doctors**:
  ```js
  CLINIC = { name, phone, whatsapp, email, address, maps, socials, slotMinutes, gaId: '',
    doctors: [{ id, name, title, photo, modes: { clinic: { fee, where, sessions:[{days,start,end,room}] }, online: {...} } }] }
  ```
  Dates and slots come from each doctor's real sessions; past slots today are hidden.
- **Finish: ask per build** (kickoff):
  - **WhatsApp handoff:** pre-filled WhatsApp message to the clinic (doctor, mode, date, slot, name, age, reason) + "Add to calendar" (.ics). Fee shown as payable at clinic / before the video call.
  - **Mock payment:** Evidence-style payment screen. Fine for pitches and demos; tell the user it must be swapped for the handoff or a real gateway before the site takes real patients.
- Booking accepts `?reason=` from tools so the reason-for-visit is pre-filled.

---

## 4. Tools (the reel funnel)

Tools are the **CTA targets for the doctor's reels**: the reel says "take the 60-second check, link in bio" and the link goes to the tool page. So pick tools a reel can be built around: a quiz with a surprising result, a "do I need to see a doctor?" checker, a calculator with a number people want to share.

Each tool page:
- Own short slug (`hernia-check.html`, `pcos-check.html`), own `<title>`, meta description and **OG image**, so the link preview looks good when shared from Instagram/WhatsApp.
- Mobile first: one question per screen, big tap targets, progress bar, finishable in about 60 seconds.
- **Not a diagnosis** note on the result, plus red-flag / emergency guidance where relevant (e.g. "sudden severe pain, vomiting, can't pass stool: go to emergency now").
- **Result screen, NMC-safe, no obvious solicitation** (pattern from `evidencehealthcareclinic/pcos-screening.html`):
  1. Result + plain explanation + disclaimer.
  2. Primary button: "Consult Dr X" → `book.html?reason=<result>` (or WhatsApp handoff, whichever this site's booking uses).
  3. Directly under it, a small muted, unhighlighted link: "or look for other <specialists> near you" → `https://www.google.com/search?q=<specialists>+near+me`. This keeps the tool information-first rather than an ad.
- GA4 events: `tool_start`, `tool_complete` (with result band), `book_click`.

Ideas by specialty (confirm with the user every time): symptom checkers (hernia, piles, PCOS, perimenopause), calculators (BMI/bariatric eligibility, due date, ovulation, child growth percentile, vaccine schedule), planners (recovery timeline after surgery, pre-op checklist), quizzes (myth vs fact).

---

## 5. Blog (2 starter articles)

- Topics proposed in the kickoff, tied to the specialty and ideally to a tool (article ends by linking the relevant tool, then booking).
- Written from the doctor's real content and standard medical consensus. **No invented stats, studies, patient stories or quotes.**
- Article schema (`MedicalWebPage` or `BlogPosting` with the doctor as author and `reviewedBy`), date, reading time, breadcrumb.
- Same muted "other doctors near you" link at the end, like the Evidence blogs.

---

## 6. Reviews and NMC compliance

The National Medical Commission restricts self-promotion by doctors. Every site:
- No superlatives: "best", "No. 1", "top", "guaranteed results", success-rate claims.
- No before/after photos, no fee discounts or offers framed as ads.
- Show NMC/State Medical Council registration number on the about page when the intake gives it.
- **Reviews:** only real Google reviews, quoted verbatim, first name + initial, and only when sure they belong to this doctor/clinic; or reviews the user supplies. If none can be found, **ask the user** whether to use sample reviews. Sample reviews may only go on a pitch/demo build: mark them in the HTML with `<!-- SAMPLE REVIEW: replace before launch -->` and list them in the build report, since fake reviews on a live site would be fabricated testimonials. Add a neutral "Read reviews on Google" link when a GBP exists.

---

## 7. SEO (every site)

**Per page**
- Unique `<title>` (≤ 60 chars: `Service | Dr Name, Area City`) and meta description (≤ 155 chars).
- `<link rel="canonical" href="https://opd.medcortico.com/<slug>/<page>">` (absolute).
- Open Graph + Twitter card tags; `og:image` and `og:url` as **absolute** URLs (relative ones break link previews). OG image 1200×630.
- One `<h1>`, logical h2/h3 order, descriptive alt text, descriptive link text.
- `lang="en"`, `theme-color`.

**Structured data (JSON-LD)**
- Home: `Physician` (one doctor) or `MedicalClinic` with `employee`/`member` Physicians; NAP exactly as on GBP; `url` = the opd URL (not a different domain); `openingHoursSpecification` from the schedule; `sameAs` socials + GBP; `geo` if known.
- Home + condition pages: `FAQPage` matching the visible FAQ.
- Inner pages: `BreadcrumbList`. Condition pages: `MedicalWebPage` + `MedicalCondition`. Blogs: `BlogPosting`/`MedicalWebPage`.
- Validate with Google's Rich Results Test before calling it done.

**Site level**
- `<slug>/sitemap.xml`, and add it to the root `robots.txt` (one `Sitemap:` line per site). Create root `robots.txt` if missing.
- Domain is always `https://opd.medcortico.com/<slug>/`.
- Google Search Console: the opd.medcortico.com property covers every site; submit the new sitemap after launch.
- `GOOGLE-BUSINESS-PROFILE.md` per site, like `evidencehealthcareclinic/GOOGLE-BUSINESS-PROFILE.md`: name, NAP, categories, 750-char description, services, hours, website/appointment links, `[confirm]` markers.

**Performance**
- Photos: WebP, sized to display width, explicit `width`/`height`, `loading="lazy"` except the hero image (`fetchpriority="high"`). Lowercase-hyphenated filenames.
- Icons: inline SVG / SVG sprite, **no Font Awesome CDN**.
- Fonts: at most 2 families, `display=swap`, preconnect.
- `site.js` deferred; no render-blocking scripts.
- Target Lighthouse 90+ on mobile for performance, accessibility, SEO.

**Analytics**
- GA4 snippet driven by `CLINIC.gaId`; when empty, nothing loads. The user supplies the ID later.
- Events: `book_click`, `booking_complete`, `whatsapp_click`, `call_click`, `tool_start`, `tool_complete`.
- Short privacy note in the footer ("This site uses Google Analytics to count visits").

---

## 8. Design

- Start from `drshresthmanglik/assets/site.css` as the skeleton. Change CSS variables (accent, palette, fonts, hero art) per client. Don't restyle from scratch.
- Everything else per CLAUDE.md design principles (glass cards, orbs, sticky mobile action bar, reduced motion, focus rings).
- Footer: "Built by MedCortico".

---

## 9. Definition of done

1. Every page previewed at `http://localhost:8091/<slug>/` on desktop and at 375px: no console errors, booking flow completes, every tool reaches a result, links resolve (case-sensitive).
2. SEO checklist (§7) passes; JSON-LD validates.
3. Root `index.html` card added, slug added to `404.html`, sitemap line added to `robots.txt`.
4. `LAUNCH-KIT.md` in the site folder: for each tool, its full URL, a reel hook line, a 3-beat reel outline and the CTA wording ("link in bio, takes 60 seconds"), all NMC-safe.
5. Build report to the user: assumptions, sample content still in place, missing facts.
6. Commit to `main` and push (this makes it live; confirm with the user first).

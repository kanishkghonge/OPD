# SEO & performance pass: step-by-step guide

> ## ⚠️ Only when the user asks
> **Do not run this guide on every site, and do not run it as part of a normal build.**
> Use it only when the user names a site and says to optimise it ("do the SEO pass on drshresthmanglik").
> The quick SEO basics in `SITE-SPEC.md` §7 still apply to new builds; this guide is the full, deeper pass on top of them.
> Demo / pitch builds stay light (see SITE-SPEC §1) until the user says otherwise.

Written 2026-12-17, after running this same pass on evidencehealthcareclinic.com, delrad.in, fetalmricommunity.org, contentmate.medcortico.com, clinicmate.medcortico.com and www.medcortico.com.

---

## 0. Before you start

1. `git pull` in the repo.
2. `git status`. If there are uncommitted changes you didn't make, **don't commit them**. Stage only your own files (or only your own lines; see step 9).
3. Note the site's **live URL**. For OPD sites that's `https://opd.medcortico.com/<slug>/`, unless the client has their own domain (e.g. Evidence: `https://evidencehealthcareclinic.com/`). Check it:
   ```powershell
   curl.exe -sIL https://opd.medcortico.com/<slug>/
   ```
4. **Is the site live on two URLs?** (e.g. a copy in OPD *and* its own domain.) Pick one as the real one. Every copy's `canonical`, `og:url` and sitemap point to that one, so Google doesn't treat them as duplicates.

---

## 1. Audit (5 minutes)

For every HTML page, check:

| Check | Good |
|---|---|
| `<title>` | unique, ≤ 60 chars, `Topic | Doctor/Clinic, Area City` |
| `<meta name="description">` | unique, 120–155 chars, says what the page offers and where |
| `<link rel="canonical">` | absolute URL of this page |
| `og:title`, `og:description`, `og:url`, `og:image`, `og:type`, `og:site_name`, `twitter:card` | present; **image and url absolute** |
| `<h1>` | exactly one per page |
| `<img>` | `alt` on every image; `width`/`height`; `loading="lazy"` below the fold |
| JSON-LD | right schema type for the page (step 4) and it parses |
| `noindex` | only on pages that must stay hidden (confirmation pages, apps, EMR) |

Find heavy images that pages actually use:
```powershell
Get-ChildItem <slug>\photos -Recurse -File | Where-Object Length -gt 150KB | Sort-Object Length -Descending | Select-Object Length, FullName
```
Anything over ~200 KB that a page loads is a problem. Camera photos (2–5 MB) are the worst offenders. FMRC's home page was pulling about 19 MB of them.

---

## 2. Titles and descriptions

- Write them by hand from the page's real content. **Never invent facts**: dates, venues, fees, awards only if they're on the page or in the intake form.
- Title pattern: `Primary keyword | Brand, City`. Examples:
  - `High-Risk Pregnancy Care | Dr Sanchita Dube Ghonge, Noida`
  - `5th Fetal MRI Hands-on Course, 24–25 April 2027, Coimbatore | FMRC`
- Description: one sentence on what it is + who it's for + where/when. Include the city.
- Escape `&` as `&amp;` and quotes inside attributes.

---

## 3. Canonical + Open Graph block

Paste right after `<title>` (absolute URLs only):

```html
<link rel="canonical" href="https://opd.medcortico.com/<slug>/<page>.html">
<meta property="og:type" content="website">            <!-- "article" on blog posts -->
<meta property="og:site_name" content="<Clinic name>">
<meta property="og:title" content="<same as title>">
<meta property="og:description" content="<same as description>">
<meta property="og:url" content="https://opd.medcortico.com/<slug>/<page>.html">
<meta property="og:image" content="https://opd.medcortico.com/<slug>/photos/og-image.jpg">
<meta name="twitter:card" content="summary_large_image">
```

- Home page canonical is the folder URL ending in `/`, not `index.html`.
- **OG image**: 1200×630 JPG, under 150 KB, saved as `photos/og-image.jpg`. Use a real clinic/doctor photo cropped to 1200×630, or the logo on a coloured background. WhatsApp and LinkedIn previews break on relative URLs and are unreliable with WebP, so use JPG here.

---

## 4. Structured data (JSON-LD)

One `<script type="application/ld+json">` per schema, in `<head>`. Pick by page:

| Page | Schema |
|---|---|
| Home, one doctor | `Physician` |
| Home, clinic / 2+ doctors | `MedicalClinic` with `employee: [Physician…]` |
| Doctor profile | `Physician` |
| Blog post | `BlogPosting` (headline, description, image, author Person, publisher) |
| Condition / service page | `MedicalWebPage` + `MedicalCondition` |
| Page with visible FAQ | `FAQPage`: questions must match the visible text exactly |
| Inner pages | `BreadcrumbList` |
| Course / conference | `EducationEvent` (start/end date with timezone, location `Place` + address, organizer) |
| App / software | `SoftwareApplication` (+ `offers` with price 0 if free) |

Rules:
- Name, address and phone **exactly** as on the Google Business Profile.
- `image`, `url`, `logo` are absolute URLs.
- `openingHoursSpecification` from the real schedule; `sameAs` = socials + GBP link.
- Validate every page at **https://search.google.com/test/rich-results** (paste the live URL after pushing, or the code before).

---

## 5. Headings

- Exactly one `<h1>` per page: the page's main heading.
- If a page's main heading is an `<h2>`, change it to `<h1>`. If CSS styles `h2` by tag name, give the new h1 a class and add it to that rule so the look doesn't change, e.g. `h2, h1.page-title { … }`.

---

## 6. Images (the biggest speed win)

1. Convert photos to **WebP**, resized to the largest size they're shown at (usually ≤ 1200 px wide; gallery thumbs ≤ 1000 px). Quality 72–80.
2. Save under lowercase-hyphenated names: `photos/gallery/workshop-01.webp`. No spaces.
3. Update every `src` to the new file. If the original is linked for "open full size", keep the `href` pointing to the original and only swap the `<img src>`.
4. Logos: resize to 2× display size (a 50 px tall logo → 100–200 px file). Favicon: 64 px PNG or SVG.
5. Add `loading="lazy" decoding="async"` to every image **except** the logo and the hero (the first big image on screen). Give the hero `fetchpriority="high"`.
6. Add `width` and `height` (the real pixel size) so the page doesn't jump while loading, but **only if the CSS already sets `height: auto` or a fixed size**; otherwise an image can stretch. Check the page after.

Python (Pillow) recipe, run from the repo root:
```python
from PIL import Image, ImageOps
im = ImageOps.exif_transpose(Image.open('photos/IMG_1234.jpg')).convert('RGB')
im.thumbnail((1200, 1200), Image.LANCZOS)
im.save('photos/gallery/clinic-01.webp', 'WEBP', quality=75, method=6)

# OG image 1200x630
og = ImageOps.fit(ImageOps.exif_transpose(Image.open('photos/IMG_1234.jpg')).convert('RGB'), (1200, 630), Image.LANCZOS, centering=(0.5, 0.4))
og.save('photos/og-image.jpg', 'JPEG', quality=82, optimize=True, progressive=True)
```

Results from the 2026-12-17 pass: FMRC gallery 17 MB → 0.84 MB, DelRad gallery 1.7 MB → 0.56 MB, Dr Nitin's photo 566 KB → 144 KB, MedCortico share image 1 MB → 42 KB.

---

## 7. CSS, fonts and scripts

- **Font Awesome CDN** (≈100 KB, blocks the first paint): new sites use inline SVG instead (SITE-SPEC §7). On an older site that already uses it, load it without blocking:
  ```html
  <link rel="preload" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" as="style" onload="this.onload=null;this.rel='stylesheet'">
  <noscript><link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"></noscript>
  ```
- **Google Fonts**: at most 2 families, only the weights used, `&display=swap`, and these two lines before the font link:
  ```html
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  ```
- **Scripts**: `<script src>` at the end of `<body>`, or `defer` in the head. Never a plain `<script src>` in `<head>`. Check that inline scripts don't depend on a script you've deferred.
- Don't set `maximum-scale=1, user-scalable=no` in the viewport on content sites (hurts accessibility score).

---

## 8. sitemap.xml and robots.txt

**OPD sites** (all share one domain):
- `<slug>/sitemap.xml` listing every indexable page of that site, absolute URLs, `lastmod` = today:
  ```xml
  <?xml version="1.0" encoding="UTF-8"?>
  <urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
    <url><loc>https://opd.medcortico.com/<slug>/</loc><lastmod>2026-12-17</lastmod><priority>1.0</priority></url>
    <url><loc>https://opd.medcortico.com/<slug>/book.html</loc><lastmod>2026-12-17</lastmod><priority>0.8</priority></url>
  </urlset>
  ```
- Add one line to the **repo-root** `robots.txt` (create it if missing):
  ```
  User-agent: *
  Allow: /

  Sitemap: https://opd.medcortico.com/<slug>/sitemap.xml
  ```
- Leave out of the sitemap: `noindex` pages, booking-confirmation pages, `404.html`, EMR/app pages.
- **Don't list hidden paths** (EMR, reception, admin) in `robots.txt` either: that file is public and would advertise them. Use `<meta name="robots" content="noindex">` on those pages instead.

**Own-domain sites**: `sitemap.xml` and `robots.txt` at that repo's root.

---

## 9. Check, commit, push

1. Preview: `py -m http.server 8091` from the repo root, open `http://localhost:8091/<slug>/`.
2. On every page: no broken images, icons still show, headings look the same, no console errors, JSON-LD parses (`JSON.parse` each `ld+json` block in the console).
3. Check at 375 px wide too.
4. Commit **only your files**. If someone else has uncommitted edits in the same file, commit just your lines (stage a copy of `HEAD`'s version with only your change applied).
5. Pushing to `main` makes it live. **Ask the user before pushing** unless they've already said to.

---

## 10. Google Search Console (after it's live)

Use the Google account signed in to the browser pane.

**OPD sites:** the `opd.medcortico.com` property covers every slug. Only step 4–6 are needed per site.
**Own-domain sites:** one property per domain.

1. Open https://search.google.com/search-console and click **Add property**.
2. Choose **Domain** (covers http/https/www; needs a DNS TXT record at the domain registrar, which the user adds) or **URL prefix** (e.g. `https://delrad.in/`; verify with an HTML tag or file).
   - URL-prefix with HTML tag: copy the `<meta name="google-site-verification" content="…">` tag into the home page `<head>`, push, wait for it to be live, then click **Verify**.
   - If the site's Google Analytics tag is on the page with the same account, the GA option verifies instantly.
3. Don't remove the verification tag later; verification is re-checked.
4. **Sitemaps** (left menu) → enter `sitemap.xml` (or `<slug>/sitemap.xml` for OPD) → **Submit**. Status should turn "Success".
5. **URL inspection** → paste the home URL → **Request indexing**. Repeat for the 3–5 most important pages (book, doctor profile, main service pages). There's a daily limit, so prioritise.
6. Come back after 3–7 days: **Pages** report (what's indexed, why anything isn't), **Enhancements** (FAQ, Events, Breadcrumbs errors), **Core Web Vitals**.

Also useful:
- **https://pagespeed.web.dev**: run mobile on the home page; target 90+ for Performance, Accessibility, Best Practices, SEO.
- **Bing Webmaster Tools** (https://www.bing.com/webmasters): "Import from Google Search Console" copies the properties and sitemaps in one click.
- **Google Business Profile**: website link = the canonical URL; booking link = `book.html`.

---

## 11. Done when

- [ ] Every indexable page: unique title + description, canonical, full OG block with absolute image/url, one h1.
- [ ] JSON-LD on home (+ blog/event/FAQ pages) passes the Rich Results Test.
- [ ] No image over ~200 KB on any page; gallery images WebP; below-the-fold images lazy.
- [ ] No render-blocking Font Awesome; fonts preconnected.
- [ ] sitemap.xml + robots.txt line; hidden pages noindex and out of the sitemap.
- [ ] Previewed; nothing broken.
- [ ] Pushed (with the user's OK), sitemap submitted, key pages requested for indexing.

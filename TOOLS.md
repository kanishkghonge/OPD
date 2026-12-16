# Tool registry

Every patient tool built across OPD sites. **Before coding a new tool, check here and reuse.** Copy the page into the new site folder, swap the doctor name in the CTA (most pages read it from `CLINIC`), and update the reason text and links. Add a row here whenever you build a new tool.

| Tool | File | Site | Specialty fit | Engine / notes |
|---|---|---|---|---|
| Do I need B12 injections? | `b12-check.html` | epilongeclinic | GP, internal medicine, diabetology, gynae (pregnancy), geriatrics | `quiz.js`, 8 questions, risk + test result → injection / tablets / test bands |
| Diabetes Risk Score (IDRS) | `diabetes-risk.html` | epilongeclinic | GP, diabetology, endocrinology, cardiology, bariatric | `quiz.js`, 4 questions, validated Indian Diabetes Risk Score 0–100 |
| Check-up Planner | `checkup-planner.html` | epilongeclinic | GP, internal medicine, preventive health, gynae (women's screening) | `quiz.js`, age/sex/conditions/risks → grouped tests, vaccines, "skip" list, print |
| Hernia symptom check | `hernia-check.html` | drshresthmanglik | General / laparoscopic surgery | `quiz.js` |
| Piles, fissure or fistula? | `piles-fissure-fistula.html` | drshresthmanglik | Proctology, general surgery | `quiz.js`, probability bars |
| BMI & bariatric eligibility | `bmi-bariatric.html` | drshresthmanglik | Bariatric, weight loss, GP | BMI gauge, Asian cut-offs |
| Surgery recovery planner | `recovery-planner.html` | drshresthmanglik | Any surgeon | Date-based timeline + checklist |
| PCOS screening | `pcos-screening.html` | evidencehealthcareclinic | Gynaecology, endocrinology | Result-screen NMC pattern |
| Perimenopause quiz | `perimenopause-quiz.html` | evidencehealthcareclinic | Gynaecology | Older styling (pre-spec) |
| Gynae health screening | `gyne-health-screening.html` | evidencehealthcareclinic | Gynaecology | Older styling |
| Intimate health screening | `intimate-health-screening.html` | evidencehealthcareclinic | Gynaecology | Older styling |
| Pregnancy due-date calculator | `pregnancy-calculator.html` | evidencehealthcareclinic | Gynaecology, obstetrics | Older styling |
| Child BMI calculator | `bmi-calculator.html` | cherishclinics | Paediatrics, nutrition | Older styling |

Shared pieces in each site's `assets/`: `site.css`, `site.js` (CLINIC config, icons, nav/footer), `quiz.js` (one-question-per-screen engine). The epilongeclinic versions use inline SVG icons (no Font Awesome) and the N-doctor `CLINIC.doctors[]` config; prefer them as the starting point for new sites.

Tools marked "older styling" predate SITE-SPEC: restyle with the current `site.css` when you reuse them.

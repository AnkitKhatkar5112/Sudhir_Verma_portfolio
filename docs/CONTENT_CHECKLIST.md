# Sudhir Verma Portfolio — Content & Media Sign-Off Checklist

> **Prepared:** 20 December 2026  
> **Source Audit:** [Sudhir_Verma_Verified_Portfolio_Dossier.md](file:///C:/Users/acer/.gemini/antigravity/brain/f3f02ee3-5131-4dc5-889b-d167c87ffe8b/Sudhir_Verma_Verified_Portfolio_Dossier.md)  
> **Purpose:** Single-sitting approval sheet for **Sudhir Verma** (or executive office) covering every missing photo/vector asset and every `pending_review` fact flagged during live verification.

---

## Quick Sign-Off Summary

| Area | Pending Items | Priority | Current Portfolio Fallback |
|---|---|---|---|
| **A. Photography & Vector Assets** | 6 visual categories | High | Verified landscape office photo, 400×400 JPG logos, and 4 architectural SVG plates (`placeholders/`) |
| **B. Legal, Identity & Canonical URLs** | 5 confirmations | High | Public MCA/website wording; non-verified items withheld or marked discreetly |
| **C. Timeline, Metrics & Ventures** | 6 confirmations | Medium | Harmonized conservative phrasing (`15+ years`, `Est. 2021`, `53` named institutions) |
| **D. LinkedIn-Gated & 2026 Event Facts** | 6 items (`HTTP 999` gated) | Medium | Marked `pending_review` — only API/oEmbed-verified items shown as confirmed |
| **E. Technical Hygiene Bugs Found Live** | 3 bugs on `isotopeimaging.com` | Action for Web Team | Portfolio uses `.png` hero, factory spec table, and proper `NEXT_PUBLIC_SITE_URL` |

---

## A. Missing Photography & Vector Assets (Drop-In Replacements)

Each placeholder currently lives under `/public/assets/placeholders/` (or falls back to live JPGs) so replacing files requires zero layout refactoring.

- [ ] **1. Vertical Studio Portrait (`portrait-vertical.svg` replacement)**
  - **Recommended spec:** `1200 × 1500 px` (4:5 vertical ratio), neutral studio lighting, head-and-shoulders framing, `.jpg` or `.webp`.
  - **Current fallback:** `portrait/ceo-sudhir-verma.jpg` (1024×682 landscape office desk photo from `isotopeimaging.com/about`) on wide frames; `placeholders/portrait-vertical.svg` monogram frame on vertical cards.
- [ ] **2. ISOMAX Masterbatches™ Vector Logo (SVG / transparent PNG)**
  - **Recommended spec:** Clean vector `.svg` + transparent PNGs for light and dark backgrounds.
  - **Current fallback:** `logos/isomaxmb-logo.jpg` (400×400 JPG with white background) + `logos/isomaxmb-icon.svg`.
- [ ] **3. SIP Foundation Vector Logo (SVG / transparent PNG)**
  - **Recommended spec:** Clean vector `.svg` + transparent PNGs for light and dark backgrounds.
  - **Current fallback:** `logos/sip-logo.jpg` (400×400 JPG with off-white background) + `logos/sip-icon.png` (256×256).
- [ ] **4. ISOMAX Masterbatches™ Factory & Product Photography (`bhiwadi-plant.svg` replacement)**
  - **Needed shots (high-res landscape 1600×1000+):**
    - Khushkhera (Bhiwadi) Units I & II exterior & floor
    - Twin-screw extrusion / compounding lines
    - R&D / QC laboratory (spectrophotometer, MFI tester)
    - Color, white, black & biodegradable polymer granules (macro shots)
    - 25 kg moisture-barrier bags & 1,000 kg palletized jumbo bags
  - **Note:** `isomaxmb.com` currently has **zero** plant, product, or team photos.
- [ ] **5. Conference, Event & Press Photography (`event-conference.svg` replacement)**
  - **EANM 2026 Congress, Vienna (17–21 Oct 2026, Booth 305)**
  - **CNBC-TV18 #HealthX Forum (Nov 2026, Taj Hotels, New Delhi)**
  - **Berlin International Partnerships / Crystal Photonics (Dec 2026)**
  - **HCG Hospitals Clinical Collaboration — Dr. Kumar G. Kallur (Nov 2026)**
  - **SNMI Northern Chapter Annual Conference 2026 (6 Jun 2026, Delhi NCR)**
  - **AOCNMB 2025 · 57th SNMICON (4–7 Dec 2025, Chennai, Booth P19)**
- [ ] **6. SIP Foundation Real Community & Seva Photography (`sip-seva.svg` replacement)**
  - **Needed shots:** Free meal drives (Seva), affordable medical/preventive health camps, youth character/mentorship sessions in New Delhi.
  - **Note:** `sipfoundation.org` currently has only atmospheric imagery (`dawn-sanctuary.jpg`, `inner-lamp.jpg`, `morning-mist.jpg`) and zero real community event photos.
- [ ] **7. Additional Media / Press Interviews (Optional)**
  - Any keynote recordings, TV interviews, or podcasts beyond the **6 verified** `@ScienceofInnerPeace` YouTube videos already linked.

---

## B. Legal, Identity & Canonical URL Confirmations (`pending_review`)

- [ ] **1. Legal Name on MCA Records**
  - *Brief:* `Sudhir Verma`
  - *MCA Public Records (ZaubaCorp / TheCompanyCheck):* Directors listed as **Amar Nath** & **Sudhir Kumar**.
  - **Decision needed:** Confirm whether *Sudhir Kumar* is the legal MCA name, and whether to display it alongside CIN/statutory metadata or keep strictly *Sudhir Verma* publicly.
- [ ] **2. Personal Direct Email & Phone Visibility**
  - *Currently verified business contacts only:* `support@isotopeimaging.com`, `support@isomaxmb.com`, `isomaxofficial@gmail.com`, `+91 85120 86086`, `0129-4161696`, `+91 9305722257` (SIP).
  - **Decision needed:** Should a personal/direct executive email or phone be published, or should inquiries route through business desks and the contact modal?
- [ ] **3. Canonical ISOMAX LinkedIn Company Page URL**
  - *Footer on `isotopeimaging.com`:* `https://www.linkedin.com/company/isotope-imaging`
  - *CMS `/api/conferences`:* `https://www.linkedin.com/company/isotope-imaging-group/`
  - **Decision needed:** Which URL is canonical?
- [ ] **4. ISOMAX Masterbatches™ Founder Attribution**
  - *Observation:* `isomaxmb.com` currently does **not** mention Sudhir Verma by name.
  - **Decision needed:** Confirm exact title/role (e.g., *Founder / Managing Director / Strategic Partner*) and how the partnership with **R.S. PolyTech India (RSPTI Masterbatches)** should be worded publicly.
- [ ] **5. NMS India Pvt. Ltd. Relationship & Details**
  - *Brief:* Co-Founder & Co-Owner (Aug 2018 – Present).
  - *Public search:* Nuclear Medsystems India Pvt. Ltd. operates in Faridabad/Delhi NCR in the same sector, **not publicly linked to Sudhir Verma** in search snippets.
  - **Decision needed:** Confirm exact role, CIN, website URL, public mention permission, and 2–3 key milestones (or omit from public portfolio).

---

## C. Metrics, Timeline & Product Spec Harmonization (`pending_review`)

- [ ] **1. Years of Experience**
  - *Brief:* `"over 16 years"`
  - *Live `isotopeimaging.com`:* `"15+ years"`
  - **Decision needed:** Pick preferred copy (`15+ years` or `16+ years` — aligned with Toshiba Jun 2010 start date).
- [ ] **2. ISOMAX Founding Year Framing**
  - *Brief:* `2016` (brand) / `Aug 2018` (CEO start) / `Jul 2021` (Pvt. Ltd. incorporation)
  - *Live site `/about` & MCA:* **`Est. 2021`** (incorporated **2 July 2021**, CIN `U51909DL2021PTC383156`)
  - **Decision needed:** Prefer `"Operating since 2018 · Incorporated 2021"` or `"Est. 2021"`?
- [ ] **3. Team Size Discrepancy**
  - *Tracxn:* `11` employees
  - *IndiaMART:* `50+` employees
  - **Decision needed:** Confirm accurate headcount range (or omit team size).
- [ ] **4. Crystal GAGG Gamma Probe Spec Mismatch (`Art. #200103`)**
  - *Hero badge on `isotopeimaging.com/products/gamma-probe`:* `15h+` battery & `12mm / 14mm` tip
  - *Spec table on same page:* **`≤12 hours` (CR123A)** & **`15 mm` detector head**
  - **Current posture:** Portfolio uses the factory spec table (`≤12 h`, `15 mm` head). Confirm if updated brochure specs apply.
- [ ] **5. SIP Foundation Legal Status, 12A/80G & Impact Metrics**
  - *Live `sipfoundation.org/about`:* Explicitly **withholds** 12A/80G/registration numbers, donation channels, and impact counts until officially verified.
  - **Current posture:** Strictly **zero** unverified meal/camp/beneficiary numbers published. Supply official audited PDFs/numbers only if ready to publish.
- [ ] **6. Career Highlights from GE HealthCare & Toshiba**
  - **Needed (optional):** 2–3 quantified achievements from **GE HealthCare** (`MICT`, Nov 2011 – Aug 2018) and **Toshiba America Medical Systems** (Jun 2010 – Nov 2011).

---

## D. LinkedIn-Gated Fields (`HTTP 999` — Manual Screenshot / Copy Check)

Because `linkedin.com/in/sudhir-verma-9a946b17` blocks automated requests (`HTTP 999`), please confirm these brief-sourced items from a logged-in LinkedIn session:

- [ ] **1. Follower & Connection Counts:** `3,548` followers / `3,423` connections (confirm current numbers or hide counts).
- [ ] **2. Exact Career Dates:**
  - `GE HealthCare` — Project & Service (MICT): `Nov 2011 – Aug 2018`
  - `Toshiba America Medical Systems` — Service Application Specialist: `Jun 2010 – Nov 2011`
  - `ISOMAX Group` — Founder & CEO: `Aug 2018 – Present`
- [ ] **3. Education & Certification Dates:**
  - GE Crotonville: *Designing Customer Experience* (2016), *Foundations of Leadership* (Jul 2015), *Leadership Development Program* (Aug 2017)
  - IIT Delhi: *Project Management Program (PMP)* (2012–2013)
  - Symbiosis International University: *MBA / PGDBA — Marketing & Operations* (2009–2011)
  - DCRUST, Murthal: *B.E. in Medical Electronics* (2005–2009)
  - AERB: *Radiation Safety Officer (RSO)* (Jul 2013)
  - GE HealthCare: *Technical Training: Molecular Imaging & CT* (Apr 2013)
- [ ] **4. Recommendation / Testimonial Quote & Attribution:**
  - *"He is a very hardworking and honest person He has a very good knowledge . I highly recommend him"* — **Leroy Rebello** (confirm exact wording, title/company of recommender, and permission to publish).
- [ ] **5. 2026 Personal Posts & Milestones:**
  - Dec 2026: Berlin International Partnerships (Crystal Photonics, German source exports, Discovery IQ 5-ring)
  - Nov 2026: HCG Hospitals collaboration (Dr. Kumar G. Kallur)
  - Nov 2026: CNBC-TV18 #HealthX Forum (Taj Hotels, New Delhi)
  - Sep 2026: SIP Foundation "Vision 2050"
  - *(Note: SNMI Northern Chapter Jun 2026 & AOCNMB 2025 Dec 2025 are **already cross-verified** via ISOMAX `/api/conferences`.)*
- [ ] **6. EANM 2026 Attendance Status (`isotopeimaging.com/api/conferences`)**
  - Currently marked `"status": "upcoming"`, `"attendanceConfirmed": false` for **17–21 Oct 2026, Booth 305, Vienna**. Confirm attendance and update live CMS.

---

## E. Live Website Technical Findings (Flag for ISOMAX Web Team)

These issues were discovered during verification and are **already worked around** in the new portfolio:

- [ ] `isotopeimaging.com/sitemap.xml` & RSC metadata leak literal `https://next_public_site_url` — set proper `NEXT_PUBLIC_SITE_URL` env variable in deployment.
- [ ] `https://isotopeimaging.com/images/hero-medical-imaging.webp` returns `HTTP 404` (the `.png` variant works and is staged locally).
- [ ] `isotopeimaging.com/api/conferences` still lists `eanm-2026` as `upcoming` / `attendanceConfirmed: false` and links to `/company/isotope-imaging-group/` while footer links to `/company/isotope-imaging`.
- [ ] `isotopeimaging.com/blog` currently has `0` published articles; `isotopeimaging.com/products/gamma-probe` hero badge disagrees with its own spec table.

---

## Sign-Off

| Reviewer | Signature / Approval | Date | Notes |
|---|---|---|---|
| **Sudhir Verma** | ________________________ | ____ / ____ / 2026 | |

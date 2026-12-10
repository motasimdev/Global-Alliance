# Global Alliance: SEO Keyword Mapping (Destination Detail Pages)

**Authoritative Source:** [SEO_KEYWORD_RESEARCH_DESTINATIONS.md](../keyword-research/SEO_KEYWORD_RESEARCH_DESTINATIONS.md)
**Audience:** Prospective students and parents in Bangladesh
**Language:** English
**Mapping Date:** 10 December 2026
**Final Audit:** 10 December 2026 (destination URLs, per-keyword search intent, and overlap check against `SEO_KEYWORD_MAPPING_BLOGS.md` and `SEO_KEYWORD_MAPPING_STATIC_PAGES.md`)

---

## Overview

- **Total destinations mapped:** **12** (all 12 destinations covered in `SEO_KEYWORD_RESEARCH_DESTINATIONS.md`: Malaysia, Spain, France, Ireland, South Korea, Canada, United Kingdom, Finland, Malta, Latvia, Hungary, and Greece).
- **Total keywords used:** **202** out of 360 researched keywords (**12** Primary, **72** Secondary, **118** Long-tail). The remaining 158 researched keywords were intentionally omitted to avoid keyword stuffing, university-specific targeting, redundant variations, cross-page cannibalization, or unverified claims.
- **How primary, secondary, and long-tail keywords were selected:**
  - **Primary keywords:** Selected the core country-specific Bangladesh head term (`study in [Country] from Bangladesh`) evidenced (`[E]`) in live Bangladesh-facing guides for each destination. All 12 primary keywords are unique.
  - **Secondary keywords:** Selected high-relevance, mostly evidenced (`[E]`) subtopic pillars matching destination-page sections (student visa overview, tuition and living costs, admission/English requirements, scholarships, and post-study options).
  - **Long-tail keywords:** Selected specific procedural, regulatory, and student-concern queries (for example EMGS/VAL, Campus France, Stamp 2/1G, D-2/TOPIK, PAL/PGWP, CAS/TB test, Studyinfo.fi, Type D/VFS Dhaka, Hello Verify/OCMA, Stipendium Hungaricum, GVCW/D visa) that map cleanly to FAQs, checklists, and detailed sections.
- **Search intent labels:** Every Primary, Secondary, and Long-tail keyword carries its own `Intent:` label, assigned from the keyword's wording and context. Labels use one consistent vocabulary:
  - **Informational:** the searcher wants facts, rules, steps, or requirements (for example visa steps, eligibility, intakes, work rules, scholarship details).
  - **Commercial Investigation:** the searcher is comparing or evaluating options or costs before choosing (for example tuition fees, cost of studying, public vs. private universities).
  - **Informational / Commercial Investigation:** broad head terms and programme-discovery terms that mix learning and evaluating (for example `study in [Country] from Bangladesh`, English-taught or master's options).
  - **Navigational:** the searcher is looking for a specific organisation, portal, centre, or named scheme (for example embassy or VFS/GVCW centres, Campus France Bangladesh, Studyinfo.fi, Stipendium Hungaricum Bangladesh).
  - **Transactional:** not assigned to any destination keyword; none of the 202 keywords is a purchase, booking, or sign-up query.
  - The group-level **Search Intent** bullets under each destination are kept as a summary and use the same vocabulary. Labels were added next to the keywords; no keyword text, order, or category was changed.
- **Research limitations, missing data, and website alignment notes:**
  - **No volume/difficulty metrics:** Search volume, keyword difficulty, and trend data are **`Not available`** for all 360 researched keywords (Google Keyword Planner, Search Console, Ahrefs, Semrush, and Google Autocomplete were unavailable during research). **`[E: id]`** indicates observed wording on live pages, **not** proven search demand; **`[S]`** indicates an unverified suggested variation.
  - **URL structure:** All 12 destination URLs follow the actual website route `/destination/{slug}` (singular), matching the router pattern `/destination/:slug` in `src/routes/AppRoutes.jsx`. The plural word `destinations` is not used in any destination URL in this document. Existing slugs are unchanged.
  - **Dataset coverage:** Nine mapped destinations already exist in `src/data/destinations.json` (`spain`, `france`, `ireland`, `uk`, `finland`, `malta`, `hungary`, `latvia`, `greece`). Three researched destinations (`Malaysia`, `South Korea`, `Canada`) do **not** yet exist in `src/data/destinations.json` and are mapped using proposed slugs. `hungary`, `latvia`, and `greece` were previously unmapped for lack of research; they are now covered as destinations 10–12.
  - **Thin-evidence & time-sensitive destinations:** Spain, Malta, Latvia, and Greece have notably thinner Bangladesh-specific evidence (and many `[S]` or single-consultancy phrases). Hungary's Stipendium Hungaricum 2027/28 call date and Greece's work/post-study rules (Law 5275/2026) must be confirmed against official sources before publication. UK Graduate Route rules change on **1 January 2027**, Canada's SDS route closed on **8 November 2024**, and conflicting fee/fund figures across consultancy sources must be verified against official government/immigration pages before publication. Bangla-language queries were not researched.

---

## Summary Table

| # | Destination | Target URL | Existing Slug Status | Primary Keyword | Secondary | Long-tail | Total Used |
|---|---|---|---|---|---:|---:|---:|
| 1 | Malaysia | `/destination/malaysia` | Not yet in `destinations.json` | `study in Malaysia from Bangladesh` | 6 | 10 | 17 |
| 2 | Spain | `/destination/spain` | Existing (`spain`) | `study in Spain from Bangladesh` | 6 | 9 | 16 |
| 3 | France | `/destination/france` | Existing (`france`) | `study in France from Bangladesh` | 6 | 10 | 17 |
| 4 | Ireland | `/destination/ireland` | Existing (`ireland`) | `study in Ireland from Bangladesh` | 6 | 10 | 17 |
| 5 | South Korea | `/destination/south-korea` | Not yet in `destinations.json` | `study in South Korea from Bangladesh` | 6 | 10 | 17 |
| 6 | Canada | `/destination/canada` | Not yet in `destinations.json` | `study in Canada from Bangladesh` | 6 | 10 | 17 |
| 7 | United Kingdom | `/destination/uk` | Existing (`uk`) | `study in UK from Bangladesh` | 6 | 10 | 17 |
| 8 | Finland | `/destination/finland` | Existing (`finland`) | `study in Finland from Bangladesh` | 6 | 10 | 17 |
| 9 | Malta | `/destination/malta` | Existing (`malta`) | `study in Malta from Bangladesh` | 6 | 9 | 16 |
| 10 | Latvia | `/destination/latvia` | Existing (`latvia`) | `study in Latvia from Bangladesh` | 6 | 10 | 17 |
| 11 | Hungary | `/destination/hungary` | Existing (`hungary`) | `study in Hungary from Bangladesh` | 6 | 10 | 17 |
| 12 | Greece | `/destination/greece` | Existing (`greece`) | `study in Greece from Bangladesh` | 6 | 10 | 17 |
| **Total** | **12 Destinations** | — | **9 existing / 3 proposed** | **12 Primary Keywords** | **72** | **118** | **202** |

---

## 1. Malaysia

- **Destination Name:** Malaysia
- **Target URL:** `/destination/malaysia` *(Proposed slug — `malaysia` is not currently in `src/data/destinations.json`)*
- **Primary Keyword:** `study in Malaysia from Bangladesh` `[E: M2, M4, M5]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Malaysia student visa for Bangladesh` `[E: M5]` — Intent: Informational
  - `Cost of studying in Malaysia from Bangladesh` `[E: M4, M10]` — Intent: Commercial Investigation
  - `Malaysia tuition fees for Bangladeshi students` `[E: M2, M5]` — Intent: Commercial Investigation
  - `Cost of living in Malaysia for Bangladeshi students` `[E: M4]` — Intent: Informational
  - `Malaysia university admission requirements for Bangladeshi students` `[E: M2]` — Intent: Informational
  - `Malaysia scholarships for Bangladeshi students` `[E: M2, M5]` — Intent: Informational
- **Long-tail Keywords:**
  - `Malaysia student visa application steps from Bangladesh` `[E: M3]` — Intent: Informational
  - `EMGS visa application Bangladesh` `[E: M1, M3]` — Intent: Informational
  - `Visa Approval Letter (VAL) Malaysia` `[E: M1, M3]` — Intent: Informational
  - `Malaysia e-Visa for Bangladeshi students` `[E: M1]` — Intent: Informational
  - `Malaysia student visa processing time Bangladesh` `[E: M3]` — Intent: Informational
  - `Malaysia IELTS requirement for Bangladeshi students` `[E: M2]` — Intent: Informational
  - `Study in Malaysia without IELTS` `[E: M2]` — Intent: Informational
  - `Malaysia intakes and application deadlines` `[E: M5, M7]` — Intent: Informational
  - `Public universities in Malaysia for Bangladeshi students` `[E: M2]` — Intent: Commercial Investigation
  - `Private universities and branch campuses in Malaysia` `[E: M11]` — Intent: Commercial Investigation
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Malaysia as a study destination from Bangladesh)
  - **Secondary & Long-tail:** Predominantly Informational (EMGS/VAL/e-Visa process, costs, IELTS/MOI options, intakes, scholarships), with Commercial Investigation intent on public vs. private/branch campuses.
- **Suggested SEO Title:** `Study in Malaysia from Bangladesh: Tuition, EMGS Visa & Intakes | Global Alliance`
- **Suggested Meta Description:** `Explore how to study in Malaysia from Bangladesh. Compare tuition fees, living costs, EMGS and VAL visa steps, IELTS requirements, intakes, and scholarships.`
- **Notes, Exclusions & Limitations:**
  - `Malaysia` does not yet have a page in `src/data/destinations.json`.
  - Excluded `Bachelor in Law Malaysia for international students` (single-programme page intent), `Malaysia vs UK cost for Bangladeshi students` (handled at comparison level on Blog 5 / Destination overview), and `Malaysia education consultant Dhaka` `[S]` (reserved for Contact/local lead blocks only if Dhaka office exists).
  - Verify `Malaysia Graduate Pass Bangladesh eligibility` and visa proof-of-funds rules with EMGS before adding post-study claims (`M1` notes Bangladesh is not currently eligible for the Graduate Pass).
- **Overlap Notes (Final Audit):** No exact keyword collision with any Blog or Static Page keyword. Blog 5 (`B-10` to `B-14`): `Private universities and branch campuses in Malaysia` has no identical Blog 5 keyword but overlaps Blog 5's branch-campus scope, and `Malaysia scholarships for Bangladeshi students` is a near-variant of Blog 5's conditional `Malaysia scholarships for international students`. This page owns decision-stage facts (fees, EMGS/VAL steps, public vs. private vs. branch-campus comparison); Blog 5 owns the "why study in Malaysia" narrative; link both ways. Static pages (`S-1` to `S-3`): the Malaysia head terms are reserved to this page; `/university` owns the country-neutral `university admission requirements for Bangladeshi students`.

---

## 2. Spain

- **Destination Name:** Spain
- **Target URL:** `/destination/spain` *(Existing slug: `spain`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Spain from Bangladesh` `[E: SP1, SP4]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Spain student visa from Bangladesh` `[E: SP1]` — Intent: Informational
  - `Spain student visa requirements for Bangladeshi students` `[E: SP7]` — Intent: Informational
  - `Cost of studying in Spain for Bangladeshi students` `[E: SP4]` — Intent: Commercial Investigation
  - `English-taught degrees in Spain for Bangladeshi students` `[E: SP4]` — Intent: Informational / Commercial Investigation
  - `Spain scholarships for Bangladeshi students` `[E: SP4]` — Intent: Informational
  - `Spain post-study work visa Bangladesh` `[E: SP1]` — Intent: Informational
- **Long-tail Keywords:**
  - `Visado de estudios Bangladesh` `[E: SP3]` — Intent: Informational
  - `Spain visa application centre Dhaka BLS` `[E: SP2, SP3]` — Intent: Navigational
  - `Spain student visa processing time from Bangladesh` `[E: SP2]` — Intent: Informational
  - `Spain student visa financial requirement bank statement` `[E: SP1]` — Intent: Informational
  - `Public university tuition fees Spain non-EU students` `[E: SP4]` — Intent: Commercial Investigation
  - `Cost of living Madrid Barcelona international students` `[E: SP4]` — Intent: Informational
  - `Study in Spain without IELTS` `[E: SP4]` — Intent: Informational
  - `Master's in Spain for Bangladeshi students` `[E: SP4]` — Intent: Informational / Commercial Investigation
  - `Can I work while studying in Spain student visa` `[E: SP1, SP4]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Spain's tuition, English-taught degrees, and 2-year job-search visa)
  - **Secondary & Long-tail:** Informational (BLS Dhaka `visado de estudios` process, bank statement requirements, public vs. private costs, MOI/IELTS options, work rights), plus Navigational (`Spain visa application centre Dhaka BLS`).
- **Suggested SEO Title:** `Study in Spain from Bangladesh: Tuition, Visado de Estudios & Work Rights`
- **Suggested Meta Description:** `Complete guide to study in Spain from Bangladesh. Check public tuition fees, living costs, BLS Dhaka student visa steps, English-taught master's, and scholarships.`
- **Notes, Exclusions & Limitations:**
  - **Research limitation:** Spain has the thinnest Bangladesh-specific evidence among the 9 destinations (`SP7` is a low-authority Medium post, and many secondary items in the research file are `[S]` hypotheses).
  - Unverified `[S]` terms (`Study in Spain for free`, `AECID scholarship Spain`, `Bachelor's in Spain after HSC`, `Spain permanent residency for international students`, `Best universities in Spain for international students`, `MBA business school Spain for Bangladeshi students`) were omitted until validated in Keyword Planner and confirmed against official Spanish sources.
- **Overlap Notes (Final Audit):** No exact collision with Blog keywords. Semantic overlap with Blog 6's Europe-wide cost, English-taught, post-study, part-time, and proof-of-funds rows (`B-16` to `B-20`): this page keeps Spain-only specifics. Static (`S-1`): `study in Spain from Bangladesh` and `Spain student visa from Bangladesh` are reserved to this page. The reserved future blog topic `Spanish student visa requirements for Bangladeshis` duplicates this page's `Spain student visa requirements for Bangladeshi students` (`S-4b`); this page owns it, so that blog topic must be re-angled or dropped. Also see `S-4d`, `S-4h`, `S-5`, `S-6`.

---

## 3. France

- **Destination Name:** France
- **Target URL:** `/destination/france` *(Existing slug: `france`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in France from Bangladesh` `[E: F2, F3, F4]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Campus France Bangladesh` `[E: F1, F7]` — Intent: Navigational
  - `France student visa from Bangladesh` `[E: F5]` — Intent: Informational
  - `France student visa requirements for Bangladeshi students` `[E: F4]` — Intent: Informational
  - `Study in France tuition fees non-EU students` `[E: F2]` — Intent: Commercial Investigation
  - `Cost of living in France for international students` `[E: F6]` — Intent: Informational
  - `France scholarships for Bangladeshi students` `[E: F4, F6]` — Intent: Informational
- **Long-tail Keywords:**
  - `Etudes en France Bangladesh` `[E: F3, F4]` — Intent: Informational
  - `Campus France authorization white folder` `[E: F3, F4]` — Intent: Informational
  - `Campus France Bangladesh appointment offer letter` `[E: F7]` — Intent: Informational
  - `France long-stay student visa VFS Dhaka` `[E: F5]` — Intent: Navigational
  - `Study in France in English` `[E: F2]` — Intent: Informational / Commercial Investigation
  - `Low tuition universities in France` `[E: F1]` — Intent: Commercial Investigation
  - `Eiffel Excellence scholarship` `[E: F9]` — Intent: Informational
  - `France university application deadlines international students` `[E: F4]` — Intent: Informational
  - `Bachelor's in France after HSC` `[E: F2]` — Intent: Informational / Commercial Investigation
  - `How to find work in France after study` `[E: F1]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating France's subsidised public tuition and English-taught degrees)
  - **Secondary & Long-tail:** Navigational (`Campus France Bangladesh`, `France long-stay student visa VFS Dhaka`), Informational (white folder/NOC workflow, non-EU tuition, living costs, Eiffel scholarship, post-study work), and Commercial Investigation (`Low tuition universities in France`).
- **Suggested SEO Title:** `Study in France from Bangladesh: Campus France, Tuition & Visa Guide`
- **Suggested Meta Description:** `Plan how to study in France from Bangladesh. Learn the Campus France and VFS Dhaka visa process, public tuition fees, living costs, English programmes, and scholarships.`
- **Notes, Exclusions & Limitations:**
  - Excluded `France study consultancy Dhaka` `[S]` because Campus France Bangladesh provides free counselling (if consultancy support is mentioned, differentiate around shortlisting and dossier preparation).
  - Unverified `[S]` terms (`France post-study work permit APS`, `French or English language requirement for French universities DELF TCF IELTS`, `Business schools in France for Bangladeshi students`, `Engineering schools in France for international students`) were omitted until validated. Link directly to Campus France Bangladesh for live portal deadlines.
- **Overlap Notes (Final Audit):** No exact collision with Blog keywords. Blog 6 explicitly reserves `Study in France tuition fees non-EU students` and `Cost of living in France for international students` to this page (`B-15`); other Blog 6 and Blog 3 rows are semantic only (`B-16` to `B-18`, `B-21`). Static (`S-1`): `study in France from Bangladesh` and `Campus France Bangladesh` are reserved to this page. The reserved future blog topic `Campus France application process for Bangladeshi students` overlaps the Campus France long-tails (`S-4c`): this page keeps the overview and short procedural sections; a blog should be a full walkthrough and link back.

---

## 4. Ireland

- **Destination Name:** Ireland
- **Target URL:** `/destination/ireland` *(Existing slug: `ireland`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Ireland from Bangladesh` `[E: I1, I2]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Ireland student visa for Bangladeshi students` `[E: I1, I5]` — Intent: Informational
  - `Cost of studying in Ireland for Bangladeshi students` `[E: I2]` — Intent: Commercial Investigation
  - `Ireland tuition fees non-EU students` `[E: I2]` — Intent: Commercial Investigation
  - `Ireland IELTS requirement for Bangladeshi students` `[E: I6]` — Intent: Informational
  - `Ireland scholarships for Bangladeshi students` `[E: I8]` — Intent: Informational
  - `Ireland post study work visa` `[E: I2, I7]` — Intent: Informational
- **Long-tail Keywords:**
  - `Irish study visa processing time Bangladesh` `[E: I1]` — Intent: Informational
  - `Ireland student visa document checklist` `[E: I2]` — Intent: Informational
  - `Ireland ILEP eligible programmes` `[E: I4]` — Intent: Informational
  - `Ireland university application deadline international students` `[E: I4]` — Intent: Informational
  - `Ireland intakes September January` `[E: I2]` — Intent: Informational
  - `Cost of living in Dublin for students` `[E: I2]` — Intent: Informational
  - `Stamp 2 visa Ireland` `[E: I3, I4, I7]` — Intent: Informational
  - `Stamp 2 working hours Ireland 20 40 hours` `[E: I4]` — Intent: Informational
  - `Third Level Graduate Scheme Stamp 1G` `[E: I1, I3]` — Intent: Informational
  - `Ireland PR for international students Stamp 4` `[E: I3]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Ireland as an English-speaking EU study and career destination)
  - **Secondary & Long-tail:** Informational (visa checklist, ILEP eligibility, IELTS thresholds, Dublin living costs, Stamp 2 work limits, Stamp 1G to Stamp 4 pathway).
- **Suggested SEO Title:** `Study in Ireland from Bangladesh: Fees, Stamp 2 Visa & 1G Work Scheme`
- **Suggested Meta Description:** `Explore how to study in Ireland from Bangladesh. Review non-EU tuition fees, Dublin living costs, ILEP courses, IELTS requirements, visa checklists, and Stamp 1G work rights.`
- **Notes, Exclusions & Limitations:**
  - **University-specific keywords excluded:** `Trinity College Dublin Bangladesh` `[E: I8]` and `UCD Trinity UCC IELTS 6.5 requirement` `[E: I6]` were intentionally omitted because they target individual institutions rather than the Ireland destination page.
  - Verify current visa fees, working-hour limits, and Stamp 1G rules with the Irish Immigration Service before publishing exact figures.
- **Overlap Notes (Final Audit):** No exact collision. Blog 6 reserves `Cost of living in Dublin for students` to this page (`B-15`); semantic overlap with Blog 6 cost, work, and post-study rows (`B-16`, `B-18`, `B-19`) and Blog 3 deadlines (`B-21`). Static: semantic links only (`S-4d`, `S-4e`, `S-5`).

---

## 5. South Korea

- **Destination Name:** South Korea
- **Target URL:** `/destination/south-korea` *(Proposed slug — `south-korea` is not currently in `src/data/destinations.json`)*
- **Primary Keyword:** `study in South Korea from Bangladesh` `[E: K6, K7]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `South Korea student visa from Bangladesh` `[E: K7]` — Intent: Informational
  - `GKS scholarship Bangladesh` `[E: K5, K7]` — Intent: Informational
  - `South Korea study cost in BDT` `[E: K7]` — Intent: Commercial Investigation
  - `South Korea tuition fees for international students` `[E: K1]` — Intent: Commercial Investigation
  - `Korean university scholarships for international students` `[E: K1]` — Intent: Informational
  - `Work in South Korea after graduation` `[E: K6]` — Intent: Informational
- **Long-tail Keywords:**
  - `Korea D-2 student visa Bangladesh` `[E: K1, K7]` — Intent: Informational
  - `D-2 visa required documents Korea` `[E: K1, K7]` — Intent: Informational
  - `D-4 visa Korean language course` `[E: K8, K9]` — Intent: Informational
  - `Korean embassy Dhaka visa submission` `[E: K1, K2]` — Intent: Navigational
  - `Global Korea Scholarship undergraduate Bangladesh` `[E: K3, K4]` — Intent: Informational
  - `GKS graduate scholarship application Bangladesh` `[E: K2, K10]` — Intent: Informational
  - `TOPIK level required for Korean university GKS` `[E: K5, K10]` — Intent: Informational
  - `Cost of living in Seoul for students` `[E: K1]` — Intent: Informational
  - `Korea intakes March September` `[E: K6]` — Intent: Informational
  - `Part-time job D-2 visa Korea` `[E: K7]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating South Korea via scholarships or self-funded study)
  - **Secondary & Long-tail:** Informational (GKS embassy-track quotas, D-2 vs. D-4 visa rules, TOPIK requirements, tuition and Seoul living costs in BDT, March/September intakes), plus Navigational (`Korean embassy Dhaka visa submission`).
- **Suggested SEO Title:** `Study in South Korea from Bangladesh: GKS Scholarship, D-2 Visa & Costs`
- **Suggested Meta Description:** `Guide to study in South Korea from Bangladesh. Compare GKS and university scholarships, D-2 and D-4 visa documents, TOPIK requirements, tuition in BDT, and intakes.`
- **Notes, Exclusions & Limitations:**
  - `South Korea` does not yet have a page in `src/data/destinations.json`.
  - Unverified `[S]` post-study/PR keywords (`Korea D-10 job-seeking visa`, `South Korea permanent residency F-2 F-5 pathway`) and `Work in South Korea after graduation` (derived from consultancy source `K6`) must be verified against official Korean immigration guidelines before stating durations or PR eligibility. Be transparent that GKS embassy-track undergraduate quotas for Bangladesh are very small (`K3`).
- **Overlap Notes (Final Audit):** No Blog overlap found (Blog 6 is Europe-only and no blog covers Korea). Static: semantic overlap only, with reserved blog topics on cost in BDT, scholarships, and work (`S-4d` to `S-4h`) and with `/destination` comparison axes (`S-5`). Country-specific keywords (GKS, D-2, TOPIK) remain the differentiator.

---

## 6. Canada

- **Destination Name:** Canada
- **Target URL:** `/destination/canada` *(Proposed slug — `canada` is not currently in `src/data/destinations.json`)*
- **Primary Keyword:** `study in Canada from Bangladesh` `[E: C2, C9, C12]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Canada study permit from Bangladesh` `[E: C1, C8]` — Intent: Informational
  - `Canada student visa for Bangladeshi students` `[E: C10]` — Intent: Informational
  - `Cost of studying in Canada from Bangladesh` `[E: C5]` — Intent: Commercial Investigation
  - `Canada admission requirements for Bangladeshi students GPA` `[E: C9]` — Intent: Informational
  - `Canada IELTS requirement for Bangladeshi students` `[E: C1]` — Intent: Informational
  - `Canada scholarships for Bangladeshi students` `[E: C1, C12]` — Intent: Informational
- **Long-tail Keywords:**
  - `Canada study permit processing time Bangladesh` `[E: C2, C8]` — Intent: Informational
  - `Canada study permit biometrics VFS Dhaka` `[E: C2]` — Intent: Navigational
  - `Provincial Attestation Letter PAL Canada` `[E: C2]` — Intent: Informational
  - `Canada GIC amount for Bangladeshi students` `[E: C2, C5]` — Intent: Informational
  - `Is Student Direct Stream SDS still available` `[E: C3, C4]` — Intent: Informational
  - `Canada study permit cap 2026` `[E: C4]` — Intent: Informational
  - `DLI Canada designated learning institution list` `[E: C2]` — Intent: Informational
  - `PGWP eligible programs Canada` `[E: C2, C5]` — Intent: Informational
  - `PGWP field of study list 2026` `[E: C2]` — Intent: Informational
  - `Canada PR after study Bangladeshi students` `[E: C2, C7]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Canadian study, DLI/PAL rules, and post-study PR pathways)
  - **Secondary & Long-tail:** Informational (current study permit process without SDS, PAL, GIC/bank proof, DLI and PGWP eligibility, IELTS/GPA criteria), plus Navigational (`Canada study permit biometrics VFS Dhaka`).
- **Suggested SEO Title:** `Study in Canada from Bangladesh: Study Permit, PAL, Costs & PGWP Rules`
- **Suggested Meta Description:** `Updated guide to study in Canada from Bangladesh. Review study permit steps, PAL, DLI and PGWP-eligible programmes, GIC proof of funds, GPA/IELTS criteria, and scholarships.`
- **Notes, Exclusions & Limitations:**
  - `Canada` does not yet have a page in `src/data/destinations.json`.
  - **Policy warning:** `Is Student Direct Stream SDS still available` should only be used in a factual FAQ clarifying that **SDS closed on 8 November 2024** — never market SDS as an active visa stream.
  - Because GIC/proof-of-funds amounts and co-op/PGWP rules (`Canada co-op work permit no longer required`, `Canada study permit cap 2026`) change frequently and sources disagree on GIC figures, link directly to IRCC and verify all numbers before publishing.
- **Overlap Notes (Final Audit):** No Blog overlap found. Static: semantic overlap only, `Canada admission requirements for Bangladeshi students GPA` vs. `/university` (`S-3`) and `/destination` comparison axes (`S-5`). PAL, DLI, PGWP, and GIC keywords are country-unique.

---

## 7. United Kingdom

- **Destination Name:** United Kingdom
- **Target URL:** `/destination/uk` *(Existing slug: `uk`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in UK from Bangladesh` `[E: U1, U3]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `UK student visa requirements from Bangladesh` `[E: U5]` — Intent: Informational
  - `UK tuition fees for Bangladeshi students` `[E: U1]` — Intent: Commercial Investigation
  - `UK admission requirements SSC HSC percentage` `[E: U2]` — Intent: Informational
  - `UKVI IELTS Bangladesh` `[E: U2, U11]` — Intent: Informational
  - `UK university scholarships for Bangladeshi students` `[E: U1]` — Intent: Informational
  - `UK Graduate Route 18 months` `[E: U6]` — Intent: Informational
- **Long-tail Keywords:**
  - `UK student visa processing time from Bangladesh` `[E: U3]` — Intent: Informational
  - `CAS letter UK student visa` `[E: U5]` — Intent: Informational
  - `UK TB test Bangladesh student visa` `[E: U5]` — Intent: Informational
  - `UK student visa bank statement financial requirement` `[E: U9]` — Intent: Informational
  - `UK visa refusal rate Bangladesh BCA` `[E: U4]` — Intent: Informational
  - `UK foundation course for Bangladeshi students` `[E: U2, U10]` — Intent: Informational / Commercial Investigation
  - `UK study gap acceptance Bangladesh` `[E: U2]` — Intent: Informational
  - `Cost of living UK international students London` `[E: U13]` — Intent: Informational
  - `Chevening scholarship Bangladesh` `[E: U1, U3]` — Intent: Informational
  - `Apply for UK Graduate visa before 31 December 2026` `[E: U14]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating UK degrees, entry pathways, fees, and Graduate Route rules)
  - **Secondary & Long-tail:** Informational (SSC/HSC thresholds, foundation routes, UKVI IELTS, CAS, TB test, bank funds, BCA compliance risk, scholarships, and dated Graduate Route changes).
- **Suggested SEO Title:** `Study in UK from Bangladesh: Tuition, Requirements, Visa & Graduate Route`
- **Suggested Meta Description:** `Explore how to study in the UK from Bangladesh. Compare tuition fees, SSC/HSC entry criteria, foundation routes, UKVI IELTS, CAS, scholarships, and Graduate Route updates.`
- **Notes, Exclusions & Limitations:**
  - **Cannibalization avoidance:** `UK student visa for Bangladeshi students` `[E: U5, U13]` is intentionally omitted here because it is the **Primary Keyword** of Blog 4 (`A Practical Guide to UK Student Visa Preparation`). Keep high-level visa requirements on this page and link to Blog 4 for full visa preparation steps.
  - **Time-sensitive content:** `destinations.json` currently references the 2-year Graduate Route in `shortDescription`/`postStudyOverview`, while `SEO_KEYWORD_RESEARCH_DESTINATIONS.md` confirms the Graduate Route reduces to **18 months** for applications from **1 January 2027** (apply by 31 December 2026 for 2 years; PhD stays at 3 years). Update page copy and verify all visa/maintenance figures against `gov.uk`.
- **Overlap Notes (Final Audit):** No exact collision (Blog 4's primary `UK student visa for Bangladeshi students` is not used here). Near-exact variants of Blog 4 rows: `UK student visa requirements from Bangladesh` (`B-1`), `UK student visa processing time from Bangladesh` (`B-2`), `UK TB test Bangladesh student visa` (`B-3`). Semantic overlap: `CAS letter UK student visa` (`B-4`), `UK student visa bank statement financial requirement` (`B-5`), `UK visa refusal rate Bangladesh BCA` (`B-6`), and the Graduate Route keywords (`B-7`). Blog 4 owns detailed visa guidance; this page gives only high-level visa and admission information (short sections or FAQ answers, no deep-dive headings) and links to Blog 4. Static: only `S-3` (`UK admission requirements SSC HSC percentage`).

---

## 8. Finland

- **Destination Name:** Finland
- **Target URL:** `/destination/finland` *(Existing slug: `finland`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Finland from Bangladesh` `[E: FI1, FI2]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Finland residence permit for students from Bangladesh` `[E: FI1, FI2]` — Intent: Informational
  - `Finland tuition fees for international students` `[E: FI3, FI6]` — Intent: Commercial Investigation
  - `Cost of living in Finland for international students` `[E: FI3]` — Intent: Informational
  - `Finland scholarships for Bangladeshi students` `[E: FI1, FI3]` — Intent: Informational
  - `Finland university tuition waiver scholarship` `[E: FI3, FI6, FI9]` — Intent: Informational
  - `Part-time work Finland student residence permit` `[E: FI1]` — Intent: Informational
- **Long-tail Keywords:**
  - `Finland student visa from Bangladesh` `[E: FI1]` — Intent: Informational
  - `Finland student residence permit fee` `[E: FI1, FI5]` — Intent: Informational
  - `Enter Finland student permit application` `[E: FI5]` — Intent: Informational
  - `Finland proof of funds student residence permit` `[E: FI8]` — Intent: Informational
  - `Finland health insurance requirement student` `[E: FI2]` — Intent: Informational
  - `Studyinfo.fi application guide international students` `[E: FI5, FI6]` — Intent: Navigational
  - `Finland bachelor's application deadline January` `[E: FI6]` — Intent: Informational
  - `Finland one study right rule 2026` `[E: FI8]` — Intent: Informational
  - `Finland university of applied sciences vs university` `[E: FI8]` — Intent: Informational / Commercial Investigation
  - `Is Finland free for Bangladeshi students` `[E: FI3, FI11]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Finland's degree options, tuition waivers, and residence permit path)
  - **Secondary & Long-tail:** Informational (Studyinfo.fi & Enter Finland processes, UAS vs. university comparison, tuition-free myth clarification, waivers, proof of funds), with Navigational intent (`Studyinfo.fi application guide international students`).
- **Suggested SEO Title:** `Study in Finland from Bangladesh: Tuition, Waivers & Residence Permit`
- **Suggested Meta Description:** `Guide to study in Finland from Bangladesh. Check non-EU tuition fees, university waiver scholarships, Studyinfo.fi deadlines, living costs, and Enter Finland permit rules.`
- **Notes, Exclusions & Limitations:**
  - `Is Finland free for Bangladeshi students` must be used strictly to **correct the outdated myth** — non-EU/EEA students pay tuition on English-taught programmes unless awarded a university waiver or statutory exemption.
  - Conflicting permit fee figures (EUR 350–450) and embassy submission steps (`Where to apply for Finland student permit from Bangladesh` — single personal blog `FI4`) were excluded from primary targets; verify current Migri rules before publishing amounts or submission locations.
- **Overlap Notes (Final Audit):** No exact collision. Semantic overlap with Blog 6 tuition, cost, part-time, and proof-of-funds rows (`B-15` to `B-20`) and Blog 3 deadlines (`B-21`). Static: `Is Finland free for Bangladeshi students` vs. `/destination` conditional `tuition-free countries for Bangladeshi students` (`S-5`); this page covers only the Finland-specific myth correction.

---

## 9. Malta

- **Destination Name:** Malta
- **Target URL:** `/destination/malta` *(Existing slug: `malta`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Malta from Bangladesh` `[E: MA1, MA2, MA3]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Malta student visa for Bangladeshi students` `[E: MA1]` — Intent: Informational
  - `Malta student visa requirements from Bangladesh` `[E: MA1, MA3]` — Intent: Informational
  - `Cost of studying in Malta from Bangladesh` `[E: MA1]` — Intent: Commercial Investigation
  - `Malta tuition fees international students` `[E: MA5]` — Intent: Commercial Investigation
  - `Malta IELTS requirement for Bangladeshi students` `[E: MA1]` — Intent: Informational
  - `Malta scholarships for Bangladeshi students` `[E: MA2, MA3]` — Intent: Informational
- **Long-tail Keywords:**
  - `Malta Type D study visa` `[E: MA1, MA5]` — Intent: Informational
  - `Malta visa VFS Dhaka appointment` `[E: MA2, MA4]` — Intent: Navigational
  - `Malta student visa bank statement requirement` `[E: MA1, MA2]` — Intent: Informational
  - `Malta student visa documents accommodation insurance medical` `[E: MA3]` — Intent: Informational
  - `Malta e-Residence permit` `[E: MA5]` — Intent: Informational
  - `Malta university admission requirements HSC GPA` `[E: MA2]` — Intent: Informational
  - `Malta intakes autumn spring Bangladesh` `[E: MA1]` — Intent: Informational
  - `Is Malta a Schengen country study EU degree` `[E: MA3]` — Intent: Informational
  - `Hotel management tourism study Malta` `[E: MA3]` — Intent: Informational / Commercial Investigation
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Malta as an English-speaking EU/Schengen destination)
  - **Secondary & Long-tail:** Informational (Type D visa checklist, HSC GPA & IELTS criteria, EU/Schengen degree options, autumn/spring intakes, tuition/bank statement proof), plus Navigational (`Malta visa VFS Dhaka appointment`).
- **Suggested SEO Title:** `Study in Malta from Bangladesh: Tuition, Type D Visa & Requirements`
- **Suggested Meta Description:** `Explore how to study in Malta from Bangladesh. Review tuition fees, HSC GPA and IELTS criteria, VFS Dhaka Type D visa steps, autumn/spring intakes, and scholarship options.`
- **Notes, Exclusions & Limitations:**
  - **Research limitation:** Malta's evidence relies heavily on a single consultancy (`AIMS`: `MA1–MA3`), and financial-proof thresholds conflict across sources (`MA1` vs `MA2`). Verify bank-statement amounts and visa fees (`Malta student visa fee increase 2027`) with Identità / VFS before publishing figures.
  - **Exclusions:** `University of Malta international students fees admission` and `MCAST ITS Malta international students` were excluded as institution-specific queries. Unsourced `[S]` work/PR terms (`Part-time job in Malta for international students`, `Work in Malta after study Bangladeshi`, `Malta permanent residency for international students`) were omitted — note that `destinations.json` states Malta offers a non-renewable 9-month post-study permit, not automatic PR.
- **Overlap Notes (Final Audit):** No exact collision. Semantic overlap with Blog 6 cost and proof-of-funds rows (`B-16`, `B-20`). Static: `Malta university admission requirements HSC GPA` vs. `/university` (`S-3`) and HSC-leaver terms (`S-6`); `Malta visa VFS Dhaka appointment` is navigational to a third-party centre, not Contact intent (`S-7`).

---

## 10. Latvia

- **Destination Name:** Latvia
- **Target URL:** `/destination/latvia` *(Existing slug: `latvia`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Latvia from Bangladesh` `[E: LV8, LV9, LV10]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Latvia student visa from Bangladesh` `[E: LV1, LV9]` — Intent: Informational
  - `Latvia residence permit for study Bangladeshi nationals` `[E: LV1, LV2]` — Intent: Informational
  - `Cost of studying in Latvia for Bangladeshi students` `[E: LV5, LV8, LV9]` — Intent: Commercial Investigation
  - `Latvia tuition fees for international students` `[E: LV5, LV8]` — Intent: Commercial Investigation
  - `Latvia university admission requirements for Bangladeshi students` `[E: LV8, LV9]` — Intent: Informational
  - `Latvia scholarships for Bangladeshi students` `[E: LV8]` — Intent: Informational
- **Long-tail Keywords:**
  - `Embassy of Latvia New Delhi Bangladeshi students` `[E: LV1]` — Intent: Navigational
  - `Latvia D visa VFS Global student checklist` `[E: LV3, LV4]` — Intent: Informational
  - `Hello Verify Latvia visa appointment` `[E: LV3]` — Intent: Navigational
  - `Latvia student visa additional examination Bangladesh` `[E: LV1]` — Intent: Informational
  - `OCMA Latvia residence permit after arrival` `[E: LV2, LV6]` — Intent: Informational
  - `Cost of living in Riga for international students` `[E: LV5, LV9]` — Intent: Informational
  - `Latvian State scholarship for international students` `[E: LV5, LV12]` — Intent: Informational
  - `Latvia IELTS requirement for international students` `[E: LV8, LV14]` — Intent: Informational
  - `Latvia September and February intake` `[E: LV8, LV15]` — Intent: Informational
  - `Part-time job in Latvia for international students` `[E: LV6, LV7]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Latvia as a low-cost EU study destination from Bangladesh)
  - **Secondary & Long-tail:** Informational (residence-permit-first route, D visa checklist, additional-examination rule, tuition and Riga living costs, State scholarship, IELTS thresholds, September/February intakes, student work limits), plus Navigational (`Embassy of Latvia New Delhi Bangladeshi students`, `Hello Verify Latvia visa appointment`).
- **Suggested SEO Title:** `Study in Latvia from Bangladesh: Residence Permit, D Visa & Costs`
- **Suggested Meta Description:** `Learn how to study in Latvia from Bangladesh. Understand the residence permit and D visa route via New Delhi, tuition fees, Riga living costs, scholarships, and intakes.`
- **Notes, Exclusions & Limitations:**
  - **Research limitation:** Latvia's Bangladesh-specific evidence is thin and comes mostly from two or three consultancy pages (`LV8`, `LV9`, `LV10`). The VFS checklist (`LV4`) is the Sri Lanka version, and the Embassy site was being migrated during research, so re-verify the Bangladeshi-nationals visa page (`LV1`) before publishing.
  - **Page angle:** Lead the visa section with the distinctive route: Bangladeshi students apply for the residence permit first (in person, via the Embassy in New Delhi), then the D visa, and Bangladesh is on Latvia's additional-examination list.
  - **Excluded (conflicting or unstable figures):** `Latvia student visa fee for Bangladeshi students` (sources show EUR 60 and EUR 90) and `Latvia post-study residence permit job search` (4 vs. 9 months depending on source). Link to VIAA / OCMA instead of hard-coding numbers; student work hours also differ by level across sources.
  - **Excluded (institution- or programme-specific):** `RTU scholarship application deadline international students`, `Liepāja University for Bangladeshi students`, and `Riga Stradiņš University medicine for international students` (no Bangladesh-specific MBBS evidence found).
  - **Excluded (overlap risk or redundant):** `Best universities in Latvia for international students` (overlaps `/university` discovery intent) and `Latvia health insurance requirement student visa` (covered inside the D visa checklist section).
  - Unverified `[S]` terms (`Latvia student visa processing time from Bangladesh`, `Latvia student visa refused Bangladeshi students`, `Study in Latvia without IELTS`, `Master's in Latvia for Bangladeshi students`, `Bachelor's in Latvia after HSC`, `Latvia education consultant Dhaka`) were omitted until validated.
- **Overlap Notes (Final Audit):** No exact collision. Semantic overlap with Blog 6 cost and part-time rows (`B-16`, `B-19`) and Blog 3 IELTS (`B-22`). Static: `Latvia university admission requirements for Bangladeshi students` contains the full `/university` phrase `university admission requirements for Bangladeshi students` (`S-3`). Embassy and Hello Verify keywords are navigational to third-party services, not Contact intent (`S-7`).

---

## 11. Hungary

- **Destination Name:** Hungary
- **Target URL:** `/destination/hungary` *(Existing slug: `hungary`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Hungary from Bangladesh` `[E: H7, H9]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Hungary student visa from Bangladesh` `[E: H1, H21]` — Intent: Informational
  - `Stipendium Hungaricum scholarship for Bangladeshi students` `[E: H4, H25]` — Intent: Informational
  - `Cost of studying in Hungary from Bangladesh` `[E: H7, H12]` — Intent: Commercial Investigation
  - `Hungary tuition fees for Bangladeshi students` `[E: H3, H19]` — Intent: Commercial Investigation
  - `Cost of living in Hungary for international students` `[E: H14, H16]` — Intent: Informational
  - `Hungary university admission requirements after HSC` `[E: H8]` — Intent: Informational
- **Long-tail Keywords:**
  - `Stipendium Hungaricum Bangladesh` `[E: H4, H6]` — Intent: Navigational
  - `Stipendium Hungaricum application deadline 2027/2028` `[E: H5, H25]` — Intent: Informational
  - `Stipendium Hungaricum eligibility and documents Bangladesh` `[E: H4]` — Intent: Informational
  - `Stipendium Hungaricum nomination Ministry of Education Bangladesh` `[E: H25]` — Intent: Informational
  - `Hungary residence permit for study VFS Global Dhaka` `[E: H1]` — Intent: Navigational
  - `Hungary student visa documents checklist Bangladesh` `[E: H2, H7]` — Intent: Informational
  - `Study in Hungary without IELTS` `[E: H7, H10]` — Intent: Informational
  - `Hungary September intake Bangladeshi students` `[E: H8]` — Intent: Informational
  - `Part-time job in Hungary for international students` `[E: H13, H16]` — Intent: Informational
  - `Hungary job seeking residence permit after graduation` `[E: H15, H16]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Hungary through Stipendium Hungaricum or self-funded study)
  - **Secondary & Long-tail:** Informational (Stipendium Hungaricum eligibility, documents, deadline and nomination steps, VFS Dhaka residence permit checklist, tuition and living costs, MOI/interview alternatives to IELTS, September intake, student work and job-seeking permit), plus Navigational (`Stipendium Hungaricum Bangladesh`, `Hungary residence permit for study VFS Global Dhaka`).
- **Suggested SEO Title:** `Study in Hungary from Bangladesh: Stipendium Hungaricum, Visa & Costs`
- **Suggested Meta Description:** `Plan how to study in Hungary from Bangladesh. Explore Stipendium Hungaricum, VFS Dhaka residence permit steps, tuition fees, living costs, HSC entry rules, and intakes.`
- **Notes, Exclusions & Limitations:**
  - **Page angle:** Stipendium Hungaricum is the headline hook, but be transparent that it needs both an online application and a nomination from Bangladesh's partner authority. Link to the next call's official details instead of hard-coding dates (the 2027/28 call date must be confirmed; the previous cycle closed 15 January 2026). Add a separate self-funded section for applicants who do not win the scholarship.
  - **Visa wording:** Applications are lodged through VFS in Dhaka but decided in New Delhi. One official-partner checklist (`H2`) still names BLS while the Embassy page names VFS, so link to the Embassy page and verify which provider applies.
  - **Excluded (institution- or programme-specific):** `University of Debrecen tuition deposit Bangladeshi students` and `University of Debrecen Bangladeshi students` (institution-specific), and `MBBS in Hungary for Bangladeshi students`, `Hungary medical entrance exam Debrecen Semmelweis Pécs`, and `Hungary foundation year pre-medicine course Bangladeshi students` (medical-programme intent; sub-page candidates). The Debrecen extra-deposit rule for Bangladeshi applicants should still be explained in the tuition section as a Bangladesh-specific surprise, and Hungarian medical degree recognition for Bangladeshi graduates must be verified separately.
  - **Excluded (redundant, conflicting, or low-authority):** `Stipendium Hungaricum IELTS requirement` (single low-authority source `H26`; covered by the `Study in Hungary without IELTS` section), `Hungary student visa processing time Bangladesh` (single low-authority source `H21`), `Hungary student visa bank statement requirement` (covered inside the checklist section), `Hungary student dormitory cost` (covered inside the living-cost section), and `Best universities in Hungary for Bangladeshi students` (overlaps `/university` discovery intent). Living-cost figures (EUR 500–600 vs. EUR 700–900) and work-hour figures differ between sources, so link to official pages.
  - Unverified `[S]` terms (`Hungary student visa refused Bangladeshi students`, `Master's in Hungary for Bangladeshi students`, `Hungary education consultant Dhaka`) were omitted until validated. `Without IELTS` must stay carefully worded, as MOI or interview routes depend on the university.
- **Overlap Notes (Final Audit):** No exact collision. Semantic overlap with Blog 6 cost, post-study, and part-time rows (`B-16`, `B-18`, `B-19`). Static: `Hungary student visa documents checklist Bangladesh` contains the reserved blog topic `student visa documents checklist Bangladesh` (`S-4a`); `Hungary university admission requirements after HSC` vs. `/university` (`S-3`, `S-6`); the VFS Dhaka keyword is navigational, not Contact intent (`S-7`).

---

## 12. Greece

- **Destination Name:** Greece
- **Target URL:** `/destination/greece` *(Existing slug: `greece`; route pattern in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Greece from Bangladesh` `[E: G11, G26]` — Intent: Informational / Commercial Investigation
- **Secondary Keywords:**
  - `Greece student visa from Bangladesh` `[E: G2, G12]` — Intent: Informational
  - `Cost of studying in Greece for Bangladeshi students` `[E: G11, G19]` — Intent: Commercial Investigation
  - `Greece tuition fees for non-EU students` `[E: G6, G16, G25]` — Intent: Commercial Investigation
  - `English-taught programmes in Greece` `[E: G6, G11]` — Intent: Informational / Commercial Investigation
  - `Greece scholarships for Bangladeshi students` `[E: G11, G12]` — Intent: Informational
  - `Greece post-study stay to find a job` `[E: G8, G9, G20]` — Intent: Informational
- **Long-tail Keywords:**
  - `Greece national D visa for study Bangladesh` `[E: G2, G4, G5]` — Intent: Informational
  - `GVCW Greece visa application centre Dhaka` `[E: G1, G3]` — Intent: Navigational
  - `Greek Embassy New Delhi Bangladeshi students visa` `[E: G3, G23]` — Intent: Navigational
  - `Greece student visa documents checklist Bangladesh` `[E: G2, G4, G12]` — Intent: Informational
  - `Greece student visa processing time Bangladesh` `[E: G1, G19]` — Intent: Informational
  - `Police clearance certificate attestation Greece Bangladesh` `[E: G2, G27]` — Intent: Informational
  - `Study in Greece without IELTS` `[E: G12, G13]` — Intent: Informational
  - `Do I need Greek to study in Greece` `[E: G25]` — Intent: Informational
  - `Master's in Greece for Bangladeshi students` `[E: G12, G17]` — Intent: Informational / Commercial Investigation
  - `Part-time job in Greece for international students` `[E: G9, G10]` — Intent: Informational
- **Search Intent:**
  - **Primary:** Informational / Commercial Investigation (evaluating Greece's English-taught options, costs, and post-study permit)
  - **Secondary & Long-tail:** Informational (national D visa checklist, police clearance attestation, tuition and living costs, language-of-instruction reality, master's-level English programmes, IELTS/MOI options, 20-hour work rule, post-study job-search permit), plus Navigational (`GVCW Greece visa application centre Dhaka`, `Greek Embassy New Delhi Bangladeshi students visa`).
- **Suggested SEO Title:** `Study in Greece from Bangladesh: D Visa, English Programmes & Costs`
- **Suggested Meta Description:** `Explore how to study in Greece from Bangladesh. Review the GVCW Dhaka D visa process, English-taught programmes, tuition and living costs, scholarships, and post-study stay.`
- **Notes, Exclusions & Limitations:**
  - **Research limitation:** Greece has the thinnest Bangladesh-specific evidence of the three new destinations (mostly one consultancy page, one scholarship page, and a few promotional posts). Treat several secondary terms as hypotheses to validate.
  - **Page angle:** Be upfront about language reality: most bachelor's degrees at public universities are taught in Greek, English-taught options are mainly postgraduate, and private colleges charge more. Explain that the D visa is lodged at the GVCW centre in Dhaka and assessed by the Embassy in New Delhi, with Bangladeshi documents attested through the Embassy.
  - **Time-sensitive content:** Work and post-study rules changed under Law 5275/2026 (20 hours a week; one-year job-search permit), but older pages still say 15 hours or "return home" (the EU portal line `G7` looks outdated). Link to the Greek ministry or EU portal and re-check before publishing. Do not copy consultancy promises such as "study gap accepted" or low-mark entry, which could not be verified.
  - **Excluded (reserved for Contact page):** `Greece study consultancy Dhaka` `[E: G11]` is a local lead term and stays with `/contact`; use only as a CTA tied to verified offices.
  - **Excluded (institution-specific):** `International Hellenic University English-taught programmes`, and the named schemes `Greek State Scholarships Foundation IKY scholarship` and `Erasmus Mundus Greece Bangladeshi students` (cover them inside the scholarship section rather than as separate targets).
  - **Excluded (redundant or low-authority):** `Greece student visa bank statement financial proof` and `Greece student residence permit after arrival` (covered inside the visa checklist section), `Greece IELTS requirement for international students` (single low-authority source `G28`), `Cost of living in Greece for international students` (covered inside the cost section), `Public universities in Greece for international students`, `Private universities and colleges in Greece fees`, and `Greece September intake for Bangladeshi students` (single promotional source `G13`).
  - Unverified `[S]` terms (`Greece student visa refused Bangladeshi students`, `Bachelor's in Greece after HSC`) were omitted until validated.
- **Overlap Notes (Final Audit):** No exact collision. Closest Blog 6 overlap is `English-taught programmes in Greece` vs. `English-taught programmes in Europe for international students` (`B-17`); also `B-16`, `B-18`, `B-19`. Static: `Greece student visa documents checklist Bangladesh` contains a reserved blog topic (`S-4a`); `Police clearance certificate attestation Greece Bangladesh` vs. `document attestation for study abroad Bangladesh` (`S-4i`); `English-taught programmes in Greece` vs. `/destination` and `/university` English-taught rows (`S-5`, `S-6`); GVCW and Embassy keywords are navigational (`S-7`).

---

## Keyword Cannibalization Check

### 1. Cross-Destination Overlap Check (Across the 12 Destination Pages)
- **Zero Primary Keyword Collisions:** All 12 destination pages target distinct country-qualified primary keywords (`study in [Country] from Bangladesh`).
- **Recurring Topic Intents (Safe by Country Qualification):** Parallel intents such as student visas, tuition fees, living costs, IELTS / without IELTS, intakes, scholarships, and part-time work appear across multiple pages, but every mapped keyword includes its **specific country name or country-unique mechanism** (for example `EMGS` / `VAL` for Malaysia, `Visado de estudios` / `BLS` for Spain, `Campus France` / `VFS` for France, `Stamp 2` / `Stamp 1G` for Ireland, `GKS` / `D-2` for South Korea, `PAL` / `PGWP` for Canada, `CAS` / `UKVI IELTS` for UK, `Enter Finland` / `Studyinfo.fi` for Finland, `Type D` / `e-Residence permit` for Malta, `Hello Verify` / `OCMA` / `Embassy of Latvia New Delhi` for Latvia, `Stipendium Hungaricum` / `VFS Global Dhaka` residence permit for Hungary, `GVCW` / national D visa / `Law 5275/2026` for Greece).
- **Cross-Country Comparison Keyword (`Malaysia vs UK cost for Bangladeshi students`):** Intentionally excluded from the Malaysia destination page so it does not compete with the **Destination** overview page (`Malaysia vs UK for Bangladeshi students`) or **Blog 5** (`Malaysia vs UK for international students`).

### 2. Destination Detail Pages vs. Static Pages (`SEO_KEYWORD_MAPPING_STATIC_PAGES.md`)
- **Static Destination Overview (`/destination`):** Owns country-neutral comparison terms (`best countries to study abroad for Bangladeshi students`, `country wise study abroad cost for Bangladeshi students`, `study abroad countries comparison cost visa work`). None of the 12 country-specific primary or secondary terms appear on `/destination`.
- **Static Contact Page (`/contact`):** Country-specific consultancy lead terms (`Malaysia education consultant Dhaka`, `Spain study abroad consultants Dhaka`, `France study consultancy Dhaka`, `Ireland study consultants Dhaka`, `UK study consultants Dhaka`, etc.) were withheld from the primary/secondary mappings above. If added later as CTAs, keep them strictly tied to verified offices/countries so they do not compete with `/contact`'s local intent (`study abroad consultancy near me`, `study abroad consultants in Dhaka`). The same applies to the new destinations: `Latvia education consultant Dhaka` `[S]`, `Hungary education consultant Dhaka` `[S]`, and `Greece study consultancy Dhaka` `[E: G11]` were withheld.
- **Static University Page (`/university`):** Owns country-neutral university/subject discovery (`universities abroad for Bangladeshi students`, `engineering universities abroad for Bangladeshi students`). For the same reason `Best universities in Latvia for international students` and `Best universities in Hungary for Bangladeshi students` were not mapped to destination pages 10–11.

### 3. Destination Detail Pages vs. Blog Detail Pages (`SEO_KEYWORD_MAPPING_BLOGS.md`)
- **UK Destination Page (`/destination/uk`) vs. Blog 4 (`A Practical Guide to UK Student Visa Preparation`):**
  - Blog 4's primary keyword is `UK student visa for Bangladeshi students`. That exact phrase was **excluded** from the UK destination page mapping (`uk`) to avoid cannibalization; the UK destination page targets `study in UK from Bangladesh` and `UK student visa requirements from Bangladesh` at an overview level and should internally link to Blog 4 for detailed visa preparation.
- **Malaysia Destination Page (`/destination/malaysia`) vs. Blog 5 (`Why Study in Malaysia? A Guide for International Students`):**
  - Blog 5 owns `why study in Malaysia` (reasons, benefits, multicultural lifestyle, branch-campus appeal). The Malaysia destination page owns `study in Malaysia from Bangladesh`, `Cost of studying in Malaysia from Bangladesh`, `Malaysia student visa for Bangladesh`, and `Malaysia university admission requirements for Bangladeshi students`.
- **France / Ireland / Spain Destination Pages vs. Blog 6 (`Comparing Affordable Study Destinations in Europe`):**
  - Blog 6 owns Europe-wide budget comparison (`affordable study destinations in Europe`, `Germany vs France vs Ireland for international students`) and deliberately excludes single-country head terms and city-specific living-cost queries (`Cost of living in France for international students`, `Cost of living in Dublin for students`), leaving them to the France and Ireland destination pages.
- **Latvia / Hungary / Greece Destination Pages vs. Blog 6 (`Comparing Affordable Study Destinations in Europe`):**
  - Latvia, Hungary, and Greece are plausible candidates for Europe-wide budget comparisons. Destination pages 10–12 therefore use only single-country, country-qualified cost terms (`Cost of studying in Latvia for Bangladeshi students`, `Cost of studying in Hungary from Bangladesh`, `Cost of studying in Greece for Bangladeshi students`, plus `Cost of living in Riga for international students` and `Cost of living in Hungary for international students`) and contain no Europe-wide or multi-country comparison phrases, leaving those to Blog 6.
- **Stipendium Hungaricum (Hungary):** Hungary's `Stipendium Hungaricum` terms are mapped only to `/destination/hungary`. If a dedicated scholarship blog is created later, it should target a different angle (for example, a how-to-apply walkthrough) and not re-use `Stipendium Hungaricum scholarship for Bangladeshi students` or `Stipendium Hungaricum Bangladesh`.
- **Verification note:** `SEO_KEYWORD_MAPPING_BLOGS.md` and `SEO_KEYWORD_MAPPING_STATIC_PAGES.md` were compared directly against all 202 destination keywords in the Final Overlap Audit below; no exact collisions were found with mapped Blog or Static Page keywords.

### 4. Destination Detail Pages vs. University Detail Pages (`/university-details/{slug}`)
- University-specific keywords from the research (`Trinity College Dublin Bangladesh`, `UCD Trinity UCC IELTS 6.5 requirement`, `University of Malta international students fees admission`, `MCAST ITS Malta international students`, `RTU scholarship application deadline international students`, `Liepāja University for Bangladeshi students`, `University of Debrecen tuition deposit Bangladeshi students`, `University of Debrecen Bangladeshi students`, `International Hellenic University English-taught programmes`) and single-programme keywords (`Bachelor in Law Malaysia for international students`, `Riga Stradiņš University medicine for international students`, `MBBS in Hungary for Bangladeshi students`, `Hungary medical entrance exam Debrecen Semmelweis Pécs`, `Hungary foundation year pre-medicine course Bangladeshi students`) were **excluded** from destination-page mappings so they can be assigned cleanly to future university or programme detail pages.

---

## Final Overlap Audit: Blogs and Static Pages

**Audit date:** 10 December 2026
**Compared against:** `SEO_KEYWORD_MAPPING_BLOGS.md` (180 keywords: Primary, Secondary, Conditional, and Excluded rows for Blogs 1-6, plus its notes) and `SEO_KEYWORD_MAPPING_STATIC_PAGES.md` (8 static pages, including Excluded, Conditional, and Unused keyword lists).
**Rule applied:** no destination keyword was removed, rewritten, replaced, reassigned, or moved between categories. Overlaps are resolved only through page ownership and content differentiation (below).

### Method and Terminology

- **Exact:** the same keyword string (case-insensitive, punctuation-insensitive) appears in the other file.
- **Near-exact:** the same words with only a minor wording change (for example `from` added or word order changed, or `Bangladeshi` vs. `international`).
- **Semantic:** different wording, but the same or very close search intent and likely to compete for the same query space. These are judgement calls based on keyword wording and the page scopes described in the two files. They are **not validated against live SERPs, Search Console, or Keyword Planner data**, which were not available.
- **Risk levels:** High (same intent, likely to compete if both pages target it), Medium (partial intent overlap), Low (country-qualified vs. generic, or conditional on a future page).
- **Owner:** the page that should own the primary search intent. The other page keeps the topic at summary level and links to the owner.

### Summary of Results

| Check | Result |
|---|---|
| Exact keyword collisions with mapped Blog keywords (Primary, Secondary, Conditional) | **None** |
| Exact matches with Blog "Excluded" tables | **None** (3 destination keywords are quoted in Blog 6's notes as reserved for destination pages; this is by design, see `B-15`) |
| Near-exact variants of Blog keywords | **4**: UK `B-1`, `B-2`, `B-3`; Malaysia `B-12` |
| Exact matches with Static Page keywords | **5**, all explicitly reserved to destination detail pages by the static mapping (see `S-1`); no collision |
| Highest-risk semantic overlaps | UK page vs. Blog 4 (`B-1` to `B-6`); Spain page vs. the reserved Spanish-visa blog topic (`S-4b`); France page vs. the reserved Campus France blog topic (`S-4c`) |
| Pages with no overlap found | Blog 1, Home, About Us, Recruiter, Become a Partner, Blogs index (see `B-23`, `S-8`) |

### Blog Overlap Audit

| ID | Destination keyword(s) | Blog page and keyword(s) | Overlap type | Risk | Owner | How to differentiate |
|---|---|---|---|---|---|---|
| B-1 | UK (Secondary): `UK student visa requirements from Bangladesh` | Blog 4 (Secondary #2): `UK student visa requirements Bangladesh` | Near-exact (only `from` differs) | High | Blog 4 | UK page gives a short, high-level summary of whether a visa is needed and the main requirement categories, then links to Blog 4. No document-by-document or step-by-step section. |
| B-2 | UK (Long-tail): `UK student visa processing time from Bangladesh` | Blog 4 (Conditional #24): `UK student visa processing time Bangladesh` | Near-exact | High if Blog 4 activates the row | Blog 4 | UK page answers in one FAQ line and links to GOV.UK and Blog 4; no timeline breakdown. |
| B-3 | UK (Long-tail): `UK TB test Bangladesh student visa` | Blog 4 (Conditional #13): `UK student visa TB test Bangladesh` | Near-exact (word order) | High if Blog 4 activates the row | Blog 4 | One-line mention on the UK page with link. Neither page should add clinic listings (Blog 4 excluded `TB test clinic in Dhaka for UK visa`). |
| B-4 | UK (Long-tail): `CAS letter UK student visa` | Blog 4: `CAS for UK student visa` (#15), `what is a CAS letter` (#16), `CAS deadline for Bangladeshi students` (Conditional #17) | Semantic (same intent) | High | Blog 4 | UK page explains CAS in one or two sentences within the admission flow; Blog 4 owns the full explanation and deadlines. |
| B-5 | UK (Long-tail): `UK student visa bank statement financial requirement` | Blog 4: `UK student visa financial requirements Bangladesh` (#9), `UK student visa maintenance funds` (#11), `UK student visa financial document mistakes` (#12), `UK student visa bank statement 28 days` (Conditional #10) | Semantic | High | Blog 4 | UK page states that proof of funds is required and links to GOV.UK and Blog 4; rules, holding periods, and common mistakes stay in Blog 4. Cost context (tuition, living cost) stays on the UK page. |
| B-6 | UK (Long-tail): `UK visa refusal rate Bangladesh BCA` | Blog 4 (Conditional): `UK student visa refusal Bangladesh` (#20), `UK student visa refusal reasons` (#21), `UK Basic Compliance Assessment student visa` (#27), `UK BCA changes Bangladeshi students` (#28). Blog 4 **excluded** `UK student visa refusal rate` and `UK student visa refusal rate Bangladesh`. | Semantic (partial) | Medium | UK page for refusal-rate and university-compliance context (Blog 4 excluded it); Blog 4 for refusal reasons and BCA preparation if activated | UK page gives neutral context on compliance risk when choosing institutions and cites official data. Blog 4 covers what applicants can do to prepare. |
| B-7 | UK: `UK Graduate Route 18 months`, `Apply for UK Graduate visa before 31 December 2026` | Blog 4 scope ("Graduate Route awareness") and Conditional #8 `UK student visa 2027 intake Bangladesh` (note mentions Graduate Route changes). No matching keyword. | Semantic | Medium-Low | UK page | UK page owns post-study detail. Blog 4 mentions the Graduate Route in one short paragraph and links to the UK page. |
| B-8 | UK: `UKVI IELTS Bangladesh`, `UK admission requirements SSC HSC percentage` | Blog 4 scope ("English requirements", no keyword); Blog 3 (#23): `IELTS score for university application abroad` | Semantic | Low | UK page | UK page covers UK entry criteria; Blog 4 covers English evidence only as part of visa preparation; Blog 3 stays generic. |
| B-9 | UK (Primary): `study in UK from Bangladesh` | Blog 4 (Primary): `UK student visa for Bangladeshi students` | Related wording only | Low | UK page (destination evaluation); Blog 4 (visa preparation) | Different intent. Keep UK H1 and intro on the destination overview and do not use Blog 4's primary phrase as a heading. |
| B-10 | Malaysia (Long-tail): `Private universities and branch campuses in Malaysia` | Blog 5: no identical keyword. Blog 5's scope covers branch campuses (Monash, Nottingham, Heriot-Watt per its notes); related rows `Malaysia vs UK for international students` (#12), `globally recognised degrees in Malaysia` (#24), Primary `why study in Malaysia` (#1). Blog 5 excluded `credit transfer programmes Malaysia universities`. | No exact keyword; semantic | Medium | Malaysia page for the practical, decision-stage comparison; Blog 5 for the appeal, benefits, and recognition narrative | Malaysia page: types of institution (public, private, branch campus) and what changes for fees, entry requirements, and EMGS/VAL steps. Blog 5: why branch campuses attract international students, recognition considerations, lifestyle. Each page links to the other and avoids repeating the other's headline angle. |
| B-11 | Malaysia (Long-tail): `Public universities in Malaysia for Bangladeshi students` | Blog 5: `popular courses in Malaysia for international students` (#28), `globally recognised degrees in Malaysia` (#24) | Semantic | Low | Malaysia page | Institution-type view (Malaysia page) vs. course and recognition view (Blog 5). |
| B-12 | Malaysia (Secondary): `Malaysia scholarships for Bangladeshi students` | Blog 5 (Conditional #27): `Malaysia scholarships for international students` | Near-exact (audience variant) | Medium | Malaysia page (Blog 5's own note assigns the Bangladeshi variant to it) | Blog 5 keeps the row conditional and, if scholarships are added, covers them briefly and links to the Malaysia page. Malaysia page covers Bangladeshi-student eligibility and sources. |
| B-13 | Malaysia: `Cost of studying in Malaysia from Bangladesh`, `Malaysia tuition fees for Bangladeshi students`, `Cost of living in Malaysia for Bangladeshi students` | Blog 5: `Malaysia affordable study destination` (#11), `benefits of studying in Malaysia for international students` (#5), `advantages of studying in Malaysia` (#6) | Semantic | Low-Medium | Malaysia page for figures | Blog 5 keeps qualitative "lower cost than Western destinations" messaging; the Malaysia page carries the tuition and living-cost breakdowns. |
| B-14 | Malaysia (Primary): `study in Malaysia from Bangladesh` | Blog 5 excluded `study in Malaysia for international students`; Blog 5 (#9) `study in Malaysia guide for international students` | Near-variant of an excluded term (audience differs) | Low-Medium (only if Blog 5 copy drifts) | Malaysia page | Blog 5 must not use a "Study in Malaysia ..." head phrase in its title or H1; the Malaysia page keeps "Study in Malaysia from Bangladesh". |
| B-15 | France (Secondary): `Study in France tuition fees non-EU students`, `Cost of living in France for international students`; Ireland (Long-tail): `Cost of living in Dublin for students` | Blog 6 notes quote these exact phrases as reserved for the France and Ireland destination pages (Excluded table: `France differentiated tuition fees non-EU students`, `living costs in Paris vs regional cities in France`, `living costs in Dublin vs smaller Irish cities`). Related: Blog 6 (Conditional #11) `tuition-free public universities in Europe`. | Exact matches with reserved references (by design) plus semantic neighbours | Low (by design) | France and Ireland pages | Blog 6 stays at comparison-summary level and links to the country pages. Ireland `Ireland tuition fees non-EU students` and Greece `Greece tuition fees for non-EU students` follow the same rule against Blog 6's non-EU tuition note. |
| B-16 | Cost keywords on European pages, for example Spain `Cost of studying in Spain for Bangladeshi students`, Ireland `Cost of studying in Ireland for Bangladeshi students`, Malta `Cost of studying in Malta from Bangladesh`, Latvia `Cost of studying in Latvia for Bangladeshi students`, Hungary `Cost of studying in Hungary from Bangladesh`, Greece `Cost of studying in Greece for Bangladeshi students`, plus the country `Cost of living ...` keywords | Blog 6: `cost of studying in Europe for Bangladeshi students` (#8), `tuition fees vs living costs in Europe` (#9), `monthly living cost in Europe for international students` (#10), `hidden costs of studying in Europe` (#24) | Semantic (same pattern, different scope) | Low-Medium | Country pages for single-country figures; Blog 6 for cross-country comparison | Country pages use only country-specific figures and no Europe-wide comparison phrasing. Blog 6 ranks and compares and links to each country page (Blog 6's own boundary already excludes single-country head terms). |
| B-17 | Spain `English-taught degrees in Spain for Bangladeshi students`; France `Study in France in English`; Greece `English-taught programmes in Greece` | Blog 6: `English-taught programmes in Europe for international students` (#12), `affordable European countries with English-taught degrees` (#14), Conditional #13 | Semantic (Greece is closest) | Low-Medium | Country pages for country scope | Country pages describe that country's English-taught options and limits (for example Greece: English-taught options are mostly postgraduate); Blog 6 compares across countries. |
| B-18 | Post-study keywords: Spain `Spain post-study work visa Bangladesh`, Ireland `Ireland post study work visa`, France `How to find work in France after study`, Hungary `Hungary job seeking residence permit after graduation`, Greece `Greece post-study stay to find a job` | Blog 6: `post-study work options in Europe for international students` (#28), `European countries with post-study job search visa` (Conditional #29). Blog 2 (Conditional #26) `courses with post-study work opportunities` (country-neutral). | Semantic | Low-Medium | Country pages | Country pages own the country's permit rules; Blog 6 gives a side-by-side summary and links; Blog 2 stays country-neutral as its own note requires. |
| B-19 | Part-time work keywords: Latvia, Hungary, Greece `Part-time job in ... for international students`; Finland `Part-time work Finland student residence permit`; Spain `Can I work while studying in Spain student visa`; Ireland `Stamp 2 working hours Ireland 20 40 hours` | Blog 6 (Conditional #27): `part-time work while studying in Europe` | Semantic | Low | Country pages | Blog 6 row is conditional; if activated it should only compare rules and link to country pages. |
| B-20 | Proof-of-funds keywords: Spain `Spain student visa financial requirement bank statement`, Malta `Malta student visa bank statement requirement`, Finland `Finland proof of funds student residence permit` (UK: see `B-5`) | Blog 6 (Conditional): `proof of financial resources student visa Europe` (#26), `blocked account vs bank statement Europe student visa` (#25) | Semantic | Low | Country pages | Same approach as `B-19`. |
| B-21 | Deadline keywords: France `France university application deadlines international students`, Ireland `Ireland university application deadline international students`, Finland `Finland bachelor's application deadline January` | Blog 3 (#17): `university application deadlines abroad` | Semantic (country-qualified vs. generic; France closest) | Low-Medium | Country pages for country-specific windows | Blog 3 stays on deadline tracking and process; country pages give country-specific application windows and link to official portals. |
| B-22 | All `[Country] IELTS requirement ...` and `Study in [Country] without IELTS` keywords | Blog 3 (#23): `IELTS score for university application abroad` | Semantic | Low | Country pages | Country-qualified vs. generic; no change needed beyond keeping Blog 3 generic. |
| B-23 | All other destination keywords (including South Korea and Canada) | Blog 1 (Australia genuine student), Blog 2 (other rows), Blog 3 (other rows), Blog 5 (other rows) | None found | None | n/a | No action. |

### Static Page Overlap Audit

| ID | Destination keyword(s) | Static page and keyword(s) | Overlap type | Risk | Owner | How to differentiate |
|---|---|---|---|---|---|---|
| S-1 | Malaysia `study in Malaysia from Bangladesh`; Spain `study in Spain from Bangladesh` and `Spain student visa from Bangladesh`; France `study in France from Bangladesh` and `Campus France Bangladesh` | Static mapping: Excluded lists (Home, University, Destination, Blogs, Contact) and Audit item 8 reserve these exact terms for destination detail pages | Exact (by design) | None | Destination detail pages | No action. Static pages must not target them. |
| S-2 | Malaysia: `Cost of studying in Malaysia from Bangladesh`, `Malaysia student visa for Bangladesh`, `Malaysia university admission requirements for Bangladeshi students` | Static reserved wording: `cost of studying in Malaysia for Bangladeshi students`, `Malaysia student visa from Bangladesh`, `Malaysia university requirements for Bangladeshi students` | Near-exact wording variants (by design) | Low | Malaysia detail page | The static file reserves slightly different wording from the evidenced wording mapped here; both forms belong to the Malaysia page and the `/destination` overview must use neither. |
| S-3 | `Malaysia university admission requirements for Bangladeshi students` and `Latvia university admission requirements for Bangladeshi students` (each contains the full static phrase); related: Canada `Canada admission requirements for Bangladeshi students GPA`, Malta `Malta university admission requirements HSC GPA`, Hungary `Hungary university admission requirements after HSC`, UK `UK admission requirements SSC HSC percentage` | `/university` (Secondary): `university admission requirements for Bangladeshi students` | Substring (country-qualified) / semantic | Medium (Malaysia, Latvia); Low (others) | `/university` for the country-neutral phrase; destination pages for country-qualified | `/university` gives an entry-criteria overview by study level and links to country pages. Destination pages give country-specific criteria and never use the bare phrase without the country name. |
| S-4a | Hungary `Hungary student visa documents checklist Bangladesh`; Greece `Greece student visa documents checklist Bangladesh` | Static Blogs reserved blog topic: `student visa documents checklist Bangladesh` | Substring (country-qualified) | Medium | Destination pages for the country-qualified phrases | A future blog must stay country-neutral or comparative and link to country pages. |
| S-4b | Spain `Spain student visa requirements for Bangladeshi students` (and `Spain student visa from Bangladesh`) | Static Blogs reserved blog topic: `Spanish student visa requirements for Bangladeshis` | Same intent (near-duplicate) | High if the blog is built as listed | Spain destination page | Re-angle or drop that blog topic (for example a first-person walkthrough of the visa appointment) so it does not reuse the Spain page's keywords. |
| S-4c | France `Campus France Bangladesh`, `Campus France authorization white folder`, `Campus France Bangladesh appointment offer letter` | Static Blogs reserved blog topic: `Campus France application process for Bangladeshi students` | Semantic | Medium-High | France page for the mapped keywords | France page keeps the overview and short procedural sections. A future blog should be an end-to-end walkthrough (timeline, common mistakes) and link back; it should not reuse the France page's phrases. |
| S-4d | Part-time work keywords (Spain, South Korea `Part-time job D-2 visa Korea`, Latvia, Hungary, Greece, Finland, Ireland Stamp 2 hours) | Static Blogs reserved blog topic: `can I work while studying abroad from Bangladesh` | Semantic | Low-Medium | Country pages for country rules | Blog stays country-neutral and comparative. |
| S-4e | Post-study keywords (Spain, Ireland, France, South Korea `Work in South Korea after graduation`, Canada `Canada PR after study Bangladeshi students`, Hungary, Greece, UK Graduate Route) | Static Blogs reserved blog topic: `post-study work options for Bangladeshi graduates` | Semantic | Low-Medium | Country pages for country rules | Same as `S-4d`. |
| S-4f | South Korea `South Korea study cost in BDT`; all `Cost of studying in ...` keywords | Static Blogs reserved blog topics: `study abroad cost in BDT`, `how much does it cost to study abroad from Bangladesh` | Semantic | Low-Medium | Country pages for single-country figures | Blog is multi-country. |
| S-4g | Intake keywords (Malaysia, Ireland, South Korea, Malta, Latvia, Hungary) | Static Blogs reserved blog topic: `study abroad intakes for Bangladeshi students` | Semantic | Low | Country pages | Blog is multi-country. |
| S-4h | Scholarship keywords (`[Country] scholarships for Bangladeshi students`, GKS, Chevening, Eiffel, Stipendium Hungaricum, Latvian State scholarship) | Static Blogs reserved blog topics: `study abroad scholarships for Bangladeshi students`, `fully funded scholarships for Bangladeshi students` | Semantic | Low-Medium | Country pages for named, country-specific schemes | Blog is an umbrella overview and links to each country page. |
| S-4i | Greece `Police clearance certificate attestation Greece Bangladesh` | Static Blogs reserved blog topic: `document attestation for study abroad Bangladesh` | Semantic | Low-Medium | Greece page for Greece-specific attestation steps | Blog covers the general attestation process and links to the Greece page. |
| S-4j | Bank-statement keywords (Spain, Malta, UK) | Static Blogs reserved blog topic: `bank solvency for student visa Bangladesh` | Semantic | Low | Country pages | Blog is country-neutral. |
| S-5 | Country-specific work, post-study, scholarship, cost, intake, and English-taught keywords, plus Finland `Is Finland free for Bangladeshi students` | `/destination` (Secondary): `countries where Bangladeshi students can work while studying`, `post-study work countries for Bangladeshi students`, `countries with scholarships for Bangladeshi students`, `country wise study abroad cost for Bangladeshi students`, `cheapest countries to study abroad for Bangladeshi students`, `study abroad intake countries for Bangladeshi students`, `tuition-free countries for Bangladeshi students` (Conditional), `non-English countries with English-taught programmes` | Semantic (country-neutral vs. country-specific) | Low; Medium for Finland vs. `tuition-free countries ...` and for Spain, France, Greece English-taught keywords vs. `non-English countries with English-taught programmes` | `/destination` for comparisons; destination detail pages for single-country facts | `/destination` compares countries and links out; detail pages stay single-country. Finland's page should cover only the Finland-specific correction of the "tuition-free" myth. |
| S-6 | `Public universities in Malaysia for Bangladeshi students`, `Low tuition universities in France`, `English-taught degrees in Spain for Bangladeshi students`, `Study in France in English`, `English-taught programmes in Greece`, `Master's in Spain for Bangladeshi students`, `Master's in Greece for Bangladeshi students`, `Bachelor's in France after HSC`, `Hungary university admission requirements after HSC`, `Study in [Country] without IELTS` (Malaysia, Spain, Hungary, Greece) | `/university`: `English-taught universities for Bangladeshi students`, `English-taught bachelor's programmes abroad`, `public universities abroad for international students`, `affordable universities abroad for Bangladeshi students`, `postgraduate programmes abroad for Bangladeshi students`, `bachelor's degree abroad for Bangladeshi students`, `universities accepting HSC students`; Home `study abroad after HSC`; unused or conditional: `universities without IELTS for Bangladeshi students`, `IELTS waiver universities for Bangladeshi students`, `countries accepting Bangladeshi students without IELTS`, `low tuition universities abroad` | Semantic (country-neutral vs. country-qualified) | Low-Medium | `/university` and Home for country-neutral intent; destination pages for country-qualified | Destination pages keep the country name in headings and copy and link to `/university` for filtering. If the unused or conditional static keywords are activated later, they must stay country-neutral. |
| S-7 | Keywords containing `Dhaka` or an embassy/visa centre: Spain `Spain visa application centre Dhaka BLS`, France `France long-stay student visa VFS Dhaka`, South Korea `Korean embassy Dhaka visa submission`, Canada `Canada study permit biometrics VFS Dhaka`, Malta `Malta visa VFS Dhaka appointment`, Hungary `Hungary residence permit for study VFS Global Dhaka`, Greece `GVCW Greece visa application centre Dhaka`; Latvia and Greece embassy keywords (New Delhi) | `/contact`: `study abroad consultants in Dhaka`, `study abroad consultancy office address Dhaka`, `education consultancy in Dhaka`, `student visa consultants in Dhaka` (Conditional) | Shared location word only; different intent (third-party visa centres vs. a consultancy office) | Low | Contact for Global Alliance's own offices; destination pages for visa-centre process | Destination copy must not present third-party centres as Global Alliance offices. No destination keyword contains a consultancy phrase; `Greece study consultancy Dhaka` was deliberately not mapped. |
| S-8 | All destination keywords | Home, About Us, Recruiter, Become a Partner, Blogs index (rows 1-5 only) | None found | None | n/a | No action. |

### Limitations of This Audit

- Semantic overlap ratings are judgement calls from keyword wording and the documented page scopes; they have not been checked against live search results or Search Console.
- `src/routes/AppRoutes.jsx` and `src/data/destinations.json` were not provided. The route format `/destination/{slug}` is taken from the task instructions, and "Existing slug" labels rely on this file's earlier note about `destinations.json`.
- The Blog and Static Page mapping files still describe "9 destinations" in places and still reserve some terms (for example `Spanish student visa requirements for Bangladeshis`) that now overlap mapped destination keywords. They were not modified, so those notes should be reviewed when those files are next updated.
- Bangla-language queries were not researched in any of the three files.

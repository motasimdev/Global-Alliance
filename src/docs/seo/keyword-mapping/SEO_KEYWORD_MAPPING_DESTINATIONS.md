# Global Alliance: SEO Keyword Mapping (Destination Detail Pages)

**Authoritative Source:** [SEO_KEYWORD_RESEARCH_DESTINATIONS.md](../keyword-research/SEO_KEYWORD_RESEARCH_DESTINATIONS.md)
**Audience:** Prospective students and parents in Bangladesh
**Language:** English
**Mapping Date:** 10 December 2026

---

## Overview

- **Total destinations mapped:** **9** (all 9 destinations covered in `SEO_KEYWORD_RESEARCH_DESTINATIONS.md`: Malaysia, Spain, France, Ireland, South Korea, Canada, United Kingdom, Finland, and Malta).
- **Total keywords used:** **151** out of 270 researched keywords (**9** Primary, **54** Secondary, **88** Long-tail). The remaining 119 researched keywords were intentionally omitted to avoid keyword stuffing, university-specific targeting, redundant variations, cross-page cannibalization, or unverified claims.
- **How primary, secondary, and long-tail keywords were selected:**
  - **Primary keywords:** Selected the core country-specific Bangladesh head term (`study in [Country] from Bangladesh`) evidenced (`[E]`) in live Bangladesh-facing guides for each destination. All 9 primary keywords are unique.
  - **Secondary keywords:** Selected high-relevance, mostly evidenced (`[E]`) subtopic pillars matching destination-page sections (student visa overview, tuition and living costs, admission/English requirements, scholarships, and post-study options).
  - **Long-tail keywords:** Selected specific procedural, regulatory, and student-concern queries (for example EMGS/VAL, Campus France, Stamp 2/1G, D-2/TOPIK, PAL/PGWP, CAS/TB test, Studyinfo.fi, Type D/VFS Dhaka) that map cleanly to FAQs, checklists, and detailed sections.
- **Research limitations, missing data, and website alignment notes:**
  - **No volume/difficulty metrics:** Search volume, keyword difficulty, and trend data are **`Not available`** for all 270 researched keywords (Google Keyword Planner, Search Console, Ahrefs, Semrush, and Google Autocomplete were unavailable during research). **`[E: id]`** indicates observed wording on live pages, **not** proven search demand; **`[S]`** indicates an unverified suggested variation.
  - **URL structure vs. existing router:** The requested target URL structure is `/destinations/{slug}`. Note that the actual route currently defined in `src/routes/AppRoutes.jsx` is singular (`/destination/:slug`). Implementers should use `/destination/{slug}` unless the route is updated to `/destinations/{slug}` (with redirects).
  - **Dataset coverage gap:** Six mapped destinations already exist in `src/data/destinations.json` (`spain`, `france`, `ireland`, `uk`, `finland`, `malta`). Three researched destinations (`Malaysia`, `South Korea`, `Canada`) do **not** yet exist in `src/data/destinations.json` and are mapped using proposed slugs. Conversely, three destinations present in `src/data/destinations.json` (`hungary`, `latvia`, `greece`) are absent from `SEO_KEYWORD_RESEARCH_DESTINATIONS.md` and cannot be mapped without separate keyword research.
  - **Thin-evidence & time-sensitive destinations:** Spain and Malta have notably thinner Bangladesh-specific evidence (and many `[S]` or single-consultancy phrases). UK Graduate Route rules change on **1 January 2027**, Canada's SDS route closed on **8 November 2024**, and conflicting fee/fund figures across consultancy sources must be verified against official government/immigration pages before publication. Bangla-language queries were not researched.

---

## Summary Table

| # | Destination | Target URL (`/destinations/{slug}`) | Existing Slug Status | Primary Keyword | Secondary | Long-tail | Total Used |
|---|---|---|---|---|---:|---:|---:|
| 1 | Malaysia | `/destinations/malaysia` | Not yet in `destinations.json` | `study in Malaysia from Bangladesh` | 6 | 10 | 17 |
| 2 | Spain | `/destinations/spain` | Existing (`spain`) | `study in Spain from Bangladesh` | 6 | 9 | 16 |
| 3 | France | `/destinations/france` | Existing (`france`) | `study in France from Bangladesh` | 6 | 10 | 17 |
| 4 | Ireland | `/destinations/ireland` | Existing (`ireland`) | `study in Ireland from Bangladesh` | 6 | 10 | 17 |
| 5 | South Korea | `/destinations/south-korea` | Not yet in `destinations.json` | `study in South Korea from Bangladesh` | 6 | 10 | 17 |
| 6 | Canada | `/destinations/canada` | Not yet in `destinations.json` | `study in Canada from Bangladesh` | 6 | 10 | 17 |
| 7 | United Kingdom | `/destinations/uk` | Existing (`uk`) | `study in UK from Bangladesh` | 6 | 10 | 17 |
| 8 | Finland | `/destinations/finland` | Existing (`finland`) | `study in Finland from Bangladesh` | 6 | 10 | 17 |
| 9 | Malta | `/destinations/malta` | Existing (`malta`) | `study in Malta from Bangladesh` | 6 | 9 | 16 |
| **Total** | **9 Destinations** | — | **6 existing / 3 proposed** | **9 Primary Keywords** | **54** | **88** | **151** |

---

## 1. Malaysia

- **Destination Name:** Malaysia
- **Target URL:** `/destinations/malaysia` *(Proposed slug — `malaysia` is not currently in `src/data/destinations.json`; current app route pattern in `AppRoutes.jsx` is `/destination/:slug`)*
- **Primary Keyword:** `study in Malaysia from Bangladesh` `[E: M2, M4, M5]`
- **Secondary Keywords:**
  - `Malaysia student visa for Bangladesh` `[E: M5]`
  - `Cost of studying in Malaysia from Bangladesh` `[E: M4, M10]`
  - `Malaysia tuition fees for Bangladeshi students` `[E: M2, M5]`
  - `Cost of living in Malaysia for Bangladeshi students` `[E: M4]`
  - `Malaysia university admission requirements for Bangladeshi students` `[E: M2]`
  - `Malaysia scholarships for Bangladeshi students` `[E: M2, M5]`
- **Long-tail Keywords:**
  - `Malaysia student visa application steps from Bangladesh` `[E: M3]`
  - `EMGS visa application Bangladesh` `[E: M1, M3]`
  - `Visa Approval Letter (VAL) Malaysia` `[E: M1, M3]`
  - `Malaysia e-Visa for Bangladeshi students` `[E: M1]`
  - `Malaysia student visa processing time Bangladesh` `[E: M3]`
  - `Malaysia IELTS requirement for Bangladeshi students` `[E: M2]`
  - `Study in Malaysia without IELTS` `[E: M2]`
  - `Malaysia intakes and application deadlines` `[E: M5, M7]`
  - `Public universities in Malaysia for Bangladeshi students` `[E: M2]`
  - `Private universities and branch campuses in Malaysia` `[E: M11]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Malaysia as a study destination from Bangladesh)
  - **Secondary & Long-tail:** Predominantly Informational (EMGS/VAL/e-Visa process, costs, IELTS/MOI options, intakes, scholarships), with Commercial comparison intent on public vs. private/branch campuses.
- **Suggested SEO Title:** `Study in Malaysia from Bangladesh: Tuition, EMGS Visa & Intakes | Global Alliance`
- **Suggested Meta Description:** `Explore how to study in Malaysia from Bangladesh. Compare tuition fees, living costs, EMGS and VAL visa steps, IELTS requirements, intakes, and scholarships.`
- **Notes, Exclusions & Limitations:**
  - `Malaysia` does not yet have a page in `src/data/destinations.json`.
  - Excluded `Bachelor in Law Malaysia for international students` (single-programme page intent), `Malaysia vs UK cost for Bangladeshi students` (handled at comparison level on Blog 5 / Destination overview), and `Malaysia education consultant Dhaka` `[S]` (reserved for Contact/local lead blocks only if Dhaka office exists).
  - Verify `Malaysia Graduate Pass Bangladesh eligibility` and visa proof-of-funds rules with EMGS before adding post-study claims (`M1` notes Bangladesh is not currently eligible for the Graduate Pass).

---

## 2. Spain

- **Destination Name:** Spain
- **Target URL:** `/destinations/spain` *(Existing slug: `spain`; actual route in `AppRoutes.jsx`: `/destination/spain`)*
- **Primary Keyword:** `study in Spain from Bangladesh` `[E: SP1, SP4]`
- **Secondary Keywords:**
  - `Spain student visa from Bangladesh` `[E: SP1]`
  - `Spain student visa requirements for Bangladeshi students` `[E: SP7]`
  - `Cost of studying in Spain for Bangladeshi students` `[E: SP4]`
  - `English-taught degrees in Spain for Bangladeshi students` `[E: SP4]`
  - `Spain scholarships for Bangladeshi students` `[E: SP4]`
  - `Spain post-study work visa Bangladesh` `[E: SP1]`
- **Long-tail Keywords:**
  - `Visado de estudios Bangladesh` `[E: SP3]`
  - `Spain visa application centre Dhaka BLS` `[E: SP2, SP3]`
  - `Spain student visa processing time from Bangladesh` `[E: SP2]`
  - `Spain student visa financial requirement bank statement` `[E: SP1]`
  - `Public university tuition fees Spain non-EU students` `[E: SP4]`
  - `Cost of living Madrid Barcelona international students` `[E: SP4]`
  - `Study in Spain without IELTS` `[E: SP4]`
  - `Master's in Spain for Bangladeshi students` `[E: SP4]`
  - `Can I work while studying in Spain student visa` `[E: SP1, SP4]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Spain's tuition, English-taught degrees, and 2-year job-search visa)
  - **Secondary & Long-tail:** Informational (BLS Dhaka `visado de estudios` process, bank statement requirements, public vs. private costs, MOI/IELTS options, work rights).
- **Suggested SEO Title:** `Study in Spain from Bangladesh: Tuition, Visado de Estudios & Work Rights`
- **Suggested Meta Description:** `Complete guide to study in Spain from Bangladesh. Check public tuition fees, living costs, BLS Dhaka student visa steps, English-taught master's, and scholarships.`
- **Notes, Exclusions & Limitations:**
  - **Research limitation:** Spain has the thinnest Bangladesh-specific evidence among the 9 destinations (`SP7` is a low-authority Medium post, and many secondary items in the research file are `[S]` hypotheses).
  - Unverified `[S]` terms (`Study in Spain for free`, `AECID scholarship Spain`, `Bachelor's in Spain after HSC`, `Spain permanent residency for international students`, `Best universities in Spain for international students`, `MBA business school Spain for Bangladeshi students`) were omitted until validated in Keyword Planner and confirmed against official Spanish sources.

---

## 3. France

- **Destination Name:** France
- **Target URL:** `/destinations/france` *(Existing slug: `france`; actual route in `AppRoutes.jsx`: `/destination/france`)*
- **Primary Keyword:** `study in France from Bangladesh` `[E: F2, F3, F4]`
- **Secondary Keywords:**
  - `Campus France Bangladesh` `[E: F1, F7]`
  - `France student visa from Bangladesh` `[E: F5]`
  - `France student visa requirements for Bangladeshi students` `[E: F4]`
  - `Study in France tuition fees non-EU students` `[E: F2]`
  - `Cost of living in France for international students` `[E: F6]`
  - `France scholarships for Bangladeshi students` `[E: F4, F6]`
- **Long-tail Keywords:**
  - `Etudes en France Bangladesh` `[E: F3, F4]`
  - `Campus France authorization white folder` `[E: F3, F4]`
  - `Campus France Bangladesh appointment offer letter` `[E: F7]`
  - `France long-stay student visa VFS Dhaka` `[E: F5]`
  - `Study in France in English` `[E: F2]`
  - `Low tuition universities in France` `[E: F1]`
  - `Eiffel Excellence scholarship` `[E: F9]`
  - `France university application deadlines international students` `[E: F4]`
  - `Bachelor's in France after HSC` `[E: F2]`
  - `How to find work in France after study` `[E: F1]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating France's subsidised public tuition and English-taught degrees)
  - **Secondary & Long-tail:** Navigational (`Campus France Bangladesh`, `France long-stay student visa VFS Dhaka`), Informational (white folder/NOC workflow, non-EU tuition, living costs, Eiffel scholarship, post-study work), and Commercial (`Low tuition universities in France`).
- **Suggested SEO Title:** `Study in France from Bangladesh: Campus France, Tuition & Visa Guide`
- **Suggested Meta Description:** `Plan how to study in France from Bangladesh. Learn the Campus France and VFS Dhaka visa process, public tuition fees, living costs, English programmes, and scholarships.`
- **Notes, Exclusions & Limitations:**
  - Excluded `France study consultancy Dhaka` `[S]` because Campus France Bangladesh provides free counselling (if consultancy support is mentioned, differentiate around shortlisting and dossier preparation).
  - Unverified `[S]` terms (`France post-study work permit APS`, `French or English language requirement for French universities DELF TCF IELTS`, `Business schools in France for Bangladeshi students`, `Engineering schools in France for international students`) were omitted until validated. Link directly to Campus France Bangladesh for live portal deadlines.

---

## 4. Ireland

- **Destination Name:** Ireland
- **Target URL:** `/destinations/ireland` *(Existing slug: `ireland`; actual route in `AppRoutes.jsx`: `/destination/ireland`)*
- **Primary Keyword:** `study in Ireland from Bangladesh` `[E: I1, I2]`
- **Secondary Keywords:**
  - `Ireland student visa for Bangladeshi students` `[E: I1, I5]`
  - `Cost of studying in Ireland for Bangladeshi students` `[E: I2]`
  - `Ireland tuition fees non-EU students` `[E: I2]`
  - `Ireland IELTS requirement for Bangladeshi students` `[E: I6]`
  - `Ireland scholarships for Bangladeshi students` `[E: I8]`
  - `Ireland post study work visa` `[E: I2, I7]`
- **Long-tail Keywords:**
  - `Irish study visa processing time Bangladesh` `[E: I1]`
  - `Ireland student visa document checklist` `[E: I2]`
  - `Ireland ILEP eligible programmes` `[E: I4]`
  - `Ireland university application deadline international students` `[E: I4]`
  - `Ireland intakes September January` `[E: I2]`
  - `Cost of living in Dublin for students` `[E: I2]`
  - `Stamp 2 visa Ireland` `[E: I3, I4, I7]`
  - `Stamp 2 working hours Ireland 20 40 hours` `[E: I4]`
  - `Third Level Graduate Scheme Stamp 1G` `[E: I1, I3]`
  - `Ireland PR for international students Stamp 4` `[E: I3]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Ireland as an English-speaking EU study and career destination)
  - **Secondary & Long-tail:** Informational (visa checklist, ILEP eligibility, IELTS thresholds, Dublin living costs, Stamp 2 work limits, Stamp 1G to Stamp 4 pathway).
- **Suggested SEO Title:** `Study in Ireland from Bangladesh: Fees, Stamp 2 Visa & 1G Work Scheme`
- **Suggested Meta Description:** `Explore how to study in Ireland from Bangladesh. Review non-EU tuition fees, Dublin living costs, ILEP courses, IELTS requirements, visa checklists, and Stamp 1G work rights.`
- **Notes, Exclusions & Limitations:**
  - **University-specific keywords excluded:** `Trinity College Dublin Bangladesh` `[E: I8]` and `UCD Trinity UCC IELTS 6.5 requirement` `[E: I6]` were intentionally omitted because they target individual institutions rather than the Ireland destination page.
  - Verify current visa fees, working-hour limits, and Stamp 1G rules with the Irish Immigration Service before publishing exact figures.

---

## 5. South Korea

- **Destination Name:** South Korea
- **Target URL:** `/destinations/south-korea` *(Proposed slug — `south-korea` is not currently in `src/data/destinations.json`; current app route pattern in `AppRoutes.jsx` is `/destination/:slug`)*
- **Primary Keyword:** `study in South Korea from Bangladesh` `[E: K6, K7]`
- **Secondary Keywords:**
  - `South Korea student visa from Bangladesh` `[E: K7]`
  - `GKS scholarship Bangladesh` `[E: K5, K7]`
  - `South Korea study cost in BDT` `[E: K7]`
  - `South Korea tuition fees for international students` `[E: K1]`
  - `Korean university scholarships for international students` `[E: K1]`
  - `Work in South Korea after graduation` `[E: K6]`
- **Long-tail Keywords:**
  - `Korea D-2 student visa Bangladesh` `[E: K1, K7]`
  - `D-2 visa required documents Korea` `[E: K1, K7]`
  - `D-4 visa Korean language course` `[E: K8, K9]`
  - `Korean embassy Dhaka visa submission` `[E: K1, K2]`
  - `Global Korea Scholarship undergraduate Bangladesh` `[E: K3, K4]`
  - `GKS graduate scholarship application Bangladesh` `[E: K2, K10]`
  - `TOPIK level required for Korean university GKS` `[E: K5, K10]`
  - `Cost of living in Seoul for students` `[E: K1]`
  - `Korea intakes March September` `[E: K6]`
  - `Part-time job D-2 visa Korea` `[E: K7]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating South Korea via scholarships or self-funded study)
  - **Secondary & Long-tail:** Informational (GKS embassy-track quotas, D-2 vs. D-4 visa rules, TOPIK requirements, tuition and Seoul living costs in BDT, March/September intakes), plus Navigational (`Korean embassy Dhaka visa submission`).
- **Suggested SEO Title:** `Study in South Korea from Bangladesh: GKS Scholarship, D-2 Visa & Costs`
- **Suggested Meta Description:** `Guide to study in South Korea from Bangladesh. Compare GKS and university scholarships, D-2 and D-4 visa documents, TOPIK requirements, tuition in BDT, and intakes.`
- **Notes, Exclusions & Limitations:**
  - `South Korea` does not yet have a page in `src/data/destinations.json`.
  - Unverified `[S]` post-study/PR keywords (`Korea D-10 job-seeking visa`, `South Korea permanent residency F-2 F-5 pathway`) and `Work in South Korea after graduation` (derived from consultancy source `K6`) must be verified against official Korean immigration guidelines before stating durations or PR eligibility. Be transparent that GKS embassy-track undergraduate quotas for Bangladesh are very small (`K3`).

---

## 6. Canada

- **Destination Name:** Canada
- **Target URL:** `/destinations/canada` *(Proposed slug — `canada` is not currently in `src/data/destinations.json`; current app route pattern in `AppRoutes.jsx` is `/destination/:slug`)*
- **Primary Keyword:** `study in Canada from Bangladesh` `[E: C2, C9, C12]`
- **Secondary Keywords:**
  - `Canada study permit from Bangladesh` `[E: C1, C8]`
  - `Canada student visa for Bangladeshi students` `[E: C10]`
  - `Cost of studying in Canada from Bangladesh` `[E: C5]`
  - `Canada admission requirements for Bangladeshi students GPA` `[E: C9]`
  - `Canada IELTS requirement for Bangladeshi students` `[E: C1]`
  - `Canada scholarships for Bangladeshi students` `[E: C1, C12]`
- **Long-tail Keywords:**
  - `Canada study permit processing time Bangladesh` `[E: C2, C8]`
  - `Canada study permit biometrics VFS Dhaka` `[E: C2]`
  - `Provincial Attestation Letter PAL Canada` `[E: C2]`
  - `Canada GIC amount for Bangladeshi students` `[E: C2, C5]`
  - `Is Student Direct Stream SDS still available` `[E: C3, C4]`
  - `Canada study permit cap 2026` `[E: C4]`
  - `DLI Canada designated learning institution list` `[E: C2]`
  - `PGWP eligible programs Canada` `[E: C2, C5]`
  - `PGWP field of study list 2026` `[E: C2]`
  - `Canada PR after study Bangladeshi students` `[E: C2, C7]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Canadian study, DLI/PAL rules, and post-study PR pathways)
  - **Secondary & Long-tail:** Informational (current study permit process without SDS, PAL, GIC/bank proof, DLI and PGWP eligibility, IELTS/GPA criteria), plus Navigational (`Canada study permit biometrics VFS Dhaka`).
- **Suggested SEO Title:** `Study in Canada from Bangladesh: Study Permit, PAL, Costs & PGWP Rules`
- **Suggested Meta Description:** `Updated guide to study in Canada from Bangladesh. Review study permit steps, PAL, DLI and PGWP-eligible programmes, GIC proof of funds, GPA/IELTS criteria, and scholarships.`
- **Notes, Exclusions & Limitations:**
  - `Canada` does not yet have a page in `src/data/destinations.json`.
  - **Policy warning:** `Is Student Direct Stream SDS still available` should only be used in a factual FAQ clarifying that **SDS closed on 8 November 2024** — never market SDS as an active visa stream.
  - Because GIC/proof-of-funds amounts and co-op/PGWP rules (`Canada co-op work permit no longer required`, `Canada study permit cap 2026`) change frequently and sources disagree on GIC figures, link directly to IRCC and verify all numbers before publishing.

---

## 7. United Kingdom

- **Destination Name:** United Kingdom
- **Target URL:** `/destinations/uk` *(Existing slug: `uk`; actual route in `AppRoutes.jsx`: `/destination/uk`)*
- **Primary Keyword:** `study in UK from Bangladesh` `[E: U1, U3]`
- **Secondary Keywords:**
  - `UK student visa requirements from Bangladesh` `[E: U5]`
  - `UK tuition fees for Bangladeshi students` `[E: U1]`
  - `UK admission requirements SSC HSC percentage` `[E: U2]`
  - `UKVI IELTS Bangladesh` `[E: U2, U11]`
  - `UK university scholarships for Bangladeshi students` `[E: U1]`
  - `UK Graduate Route 18 months` `[E: U6]`
- **Long-tail Keywords:**
  - `UK student visa processing time from Bangladesh` `[E: U3]`
  - `CAS letter UK student visa` `[E: U5]`
  - `UK TB test Bangladesh student visa` `[E: U5]`
  - `UK student visa bank statement financial requirement` `[E: U9]`
  - `UK visa refusal rate Bangladesh BCA` `[E: U4]`
  - `UK foundation course for Bangladeshi students` `[E: U2, U10]`
  - `UK study gap acceptance Bangladesh` `[E: U2]`
  - `Cost of living UK international students London` `[E: U13]`
  - `Chevening scholarship Bangladesh` `[E: U1, U3]`
  - `Apply for UK Graduate visa before 31 December 2026` `[E: U14]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating UK degrees, entry pathways, fees, and Graduate Route rules)
  - **Secondary & Long-tail:** Informational (SSC/HSC thresholds, foundation routes, UKVI IELTS, CAS, TB test, bank funds, BCA compliance risk, scholarships, and dated Graduate Route changes).
- **Suggested SEO Title:** `Study in UK from Bangladesh: Tuition, Requirements, Visa & Graduate Route`
- **Suggested Meta Description:** `Explore how to study in the UK from Bangladesh. Compare tuition fees, SSC/HSC entry criteria, foundation routes, UKVI IELTS, CAS, scholarships, and Graduate Route updates.`
- **Notes, Exclusions & Limitations:**
  - **Cannibalization avoidance:** `UK student visa for Bangladeshi students` `[E: U5, U13]` is intentionally omitted here because it is the **Primary Keyword** of Blog 4 (`A Practical Guide to UK Student Visa Preparation`). Keep high-level visa requirements on this page and link to Blog 4 for full visa preparation steps.
  - **Time-sensitive content:** `destinations.json` currently references the 2-year Graduate Route in `shortDescription`/`postStudyOverview`, while `SEO_KEYWORD_RESEARCH_DESTINATIONS.md` confirms the Graduate Route reduces to **18 months** for applications from **1 January 2027** (apply by 31 December 2026 for 2 years; PhD stays at 3 years). Update page copy and verify all visa/maintenance figures against `gov.uk`.

---

## 8. Finland

- **Destination Name:** Finland
- **Target URL:** `/destinations/finland` *(Existing slug: `finland`; actual route in `AppRoutes.jsx`: `/destination/finland`)*
- **Primary Keyword:** `study in Finland from Bangladesh` `[E: FI1, FI2]`
- **Secondary Keywords:**
  - `Finland residence permit for students from Bangladesh` `[E: FI1, FI2]`
  - `Finland tuition fees for international students` `[E: FI3, FI6]`
  - `Cost of living in Finland for international students` `[E: FI3]`
  - `Finland scholarships for Bangladeshi students` `[E: FI1, FI3]`
  - `Finland university tuition waiver scholarship` `[E: FI3, FI6, FI9]`
  - `Part-time work Finland student residence permit` `[E: FI1]`
- **Long-tail Keywords:**
  - `Finland student visa from Bangladesh` `[E: FI1]`
  - `Finland student residence permit fee` `[E: FI1, FI5]`
  - `Enter Finland student permit application` `[E: FI5]`
  - `Finland proof of funds student residence permit` `[E: FI8]`
  - `Finland health insurance requirement student` `[E: FI2]`
  - `Studyinfo.fi application guide international students` `[E: FI5, FI6]`
  - `Finland bachelor's application deadline January` `[E: FI6]`
  - `Finland one study right rule 2026` `[E: FI8]`
  - `Finland university of applied sciences vs university` `[E: FI8]`
  - `Is Finland free for Bangladeshi students` `[E: FI3, FI11]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Finland's degree options, tuition waivers, and residence permit path)
  - **Secondary & Long-tail:** Informational (Studyinfo.fi & Enter Finland processes, UAS vs. university comparison, tuition-free myth clarification, waivers, proof of funds), with Navigational intent (`Studyinfo.fi application guide international students`).
- **Suggested SEO Title:** `Study in Finland from Bangladesh: Tuition, Waivers & Residence Permit`
- **Suggested Meta Description:** `Guide to study in Finland from Bangladesh. Check non-EU tuition fees, university waiver scholarships, Studyinfo.fi deadlines, living costs, and Enter Finland permit rules.`
- **Notes, Exclusions & Limitations:**
  - `Is Finland free for Bangladeshi students` must be used strictly to **correct the outdated myth** — non-EU/EEA students pay tuition on English-taught programmes unless awarded a university waiver or statutory exemption.
  - Conflicting permit fee figures (EUR 350–450) and embassy submission steps (`Where to apply for Finland student permit from Bangladesh` — single personal blog `FI4`) were excluded from primary targets; verify current Migri rules before publishing amounts or submission locations.

---

## 9. Malta

- **Destination Name:** Malta
- **Target URL:** `/destinations/malta` *(Existing slug: `malta`; actual route in `AppRoutes.jsx`: `/destination/malta`)*
- **Primary Keyword:** `study in Malta from Bangladesh` `[E: MA1, MA2, MA3]`
- **Secondary Keywords:**
  - `Malta student visa for Bangladeshi students` `[E: MA1]`
  - `Malta student visa requirements from Bangladesh` `[E: MA1, MA3]`
  - `Cost of studying in Malta from Bangladesh` `[E: MA1]`
  - `Malta tuition fees international students` `[E: MA5]`
  - `Malta IELTS requirement for Bangladeshi students` `[E: MA1]`
  - `Malta scholarships for Bangladeshi students` `[E: MA2, MA3]`
- **Long-tail Keywords:**
  - `Malta Type D study visa` `[E: MA1, MA5]`
  - `Malta visa VFS Dhaka appointment` `[E: MA2, MA4]`
  - `Malta student visa bank statement requirement` `[E: MA1, MA2]`
  - `Malta student visa documents accommodation insurance medical` `[E: MA3]`
  - `Malta e-Residence permit` `[E: MA5]`
  - `Malta university admission requirements HSC GPA` `[E: MA2]`
  - `Malta intakes autumn spring Bangladesh` `[E: MA1]`
  - `Is Malta a Schengen country study EU degree` `[E: MA3]`
  - `Hotel management tourism study Malta` `[E: MA3]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Malta as an English-speaking EU/Schengen destination)
  - **Secondary & Long-tail:** Informational (Type D visa checklist, HSC GPA & IELTS criteria, EU/Schengen degree options, autumn/spring intakes, tuition/bank statement proof), plus Navigational (`Malta visa VFS Dhaka appointment`).
- **Suggested SEO Title:** `Study in Malta from Bangladesh: Tuition, Type D Visa & Requirements`
- **Suggested Meta Description:** `Explore how to study in Malta from Bangladesh. Review tuition fees, HSC GPA and IELTS criteria, VFS Dhaka Type D visa steps, autumn/spring intakes, and scholarship options.`
- **Notes, Exclusions & Limitations:**
  - **Research limitation:** Malta's evidence relies heavily on a single consultancy (`AIMS`: `MA1–MA3`), and financial-proof thresholds conflict across sources (`MA1` vs `MA2`). Verify bank-statement amounts and visa fees (`Malta student visa fee increase 2027`) with Identità / VFS before publishing figures.
  - **Exclusions:** `University of Malta international students fees admission` and `MCAST ITS Malta international students` were excluded as institution-specific queries. Unsourced `[S]` work/PR terms (`Part-time job in Malta for international students`, `Work in Malta after study Bangladeshi`, `Malta permanent residency for international students`) were omitted — note that `destinations.json` states Malta offers a non-renewable 9-month post-study permit, not automatic PR.

---

## Keyword Cannibalization Check

### 1. Cross-Destination Overlap Check (Across the 9 Destination Pages)
- **Zero Primary Keyword Collisions:** All 9 destination pages target distinct country-qualified primary keywords (`study in [Country] from Bangladesh`).
- **Recurring Topic Intents (Safe by Country Qualification):** Parallel intents such as student visas, tuition fees, living costs, IELTS / without IELTS, intakes, scholarships, and part-time work appear across multiple pages, but every mapped keyword includes its **specific country name or country-unique mechanism** (for example `EMGS` / `VAL` for Malaysia, `Visado de estudios` / `BLS` for Spain, `Campus France` / `VFS` for France, `Stamp 2` / `Stamp 1G` for Ireland, `GKS` / `D-2` for South Korea, `PAL` / `PGWP` for Canada, `CAS` / `UKVI IELTS` for UK, `Enter Finland` / `Studyinfo.fi` for Finland, `Type D` / `e-Residence permit` for Malta).
- **Cross-Country Comparison Keyword (`Malaysia vs UK cost for Bangladeshi students`):** Intentionally excluded from the Malaysia destination page so it does not compete with the **Destination** overview page (`Malaysia vs UK for Bangladeshi students`) or **Blog 5** (`Malaysia vs UK for international students`).

### 2. Destination Detail Pages vs. Static Pages (`SEO_KEYWORD_MAPPING_STATIC_PAGES.md`)
- **Static Destination Overview (`/destination`):** Owns country-neutral comparison terms (`best countries to study abroad for Bangladeshi students`, `country wise study abroad cost for Bangladeshi students`, `study abroad countries comparison cost visa work`). None of the 9 country-specific primary or secondary terms appear on `/destination`.
- **Static Contact Page (`/contact`):** Country-specific consultancy lead terms (`Malaysia education consultant Dhaka`, `Spain study abroad consultants Dhaka`, `France study consultancy Dhaka`, `Ireland study consultants Dhaka`, `UK study consultants Dhaka`, etc.) were withheld from the primary/secondary mappings above. If added later as CTAs, keep them strictly tied to verified offices/countries so they do not compete with `/contact`'s local intent (`study abroad consultancy near me`, `study abroad consultants in Dhaka`).
- **Static University Page (`/university`):** Owns country-neutral university/subject discovery (`universities abroad for Bangladeshi students`, `engineering universities abroad for Bangladeshi students`).

### 3. Destination Detail Pages vs. Blog Detail Pages (`SEO_KEYWORD_MAPPING_BLOGS.md`)
- **UK Destination Page (`/destinations/uk`) vs. Blog 4 (`A Practical Guide to UK Student Visa Preparation`):**
  - Blog 4's primary keyword is `UK student visa for Bangladeshi students`. That exact phrase was **excluded** from the UK destination page mapping (`uk`) to avoid cannibalization; the UK destination page targets `study in UK from Bangladesh` and `UK student visa requirements from Bangladesh` at an overview level and should internally link to Blog 4 for detailed visa preparation.
- **Malaysia Destination Page (`/destinations/malaysia`) vs. Blog 5 (`Why Study in Malaysia? A Guide for International Students`):**
  - Blog 5 owns `why study in Malaysia` (reasons, benefits, multicultural lifestyle, branch-campus appeal). The Malaysia destination page owns `study in Malaysia from Bangladesh`, `Cost of studying in Malaysia from Bangladesh`, `Malaysia student visa for Bangladesh`, and `Malaysia university admission requirements for Bangladeshi students`.
- **France / Ireland / Spain Destination Pages vs. Blog 6 (`Comparing Affordable Study Destinations in Europe`):**
  - Blog 6 owns Europe-wide budget comparison (`affordable study destinations in Europe`, `Germany vs France vs Ireland for international students`) and deliberately excludes single-country head terms and city-specific living-cost queries (`Cost of living in France for international students`, `Cost of living in Dublin for students`), leaving them to the France and Ireland destination pages.

### 4. Destination Detail Pages vs. University Detail Pages (`/university-details/{slug}`)
- University-specific keywords from the research (`Trinity College Dublin Bangladesh`, `UCD Trinity UCC IELTS 6.5 requirement`, `University of Malta international students fees admission`, `MCAST ITS Malta international students`) and single-programme keywords (`Bachelor in Law Malaysia for international students`) were **excluded** from destination-page mappings so they can be assigned cleanly to future university or programme detail pages.

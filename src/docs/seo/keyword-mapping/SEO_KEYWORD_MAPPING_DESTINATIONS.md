# Global Alliance: SEO Keyword Mapping (Destination Detail Pages)

**Authoritative Source:** [SEO_KEYWORD_RESEARCH_DESTINATIONS.md](../keyword-research/SEO_KEYWORD_RESEARCH_DESTINATIONS.md)
**Audience:** Prospective students and parents in Bangladesh
**Language:** English
**Mapping Date:** 10 December 2026

---

## Overview

- **Total destinations mapped:** **12** (all 12 destinations covered in `SEO_KEYWORD_RESEARCH_DESTINATIONS.md`: Malaysia, Spain, France, Ireland, South Korea, Canada, United Kingdom, Finland, Malta, Latvia, Hungary, and Greece).
- **Total keywords used:** **202** out of 360 researched keywords (**12** Primary, **72** Secondary, **118** Long-tail). The remaining 158 researched keywords were intentionally omitted to avoid keyword stuffing, university-specific targeting, redundant variations, cross-page cannibalization, or unverified claims.
- **How primary, secondary, and long-tail keywords were selected:**
  - **Primary keywords:** Selected the core country-specific Bangladesh head term (`study in [Country] from Bangladesh`) evidenced (`[E]`) in live Bangladesh-facing guides for each destination. All 12 primary keywords are unique.
  - **Secondary keywords:** Selected high-relevance, mostly evidenced (`[E]`) subtopic pillars matching destination-page sections (student visa overview, tuition and living costs, admission/English requirements, scholarships, and post-study options).
  - **Long-tail keywords:** Selected specific procedural, regulatory, and student-concern queries (for example EMGS/VAL, Campus France, Stamp 2/1G, D-2/TOPIK, PAL/PGWP, CAS/TB test, Studyinfo.fi, Type D/VFS Dhaka, Hello Verify/OCMA, Stipendium Hungaricum, GVCW/D visa) that map cleanly to FAQs, checklists, and detailed sections.
- **Research limitations, missing data, and website alignment notes:**
  - **No volume/difficulty metrics:** Search volume, keyword difficulty, and trend data are **`Not available`** for all 360 researched keywords (Google Keyword Planner, Search Console, Ahrefs, Semrush, and Google Autocomplete were unavailable during research). **`[E: id]`** indicates observed wording on live pages, **not** proven search demand; **`[S]`** indicates an unverified suggested variation.
  - **URL structure vs. existing router:** The correct website URL structure is `/destination/{slug}` (singular), matching the route defined in `src/routes/AppRoutes.jsx` (`/destination/:slug`). Destinations 10–12 (Latvia, Hungary, Greece) use `/destination/{slug}`. Destinations 1–9 were intentionally left exactly as originally written (`/destinations/{slug}`, each already annotated with the actual route); implementers should use `/destination/{slug}` for all 12 unless the route is updated to `/destinations/{slug}` (with redirects).
  - **Dataset coverage:** Nine mapped destinations already exist in `src/data/destinations.json` (`spain`, `france`, `ireland`, `uk`, `finland`, `malta`, `hungary`, `latvia`, `greece`). Three researched destinations (`Malaysia`, `South Korea`, `Canada`) do **not** yet exist in `src/data/destinations.json` and are mapped using proposed slugs. `hungary`, `latvia`, and `greece` were previously unmapped for lack of research; they are now covered as destinations 10–12.
  - **Thin-evidence & time-sensitive destinations:** Spain, Malta, Latvia, and Greece have notably thinner Bangladesh-specific evidence (and many `[S]` or single-consultancy phrases). Hungary's Stipendium Hungaricum 2027/28 call date and Greece's work/post-study rules (Law 5275/2026) must be confirmed against official sources before publication. UK Graduate Route rules change on **1 January 2027**, Canada's SDS route closed on **8 November 2024**, and conflicting fee/fund figures across consultancy sources must be verified against official government/immigration pages before publication. Bangla-language queries were not researched.

---

## Summary Table

| # | Destination | Target URL | Existing Slug Status | Primary Keyword | Secondary | Long-tail | Total Used |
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
| 10 | Latvia | `/destination/latvia` | Existing (`latvia`) | `study in Latvia from Bangladesh` | 6 | 10 | 17 |
| 11 | Hungary | `/destination/hungary` | Existing (`hungary`) | `study in Hungary from Bangladesh` | 6 | 10 | 17 |
| 12 | Greece | `/destination/greece` | Existing (`greece`) | `study in Greece from Bangladesh` | 6 | 10 | 17 |
| **Total** | **12 Destinations** | — | **9 existing / 3 proposed** | **12 Primary Keywords** | **72** | **118** | **202** |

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

## 10. Latvia

- **Destination Name:** Latvia
- **Target URL:** `/destination/latvia` *(Existing slug: `latvia`; route in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Latvia from Bangladesh` `[E: LV8, LV9, LV10]`
- **Secondary Keywords:**
  - `Latvia student visa from Bangladesh` `[E: LV1, LV9]`
  - `Latvia residence permit for study Bangladeshi nationals` `[E: LV1, LV2]`
  - `Cost of studying in Latvia for Bangladeshi students` `[E: LV5, LV8, LV9]`
  - `Latvia tuition fees for international students` `[E: LV5, LV8]`
  - `Latvia university admission requirements for Bangladeshi students` `[E: LV8, LV9]`
  - `Latvia scholarships for Bangladeshi students` `[E: LV8]`
- **Long-tail Keywords:**
  - `Embassy of Latvia New Delhi Bangladeshi students` `[E: LV1]`
  - `Latvia D visa VFS Global student checklist` `[E: LV3, LV4]`
  - `Hello Verify Latvia visa appointment` `[E: LV3]`
  - `Latvia student visa additional examination Bangladesh` `[E: LV1]`
  - `OCMA Latvia residence permit after arrival` `[E: LV2, LV6]`
  - `Cost of living in Riga for international students` `[E: LV5, LV9]`
  - `Latvian State scholarship for international students` `[E: LV5, LV12]`
  - `Latvia IELTS requirement for international students` `[E: LV8, LV14]`
  - `Latvia September and February intake` `[E: LV8, LV15]`
  - `Part-time job in Latvia for international students` `[E: LV6, LV7]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Latvia as a low-cost EU study destination from Bangladesh)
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

---

## 11. Hungary

- **Destination Name:** Hungary
- **Target URL:** `/destination/hungary` *(Existing slug: `hungary`; route in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Hungary from Bangladesh` `[E: H7, H9]`
- **Secondary Keywords:**
  - `Hungary student visa from Bangladesh` `[E: H1, H21]`
  - `Stipendium Hungaricum scholarship for Bangladeshi students` `[E: H4, H25]`
  - `Cost of studying in Hungary from Bangladesh` `[E: H7, H12]`
  - `Hungary tuition fees for Bangladeshi students` `[E: H3, H19]`
  - `Cost of living in Hungary for international students` `[E: H14, H16]`
  - `Hungary university admission requirements after HSC` `[E: H8]`
- **Long-tail Keywords:**
  - `Stipendium Hungaricum Bangladesh` `[E: H4, H6]`
  - `Stipendium Hungaricum application deadline 2027/2028` `[E: H5, H25]`
  - `Stipendium Hungaricum eligibility and documents Bangladesh` `[E: H4]`
  - `Stipendium Hungaricum nomination Ministry of Education Bangladesh` `[E: H25]`
  - `Hungary residence permit for study VFS Global Dhaka` `[E: H1]`
  - `Hungary student visa documents checklist Bangladesh` `[E: H2, H7]`
  - `Study in Hungary without IELTS` `[E: H7, H10]`
  - `Hungary September intake Bangladeshi students` `[E: H8]`
  - `Part-time job in Hungary for international students` `[E: H13, H16]`
  - `Hungary job seeking residence permit after graduation` `[E: H15, H16]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Hungary through Stipendium Hungaricum or self-funded study)
  - **Secondary & Long-tail:** Informational (Stipendium Hungaricum eligibility, documents, deadline and nomination steps, VFS Dhaka residence permit checklist, tuition and living costs, MOI/interview alternatives to IELTS, September intake, student work and job-seeking permit), plus Navigational (`Stipendium Hungaricum Bangladesh`, `Hungary residence permit for study VFS Global Dhaka`).
- **Suggested SEO Title:** `Study in Hungary from Bangladesh: Stipendium Hungaricum, Visa & Costs`
- **Suggested Meta Description:** `Plan how to study in Hungary from Bangladesh. Explore Stipendium Hungaricum, VFS Dhaka residence permit steps, tuition fees, living costs, HSC entry rules, and intakes.`
- **Notes, Exclusions & Limitations:**
  - **Page angle:** Stipendium Hungaricum is the headline hook, but be transparent that it needs both an online application and a nomination from Bangladesh's partner authority. Link to the next call's official details instead of hard-coding dates (the 2027/28 call date must be confirmed; the previous cycle closed 15 January 2026). Add a separate self-funded section for applicants who do not win the scholarship.
  - **Visa wording:** Applications are lodged through VFS in Dhaka but decided in New Delhi. One official-partner checklist (`H2`) still names BLS while the Embassy page names VFS, so link to the Embassy page and verify which provider applies.
  - **Excluded (institution- or programme-specific):** `University of Debrecen tuition deposit Bangladeshi students` and `University of Debrecen Bangladeshi students` (institution-specific), and `MBBS in Hungary for Bangladeshi students`, `Hungary medical entrance exam Debrecen Semmelweis Pécs`, and `Hungary foundation year pre-medicine course Bangladeshi students` (medical-programme intent; sub-page candidates). The Debrecen extra-deposit rule for Bangladeshi applicants should still be explained in the tuition section as a Bangladesh-specific surprise, and Hungarian medical degree recognition for Bangladeshi graduates must be verified separately.
  - **Excluded (redundant, conflicting, or low-authority):** `Stipendium Hungaricum IELTS requirement` (single low-authority source `H26`; covered by the `Study in Hungary without IELTS` section), `Hungary student visa processing time Bangladesh` (single low-authority source `H21`), `Hungary student visa bank statement requirement` (covered inside the checklist section), `Hungary student dormitory cost` (covered inside the living-cost section), and `Best universities in Hungary for Bangladeshi students` (overlaps `/university` discovery intent). Living-cost figures (EUR 500–600 vs. EUR 700–900) and work-hour figures differ between sources, so link to official pages.
  - Unverified `[S]` terms (`Hungary student visa refused Bangladeshi students`, `Master's in Hungary for Bangladeshi students`, `Hungary education consultant Dhaka`) were omitted until validated. `Without IELTS` must stay carefully worded, as MOI or interview routes depend on the university.

---

## 12. Greece

- **Destination Name:** Greece
- **Target URL:** `/destination/greece` *(Existing slug: `greece`; route in `AppRoutes.jsx`: `/destination/:slug`)*
- **Primary Keyword:** `study in Greece from Bangladesh` `[E: G11, G26]`
- **Secondary Keywords:**
  - `Greece student visa from Bangladesh` `[E: G2, G12]`
  - `Cost of studying in Greece for Bangladeshi students` `[E: G11, G19]`
  - `Greece tuition fees for non-EU students` `[E: G6, G16, G25]`
  - `English-taught programmes in Greece` `[E: G6, G11]`
  - `Greece scholarships for Bangladeshi students` `[E: G11, G12]`
  - `Greece post-study stay to find a job` `[E: G8, G9, G20]`
- **Long-tail Keywords:**
  - `Greece national D visa for study Bangladesh` `[E: G2, G4, G5]`
  - `GVCW Greece visa application centre Dhaka` `[E: G1, G3]`
  - `Greek Embassy New Delhi Bangladeshi students visa` `[E: G3, G23]`
  - `Greece student visa documents checklist Bangladesh` `[E: G2, G4, G12]`
  - `Greece student visa processing time Bangladesh` `[E: G1, G19]`
  - `Police clearance certificate attestation Greece Bangladesh` `[E: G2, G27]`
  - `Study in Greece without IELTS` `[E: G12, G13]`
  - `Do I need Greek to study in Greece` `[E: G25]`
  - `Master's in Greece for Bangladeshi students` `[E: G12, G17]`
  - `Part-time job in Greece for international students` `[E: G9, G10]`
- **Search Intent:**
  - **Primary:** Informational / Commercial (evaluating Greece's English-taught options, costs, and post-study permit)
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
- **UK Destination Page (`/destinations/uk`) vs. Blog 4 (`A Practical Guide to UK Student Visa Preparation`):**
  - Blog 4's primary keyword is `UK student visa for Bangladeshi students`. That exact phrase was **excluded** from the UK destination page mapping (`uk`) to avoid cannibalization; the UK destination page targets `study in UK from Bangladesh` and `UK student visa requirements from Bangladesh` at an overview level and should internally link to Blog 4 for detailed visa preparation.
- **Malaysia Destination Page (`/destinations/malaysia`) vs. Blog 5 (`Why Study in Malaysia? A Guide for International Students`):**
  - Blog 5 owns `why study in Malaysia` (reasons, benefits, multicultural lifestyle, branch-campus appeal). The Malaysia destination page owns `study in Malaysia from Bangladesh`, `Cost of studying in Malaysia from Bangladesh`, `Malaysia student visa for Bangladesh`, and `Malaysia university admission requirements for Bangladeshi students`.
- **France / Ireland / Spain Destination Pages vs. Blog 6 (`Comparing Affordable Study Destinations in Europe`):**
  - Blog 6 owns Europe-wide budget comparison (`affordable study destinations in Europe`, `Germany vs France vs Ireland for international students`) and deliberately excludes single-country head terms and city-specific living-cost queries (`Cost of living in France for international students`, `Cost of living in Dublin for students`), leaving them to the France and Ireland destination pages.
- **Latvia / Hungary / Greece Destination Pages vs. Blog 6 (`Comparing Affordable Study Destinations in Europe`):**
  - Latvia, Hungary, and Greece are plausible candidates for Europe-wide budget comparisons. Destination pages 10–12 therefore use only single-country, country-qualified cost terms (`Cost of studying in Latvia for Bangladeshi students`, `Cost of studying in Hungary from Bangladesh`, `Cost of studying in Greece for Bangladeshi students`, plus `Cost of living in Riga for international students` and `Cost of living in Hungary for international students`) and contain no Europe-wide or multi-country comparison phrases, leaving those to Blog 6.
- **Stipendium Hungaricum (Hungary):** Hungary's `Stipendium Hungaricum` terms are mapped only to `/destination/hungary`. If a dedicated scholarship blog is created later, it should target a different angle (for example, a how-to-apply walkthrough) and not re-use `Stipendium Hungaricum scholarship for Bangladeshi students` or `Stipendium Hungaricum Bangladesh`.
- **Verification note:** `SEO_KEYWORD_MAPPING_BLOGS.md` and `SEO_KEYWORD_MAPPING_STATIC_PAGES.md` were not available when destinations 10–12 were added. Blog and static-page ownership above is taken from the summaries already documented in this file; re-run an exact-match comparison against those two files before publishing.

### 4. Destination Detail Pages vs. University Detail Pages (`/university-details/{slug}`)
- University-specific keywords from the research (`Trinity College Dublin Bangladesh`, `UCD Trinity UCC IELTS 6.5 requirement`, `University of Malta international students fees admission`, `MCAST ITS Malta international students`, `RTU scholarship application deadline international students`, `Liepāja University for Bangladeshi students`, `University of Debrecen tuition deposit Bangladeshi students`, `University of Debrecen Bangladeshi students`, `International Hellenic University English-taught programmes`) and single-programme keywords (`Bachelor in Law Malaysia for international students`, `Riga Stradiņš University medicine for international students`, `MBBS in Hungary for Bangladeshi students`, `Hungary medical entrance exam Debrecen Semmelweis Pécs`, `Hungary foundation year pre-medicine course Bangladeshi students`) were **excluded** from destination-page mappings so they can be assigned cleanly to future university or programme detail pages.

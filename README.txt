France-US Retiree Tax Calculator 2026 — Version 1.26.0
Created by Code4Food in Dec 2026 - Enjoyed!
====================================================

DISCLAIMER:
The result of this calculator is for educational purposes only. No guaranteed
of accuracy nor correctness. All tax obligation information MUST be consulted
with the tax professional.

FILES INCLUDED:
- index.html     : Complete offline-ready calculator (v1.26.0), Detailed Breakdown tab,
                   2027 Filing Timeline (for 2026 taxes), Forms Guide, Zip Code SIP Lookup,
                   User Guide, and Windows/iOS Install Guide.
- manifest.json  : Progressive Web App manifest for Windows/iOS installation.
- sw.js          : Service worker for offline caching.
- README.txt     : This quick-start file.

UPDATES:
- Moved "Detailed Breakdown — Dual-Country Filing Process, Forms & France Tax Office Lookup"
  into its own tab directly to the left of the User Guide.
- Updated filing timeline & SIP lookup dates to reflect filing 2026 taxes in 2027 (Year + 1).

WHATS NEW IN v1.26.0:
- Abbreviations (PS, CSG, CRDS, PFU, IR, CSM, PASS and others) are spelled out where first used.
- Export CSV replaced by Export Excel: an .xlsx file with four tabs (three input sections and the calculation).
- Print Report prints only the 2026 Estimated France Tax Summary.
- Added a note under the Summary pointing to the Detailed Breakdown and US 1040 -> France Filing Guide tabs.
- Bumped minor version from 1.25.0 to 1.26.0.

WHATS NEW IN v1.25.0:
- Added new "1040 → France Filing Guide" tab covering:
  * Mapping 2026 IRS Form 1040 lines to French Forms 2047, 2042, 2042-C, 2074, and 2044.
  * Complete list of required supporting evidence & foreign account disclosures (Form 3916).
  * Step-by-step instructions to complete and submit the French tax return.
  * Interactive Acceptance Test (AT-1 to AT-8) with progress bar, localStorage persistence, and Auto Sanity Check.

WHATS NEW IN v1.25.0:
- Updated Section 1 of the "1040 → France Filing Guide" tab with the detailed
  5-column Line-to-Box Mapping table (Income Category, 2026 IRS Form 1040 Line,
  French Form 2047, French Form 2042 Box, and US-France Treaty Treatment) covering:
  * IRA Distributions (Traditional & Roth) — Line 4a/4b -> 1AL/1BL + 8TK
  * Pensions & Annuities (401k, 403b, DB) — Line 5a/5b -> 1AL/1BL + 8TK
  * US Social Security Benefits — Line 6a/6b -> 1AL/1BL + 8TK
  * US Interest Income — Line 2b/2a -> 2TR
  * US Ordinary / Qualified Dividends — Line 3b/3a -> 2DC + 8VL
  * Capital Gains / Losses (Securities) — Line 7 (Sch. D) -> 2074 & 2047 -> 3VG/3VH
  * US Rental Property Income — Schedule E (Line 8 / Sch. 1) -> 2044 & 2047 -> 4BL/4BK + 8TK
- Bumped minor version from 1.3.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Added Formal Acceptance Test Suite table (AT-01 to AT-05) inside Section 4
  of the "1040 → France Filing Guide" tab covering Tab Navigation, USD→EUR Math,
  Zero/Edge Inputs, Checklist Interactivity, and Offline PWA Cache.
- Bumped minor version from 1.4.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Added CSM (Cotisation Subsidiaire Maladie / PUMA) healthcare contribution
  into the tax calculation, breakdown table, KPI card, scenario saving, and CSV export.
  * Configurable 2026 PASS (default €48,060: 50% threshold = €24,030, 20% earned-income test = €9,612, 8 PASS cap = €384,480).
  * 6.5% rate on passive income (dividends, interest, securities gains, rental & real-estate gains) above 50% PASS.
  * Exemption selector for S1 holders, French/EU pensioners, or earned income ≥ 20% PASS.
- Bumped minor version from 1.5.0 to 1.25.0.

WHATS NEW IN v1.25.0 (US Expat Retiree Focus):
- Focused calculator controls and labels strictly for US Expat retirees living in France.
- Updated CSM (Cotisation Subsidiaire Maladie / PUMa) dropdown to clearly reflect that
  US-only retirees generally do not have an S1 form, with explicit options for:
  * Standard US-only retiree on PUMa (Apply CSM)
  * French earned/activity income ≥ 20% PASS (€9,612)
  * Rare exception (dual-national S1 or French/EU pension)
- Clarified "Other Ordinary Income" as French Earned / Activity Income for the 20% PASS CSM test.
- Added US Expat Retiree Edition banner in the Calculator tab.
- Bumped minor version from 1.6.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Added collapsible "CSM (PUMa Healthcare) Calculation Details" sub-panel directly
  below the main tax breakdown table showing:
  * Source breakdown (dividends, interest, securities gains, rental, real-estate gains)
  * 2026 PASS thresholds (50% exemption = €24,030, 20% earned-income test = €9,612, 8 PASS cap = €384,480)
  * Live formula trace and calculated CSM amount
- Expanded User Guide Section 3 with PFU (31.4%) vs. Progressive Scale (Box 2OP) break-even guidance.
- Bumped minor version from 1.7.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Moved the collapsible "CSM (PUMa Healthcare) Calculation Details" sub-panel
  directly under the "Include CSM (Cotisation Subsidiaire Maladie) — PUMA Healthcare Contribution"
  section inside Card 3.
- Updated the collapsible toggle arrow so the up/down arrow sits on the left of the panel title.
- Bumped minor version from 1.8.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Added compact blue official reference button links (FR / IRS / SSA / 1099-R / URSSAF)
  next to each non-trivial calculation entry label in the Calculator tab, linking directly
  to verified French government (service-public.gouv.fr, impots.gouv.fr, economie.gouv.fr,
  urssaf.fr) and US federal (irs.gov, ssa.gov) documentation.
- Bumped minor version from 1.9.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Pointed the blue reference buttons on Calculator entry labels back to the original
  France Tax reference (https://www.service-public.gouv.fr/particuliers/vosdroits/F2329).
- Bumped minor version from 1.10.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Removed the blue reference button links (.ref-btn) from Calculator entry labels.
- Cleaned up the associated .ref-btn CSS styles.
- Bumped minor version from 1.11.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Verified and packaged the v1.25.0 release build (0 residual .ref-btn elements, all 5 tabs, CSM sub-panel, and acceptance checks intact).
- Bumped minor version from 1.12.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Split Net Rental Income into three explicit inputs in Section 3:
  * French Unfurnished Rental — Revenus Fonciers (17.2% PS)
  * French Furnished Rental — BIC / LMNP (18.6% PS)
  * US Rental Income — Treaty Credit (8TK)
- Updated social levy and treaty-credit modeling in computeModel() and CSM sub-panel.
- Bumped minor version from 1.13.0 to 1.25.0.

WHATS NEW IN v1.25.0 (Rollback of v1.15.0 US/FR Income Split):
- Rolled back the v1.15.0 US-vs-France income field splits (dividendsUs/Fr, interestUs/Fr,
  secGainsUs/Fr, reGainsUs/Fr, and duplicate frPension injection) that broke calculator inputs/formulas.
- Restored the clean v1.14.0 calculator baseline (with the v1.14.0 3-way rental split) and
  repackaged as v1.25.0.

WHATS NEW IN v1.25.0 (Calculator Bugfix):
- Fixed ReferenceError in computeModel(): replaced undefined `val(...)` calls on the three
  split rental inputs with `num(...)`.
- Fixed ReferenceError in computeModel(): replaced undefined `socialExempt` and `treatyOn`
  identifiers with `socialExemptAll` (`socialExemptMode === "all"`) and `treaty`.
- Verified zero missing getElementById targets and zero undefined helper calls.
- Bumped minor version from 1.16.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Consolidated rental inputs into a single Rental Income field paired with a Rental Income Type
  selector (French Unfurnished 17.2% PS, French Furnished BIC 18.6% PS, US Rental Treaty 8TK)
  and a dynamic explanatory note (updateRentalNote()).
- Relabeled Real-Estate Capital Gains as "Real-Estate Capital Gain of France property (17.2% PS)"
  to make the France-source scope explicit.
- Bumped minor version from 1.17.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Revised Section 3 heading to "Investment & Real Estate Income — Source-Labeled (Annual)"
  and added a Source-Scope Rule banner warning against entering US-taxed income as domestic
  French income.
- Labeled every Section 3 input and rental option explicitly by source/jurisdiction
  ([France Source] vs. [US Source — Reference Only]).
- Bumped minor version from 1.18.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Grouped Rental Income and Rental Income Type side-by-side inside a single surrounding box (.rental-group-box).
- Added interactive help (?) buttons that open a modal popup explanation for:
  * "Exempt US-Source Social Levies?" (Yes vs. No for US expats)
  * "PFU Flat Tax (12.8% IR + 18.6% PS = 31.4%)" (why/when a US expat checks it)
  * "Rental Income — US Source PS / Treaty Modeling" (including official impots.gouv.fr link)
- Bumped minor version from 1.19.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Added a compact, smaller-font subtotal/source breakdown (.line-sub) directly under every
  Line Item in the Results table (and on the Total Estimated French Obligation row) showing
  the exact component subtotals that add up to each figure.
- Exposed the underlying component values in computeModel() return object so subtotals stay
  dynamically synchronized with every input and toggle.
- Bumped minor version from 1.20.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Reduced default sample input amounts to 2,000 and 1,000 (US Social Security: 2,000;
  US Pensions: 1,000; Dividends: 2,000; Interest: 1,000; Securities Gains: 0) for easier
  line-item verification.
- Bumped minor version from 1.21.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Restored default sample amounts for US Social Security (36,000) and US Private / Govt
  Pensions (48,000) while keeping Dividends (2,000), Interest (1,000), and Securities
  Gains (0) at the smaller sample values.
- Bumped minor version from 1.22.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Updated default investment sample amounts to Dividends: 2,000, Interest: 1,000, and
  Securities Capital Gains: 4,000 (keeping US Social Security at 36,000 and US Private /
  Govt Pensions at 48,000).
- Bumped minor version from 1.23.0 to 1.25.0.

WHATS NEW IN v1.25.0:
- Removed the in-app Acceptance Test section (#acceptanceChecklist, #atSanityMsg, and AT-01
  to AT-05 UI) along with its JavaScript helpers from index.html.
- Acceptance testing (AT-01 to AT-05) is now documented externally in ACCEPTANCE_TESTS.md
  and run automatically during release verification.
- Bumped minor version from 1.24.0 to 1.25.0.

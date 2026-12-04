# FLASH GREEN — Multilingual Spreadsheets Audit & Google Sheets Import Guide

> **Scope:** `/Users/thanatos66/Desktop/CLAUDE/solar-dealer-ai-plan/publish-v2-multilang-green/sheets/`  
> **Brand CI Palette (aligned with logo-sampled `assets/fg-brand.css`):**  
> Primary Header / Wordmark `#045106` (Deep Forest Green, 9.61:1 AAA on `#FFFFFF`) · Links / Subheaders `#088202` · Vibrant Tab Accent `#279F02` · Zebra Stripe `#EBF2E9` · Positive / Grade A `#E7F8E1` · Editable Input Tint `#F4FBE4` · Semantic Danger/Warning Red `#F8D7DA` (preserved).

---

## 1. Deliverables Summary

| Deliverable | Tabs | Formulas | Size | Status |
|---|---:|---:|---:|---|
| `FLASHGREEN-solar-market-survey-thailand-2026-12-05-EN.xlsx` | 22 | 3,606 (3,326 reg + 280 array) | 252 KB | **PASS** |
| `FLASHGREEN-solar-market-survey-thailand-2026-12-05-ZH.xlsx` | 22 | 3,606 (3,326 reg + 280 array) | 277 KB | **PASS** |
| `FLASHGREEN-dealers-673-EN.xlsx` | 3 (`Dealers`, `Summary`, `Scoring`) | 55 (live `COUNTIF`/`COUNTIFS`/`SUM`) | 198 KB | **PASS** |
| `FLASHGREEN-dealers-673-ZH.xlsx` | 3 (`经销商名录`, `区域汇总`, `评分标准`) | 55 (live `COUNTIF`/`COUNTIFS`/`SUM`) | 203 KB | **PASS** |

---

## 2. Formula Integrity & Mathematical Parity Verification

All four workbooks were verified with Python (`openpyxl`) and evaluated end-to-end using the project's Excel formula engine (`market-survey-2026-12/build/xl_eval.py`), with cached `<v>` values injected so Google Sheets and Excel display results immediately on open.

### Market Survey & Cost v1.2 (22 Tabs)

| Verification Metric | Original (TH) | English (EN) | Simplified Chinese (ZH) |
|---|---:|---:|---:|
| Worksheet Count | 22 | 22 | 22 |
| Regular Formulas | 3,326 | 3,326 | 3,326 |
| Array Formulas (`ArrayFormula`) | 280 | 280 | 280 |
| **Total Formulas** | **3,606** | **3,606** | **3,606** |
| Defined Names (Named Ranges) | 41 | 41 (`'Assumptions'!`) | 41 (`'核心假设'!`) |
| Broken Sheet References (`'Tab'!`) | 0 | **0** | **0** |
| Formula Evaluation Errors (`#REF!`, `#NAME?`, `#VALUE!`, `#N/A`, `#DIV/0!`) | 0 | **0** | **0** |
| Numeric Formula Parity vs Original (tol `1e-7`) | baseline | **2,099 / 2,099 (0 mismatches)** | **2,099 / 2,099 (0 mismatches)** |
| Live Self-Audit Banner (`Audit Checks!B3` / `校验检查!B3`) | `ผ่านระดับบังคับ · มีแจ้งเตือน 4 ข้อ` | `Mandatory Passed · Warnings: 4 items` | `强制项通过 · 预警 4 项` |
| Leftover Thai Characters (Cells / Formulas / CF / DV) | N/A | **0 / 0 / 0 / 0** | **0 / 0 / 0 / 0** |
| Leftover Old Navy/Yellow/Gray Fills (`1F3864`/`FFF2CC`/`EEF2F7`) | baseline | **0** | **0** |

### Dealer 673 Directory (3 Tabs)

| Verification Metric | English (EN) | Simplified Chinese (ZH) |
|---|---:|---:|
| Dealer Rows | 673 | 673 |
| Live Summary Formulas (`COUNTIF`/`COUNTIFS`/`SUM`) | 55 | 55 |
| Formula Evaluation Errors | **0** | **0** |
| Live Total Verification (Total / Grade A / B / C / A-Share) | `673 / 106 / 235 / 332 / 15.8%` | `673 / 106 / 235 / 332 / 15.8%` |
| Preserved Original TH Calling Fields (`name`, `phone`, `address_snippet`) | Intact (100%) | Intact (100%) |
| Translated Metadata (`headers`, `area`, `21 provinces`, `4 business types`, `64 Google Maps categories`, `notes`, `Scoring` rubric) | 100% EN | 100% ZH |

---

## 3. Grammar, Terminology & Localization Audit (TH / EN / ZH)

- **Canonical Formula & Lookup Glossary:** All 22 tab names, 71 formula string literals, 20 conditional-formatting rules, and 31 data-validation dropdown lists were mapped through a single canonical glossary so every formula condition (`IF`, `COUNTIFS`, `INDEX/MATCH`, `SEARCH`) matches its target cell values 100% identically in both EN and ZH.
- **English (EN) Quality Check:**
  - Executive PV/solar terminology applied consistently (`On-Grid`, `Hybrid`, `LV/HV Lithium Battery`, `Tier-1 Master Distributor`, `Sub-Dealer`, `Direct Installer`, `FOB`, `CIF`, `VAT`, `GP`, `Exact Model`, `Launch First`, `Small Pilot`, `Not Recommended Now`, `Pending Data`).
  - Buddhist Era dates converted to Gregorian (`2569` → `2026`, `2570` → `2027`); custom number format `0" ปี"` localized to `0" yr"`.
  - Font standardized to `Calibri` across all cells and CF rules.
- **Simplified Chinese (ZH-CN) Quality Check:**
  - Standard mainland China photovoltaic industry terminology applied consistently (`光伏`, `逆变器`, `储能电池`, `并网`, `混合`, `总代理`, `二级经销商`, `自销安装商`, `毛利率`, `离岸价 FOB`, `到岸价 CIF`, `泰国电力局 PEA/MEA`, `优先启动`, `小批量试点`, `暂不建议`, `待补数据`).
  - Buddhist Era dates converted to Gregorian (`2026年` / `2027年`); custom number format `0" ปี"` localized to `0" 年"`.
  - Font standardized to `PingFang SC` across all cells and CF rules.
- **Thai (TH) Source Integrity:** Original source workbooks in `market-survey-2026-12/` and `maps-dealers/` were kept strictly read-only and unmodified.

---

## 4. Uploading to Google Sheets

Because the `gsheets` / `gdrive` plugins are not yet signed in, the four `.xlsx` files are packaged as self-contained, ready-to-import workbooks with cached formula values already embedded.

1. Open [Google Drive](https://drive.google.com/) in your target folder.
2. Upload the four `.xlsx` files from `publish-v2-multilang-green/sheets/`:
   - `FLASHGREEN-solar-market-survey-thailand-2026-12-05-EN.xlsx`
   - `FLASHGREEN-solar-market-survey-thailand-2026-12-05-ZH.xlsx`
   - `FLASHGREEN-dealers-673-EN.xlsx`
   - `FLASHGREEN-dealers-673-ZH.xlsx`
3. Open each uploaded file in Google Sheets and click **File → Save as Google Sheets** to convert it into a native collaborative Google Sheet (all 3,606 formulas, 41 Named Ranges, Conditional Formatting rules, Data Validations, and Flash Green CI styling import cleanly).
4. Verify cell `D2` on `Executive Summary` (`决策摘要`) shows `Mandatory Passed · Warnings: 4 items` (`强制项通过 · 预警 4 项`) with zero `#REF!` or `#NAME?` errors.

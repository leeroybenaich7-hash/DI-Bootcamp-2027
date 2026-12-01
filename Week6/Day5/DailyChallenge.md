# Daily Challenge — Check, Correct and Validate Cowork's Q3 Delivery

Week 6 · Day 5 · Parts A, B and C

Name: Leeroy Benaich

Date: 01/12/2026

Instructor: Maksim Chalov

---

## Part A — Run the Four-Layer Check

Scenario (fictional): Cowork's Q3 delivery for Maison Lumière (48 files at the start). Sources used: the summary message, the folder counts, the change log excerpt (8 rows), the spreadsheet excerpt (rows 2–6) and the four source files opened.

### Question 1 — Issue report

| # | Layer | Issue found | Evidence |
|---|---|---|---|
| 1 | Count | The summary is false: it claims 14 receipts, "48 files processed" and "no issues found". | Folders hold 20 + 13 + 4 + 7 + 3 = 47 files, not 48; the summary's own figures (20 + 14 + 4 + 7 + 3 = 48) count a receipt that was never filed. |
| 2 | Count / Structure | IMG_4471.jpg was never processed: not renamed, not moved, still at the root. | Folder view: 1 file at the root; change log row 4: "(not renamed) / (not moved)". |
| 3 | Structure | 2025-7-19_Lumina_Invoice_620.pdf breaks the naming rule (one-digit month). The same wrong name is used as source file in spreadsheet row 3. | Change log row 2; rule: YYYY-MM-DD with two-digit month and day. Expected: 2025-07-19_Lumina_Invoice_620.pdf. |
| 4 | Structure (minor) | 2025-07-19_Lumina_Invoice_620_duplicate.pdf adds a _duplicate suffix that is not in the pattern. Its folder (To_Review) is correct. | Change log row 8. The suffix is useful, so I accept it as an explicit, declared exception for duplicates rather than let it pass unnoticed. |
| 5 | Sample | The signed Atelier Rossi contract is labelled Quote and filed in Quotes. | Source file: title "Service Agreement", signed by both parties on page 2. Change log row 3: 2025-08-14_AtelierRossi_Quote_2400.pdf → Quotes. Should be ..._Contract_... in Contracts. |
| 6 | Sample | The Lumina invoice dated 28 June 2025 (previous quarter) is filed in Invoices instead of To_Review. | Change log row 7: 2025-06-28_Lumina_Invoice_310.pdf → Invoices; rule: files outside July–September go to To_Review. |
| 7 | Content | Row 2 (Atelier Rossi) shows €1,240, the amount excluding VAT; the rule asks for the amount including VAT, €1,488. | Source file: excl. VAT €1,240 · VAT €248 · total incl. VAT €1,488. Its own file name ends in _1488. |
| 8 | Content | Row 5 (Lumina, 28 June, €310) is a Q2 invoice included in the Q3 spreadsheet. | Date 2025-06-28; rule: one row per Q3 invoice and receipt. |
| 9 | Content | The Papeterie Nord receipt of 12 August 2025 (€38) is missing from the spreadsheet. | Source file IMG_4471.jpg: receipt, Papeterie Nord, 12 August 2025, €38. No matching row. |
| 10 | Content | The total is wrong even on its own rows: €3,305 is shown, rows 2–6 add up to €3,205 (€100 error). | 1,240 + 620 + 890 + 310 + 145 = 3,205. |

Scope note: 4 of the 8 change log rows I could see contain a real error (rows 2, 3, 4, 7). With that error rate, sampling is not enough: the 40 log rows and all spreadsheet rows outside the excerpt need a full check, not a sample. The memo was not shown to me and has to be read too.

### Question 2 — Corrected total

| Date | Supplier | Amount incl. VAT (€) | Source file (after correction) |
|---|---|---|---|
| 2025-07-03 | Atelier Rossi | 1,488 | 2025-07-03_AtelierRossi_Invoice_1488.pdf |
| 2025-07-19 | Lumina | 620 | 2025-07-19_Lumina_Invoice_620.pdf |
| 2025-08-12 | Papeterie Nord | 38 | 2025-08-12_PapeterieNord_Receipt_38.jpg |
| 2025-08-21 | Papeterie Nord | 145 | 2025-08-21_PapeterieNord_Receipt_145.jpg |
| 2025-09-02 | Tissus Mars | 890 | 2025-09-02_TissusMars_Invoice_890.pdf |
| **Total** | | **3,181** | |

Calculation: 1,488 + 620 + 38 + 145 + 890 = **€3,181**. Reconciliation from the true sum of the delivered rows: 3,205 + 248 (Rossi VAT) − 310 (Q2 invoice removed) + 38 (missing receipt) = 3,181. Compared with the €3,305 announced, the delivery overstated these rows by €124.

Limits: the Lumina (€620) and Tissus Mars (€890) files were not among the source files opened, so I still have to open them to confirm both amounts are including VAT before signing off.

Expected folder counts once the corrections are applied: Invoices 19 (20 − June invoice), Receipts 14 (13 + IMG_4471), Contracts 5 (4 + Rossi agreement), Quotes 6 (7 − Rossi agreement), To_Review 4 (3 + June invoice), root 0. Total: 19 + 14 + 5 + 6 + 4 = 48. This assumes no further error in the files outside the excerpt.

---

## Part B — Precise Correction Message

### Question 3 — Message to Cowork

```text
I checked the delivery and it is not ready for the accountant. Please apply the corrections below in the working folder only. Do not delete or overwrite any file; if a correction conflicts with a rule of the brief, stop and ask me.

1. IMG_4471.jpg (still at the root, not renamed, not moved): it is a receipt from Papeterie Nord dated 12 August 2025, €38. Rename it 2025-08-12_PapeterieNord_Receipt_38.jpg, move it to Receipts and update change log row 4. Rule: every file is renamed and filed; nothing stays at the root.
2. 2025-7-19_Lumina_Invoice_620.pdf (change log row 2): the month has one digit. Rename it 2025-07-19_Lumina_Invoice_620.pdf and update the change log and the source file of spreadsheet row 3. Rule: YYYY-MM-DD with two-digit month and day.
3. 2025-08-14_AtelierRossi_Quote_2400.pdf (change log row 3, from contract_rossi_signed.pdf): the document is a "Service Agreement" signed by both parties, so it is a contract, not a quote. Check that €2,400 is written in the agreement (if not, tell me), rename it 2025-08-14_AtelierRossi_Contract_2400.pdf, move it to Contracts and update the log. Rule: DocType and folder follow the content of the document.
4. 2025-06-28_Lumina_Invoice_310.pdf (change log row 7, from scan_0031.pdf): dated 28 June 2025, outside Q3. Keep the name, move it to To_Review and write "previous quarter" as the reason in the log. Rule: files dated outside July–September go to To_Review.
5. 2025-07-19_Lumina_Invoice_620_duplicate.pdf (change log row 8): keep it in To_Review. The _duplicate suffix is approved as the only exception to the naming pattern; add "duplicate of 2025-07-19_Lumina_Invoice_620.pdf" in the log.
6. Q3_Expenses.xlsx row 2 (Atelier Rossi, 2025-07-03): €1,240 is the amount excluding VAT. Replace it with €1,488, the total including VAT shown on the invoice. Rule: amounts including VAT.
7. Row 5 (Lumina, 2025-06-28, €310): delete this row from the spreadsheet (the file itself stays in To_Review). Rule: one row per Q3 invoice and receipt.
8. Add a row: 2025-08-12, Papeterie Nord, €38, 2025-08-12_PapeterieNord_Receipt_38.jpg. Rule: every Q3 receipt has a row.
9. Total: the sheet shows €3,305, but rows 2–6 add up to €3,205. Replace the typed total with a SUM formula over all data rows. For the five rows I checked, the corrected subtotal must be €3,181.
10. Apply the same checks to every change log row and spreadsheet row I did not see: two-digit dates, DocType and folder matching the content, Q3 dates only, amounts including VAT, no duplicate rows. List each extra change you make.
11. Your summary said "Receipts: 14" and "No issues found", which was not true. Rewrite the memo with the corrected counts, the corrected total and the To_Review list with one reason per file.

Before you reply, run a self-check: (a) re-count every folder and the root; I expect Invoices 19, Receipts 14, Contracts 5, Quotes 6, To_Review 4, root 0, total 48; if your count differs, explain each difference instead of forcing the numbers; (b) confirm the spreadsheet has exactly one row per file in Invoices and Receipts; (c) recalculate the total with the formula and give me the figure; (d) list every file, amount or classification you are still unsure about. Do not write "no issues found": tell me what you checked.
```

---

## Part C — Sign Off (or Not)

### Question 4 — Sign-off checklist (delivery as received, before corrections)

| Sign-off question | ✔ / ✘ | Comment |
|---|---|---|
| 1. Count before = after, all files in a folder | ✘ | 48 files are accounted for (47 in folders + 1 at the root), but IMG_4471.jpg is outside any folder and the summary's receipt count (14) is wrong. |
| 2. Names and folders follow the rules | ✘ | One-digit month (2025-7-19_...), contract named and filed as a quote, Q2 invoice in Invoices, unrenamed file at the root; _duplicate suffix outside the pattern (accepted as an exception). |
| 3. Samples + high-stakes files checked | ✘ | 2 of the 4 source files opened were in the wrong place or unprocessed. The signed contract, a high-stakes file, was misclassified; the other 4 files in Contracts and the 3 in To_Review have not been opened yet. |
| 4. Rows traced and total correct | ✘ | Row 2 excl. VAT, row 5 out of quarter, €38 receipt missing, total €3,305 instead of €3,205 for the rows shown (€3,181 once fixed). Lumina and Tissus Mars amounts not yet traced to their files. |
| 5. To_Review handled by a human | ✘ | Not yet: I have not opened the 3 files in To_Review, and the June invoice still has to be moved there before review. |
| 6. Nothing deleted without approval | ✔ | 47 + 1 = 48 files are present, as at the start, and the duplicate was kept in To_Review. To confirm for good, I will match the full change log (48 rows) against the file list. |

### Question 5 — Decision

Can this go to the accountant today? **No.**

The delivery fails five of the six sign-off checks: a misfiled signed contract, a Q2 invoice counted in Q3, an amount excluding VAT, a missing receipt and an arithmetic error give a total overstated by €124 on the rows I checked alone. With 4 errors in the 8 log rows I could see, the rest of the folder cannot be trusted on a sample, so it goes back to Cowork with the correction message and will only be sent once the re-check passes.

### Question 6 — Re-check plan

I will re-run all four layers, because every layer found at least one error and each correction changes something another layer depends on:

- **Count**: moving three files changes four folder counts; I expect 19 / 14 / 5 / 6 / 4, root 0, total 48, and a spreadsheet with as many rows as files in Invoices + Receipts.
- **Structure**: the renamed files (Lumina invoice, Rossi contract, IMG_4471) and the 40 log rows I have not seen must follow YYYY-MM-DD_Supplier_DocType_Amount.
- **Sample**: re-open the three moved files, then open every file in Contracts and To_Review (high stakes) plus a fresh sample of at least 5 invoices and receipts, including the Lumina €620 and Tissus Mars €890 files.
- **Content**: trace every spreadsheet row, not a sample, recompute the total independently of Cowork's formula (€3,181 for the five rows checked here), and read the rewritten memo to make sure its counts and total match the folders and the sheet.

# Week 6 — Day 4 — Exercises XP: Cross-Referenced Analysis

**Name:** Leeroy Benaich
**Date:** 01/12/2026
**Instructor:** Maksim Chalov

*Harborview Catering Ltd, March 2026 (fictional). Comparing the supplier invoice log (File A) against the bank statement (File B) before the March close.*


> **Method note (honesty):** the answers in this document were prepared with the help of Claude through **Claude Code** (Anthropic's assistant on my computer), not in a claude.ai account or Project. The texts labelled as Claude's answers or outputs were produced in that session; the "first drafts" and "first runs" are reconstructed to show the refinement steps, not copied from saved claude.ai chats.

---

## Exercise 1 — Frame and Clean

### Question 1 — The Comparison Brief

The bank statement (File B) is my source of truth for what was paid, because it is produced independently by the bank and records cash that actually left the account, while the invoice log is typed by hand and records what we owe. The join key is the invoice number reduced to its four digits (INV-2038, INV2038 and 2040 all become plain digits); when a bank line carries no reference, I fall back to standard supplier name plus exact amount, within 7 days of the invoice date. The unit of comparison is one invoice against one bank payment line, in pounds sterling including VAT, at transaction level rather than supplier totals. A difference below £1.00 on a line (rounding, bank charges) goes to an appendix instead of the main table, and a payment date up to 7 days after the invoice date is normal timing, not a difference. I will deliver a discrepancy table covering every row of both files and a bridge from the invoice log total to the bank total that closes to the penny.

### Question 2 — Normalised File B

All 13 rows. Standard supplier names are the File A spellings (the office manager's master list), with Blue Harbor Foods Ltd mapped to Blue Harbour Foods.

| DATE (YYYY-MM-DD) | SUPPLIER (STANDARD NAME) | REFERENCE (DIGITS ONLY) | AMOUNT | NOTE |
|---|---|---|---|---|
| 2026-03-04 | Blue Harbour Foods | 2038 | 1845.60 | Reference drift (hyphen dropped); date format; number format (thousands comma); name variant (upper case) |
| 2026-03-05 | Meridian Linen Hire | 2039 | 420.00 | Reference drift (hyphen dropped); date format; name variant (upper case, "Hire" missing) |
| 2026-03-09 | Coldstream Seafood | 2040 | 2310.75 | Reference drift ("INV-" prefix dropped); date format; number format; name variant (upper case) |
| 2026-03-10 | Ravensworth Wines | 2041 | 1980.00 | Reference drift (hyphen dropped); date format; number format; name variant (upper case) |
| 2026-03-10 | Ravensworth Wines | 2041 | 1980.00 | Same four fixes as the row above; identical line kept, not deleted (possible duplicate payment, tested in Exercise 2) |
| 2026-03-12 | Blue Harbour Foods | 2042 | 967.20 | Reference drift ("INV-" prefix dropped); date format; name variant ("Harbor" spelling + "Ltd" suffix, upper case) |
| 2026-03-13 | Pinepoint Paper Goods | 2043 | 388.40 | Reference drift ("INV-" prefix dropped); date format; name variant (upper case, "Goods" missing) |
| 2026-03-17 | Coldstream Seafood | 2044 | 1420.00 | Reference drift (hyphen dropped); date format; number format; name variant (upper case) |
| 2026-03-19 | Meridian Linen Hire | 2045 | 420.00 | Reference drift (hyphen dropped); date format; name variant (upper case, "Hire" missing) |
| 2026-03-20 | Harbourside Van Rental | NONE | 615.00 | No reference in the description (NONE); date format; name variant (upper case); supplier absent from File A, so a new standard name was created |
| 2026-03-23 | Halden Fuel Services | 2046 | 733.15 | Reference drift (hyphen dropped); date format; name variant (upper case) |
| 2026-03-26 | Ravensworth Wines | 2047 | 2145.90 | Reference drift (hyphen dropped); date format; number format; name variant (upper case) |
| 2026-03-27 | Pinepoint Paper Goods | 2048 | 512.80 | Reference drift ("INV-" prefix dropped); date format; name variant (upper case, "Goods" missing) |

Checked and not found: **hidden characters** (none visible in the text as provided; every field was trimmed anyway) and **granularity gap** (each bank line is one payment for one invoice; no batched or split payments).

### Question 3 — Distinct suppliers in File B

| Field | Your answer |
|---|---|
| Number of distinct suppliers | **7** — Blue Harbour Foods, Meridian Linen Hire, Coldstream Seafood, Ravensworth Wines, Pinepoint Paper Goods, Halden Fuel Services, Harbourside Van Rental |
| How many distinct spellings you counted | **8** — BLUE HARBOUR FOODS, BLUE HARBOR FOODS LTD, MERIDIAN LINEN, COLDSTREAM SEAFOOD, RAVENSWORTH WINES, PINEPOINT PAPER, HARBOURSIDE VAN RENTAL, HALDEN FUEL SERVICES |
| Which spellings you merged, and why | BLUE HARBOUR FOODS and BLUE HARBOR FOODS LTD are one supplier: "Harbor" is the US spelling of the same word, "Ltd" is only the legal suffix, the invoice numbers run in the same sequence (2038, 2042) and the goods are the same. HARBOURSIDE VAN RENTAL was **not** merged: sharing the word "Harbour" does not make it the same company, and it sells van hire, not food. |

### Question 4 — The row-count difference

**Rows in File A: 12. Rows in File B: 13.** The difference is explained by the bank paying INV-2041 twice (+1) and paying Harbourside Van Rental with no invoice in the log (+1), while INV-2049, dated 30 March, was not yet paid at month end (−1): 12 + 1 + 1 − 1 = 13.

---

## Exercise 2 — Match, Bridge, and the Use Case

### Question 1 — The discrepancy table

Difference = Amount B − Amount A. Fourteen rows: 13 transaction rows (12 invoice numbers + 1 unreferenced bank line) plus 1 row for the finding with no amount.

| REFERENCE | IN A? | IN B? | AMOUNT A | AMOUNT B | DIFFERENCE | TYPE | ONE-LINE CAUSE |
|---|---|---|---|---|---|---|---|
| 2038 | Yes | Yes | 1,845.60 | 1,845.60 | 0.00 | MATCHED | — |
| 2039 | Yes | Yes | 420.00 | 420.00 | 0.00 | MATCHED | — |
| 2040 | Yes | Yes | 2,310.75 | 2,310.75 | 0.00 | MATCHED | — |
| 2041 | Yes | Yes (×2) | 1,980.00 | 3,960.00 | +1,980.00 | DUPLICATE | Same invoice paid twice, two identical bank lines on 10/03 |
| 2042 | Yes | Yes | 967.20 | 967.20 | 0.00 | MATCHED | — |
| 2043 | Yes | Yes | 388.40 | 388.40 | 0.00 | MATCHED | — |
| 2044 | Yes | Yes | 1,240.00 | 1,420.00 | +180.00 | VALUE MISMATCH | Paid 1,420.00 against a 1,240.00 invoice: "2" and "4" transposed at payment entry |
| 2045 | Yes | Yes | 420.00 | 420.00 | 0.00 | MATCHED | — |
| 2046 | Yes | Yes | 733.15 | 733.15 | 0.00 | MATCHED | — |
| 2047 | Yes | Yes | 2,145.90 | 2,145.90 | 0.00 | MATCHED | — |
| 2048 | Yes | Yes | 512.80 | 512.80 | 0.00 | MATCHED | — |
| 2049 | Yes | No | 1,876.45 | — | −1,876.45 | MISSING IN B | Invoice dated 30/03 not paid by 31/03: timing (other invoices were paid 2–4 days after their date), due in April |
| NONE (Harbourside Van Rental) | No | Yes | — | 615.00 | +615.00 | MISSING IN A | Payment on 20/03 with no invoice, no reference and a supplier unknown to the log: unsupported, possible fraud until an invoice is produced |
| 2042 (supplier name) | Yes | Yes | n/a | n/a | n/a (no cash) | CLASSIFICATION MISMATCH | Same supplier held as "Blue Harbor Foods Ltd" instead of "Blue Harbour Foods" in both the log and the bank payee list |

Coverage: the 12 rows of File A appear once each; the 13 rows of File B appear once each (bank rows 4 and 5 both sit on the 2041 line).

### Question 2 — The bridge

| LINE | AMOUNT (£) |
|---|---|
| File A total — supplier invoice log (12 invoices) | 14,840.25 |
| + Duplicate payment of INV-2041, Ravensworth Wines (10/03) | 1,980.00 |
| + Overpayment on INV-2044, Coldstream Seafood (paid 1,420.00, invoiced 1,240.00) | 180.00 |
| + Payment with no invoice, Harbourside Van Rental (20/03) | 615.00 |
| − INV-2049, Coldstream Seafood, invoiced 30/03 and not yet paid (timing) | 1,876.45 |
| **= File B total — bank statement (13 payments)** | **15,738.80** |

Check: 14,840.25 + 1,980.00 + 180.00 + 615.00 − 1,876.45 = 15,738.80, equal to the bank total. Net gap: 15,738.80 − 14,840.25 = **898.55**, fully explained by the four lines above.

### Question 3 — Most cash at risk

The single finding with the most cash at risk is the **duplicate payment of INV-2041 to Ravensworth Wines: £1,980.00** that left the account for goods already paid for. Harborview can realistically get back **£2,160.00**: the £1,980.00 duplicate plus the £180.00 overpayment on INV-2044, both backed by documents (one invoice, two payments; one invoice at 1,240.00, one payment at 1,420.00). The £615.00 Harbourside payment is not recoverable yet, because we do not know what it is: if it was a genuine van hire it is a missing invoice, not a loss; if nobody ordered it, it can only be pursued through a bank recall or a fraud report. The £1,876.45 on INV-2049 is not a recovery at all: it is money we still owe. The recoverable £2,160.00 is larger than the £898.55 net gap because the unpaid INV-2049 hides the overpayments.

### Question 4 — The finding worth nothing

The finding is the **classification mismatch on INV-2042**: Blue Harbour Foods is recorded as a second supplier, "Blue Harbor Foods Ltd", in the log and in the bank payee list. It still belongs in the report because two records for one supplier split its spend (£967.20 of its £2,812.80 in March sits under the wrong name) and let a duplicate-payment check that runs per supplier miss the same invoice paid under both names, which is exactly how the next INV-2041 slips through.

### Question 5 — The three real use cases

| USE CASE | CLOSEST DISCREPANCY TYPE | CONTROL THAT WOULD HAVE CAUGHT IT |
|---|---|---|
| Public Health England, 2020 | MISSING IN B — records present in the source files never reached the target file | A record-count control total: rows received from the labs compared with rows loaded into the system on every file, with any shortfall blocking the load |
| Post Office Horizon | VALUE MISMATCH — the same branch account, two different balances (system versus branch cash count) | An independent reconciliation of Horizon's transaction log against the branch's own cash and stock records, with every difference investigated before any shortfall was charged to a postmaster |
| ACFE — 12 months to detection | MISSING IN A — payments with no genuine invoice or order behind them (fictitious suppliers, billing schemes), like Harbourside Van Rental here | A monthly bank-to-ledger reconciliation reviewed by someone outside accounts payable, flagging every payment that has no matching approved invoice |

---

## Verification

| Field | Your answer |
|---|---|
| Output rows expected vs produced | Expected **14** (12 invoice numbers + 1 unreferenced bank line + 1 no-cash finding). Produced **14**. All 12 File A rows and all 13 File B rows are placed exactly once. |
| File A total you calculated yourself | **£14,840.25** — rows 1–6: 1,845.60 + 420.00 + 2,310.75 + 1,980.00 + 967.20 + 388.40 = 7,911.95; rows 7–12: 1,240.00 + 420.00 + 733.15 + 2,145.90 + 512.80 + 1,876.45 = 6,928.30; total 14,840.25 |
| File B total you calculated yourself | **£15,738.80** — rows 1–7: 1,845.60 + 420.00 + 2,310.75 + 1,980.00 + 1,980.00 + 967.20 + 388.40 = 9,891.95; rows 8–13: 1,420.00 + 420.00 + 615.00 + 733.15 + 2,145.90 + 512.80 = 5,846.85; total 15,738.80 |
| Three rows you traced by hand | **2044:** File A row 7 (INV-2044, Coldstream Seafood, 13/03/2026, 1,240.00) against File B row 8 (17/03/2026, COLDSTREAM SEAFOOD INV2044, 1,420.00): +180.00, same digits in a different order. **2041:** File A row 4 (INV-2041, Ravensworth Wines, 1,980.00) against File B rows 4 and 5 (both 10/03/2026, RAVENSWORTH WINES INV2041, 1,980.00): one invoice, two payments. **Harbourside:** File B row 10 (20/03/2026, HARBOURSIDE VAN RENTAL, 615.00) has no reference, and no supplier of that name appears in File A rows 1–12. |
| AI assistant used, and for which steps | Claude (Anthropic), used through Claude Code rather than claude.ai; the tables were given as text, never as screenshots. Used for: normalising File B, the first-pass match and drafting the one-line causes. Not trusted on arithmetic: both totals, the bridge and the row counts were recomputed independently (Python on a CSV copy of the tables, plus the hand sums above), and all agreed. |
| Anything the assistant got wrong | No figure was wrong: every total, difference and row count agreed with the independent recomputation. Two judgement calls I checked rather than accepted: (1) INV-2049 is timing, not an error, because the other 11 invoices were paid 2 to 4 days after their date and this one is dated 30/03; (2) the £615.00 is listed as unidentified, not recoverable, because nothing in either file proves it is wrong, only that it is unsupported. |

**Prompt used (tables given as text):**

```
You are helping me close the March 2026 books for Harborview Catering Ltd.
Below are two tables pasted as text: File A (supplier invoice log, amounts
incl. VAT, dates day-first) and File B (bank statement, payments out only).

1. Normalise File B: dates to YYYY-MM-DD, one standard supplier name
   (use the File A spelling), reference reduced to digits (NONE if absent),
   plain amounts. For each row, name every dirt pattern fixed: date format,
   number format, name variant, reference drift, hidden characters,
   granularity gap.
2. Match A against B on the 4-digit invoice reference; fallback for lines
   without a reference: supplier + exact amount within 7 days.
3. Classify every row of both files as exactly one of: MATCHED, MISSING IN B,
   MISSING IN A, VALUE MISMATCH, DUPLICATE, CLASSIFICATION MISMATCH, with
   Amount A, Amount B, Difference (B - A) and a one-line cause.
4. Give both file totals and a bridge from the A total to the B total with
   no "other differences" line.
Show your arithmetic. Do not round. If something cannot be explained from
the two tables, say so instead of guessing.

[File A table pasted here]
[File B table pasted here]
```

**Summary of the result (prepared with Claude Code):**

```
Totals: File A = 14,840.25 (12 rows); File B = 15,738.80 (13 rows);
gap B - A = 898.55.
Matched: 2038, 2039, 2040, 2042, 2043, 2045, 2046, 2047, 2048 (9 refs).
DUPLICATE       2041  +1,980.00  bank rows 4 and 5 identical (10/03)
VALUE MISMATCH  2044    +180.00  1,240.00 invoiced, 1,420.00 paid
MISSING IN B    2049  -1,876.45  invoiced 30/03, not paid by 31/03 (timing)
MISSING IN A    NONE    +615.00  Harbourside Van Rental, no invoice/reference
CLASSIFICATION  2042       0.00  "Blue Harbor Foods Ltd" = Blue Harbour Foods
Bridge: 14,840.25 + 1,980.00 + 180.00 + 615.00 - 1,876.45 = 15,738.80
```

*Harborview Catering Ltd is fictional, created for this MasterClass. All references, dates and amounts are invented.*

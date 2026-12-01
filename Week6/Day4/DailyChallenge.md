# Week 6 — Day 4 — Daily Challenge: The One-Page Reconciliation Summary

**Name:** Leeroy Benaich
**Date:** 01/12/2026
**Instructor:** Maksim Chalov

*To: CFO, Harborview Catering Ltd — March 2026 close — sent Thursday 2 April 2026, evening. Files: A = supplier invoice log, B = bank statement, C = purchase order register.*


> **Method note (honesty):** the answers in this document were prepared with the help of Claude through **Claude Code** (Anthropic's assistant on my computer), not in a claude.ai account or Project. The texts labelled as Claude's answers or outputs were produced in that session; the "first drafts" and "first runs" are reconstructed to show the refinement steps, not copied from saved claude.ai chats.

---

## Exercise 1 — The One-Page Summary

### 1. Headline

**£2,160.00 of March payments is recoverable now: a £1,980.00 duplicate payment to Ravensworth Wines (INV-2041) and a £180.00 overpayment to Coldstream Seafood (INV-2044).** A further £615.00 paid to Harbourside Van Rental has no invoice, no PO and no reference; the net gap of £898.55 looks smaller only because Coldstream Seafood's INV-2049 (£1,876.45) is not paid yet.

### 2. The bridge

| Line | Amount (£) |
|---|---|
| Invoice log total (File A, 12 invoices) | 14,840.25 |
| + Duplicate payment, INV-2041, Ravensworth Wines | 1,980.00 |
| + Unsupported payment, Harbourside Van Rental, 20/03 | 615.00 |
| + Overpayment, INV-2044, Coldstream Seafood (1,420.00 paid, 1,240.00 due) | 180.00 |
| − INV-2049, Coldstream Seafood, dated 30/03, unpaid at 31/03 (timing) | 1,876.45 |
| **= Bank statement total (File B, 13 payments)** | **15,738.80 ✓** |

14,840.25 + 1,980.00 + 615.00 + 180.00 − 1,876.45 = 15,738.80 = bank total. Difference: 0.00.

### 3. Exceptions

Pairs: **log ↔ bank** = File A against File B; **PO ↔ log** = PO register (first) against invoice log (second).

| # | FINDING | TYPE | AMOUNT (£) | CASH GONE? | CAUSE | OWNER | ACTION |
|---|---|---|---|---|---|---|---|
| 1 | INV-2041 released on two payment runs, both 10 March | DUPLICATE (log ↔ bank) | 1,980.00 | Yes | Same invoice in two runs | AP clerk | Recovery request to Ravensworth Wines by 3 April |
| 2 | £615.00 to Harbourside Van Rental, 20 March | MISSING IN A (log ↔ bank) | 615.00 | Yes | No invoice, no PO, no reference; supplier unknown | Finance manager | Find requester and invoice by 7 April, else bank recall + fraud report |
| 3 | INV-2048 Pinepoint Paper Goods paid with no PO | MISSING IN A (PO ↔ log): invoice without PO | 512.80 | Yes, but owed: not a loss | Bought outside the PO process | Budget holder | Retrospective PO for CFO approval by 3 April |
| 4 | INV-2044 paid 1,420.00; invoice and PO-784 say 1,240.00 | VALUE MISMATCH (log ↔ bank) | 180.00 | Yes | Digits transposed at payment entry | AP clerk | Deduct £180.00 from INV-2049 payment (pay £1,696.45) |
| 5 | INV-2042 is £967.20; PO-782 approved £850.00 | VALUE MISMATCH (PO ↔ log) | 117.20 | Yes, but owed: not a loss | Invoiced 13.8% above PO; paid without variance approval | Budget holder | CFO approves or disputes by 3 April |
| 6 | Blue Harbour Foods also held as "Blue Harbor Foods Ltd" | CLASSIFICATION MISMATCH (log ↔ bank, PO ↔ log) | **0.00 — NO CASH** | No | Two supplier records for one supplier | AP clerk | Merge into one supplier record by 10 April |

| Field | Your answer |
|---|---|
| Total at risk | **£2,775.00** (1,980.00 + 615.00 + 180.00). The £630.00 paid outside approval (#3 and #5) is owed to suppliers, not at risk. |
| Of which recoverable today | **£2,160.00** (1,980.00 + 180.00) |
| Of which unidentified | **£615.00** (Harbourside Van Rental) |
| Item that is not an exception (and why) | **INV-2049, £1,876.45:** a bridge line only. Approved on PO-788, dated 30/03, normal 2–4 day payment lag, due in early April. Likewise PO-789 (Thornbury Glassware, £1,150.00) is an open PO with no invoice yet: no cash, an April commitment. |

### 4. The ask

1. **Authorise** recovery of £2,160.00 by Friday 3 April 2026: a £1,980.00 refund request to Ravensworth Wines and a £180.00 deduction from Coldstream Seafood's INV-2049 payment.
2. **Authorise** a payment stop on Harbourside Van Rental and, if no invoice and requester are produced by Tuesday 7 April 2026, a bank recall of the £615.00.
3. **Approve or reject** by Friday 3 April 2026 the £630.00 spent outside approval: £117.20 above PO-782 (Blue Harbour Foods) and £512.80 with no PO (Pinepoint Paper Goods).

### 5. Will it happen again in April?

Yes: nothing that caused March's errors has changed, so April will repeat them unless a control is in place before the next payment run. The first control I would add is a three-way match at payment release (no payment leaves unless the invoice number, the amount and an approved PO agree, and the invoice number has not been paid before), which would have stopped the £1,980.00 duplicate, the £180.00 overpayment, the £615.00 Harbourside payment and the £630.00 of unapproved spend before the cash left. It would not catch the split Blue Harbour supplier record, a payment made outside the payment run (we do not yet know whether the Harbourside payment was one), or someone able to raise both a PO and a matching invoice: those need a supplier-master clean-up and a separation of duties.

---

## Exercise 2 — The 60-Second Briefing

March costs us £2,160 that we can get back today: Ravensworth Wines was paid £1,980 twice for the same invoice, and Coldstream Seafood was overpaid £180 because two digits were swapped. A further £615 went to Harbourside Van Rental with no invoice, no purchase order and no reference. That is the one thing I cannot explain yet, so I am treating it as suspect until someone produces an invoice by Tuesday. The rest of the gap is timing: Coldstream's last March invoice is not paid yet. Every pound is on the bridge. I need your signature on the £1,980 refund request and the £180 offset, and your authority to recall the £615 if nothing turns up.

**Word count: 116**

---

## Exercise 3 — The Verification Note

| Field | Your answer |
|---|---|
| File A total, File B total, and the difference | File A **£14,840.25** (12 rows); File B **£15,738.80** (13 rows); difference **£898.55** (bank higher). Hand sums: A rows 1–6 = 7,911.95, rows 7–12 = 6,928.30; B rows 1–7 = 9,891.95, rows 8–13 = 5,846.85. |
| Bridge closing figure vs the bank total | Bridge closes at **15,738.80**; bank total **15,738.80** ✓ (difference 0.00) |
| Row accounting across all three files | **Log ↔ bank:** 12 log rows, 13 bank rows. 10 matched at the same amount; exceptions: 1 duplicate (bank row 5), 1 value mismatch (INV-2044), 1 bank payment with no invoice (Harbourside); 1 timing item (INV-2049, not an exception). 10 + 1 + 1 = 12 log rows; 10 + 1 + 1 + 1 = 13 bank rows. **PO ↔ log:** 12 POs. 10 matched at the same amount; 1 value mismatch (PO-782); 1 open PO with no invoice (PO-789, not an exception); 1 invoice with no PO (INV-2048). **Total: 6 exceptions, 5 with cash and 1 with no cash.** |
| Three rows you traced by hand | **INV-2044:** log row 7 (Coldstream Seafood, 13/03/2026, 1,240.00) = PO-784 (1,240.00), but bank row 8 (17/03/2026, COLDSTREAM SEAFOOD INV2044) = 1,420.00: +180.00. **INV-2042:** log row 5 (Blue Harbor Foods Ltd, 967.20) = bank row 6 (967.20), but PO-782 (Blue Harbour Foods) approved 850.00: +117.20, and the PO confirms the two names are one supplier. **Harbourside:** bank row 10 (20/03/2026, HARBOURSIDE VAN RENTAL, 615.00) has no reference and does not appear in the log or the PO register. |
| AI assistant used, and for which steps | Claude (Anthropic), used through Claude Code rather than claude.ai, with the three tables given as text. Used for normalising references and supplier names, the first-pass three-way match and drafting the page. Totals, the bridge and every row count were recomputed independently (Python on a CSV copy of the tables, plus the hand sums above). |
| Anything the assistant got wrong | No figure was wrong: every total and count agreed with the independent recomputation. What I checked myself rather than accepted: INV-2049 is timing, not an exception (11 of 12 invoices were paid 2–4 days after their date); the £615.00 is unidentified, not recoverable, since nothing proves it is wrong, only that it is unsupported; and the £630.00 paid outside approval is a control breach, not cash at risk, since the suppliers did invoice those amounts. |

---

## Appendix — Prompt used and full match list

```
Three tables follow as text: File A (supplier invoice log, March 2026),
File B (bank statement, payments out) and File C (purchase order register).
1. Normalise references to 4 digits and supplier names to the File A spelling.
2. Match A against B on reference, and C against A on expected invoice.
3. Classify each difference as MISSING IN B, MISSING IN A, VALUE MISMATCH,
   DUPLICATE or CLASSIFICATION MISMATCH, and state the pair (log <-> bank or
   PO <-> log) for every row.
4. Give the three totals and a bridge from the A total to the B total with no
   "other" line. Show the arithmetic; do not round.
5. Separate cash that can be recovered, cash that is unexplained, and timing.
```

| Ref | Log (A) | Bank (B) | PO (C) | Result |
|---|---|---|---|---|
| 2038 | 1,845.60 | 1,845.60 | PO-778 1,845.60 | Matched |
| 2039 | 420.00 | 420.00 | PO-779 420.00 | Matched |
| 2040 | 2,310.75 | 2,310.75 | PO-780 2,310.75 | Matched |
| 2041 | 1,980.00 | 1,980.00 × 2 | PO-781 1,980.00 | Duplicate payment |
| 2042 | 967.20 | 967.20 | PO-782 850.00 | Above PO by 117.20; supplier name split |
| 2043 | 388.40 | 388.40 | PO-783 388.40 | Matched |
| 2044 | 1,240.00 | 1,420.00 | PO-784 1,240.00 | Overpaid 180.00 |
| 2045 | 420.00 | 420.00 | PO-785 420.00 | Matched |
| 2046 | 733.15 | 733.15 | PO-786 733.15 | Matched |
| 2047 | 2,145.90 | 2,145.90 | PO-787 2,145.90 | Matched |
| 2048 | 512.80 | 512.80 | none | No PO |
| 2049 | 1,876.45 | not paid | PO-788 1,876.45 | Timing (April) |
| NONE | none | 615.00 (Harbourside) | none | Unsupported payment |
| none yet | none | none | PO-789 1,150.00 (Thornbury Glassware) | Open PO, no invoice |

*Harborview Catering Ltd and every company named in this challenge are fictional, created for this MasterClass. All references, dates and amounts are invented.*

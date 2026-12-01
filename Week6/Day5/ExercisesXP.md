# XP Exercises — Delegating a Complete Task to Cowork

Week 6 · Day 5 · Exercises 1 and 2

Name: Leeroy Benaich

Date: 01/12/2026

Instructor: Maksim Chalov

---

## Exercise 1 — Map a Real Use Case to the Delegation Loop

Sources: Karen Spinner's 2,200-file Downloads clean-up (Wondering About AI) and Claude Academy's "organize files by what's in them" use case.

### Question 1 — Evidence for each loop step

| Loop step | Evidence in the use cases |
|---|---|
| 1. Brief | Karen asked Cowork to organize about 2,200 files in her Downloads folder; Claude Academy: "describe the task" once folder access is given. Her lesson: be specific. |
| 2. Plan | Cowork proposed a structure of 11 main folders with subfolders before touching any file (Karen). |
| 3. Approve | Cowork waited for Karen's approval before moving anything; her lesson: review the plan before approving. |
| 4. Execute | Cowork moved files into the folders, renamed badly named files and flagged old installers for removal (flagged, not deleted). |
| 5. Check | Karen's review surfaced credential files stored in the wrong place; Claude Academy: review the summary of created folders and cleaned-up items, open sample files, increase scrutiny for contracts and tax forms. |
| 6. Validate | Not mentioned as an explicit sign-off. The closest evidence is Claude Academy's "refine with follow-up prompts" until the result is acceptable. |

### Question 2 — Workspace-preparation step

Back up the folder before giving Cowork access to it (Karen Spinner's first lesson), and grant access to that folder only (Claude Academy).

### Question 3 — Risk if Check were skipped

Without the Check step, the credential files would have stayed unnoticed in the wrong place inside a newly organised folder, and any wrong rename or wrongly flagged installer would have been accepted as final.

---

## Exercise 2 — Write Dana's Five-Part Brief

Scenario (fictional): Maison Lumière, Q3_Admin_Inbox, 48 files to sort, file and turn into an expense spreadsheet and a memo for the accountant. The sample does not give a year; I use 2025, as in the Daily Challenge data.

### Question 1 — The brief

| Field | Your answer |
|---|---|
| Workspace preparation | (1) Take Dana_passport.pdf (file 8) out of the folder before connecting it: it is personal ID data, not a Q3 document, and Cowork has no reason to read it. Store it in Dana's private folder. (2) Scan the rest of the folder for other personal files (IDs, payslips, bank details) and remove them too. (3) Copy the cleaned folder to Q3_Admin_Inbox_BACKUP outside Cowork's reach, and create a working copy Q3_Admin_Work. (4) Write down the starting count of the working copy (47 files once the passport is removed). (5) Make sure every file is fully downloaded locally (no cloud placeholders). (6) Grant Cowork access to Q3_Admin_Work only. |
| Goal | Turn Q3_Admin_Work into a renamed, filed folder plus an expense spreadsheet and a one-page memo that the accountant can use on Friday without asking Dana a single question. |
| Inputs | Only the folder Q3_Admin_Work. Off-limits: the backup, every other folder on the computer, email, the web, and any value not written in the files themselves (no guessing amounts, dates or suppliers). |
| Rules | (1) Naming: YYYY-MM-DD_Supplier_DocType_Amount.ext. Date = date printed on the document (signature date for contracts, sending date for quotes), month and day always two digits. Supplier = supplier name, or client name for quotes (ClientBaron), written in CamelCase without spaces or accents. DocType = Invoice, Receipt, Contract or Quote. Amount = total including VAT, in euros, no symbol or separator (1488), cents after a hyphen (38-50). Keep the original extension. (2) Folders: Invoices, Receipts, Contracts, Quotes, To_Review. Every file ends in exactly one folder; nothing stays at the root. (3) Never delete or overwrite a file. (4) Duplicates: keep the first copy in its folder; rename the copy with the pattern plus the suffix _duplicate, move it to To_Review and note in the log which file it duplicates. (5) Files dated outside 1 July–30 September: rename with the pattern, move to To_Review, keep them out of the spreadsheet. (6) Files Cowork cannot classify, cannot read, or whose date or amount is not visible: keep the original name, move to To_Review, write the reason in the log. (7) Spreadsheet: one row per Q3 invoice and receipt only; quotes and contracts are not expenses. |
| Deliverables | (1) Every file renamed and in one of the five folders; files in folders = 47, root empty. (2) Q3_Expenses.xlsx: one row per Q3 invoice and receipt with date, supplier, document type, amount including VAT and new file name; total calculated with a SUM formula; number of rows = files in Invoices + Receipts. (3) Change_Log.xlsx: one row per file with old name, new name, folder and, for To_Review, the reason; 47 rows. (4) Memo_Q3_Accountant.docx, one page: files per folder, Q3 total, the To_Review list with reasons, open questions. (5) A final message giving the count per folder, the total and every point Cowork is unsure about, never just "no issues found". |
| Checkpoints | (1) Before renaming or moving anything: show the plan (folders, number of files per folder, five example renames) and wait for my "go". (2) Stop and ask if a file contains personal data (ID, bank details, health). (3) Stop and ask if a contract or signed document is hard to classify, or if a document could be either a quote or a contract. (4) Stop and ask if the amount including VAT is unclear (only the excl. VAT amount, or two different totals). (5) Stop and ask if more than 5 files would go to To_Review, or if any step would delete or overwrite a file. (6) Before writing the memo: show me the spreadsheet total and the To_Review list. |

### Question 2 — Test your rules

| Sample file | New name | Folder |
|---|---|---|
| File 1 — scan_0012.pdf | 2025-07-03_AtelierRossi_Invoice_1488.pdf | Invoices |
| File 3 — Invoice(3)copy.pdf | 2025-07-19_LuminaLighting_Invoice_620_duplicate.pdf (log: duplicate of file 2) | To_Review |
| File 5 — IMG_4471.jpg | The sample shows no date: Cowork reads it on the photo. If legible, e.g. 12 August: 2025-08-12_PapeterieNord_Receipt_38.jpg. If no date is legible: keep IMG_4471.jpg. | Receipts if the date is legible; otherwise To_Review |
| File 7 — scan_0031.pdf | 2025-06-28_LuminaLighting_Invoice_[amount].pdf, with the amount read on the invoice (the sample does not give it) | To_Review (previous quarter, not in the spreadsheet) |

### Question 3 — Full brief, ready to paste into Cowork

```text
Goal: turn the folder Q3_Admin_Work (47 files, July to September 2025) into a renamed, filed folder, plus an expense spreadsheet and a one-page memo that our accountant can use on Friday without asking me any question. Inputs: use only Q3_Admin_Work; do not open any other folder, email or web page, and never guess a value that is not written in a file. Rules: rename every file YYYY-MM-DD_Supplier_DocType_Amount.ext, where the date is the date printed on the document (signature date for contracts, sending date for quotes) with a two-digit month and day, Supplier is the supplier name (the client name for quotes, e.g. ClientBaron) in CamelCase without spaces or accents, DocType is Invoice, Receipt, Contract or Quote, and Amount is the total including VAT in euros with no symbol or separator (cents after a hyphen, e.g. 38-50); keep the original extension. File everything into exactly five folders: Invoices, Receipts, Contracts, Quotes, To_Review; nothing may stay at the root. Never delete or overwrite a file. For a duplicate, keep the first copy in its folder, rename the copy with the pattern plus _duplicate, move it to To_Review and note in the log which file it duplicates. A file dated outside 1 July to 30 September is renamed with the pattern, moved to To_Review and left out of the spreadsheet. A file you cannot classify or read, or whose date or amount is not visible, keeps its original name and goes to To_Review with the reason in the log. Deliverables: (1) all files renamed and filed, 47 files in folders and none at the root; (2) Q3_Expenses.xlsx with one row per Q3 invoice and receipt only (date, supplier, document type, amount including VAT, new file name) and a total calculated with a SUM formula, with as many rows as there are files in Invoices and Receipts; (3) Change_Log.xlsx with one row per file: old name, new name, folder and, for To_Review, the reason; (4) Memo_Q3_Accountant.docx, one page: files per folder, Q3 total, To_Review list with reasons, open questions; (5) a final message with the count per folder, the total and everything you are unsure about, never just "no issues found". Checkpoints: before renaming or moving anything, show me your plan (folders, number of files per folder, five example renames) and wait for my "go"; stop and ask me if a file contains personal data such as an ID, bank details or health information, if a signed document could be either a quote or a contract, if the amount including VAT is unclear, if more than 5 files would go to To_Review, or if any step would delete or overwrite a file; before writing the memo, show me the spreadsheet total and the To_Review list.
```

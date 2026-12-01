# Exercises XP: Reading a Contract, Reading a Room

**Name:** Leeroy Benaich
**Date:** 01/12/2026
**Instructor:** Maksim Chalov

Week 6, Day 3: Working With Documents in Claude. Exercises 1 and 2.

Scenario (fictional): I am the Operations Coordinator at Meridian Supplies Ltd, Manchester. I report to Priya Raman, Head of Operations. The course files were read with Claude through Claude Code (not attached to a claude.ai chat): meridian_supplier_agreement.pdf, meridian_q3_budget.xlsx, meridian_client_complaint.docx and meridian_ops_meeting_transcript.docx.


> **Method note (honesty):** the answers in this document were prepared with the help of Claude through **Claude Code** (Anthropic's assistant on my computer), not in a claude.ai account or Project. The texts labelled as Claude's answers or outputs were produced in that session; the "first drafts" and "first runs" are reconstructed to show the refinement steps, not copied from saved claude.ai chats.

---

## XP 1: Brief the director

### 1. My instruction, in full

All five parts: source, role, task, shape, limit.

```
SOURCE
Use only the attached file meridian_supplier_agreement.pdf: the Supply and
Logistics Services Agreement between Meridian Supplies Ltd and Kestrel Logistics
Group Ltd, dated 1 March 2024. Read every clause and all three appendices.

ROLE AND READER
I am the Operations Coordinator at Meridian Supplies. The output is for Priya
Raman, Head of Operations. She has never read this contract and has 90 seconds
to prepare before a renewal call with Kestrel's Account Director, Douglas Hart.
She needs to know where Meridian is exposed.

TASK
Find every clause that creates a deadline, a cost, a cap or a risk for Meridian.
Then answer these five questions, each from the clause that settles it:
1. When does the contract end, and what happens if nobody does anything?
2. By when must notice be given to stop it renewing, and how must that notice
   be sent? Work out the last calendar date and show the calculation.
3. By how much may the supplier raise its prices, and how much warning must it
   give?
4. What delivery performance is promised, and what does Meridian get if the
   supplier misses it?
5. What is the most Meridian could recover if something goes badly wrong?

SHAPE
Two Markdown tables, nothing else.
Table 1 "Where Meridian is exposed": Clause | What it says (one plain sentence)
| Why it matters to Meridian (one sentence). Maximum 9 rows, highest risk first.
Table 2 "The five questions": # | Answer (max 2 sentences) | Clause(s).
Under 550 words in total.

LIMITS
Every row must cite the exact clause or appendix number (e.g. 12.3, Appendix B).
Copy figures, percentages, periods and dates exactly as written; do not round.
If the contract does not answer something, write "Not stated in the contract"
instead of guessing. No legal advice, no negotiating recommendations, and no
information from outside this PDF.
```

### 2. The briefing table (final version, prepared with Claude Code)

**Where Meridian is exposed**

| Clause | What it says | Why it matters to Meridian |
|---|---|---|
| 12.3 | Notice to stop renewal must be given not less than 90 days before the end of the current term; late notice only takes effect a renewal period later. | The last date is 31 December 2026. Miss it and Meridian is tied in until 31 March 2028. |
| 12.4 | Notice goes by recorded delivery to Kestrel's registered office, copied by email to the Appendix C contract manager (Douglas Hart). | An email or a call to Douglas Hart alone is not valid notice. |
| 3.1, 3.2, 3.3 | The initial term ends on 31 March 2027, then renews automatically for 12 months; no termination for convenience before then. | Doing nothing means another full year. |
| 4.4 | Kestrel may raise the Charges once per Contract Year, by no more than 4%, with not less than 60 days' written notice. | Appendix B shows +6.5% (national pallet, £38.40 to £40.90) and +5.9% (Scotland, £44.20 to £46.80), both above the cap. |
| 4.5 | A fuel surcharge is allowed only if the diesel index is more than 8% above its Commencement Date value, and is capped at 3% of the monthly invoice total. | Any surcharge above 3% of an invoice can be challenged. |
| 5.1 | Disputed invoice lines must be notified within 20 Working Days of the invoice date. | Overcharges challenged late may be lost. |
| 7.1 to 7.5 | 98% on time each month; a 2% credit below 98% and 5% below 95%, applied automatically; three consecutive months below 95% is a material breach (12.2). | Credits are the main remedy, and repeated failure is the only early way out. |
| 8.1, 8.3 | Damage must be claimed within 7 days of delivery, with photos; liability is £75 per pallet unless a higher value was declared in writing before collection. | Late claims, or undeclared high-value goods, recover little or nothing. |
| 11.2, 11.3 | Total liability per Contract Year is capped at 125% of the Charges paid in the preceding 12 months; no loss of profit or indirect loss. | Lost business, such as a lost client, cannot be recovered from Kestrel. |

### 3. The five questions answered

| # | Question | Answer | Clause |
|---|---|---|---|
| 1 | When does it end, and what if nobody acts? | It ends on 31 March 2027. If nobody acts, it renews automatically for successive 12-month periods. | 3.1, 3.2 |
| 2 | Notice: by when, and how? | By **31 December 2026** (90 days: 31 + 28 + 31). It must go by recorded delivery to the registered office (Unit 9 Brackley Industrial Park, Leeds LS11 8QR), copied by email to d.hart@kestrellogistics.example. Late notice runs to 31 March 2028. | 12.3, 12.4, Appendix C |
| 3 | Price rises: how much, and how much warning? | Up to 4% once per Contract Year, with not less than 60 days' written notice. The fuel surcharge is separate and capped at 3% of the monthly invoice total. | 4.4, 4.5 |
| 4 | What performance is promised, and the remedy? | 98% within the Delivery Window, measured monthly. Below 98% earns a 2% credit and below 95% a 5% credit, both automatic. Three consecutive months below 95% is a material breach. | 7.1 to 7.5 |
| 5 | The most Meridian could recover? | 125% of the Charges paid in the previous 12 months, per Contract Year, excluding lost profit and indirect loss. For goods, only £75 per pallet unless a higher value was declared in writing. | 11.2, 11.3, 8.3 (11.1: no cap for death, injury or fraud) |

### 4. Verification note

**First run and refinement (reconstructed, not saved from a real chat).** My first instruction asked Claude to "list the main risks in this contract as a table". The result did not answer two of the five questions properly. For question 2 it said only "written notice, 90 days before expiry", with no calendar date and nothing on recorded delivery. For question 5 it quoted the insurance levels in 9.1 (£2,000,000 goods in transit, £5,000,000 public liability) as "what Meridian can recover". That is wrong: 9.1 is cover Kestrel must hold, not a limit on what Meridian can claim. I did not fix the table by hand. I rewrote the instruction to list the five questions word for word, ask for the date calculation and require exact figures, then ran it again. The tables above come from that second run.

**What I opened in the PDF and what I found:**

| Clause opened | Matched? | Note |
|---|---|---|
| 3.1, 3.2, 3.3 | Yes | Commencement 1 April 2024, end 31 March 2027, 12-month automatic renewal, no termination for convenience in the initial term. |
| 4.4 | Yes | 4% cap, once per Contract Year, 60 days' written notice. |
| 4.5 | Yes, after correction | The first run said the cap was "3% of delivery charges". The clause says "3% of the monthly invoice total". The final run uses the contract wording. |
| 5.1 | Yes | 20 Working Days from the invoice date. |
| 7.1 to 7.5 | Yes | 98% target, 2% and 5% credits, automatic, three months below 95% is a material breach. |
| 8.1, 8.2, 8.3 | Yes | 7 days (damage, with photos), 21 days (loss), £75 per pallet. |
| 11.1, 11.2, 11.3 | Yes | 125% of the Charges paid in the preceding 12 months. |
| 12.2, 12.3, 12.4 | Yes | 30-day remedy period, 90 days' notice, recorded delivery plus email copy. |
| Appendix B | Yes | £38.40 to £40.90 (+6.5%), £44.20 to £46.80 (+5.9%). The other four lines are +3.9%, within the cap. |
| Appendix C | Yes | Douglas Hart, Account Director, d.hart@kestrellogistics.example. |

**Date check.** From 31 December 2026 to 31 March 2027 is exactly 90 days, so 31 December 2026 is the last valid day. The contract does not say whether notice counts as given on sending or on receipt, so I would post it in mid-December. Claude's table states the date but not this risk. I added it here rather than in the briefing.

**Cross-check with the budget workbook (Kestrel Invoices Q3 sheet).** All three Q3 invoices (KL-2026-0714, -0815, -0916) bill £40.90 per pallet on 5,629 pallets. The highest rate 4.4 allows is £38.40 × 1.04 = £39.936. On that basis the Q3 overcharge is at least **£5,426.36** (5,629 × £0.964). If no valid 60-day notice was ever given, the whole rise is open to challenge: **£14,072.50** (5,629 × £2.50). The PDF cannot tell us whether notice was given, so the briefing flags the rise without claiming it is invalid.

---

## XP 2: Notes from the noise

### 1. My instruction, in full

```
SOURCE
Use only the attached file meridian_ops_meeting_transcript.docx: the
auto-generated, uncorrected transcript of the Meridian Supplies weekly operations
meeting on Tuesday 6 October 2026, 09:30 to 09:58.

ROLE AND READER
I am the Operations Coordinator. The notes are for Priya Raman, Head of
Operations, who chaired the meeting and will circulate them to the attendees by
lunchtime.

TASK
Pull out what was decided, who is doing what by when, and what was left
unresolved.

SHAPE
Three sections and nothing else, in this order:
1. Decisions made: one line each, naming who made or agreed the decision.
2. Actions: a table with columns What | Owner | Deadline. Write deadlines as
   weekday + full date (e.g. Friday 9 October 2026), worked out from the meeting
   date. If no deadline was stated, write "None set".
3. Open questions: raised in the meeting but not resolved, one line each.

RULES
- If a date was corrected during the meeting, use the corrected date only.
- If an action has no clearly named owner, write UNASSIGNED in the Owner column
  and list it anyway. Do not guess an owner from who was speaking or from who the
  chair seemed to be talking to.
- If someone offered to do something but was not asked to, write their name
  followed by "(offered, not confirmed)".
- Copy figures as they were spoken. Do not add actions, opinions or background
  that are not in the transcript.
```

### 2a. Decisions made

- The Kestrel pallet rate (£40.90 against £38.40 last year, 6.5%, no notice letter found) is a real issue: Daniel writes a note and Priya takes it to Douglas (Priya).
- The August fuel surcharge (£3,891 on about £77,000 of delivery charges, 5% against a 3% cap) goes into the same note (Priya).
- The £57.15 premium collection charge to Harborview will be credited because there is no booking reference against it (proposed by Daniel, agreed by Priya).
- The Harborview damage claim (pallets delivered on the 11th, photos the same afternoon) is accepted, and the cost will be recovered from Kestrel (Priya, after Tom confirmed the seven days).
- The reply to Elena Marsh must own the "out for delivery" tracking problem properly rather than explain it away (Priya).
- Reply timetable: Aisha drafts it for Priya's review by Thursday, and Priya signs it off on Friday morning so it goes out inside the ten working days (Priya).
- The September agency-staff overspend (£52.3k against a £48k budget) is noted, with no action (Priya).
- The Bristol delivery window (9:00 to 13:00 in the contract, site cannot receive before 10:30) is a contract variation, not a complaint, and goes on the list for the Douglas conversation (Priya).

### 2b. Actions

| What | Owner | By when |
|---|---|---|
| Pull the three Q3 Kestrel invoices and the price clause; write a note on the 6.5% pallet rate, the missing notice and the August fuel surcharge | Daniel Okafor | Friday 9 October 2026 |
| Take Daniel's note to Douglas Hart (Kestrel) | Priya Raman | None set |
| Send Marcus the note on the Kestrel discussion he missed | Priya Raman | None set |
| Search the inbox for a Kestrel price-increase notice (January or February) | Aisha Nour (offered, not confirmed) | None set |
| Draft the reply to Elena Marsh (Harborview) for Priya's review | Aisha Nour | Thursday 8 October 2026 |
| Sign off the Harborview reply | Priya Raman | Friday 9 October 2026, morning |
| Recover the cost of the damaged Harborview pallets from Kestrel | Tom Blake | None set |
| Issue the £57.15 credit note to Harborview | UNASSIGNED | None set |
| Add the Bristol delivery-window variation to the list for the Douglas conversation | UNASSIGNED | None set |
| Confirm which of the ~60 shared-drive folders are still in use, for the IT migration | UNASSIGNED (owner parked by Priya) | Before the end of October 2026, or the migration slips to January |

### 2c. Open questions

- Did Kestrel ever send a 60-day price-increase notice? Aisha does not think so, but nobody has checked.
- Who in Ops will review the shared-drive folders? Priya parked it.
- When will Priya raise the Kestrel note with Douglas?
- What will Harborview be told about the late deliveries? It was listed as an issue, but nothing was decided.
- What, if anything, will change about the tracking problem itself? Tom said "we've known that for months", and Aisha said "nobody's ever written it down as a problem".

**To confirm before circulating:** whether the £1,505.94 credit on the September invoice is really the August 5% credit (the numbers say it is not, see the note below); owners for the three UNASSIGNED actions; whether Aisha is doing the inbox search; and that the September fuel surcharge should be added to Daniel's note.

### 3. Verification note

I opened the transcript and the budget workbook (both sheets) and checked the notes line by line.

**The corrected date.** Priya set Daniel's deadline as "Friday the tenth". Tom corrected her: "Ninth. The tenth is a Saturday." The correct date is **Friday 9 October 2026**. The meeting was on Tuesday 6 October 2026, so that Friday is the 9th, and 10 October 2026 is a Saturday. Claude used the 9th. It also worked out "Thursday" for Aisha's draft as Thursday 8 October 2026, which is correct.

**Unassigned actions.** There are three, and the notes list all of them as UNASSIGNED:
1. **The shared-drive folder check.** Priya said "Somebody in Ops needs to do that this month. Let's park who". It has a hard deadline (Marcus: before the end of October, or the migration slips to January) and no owner. It is the action most likely to be forgotten.
2. **The £57.15 credit note.** "Credit it" was decided, but nobody was asked to raise it.
3. **The Bristol variation.** Priya said "Put it on the list for the Douglas conversation" in reply to Tom, but did not name him. In the first run (reconstructed), Claude gave this action to Tom and the credit note to Daniel, which is exactly the guessing the rule forbids. I added "or from who the chair seemed to be talking to" to the rule and ran it again. Both now show UNASSIGNED.

Aisha's inbox search is marked "offered, not confirmed": she said "I can search", but nobody asked her to.

**A claim the numbers do not support.** Daniel says the bigger August credit "did" land on the September invoice: "Fifteen hundred and five pounds ninety-four." The Kestrel invoices sheet shows otherwise:
- £1,505.94 is exactly **2%** of September's delivery charges (£75,296.90 × 2% = £1,505.94). That is the smaller credit for September's 96.6% (Clause 7.2), not the 5% credit for August.
- August's on-time rate was 94.3%, so Clause 7.3 gives 5% of £77,791.80 = **£3,889.59**. The August invoice (KL-2026-0815) shows a service credit of £0.00, and no other Q3 invoice contains it.
- So the August credit has not been applied, even though Clause 7.4 says credits are automatic. That is £3,889.59 missing from the note Daniel is writing.

**Other checks.**
- The fuel figures were right as spoken: August £3,891.59 on £77,791.80 = 5.0%, so £1,557.84 over a 3% cap (£2,333.75). Nobody mentioned September, though: £3,010.00 on £75,296.90 = 4.0%, which is £751.09 over its 3% cap (£2,258.91). July (£2,314.12) is exactly 3.0%. I flagged September for Daniel's note.
- "Second month running we've been under" is supported: July was 98.1%, August 94.3%, September 96.6%. Only one month was below 95%, so Clause 7.5 (three consecutive months) is not triggered.
- Agency staff: "Fifty-two three against forty-eight" matches line OPS-103 (£52,310 against £48,000, +£4,310). Tom's "it's all September" cannot be checked, because the sheet only shows the quarter.
- The budget sheet itself is not reliable yet. Its TOTAL row (£667,900 budget, £697,802 actual, £41,230 variance) does not match its own lines, which add up to £688,900, £724,232 and £35,332. Lines IT-401 and IT-402 are the same "Software licences" entry of £22,400, entered twice. The sheet says "pending sign-off", so I would not quote its totals.
- Not covered in the meeting at all: two of Harborview's requests, the breakdown of the £412.60 fuel surcharge and "what will change operationally before the November review". The reply cannot answer them yet.

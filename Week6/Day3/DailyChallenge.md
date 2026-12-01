# Daily Challenge: The Harborview Response Pack

**Name:** Leeroy Benaich
**Date:** 01/12/2026
**Instructor:** Maksim Chalov

Week 6, Day 3: Working With Documents in Claude. Parts 1 to 4.

Scenario (fictional): I am the Operations Coordinator at Meridian Supplies Ltd. On 2 October 2026, Elena Marsh (Procurement Manager, Harborview Group) sent a formal complaint. The weekly operations meeting discussed it on 6 October 2026. Priya Raman, Head of Operations, wants the reply drafted for her review by Thursday. The files used are meridian_client_complaint.docx, meridian_ops_meeting_transcript.docx and meridian_supplier_agreement.pdf, all attached to the Claude chat.


> **Method note (honesty):** the answers in this document were prepared with the help of Claude through **Claude Code** (Anthropic's assistant on my computer), not in a claude.ai account or Project. The texts labelled as Claude's answers or outputs were produced in that session; the "first drafts" and "first runs" are reconstructed to show the refinement steps, not copied from saved claude.ai chats.

---

## Part 1: The ninety-second brief

### My instruction, in full

```
SOURCE
Use only the attached file meridian_client_complaint.docx: a formal complaint
dated 2 October 2026 from Elena Marsh, Procurement Manager at Harborview Group,
to Priya Raman (account HVG-4471).

ROLE AND READER
I am the Operations Coordinator at Meridian Supplies. The brief is for Priya
Raman, Head of Operations, who has not read the letter and has ninety seconds
before we decide our reply. She needs to see the complaint the way Harborview
sees it, not the way it is laid out on the page.

TASK
Write a brief that gives:
1. One sentence on what has actually gone wrong.
2. Each separate issue, ranked in the order Harborview would rank them, most
   important first. Base the ranking on what the letter says about how much
   each issue matters to Harborview: any statement about who is most unhappy
   outranks the order of the paragraphs. One line per issue with the key facts
   (dates, references, amounts), plus a few words on why it sits at that rank.
3. Exactly what Harborview is asking for, as a numbered list.
4. The response deadline as a calendar date: count working days (Monday to
   Friday) from the date of the letter, and show the count in one line.
5. The one sentence in the letter that best shows how much trouble the
   relationship is in, quoted word for word.

SHAPE
Five short headed sections in that order, under 250 words, plain English,
no introduction.

LIMITS
Use only facts in the letter and copy references and amounts exactly. Do not
suggest replies or remedies, do not assign blame (to Meridian or anyone else),
and do not soften the client's position.
```

**First run and refinement (reconstructed, not saved from a real chat).** My first instruction said "rank the issues by importance". Claude listed them in the letter's order (late deliveries, damage, invoicing, communication) and put the tracking problem last, even though the letter says it is the point Harborview's operations director is "most unhappy about". The instruction was not clear enough about whose ranking counts. I added "the way Harborview sees it" to the reader line and the sentence "any statement about who is most unhappy outranks the order of the paragraphs" to the task, then ran it again.

### The brief (final version, prepared with Claude Code)

**What went wrong.** In August and September Harborview had late deliveries, damaged goods and two disputed invoice charges, and was repeatedly told goods were out for delivery when they were not. Informal complaints fixed nothing.

**The issues, ranked the way Harborview ranks them**
1. **False delivery updates.** Three times they were told a consignment was "on the vehicle and out for delivery" when it had not left the depot. Ranked first: their operations director is "most unhappy" about it.
2. **Late deliveries.** Five consignments outside the window, 4 August to 18 September; three (HVG-88412, HVG-88530, HVG-88604) over a working day late. Portsmouth, 18 September: arrived 16:40 against 08:00–12:00, turned away, redelivered 21 September, after their production date.
3. **Damaged goods.** HVG-88571 (11 September) had two water-damaged pallets. Photos were sent the same day; the only reply was automated.
4. **Invoice MS-2026-3318.** £57.15 premium collection nobody requested; £412.60 fuel surcharge, higher than usual and never notified.

**What they ask for**
1. A written explanation of the August and September late deliveries.
2. A decision on the HVG-88571 damage claim.
3. A credit note for the £57.15 and a breakdown of the £412.60.
4. What will change operationally before the November review.

**Deadline: Friday 16 October 2026.** Ten working days from Friday 2 October (5 to 9 and 12 to 16 October).

**The line that shows the risk:** "However, our contract review is scheduled for November and I will have to report on service performance as it stands."

---

## Part 2: The decision list

### 2a. Decision table

From meridian_ops_meeting_transcript.docx (Tuesday 6 October 2026). The invoicing issue is split into its two charges, because the meeting treated them differently.

| Issue | Decision taken in the meeting | Who decided | Still open? |
|---|---|---|---|
| 1. False "out for delivery" updates | The reply must own the problem properly, not explain it away. Nothing was decided about what changes operationally. | Priya Raman | **Partly.** The wording is decided; the fix is open. Priya (with Aisha) decides. |
| 2. Late deliveries (5 consignments, 4 Aug to 18 Sep) | None. The meeting discussed Kestrel's on-time figures (August 94.3%, September 96.6%) only in terms of Kestrel's credits to Meridian, not what to tell Harborview. | Nobody | **Yes.** The explanation and the operational commitment for November are both undecided. Priya, with Tom, decides. |
| 3. Water-damaged pallets, HVG-88571 | Accept the claim and recover the cost from Kestrel. Tom owns the recovery. | Priya Raman, after Tom confirmed it was "well inside" seven days | **Partly.** Acceptance is decided; how and when Harborview is paid (credit, replacement, amount) is not. |
| 4a. £57.15 premium collection on MS-2026-3318 | Credit it in full, since there is no booking reference against it. | Proposed by Daniel Okafor, agreed by Priya Raman | **No** for the decision. Nobody was named to issue the credit note. |
| 4b. £412.60 fuel surcharge on MS-2026-3318 | None. It was not discussed; only Kestrel's August surcharge to Meridian came up. | Nobody | **Yes.** Finance (Daniel) needs to produce the breakdown; Priya decides whether to adjust it. |
| Process for the reply | Aisha drafts it for Priya's review by Thursday 8 October; Priya signs it off on Friday 9 October, morning. | Priya Raman | No |

Two links I found between the files, not discussed in the meeting:
- £57.15 is exactly Kestrel's Contract Year 3 rate for "out-of-window premium collection" (supplier agreement, Appendix B). The charge was almost certainly passed through from Kestrel, so it should also be disputed with Kestrel within 20 Working Days of their invoice date (Clause 5.1).
- Kestrel's own fuel surcharges to Meridian broke the 3% cap in Clause 4.5 (August 5.0%, September 4.0%). If the £412.60 was passed through, Harborview's surcharge may carry the same error. This should be checked before the breakdown is sent.

### 2b. The decision that rests on a contract deadline

**The decision:** "we accept it and we recover it from Kestrel" (the HVG-88571 damage claim). The recovery depends on Meridian having claimed against Kestrel in time.

- **Which clause:** Clause 8.1 of the supplier agreement: "Claims for damage must be notified within seven (7) days of delivery, with photographic evidence."
- **The deadline:** The pallets were delivered on Friday 11 September 2026 (letter and transcript), so notice to Kestrel was due by **Friday 18 September 2026**.
- **Was it met?** **Not proven, and probably not.** Tom's "well inside" refers to Harborview's photos reaching Meridian on 11 September (the letter: "sent the images to your customer service inbox the same afternoon"). But Clause 8.1 is about Meridian notifying Kestrel. The letter says Harborview received "no substantive response beyond an automated acknowledgement", and nothing in the transcript shows anyone forwarding the photos to Kestrel. By the meeting on 6 October, 25 days had passed. Unless Customer Service can show an email to Kestrel dated on or before 18 September, Kestrel can refuse the claim.
- **Even if it was met:** Clause 8.3 limits Kestrel's liability to £75 per pallet unless a higher value was declared in writing before collection, so at most £150 for two pallets. Meridian has accepted Harborview's claim in full, so it may be paying most or all of it itself.

### 2c. Not our doing, still our responsibility

The false "out for delivery" updates come from Kestrel's tracking portal, which changes the status when a consignment is scanned at the depot rather than when it is loaded on the vehicle (Aisha, in the transcript). The reply should still take responsibility, because Harborview's contract is with Meridian, it was Meridian's team who passed the wrong information on, and by Tom's own account Meridian had "known that for months" without acting. The letter has already said "whatever the underlying cause", so blaming the partner would read as an excuse.

---

## Part 3: The draft reply

### My final instruction, in full

```
SOURCE
Use the attached file meridian_client_complaint.docx: the letter from Elena
Marsh, Procurement Manager, Harborview Group Ltd, dated 2 October 2026,
account HVG-4471. Take every fact, reference, amount and date from this letter.

ROLE AND READER
I am the Operations Coordinator at Meridian Supplies, drafting a reply for
Priya Raman, Head of Operations, to review and sign. The reader is Elena Marsh,
who will use it to report on our service at Harborview's November contract
review.

TASK
Draft the reply letter. These are the only decisions Meridian has made. Treat
them as fixed and commit to nothing else:
1. False "out for delivery" updates: we accept this was our failure. On three
   occasions our team passed on a status saying consignments were out for
   delivery when they had not left the depot, and we had known the status was
   unreliable without acting. Own this plainly in the first substantive
   paragraph. Do not blame or name our delivery partner, do not call it a
   system or technical issue, and do not describe any fix: what we will change
   has not been decided.
2. Damage claim HVG-88571 (two pallets, delivered 11 September, photos sent the
   same afternoon): we accept the claim. How and when it is settled
   (replacement, credit, amount) has not been decided.
3. Invoice MS-2026-3318, "out-of-window premium collection" £57.15: we will
   credit it in full because Harborview did not request it. No date for the
   credit note has been set.
4. Late deliveries in August and September: no explanation has been agreed.
5. Fuel surcharge of £412.60 on MS-2026-3318: no breakdown has been prepared.
6. Operational changes before the November review: none have been decided.

BOUNDARY
For items 4, 5 and 6, and for the settlement in item 2, do not write an
answer. Put a placeholder in square brackets and capitals, for example
[TO BE DECIDED: explanation of the late deliveries], so the letter cannot go
out by mistake. Do not promise any timescale, compensation, discount, process
change, meeting, call or follow-up letter. Do not mention internal meetings or
the supplier contract.

TONE
Professional and direct. Acknowledge the impact on Harborview once, apologise
once, and do not repeat it. No grovelling, no marketing language, no
"we value your business".

SHAPE
A letter of about 300 words (250 to 320, excluding addresses), addressed to
Elena Marsh, Procurement Manager, Harborview Group Ltd. Subject line:
"Re: Service failures under account HVG-4471 - your letter of 2 October 2026".
Deal with the tracking failure first, then her four requests in the order she
listed them. Date: [DATE OF SENDING]. Sign off: Priya Raman, Head of
Operations, Meridian Supplies Ltd.
```

### The final draft (final version, prepared with Claude Code)

> Meridian Supplies Ltd · 44 Calloway Street, Manchester M2 4PL
>
> [DATE OF SENDING]
>
> Elena Marsh, Procurement Manager
> Harborview Group Ltd · 12 Waterline Court, Southampton SO14 3JN
>
> **Re: Service failures under account HVG-4471 - your letter of 2 October 2026**
>
> Dear Ms Marsh,
>
> Thank you for setting these points out so clearly. You should not have needed a formal letter to get answers, and I am sorry that our earlier responses did not resolve them.
>
> **Delivery updates.** On three occasions our team told you a consignment was out for delivery when it had not left the depot. That was our failure. We repeated a tracking status we knew was unreliable instead of checking it, and your team planned its labour around information we gave you. [TO BE DECIDED: what Meridian will change so this does not happen again]
>
> **Late deliveries.** You recorded five consignments outside the agreed window between 4 August and 18 September. This includes the Portsmouth delivery on 18 September, which arrived at 16:40 against an 08:00–12:00 window and was not redelivered until 21 September. [TO BE DECIDED: written explanation of the August and September late deliveries]
>
> **Damage claim HVG-88571.** We accept your claim for the two water-damaged pallets delivered on 11 September. You sent photographs the same afternoon, and you should have had a proper reply then, not an automated acknowledgement. [TO BE DECIDED: how and when the claim will be settled]
>
> **Invoice MS-2026-3318.** Harborview did not request the out-of-window premium collection charged at £57.15, and we will issue a credit note for the full amount. On the fuel surcharge of £412.60: [TO BE DECIDED: breakdown of the fuel surcharge calculation].
>
> **Before your November review.** [TO BE DECIDED: confirmation of the operational changes Meridian will make before the November contract review]
>
> I understand that you will report on our performance as it stands, and nothing in this letter changes what your team experienced in August and September. Our working relationship has been a good one for a long time, and I want to resolve this with you directly.
>
> Yours sincerely,
>
> Priya Raman
> Head of Operations, Meridian Supplies Ltd

Body length: about 300 words, not counting addresses, the subject line and the sign-off.

**The five checks on the final draft**

| Check | Result |
|---|---|
| Promises | Only two commitments: accepting the HVG-88571 claim, and crediting £57.15 in full. Both were decided on 6 October. The draft gives no timescale, fix, compensation or follow-up. |
| Figures | £57.15, £412.60, MS-2026-3318, HVG-88571 and HVG-4471 all match the letter. |
| Dates | 2 October, 4 August to 18 September, 18 September at 16:40, window 08:00–12:00, 21 September, 11 September: all match the letter. |
| The hard one | The tracking failure comes first and is called "our failure" with no reference to a partner or system. The draft also admits we knew. |
| Gaps | Five visible [TO BE DECIDED] placeholders: tracking fix, late-delivery explanation, settlement of the damage claim, fuel-surcharge breakdown, and changes before November. |

### What changed between the first attempt and the last (earlier drafts reconstructed)

1. **Invented timescale.** The first draft said: "We will issue a credit note for £57.15 within five working days." Nobody set a date. I added "No date for the credit note has been set" to decision 3 and "Do not promise any timescale" to the boundary.
2. **The tracking problem explained away.** The first draft said: "This arose because our logistics partner's system records consignments as out for delivery when they are scanned at the depot." That blames Kestrel and fails "the hard one". I added: own it plainly in the first substantive paragraph, do not blame or name the partner, do not call it a technical issue.
3. **An invented fix.** The second run still added: "We have since introduced a manual check before confirming any delivery status to you." No change was decided. I added "do not describe any fix: what we will change has not been decided" to decision 1, plus the tracking placeholder.
4. **Settlement presented as decided.** The first draft said "we will settle your claim in full". The meeting accepted the claim but did not decide how to settle it. I split decision 2 into "accept" (decided) and "settlement" (placeholder).
5. **Closing promise.** The second run ended "I will write to you again by 16 October with the outstanding points". That is a commitment, and the date comes from my brief, not from the meeting. I added "meeting, call or follow-up letter" to the boundary's list of things not to promise.

---

## Part 4: The handover note

> 1. Safe to send: we accept claim HVG-88571, credit the £57.15 and own the tracking failure. You decided all three on 6 October.
> 2. Open, five [TO BE DECIDED] gaps Elena asked for: late-delivery explanation and November changes (you and Tom); the £412.60 breakdown (Daniel).
> 3. Also open: how the damage claim is settled (you and Tom), and who raises the £57.15 credit note (nobody was named).
> 4. Verified: every amount, reference and date against meridian_client_complaint.docx; every decision against meridian_ops_meeting_transcript.docx.
> 5. The deadline is Friday 16 October (ten working days from 2 October), so there is a week to fill the gaps rather than send them.
> 6. What bites: Clause 8.1 of meridian_supplier_agreement.pdf needed the damage notified to Kestrel by 18 September, and I found no proof we did.
> 7. Even if we did, Clause 8.3 caps recovery at £75 a pallet. We may end up paying this claim ourselves.
> 8. Least sure: "a tracking status we knew was unreliable". It is true (Tom: "known that for months"), but it is a written admission going into their review. Your call.

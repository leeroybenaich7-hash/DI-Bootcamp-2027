# Exercises XP: Prompting for Admin Work

**Name:** Leeroy Benaich
**Date:** 01/12/2026
**Instructor:** Maksim Chalov

Week 6, Day 2: Basic Prompting Admin Masterclass. Exercises 1 and 2.

Scenario: I am the administrative coordinator at Larkfield Community Trust (fictional). It has 22 staff, around 60 volunteers and one community centre.

Assistant used for both exercises: Claude, through Claude Code (not a claude.ai chat).


> **Method note (honesty):** the answers in this document were prepared with the help of Claude through **Claude Code** (Anthropic's assistant on my computer), not in a claude.ai account or Project. The texts labelled as Claude's answers or outputs were produced in that session; the "first drafts" and "first runs" are reconstructed to show the refinement steps, not copied from saved claude.ai chats.

---

## Exercise 1: The Office Move That Keeps Changing

### Question 1: The request I wrote

It has all five blocks: who is writing, the single job, the facts and the reader, the shape of the answer, and the limits. It also covers the three case-specific points: no parking, upstairs impossible to miss, and what to do with a missing detail.

```
WHO IS WRITING
I am the administrative coordinator at Larkfield Community Trust, a small charity that runs a community centre. I am writing to all staff on behalf of my manager, and I will check and send the email myself.

THE SINGLE JOB
Write one email that tells staff the date and the new address of our office move, and what they need to do before and on the day. Only this email, nothing else.

THE FACTS (this is the complete list, use nothing else)
- New address: 8 Mill Road.
- The office is upstairs, NOT on the ground floor. People keep getting this wrong.
- Moving day: Tuesday 14 April.
- Packing boxes arrive on Friday 10 April.
- Everyone packs their own desk, finished by the end of Monday 13 April.
- Keys and fobs are NOT transferring. New ones are issued by Priya on Tuesday 14 April. Staff must bring photo ID.

THE READER
22 staff. They already know we are moving. They do not know when or where. Most will read this quickly, many of them on a phone.

THE SHAPE OF THE ANSWER
- A subject line containing the date, the address and the word UPSTAIRS.
- The first sentence gives the date and the address together.
- The word UPSTAIRS, in capitals, appears in the subject line and again in the first two sentences of the body, together with "not the ground floor".
- Then a short dated list in this order: Friday 10 April, Monday 13 April, Tuesday 14 April.
- Body under 150 words. Sign off as [SENDER NAME].

THE LIMITS
- Do not mention parking in any form, not even "more on parking to follow" or "travel arrangements".
- Do not add facts that are not in the list above: no times, room numbers, removal company, reasons for the move, or job titles.
- If the email needs a detail I have not given you (for example when or where to collect the new fobs), do not guess. Put a placeholder in square brackets, such as [TIME], and after the email list every placeholder under the heading "Details to confirm".
- Plain, friendly wording. No exclamation marks, no "exciting news".
```

### Question 2: The answer (produced with Claude Code)

```
Subject: Office move on Tuesday 14 April – 8 Mill Road, UPSTAIRS

Hi everyone,

Our office moves to 8 Mill Road on Tuesday 14 April. We are UPSTAIRS at 8 Mill Road, not the ground floor, so please head straight up when you arrive.

Here is what happens and when:

- Friday 10 April: packing boxes arrive.
- Monday 13 April: pack your own desk, finished by the end of the day.
- Tuesday 14 April: moving day. Collect your new key or fob from Priya at [TIME] in [LOCATION]. Please bring photo ID.

Your current keys and fobs are not transferring to the new office, so everyone will need a new one from Priya.

If you have any questions, just reply to this email.

Thanks,
[SENDER NAME]

Details to confirm
- [TIME]: when Priya will hand out the new keys and fobs on 14 April.
- [LOCATION]: where staff should collect them.
- [SENDER NAME]: who the email is signed by (you or your manager).
```

### Question 3: My review

I checked the email against the manager's notes line by line. The body is 116 words including the greeting and sign-off, under the 150-word limit. Parking is not mentioned anywhere.

| Field | My answer |
|---|---|
| Anything in the email that was NOT in the notes (quote it) | Two small additions, and no invented facts. (1) "so please head straight up when you arrive" is an instruction the notes do not give. It is harmless and supports the upstairs point. (2) "If you have any questions, just reply to this email." makes the sender the contact person, which the notes do not say. The fob collection time and place were **not** invented: the assistant wrote [TIME] and [LOCATION] and listed them under "Details to confirm". |
| Would you send this as it stands? If not, which edits? | No, not as it stands. (1) Ask Priya for the collection time and place, then replace [TIME] and [LOCATION]. (2) Decide whether I or my manager signs, and replace [SENDER NAME]. (3) Keep "reply to this email" only if the sender is the right person to answer. (4) Delete the "Details to confirm" list before sending. The rest can go out unchanged. |
| The sentence in my request that did the most work | "If the email needs a detail I have not given you (for example when or where to collect the new fobs), do not guess." The notes say staff get new fobs from Priya on the 14th, but they do not say when or where. Without this sentence, a plausible "9:00 in reception" would have appeared and 22 people could have gone to the wrong place. With it, the gap became a visible placeholder that I cannot miss before sending. |

---

## Exercise 2: From a Real Use Case to Your Own Request

Use case reminder: Pennsylvania used ChatGPT to help consolidate 93 IT policies into 34. HMRC's most-used function was drafting in Word (53% of participants). The UK cross-government trial saved an average of 26 minutes a day, 24 of them on drafting.

Larkfield's version of the first use case: my manager needs to know at 9:40 what the room-booking memo means for the volunteer team, before a 10:00 meeting. So I asked three questions instead of asking for a shorter version of the memo.

### Question 1: The request I wrote

```
I am the administrative coordinator at Larkfield Community Trust. My manager has a meeting at 10:00 and needs to know what the memo below means for our volunteer team. Answer the three questions below using only the memo.

1. From 20 April, how does a volunteer book the Hall, the Meeting Room or the Studio, and how far in advance?
2. What must a volunteer who currently holds a physical key do before 30 April to keep out-of-hours access after that date?
3. What happens to the physical keys volunteers hold now: when, how and to whom are they handed back?

Rules:
- For each question, give the answer in no more than two sentences. Then write "Source:" and quote, inside quotation marks, the one sentence from the memo that the answer came from, copied word for word.
- If the memo does not answer a question, or part of a question, write "Not covered" for that part. Do not fill the gap with what organisations usually do.
- Nothing else: no introduction, no overview of the memo, no advice.
- Number the answers 1 to 3. My manager must be able to read them in under a minute.

MEMO
MEMO — Room booking and key-holder arrangements
From: Operations | Date: 3 April

Following the review of out-of-hours access completed in March, the Trust is consolidating room bookings
into a single calendar administered by the operations team. From Monday 20 April, all bookings of the Hall,
the Meeting Room and the Studio must be submitted through the booking form at least three working days in
advance. Bookings made by telephone or by direct message to a staff member will no longer be recorded,
and rooms will be treated as unbooked. The operations team will confirm or decline each request within
one working day.

Key-holder arrangements are also changing. The current arrangement, under which fourteen volunteers hold
physical keys, will end on 30 April. From 1 May, out-of-hours access will be granted by fob, issued to named
individuals following completion of the lone-working briefing. Volunteers who have not completed the briefing
by 30 April will not receive a fob and should arrange access through a member of staff. The briefing takes
approximately forty minutes and will be offered on four dates during April; dates will be circulated separately.

Charges for external room hire are unchanged. Internal use remains free of charge. The Trust will review
the arrangements after six months and welcomes feedback through the usual channels.
```

### Question 2: The answer (produced with Claude Code)

```
1. Through the booking form, at least three working days in advance. Telephone bookings and direct messages to staff will no longer be recorded, and the room will be treated as unbooked.
Source: "From Monday 20 April, all bookings of the Hall, the Meeting Room and the Studio must be submitted through the booking form at least three working days in advance."

2. They must complete the lone-working briefing (about forty minutes) by 30 April; from 1 May they will be issued a fob instead of a key. The four briefing dates are Not covered: the memo says they will be circulated separately.
Source: "Volunteers who have not completed the briefing by 30 April will not receive a fob and should arrange access through a member of staff."

3. The key-holder arrangement ends on 30 April. When, how and to whom the keys are handed back: Not covered.
Source: "The current arrangement, under which fourteen volunteers hold physical keys, will end on 30 April."
```

### Question 3: The quotation check

I compared each quotation with the memo word by word. The memo breaks some sentences across lines; the quotations join those lines but keep every word.

| Quoted sentence returned by the assistant | Found in the memo, word for word? (Yes / No) |
|---|---|
| 1. "From Monday 20 April, all bookings of the Hall, the Meeting Room and the Studio must be submitted through the booking form at least three working days in advance." | Yes |
| 2. "Volunteers who have not completed the briefing by 30 April will not receive a fob and should arrange access through a member of staff." | Yes |
| 3. "The current arrangement, under which fourteen volunteers hold physical keys, will end on 30 April." | Yes |

All three quotations are exact, but two answers go beyond their quoted sentence. The second sentence of answer 1 (telephone bookings) comes from the next sentence of the memo. In answer 2, "about forty minutes" and "a fob instead of a key" come from two other sentences. All of it is accurate, but the single quotation does not prove it. Next time I will ask for one quotation per claim.

### Question 4: The unanswered question

The memo never says how, when or to whom volunteers hand back their physical keys. The assistant did not fill the gap: it wrote "When, how and to whom the keys are handed back: Not covered." It also flagged a second gap I had not asked about directly: "The four briefing dates are Not covered".

---

## Before you share this document

| Check | ✔ |
|---|---|
| Prompts and answers pasted in full, not summarised | ✔ |
| Every quotation checked against the memo, word for word | ✔ |
| No confidential names, figures or personal details remain (fictional scenario only) | ✔ |
| Sharing set to "Anyone with the link can view" | To do when the Google Doc is created |

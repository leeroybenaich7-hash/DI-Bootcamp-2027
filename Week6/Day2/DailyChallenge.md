# Daily Challenge: Build Your Prompt Kit

**Name:** Leeroy Benaich
**Date:** 01/12/2026
**Instructor:** Maksim Chalov

Week 6, Day 2: Basic Prompting Admin Masterclass. Parts A, B and C.

Role for this kit: administrative coordinator at Larkfield Community Trust (fictional). It has 22 staff, 60 volunteers and one community centre.


> **Method note (honesty):** the answers in this document were prepared with the help of Claude through **Claude Code** (Anthropic's assistant on my computer), not in a claude.ai account or Project. The texts labelled as Claude's answers or outputs were produced in that session; the "first drafts" and "first runs" are reconstructed to show the refinement steps, not copied from saved claude.ai chats.

---

## Part A: My Three Templates

Each template has the five blocks (role, task, context, format, constraints), at least four bracketed blanks, and one guard clause aimed at the way that job usually goes wrong. Everything in [square brackets] is a blank to fill in.

### Template 1: Draft (rough notes into a message)

```
ROLE
You are drafting for me, [MY ROLE] at [ORGANISATION]. I will check the message and send it under my own name.

TASK
Turn the facts below into one [MESSAGE TYPE: email / notice / letter]. After reading it, the reader must [WHAT THE READER MUST KNOW OR DO]. One message only.

CONTEXT
Closed fact list. These are the only facts you may use:
- [FACT 1]
- [FACT 2]
- [FACT 3]
- [ADD MORE LINES AS NEEDED]
Reader: [WHO READS IT, HOW MANY PEOPLE, WHAT THEY ALREADY KNOW, WHERE THEY WILL READ IT]
Must not be mentioned: [TOPIC TO LEAVE OUT, or "none"]

FORMAT
- A subject line that contains [THE KEY DATE OR THE KEY ACTION].
- First sentence: [THE ONE THING THE READER MUST NOT MISS].
- Then [A DATED LIST / SHORT PARAGRAPHS]. Body under [WORD LIMIT] words.
- Sign off as [SENDER NAME AND ROLE].

CONSTRAINTS
- Missing details: if the message needs something that is not in the fact list (a time, a place, a contact, a cost), do not supply it. Write a placeholder in square brackets, such as [TIME], and list every placeholder under "To confirm" after the message.
- Guard clause: do not add reasons, reassurances or instructions that are not in the fact list (for example "this will make things easier" or "please label your boxes"). If you think one is needed, put it under "Suggestions" after the message, not in it.
- Wording: [TONE IN CONCRETE TERMS, e.g. "plain and direct, short sentences, no exclamation marks"].
```

### Template 2: Reword (change the tone, keep the substance)

```
ROLE
You are editing a message I wrote as [MY ROLE] at [ORGANISATION]. The decision in it is final; your job is the wording only.

TASK
Rewrite the text below so that it reads as [TARGET TONE] instead of [WHAT IS WRONG WITH THE CURRENT TONE], without changing what it says.

CONTEXT
Reader: [WHO RECEIVES IT AND THEIR RELATIONSHIP TO US]
Why the tone needs to change: [e.g. "the reader is a long-standing volunteer and the draft reads like a reprimand"]
Locked facts. Copy these exactly, word for word: [DATES, AMOUNTS, DEADLINES, DECISIONS, CONSEQUENCES]
Original text:
"""
[PASTE THE ORIGINAL TEXT]
"""

FORMAT
1. The rewritten text, no longer than [WORD LIMIT] words.
2. A change report: every change in meaning-bearing wording, written as "was: ... / now: ...", then one line per locked fact confirming it is unchanged.

CONSTRAINTS
- Tone, described concretely: [e.g. "warm but firm: use the reader's name, thank them once, state the decision in one plain sentence, short sentences, no exclamation marks, no 'unfortunately'"].
- Guard clause: softening must not weaken the decision. Do not turn "will" into "may", a deadline into "as soon as possible", or a refusal into "we will see". If a sentence cannot be softened without changing its meaning, keep the original sentence and say so in the change report.
- Do not add apologies, excuses or promises that are not in the original.
```

### Template 3: Summarise (answers out of a long document)

```
ROLE
You are helping me, [MY ROLE] at [ORGANISATION], read a document I have to act on.

TASK
Answer the questions below for [WHO NEEDS THE ANSWERS], using only the document pasted at the end.

CONTEXT
Why I need this: [THE DECISION OR MEETING IT FEEDS, AND THE DEADLINE]
Questions:
1. [QUESTION 1, specific, e.g. "What must volunteers do before [DATE]?"]
2. [QUESTION 2]
3. [QUESTION 3]
Document:
"""
[PASTE THE DOCUMENT]
"""

FORMAT
Numbered answers, one per question: the answer in at most [NUMBER] sentences, then "Source:" and the exact sentence it came from, in quotation marks, copied word for word. No introduction and no overview of the document.

CONSTRAINTS
- "Not covered" rule: if the document does not answer a question, or part of one, write "Not covered" for that part. Do not fill the gap with general knowledge or with what organisations usually do.
- Guard clause: every claim in an answer must be backed by a quoted sentence. If an answer uses a second sentence of the document, quote that one too. Never paraphrase a quotation or join two sentences into one quotation.
- If a question can be read two ways, say in one line which reading you used before answering.
```

### Self-check

| Requirement | Draft | Reword | Summarise |
|---|---|---|---|
| All five blocks present (role, task, context, format, constraints) | Yes: all five, labelled | Yes: all five, labelled | Yes: all five, labelled |
| Four or more bracketed blanks | Yes: 16 | Yes: 10 | Yes: 9 |
| One guard clause aimed at this job's failure | Yes: no added reasons, reassurances or instructions (drafts fail by inventing) | Yes: softening must not weaken the decision (rewording fails by changing substance) | Yes: every claim backed by a quoted sentence, no merged quotations (answers fail by drifting from the source) |

Other requirements from the brief: the Draft template has a closed fact list, a reader description, an output shape and a missing-details rule. The Reword template has a locked-facts rule, a concrete tone instruction and a change report, and it does not use the two banned tone words. The Summarise template uses named questions instead of that word, a quoted-source rule and a "Not covered" rule.

---

## Part B: Testing One Template for Real

**Template tested:** Template 2, Reword.

**Confidentiality note:** my real admin correspondence involves client data and health-related details, which our policy keeps out of AI tools. The task cannot be described without them, so, as the brief allows, I built an equivalent **fictional** case in the Larkfield role. The remaining identifying details are placeholders: [HIRER], [EVENT DATE], [MINUTES], [AMOUNT], [DATE], [MY NAME].

The fictional task: a local group hired the Hall, overran its finish time and left the Hall uncleared. We are keeping part of the deposit. My first draft is accurate but reads like a penalty notice, and we want the group to book again.

### Question 1: The filled-in request

```
ROLE
You are editing a message I wrote as administrative coordinator at Larkfield Community Trust. The decision in it is final; your job is the wording only.

TASK
Rewrite the text below so that it reads as warm but firm instead of curt and penalising, without changing what it says.

CONTEXT
Reader: a local community group that hires our Hall regularly. We want them to keep booking with us.
Why the tone needs to change: the draft reads like a penalty notice from a stranger, and this is a group we have worked with before.
Locked facts. Copy these exactly, word for word: [MINUTES] minutes after the agreed finish time; the Hall was not cleared; we are keeping [AMOUNT] of the deposit to cover the extra cleaning; the rest of the deposit will be refunded by [DATE]; if the Hall is not cleared and vacated by the finish time on a future booking, the full deposit will be kept.
Original text:
"""
Dear [HIRER],

Your booking of the Hall on [EVENT DATE] ended [MINUTES] minutes after the agreed finish time and the Hall was not cleared. Under the hire agreement we are keeping [AMOUNT] of your deposit to cover the extra cleaning. The rest of your deposit will be refunded by [DATE]. If you book again, the Hall must be cleared and vacated by the finish time on your booking form or the full deposit will be kept.

[MY NAME]
"""

FORMAT
1. The rewritten text, no longer than 130 words.
2. A change report: every change in meaning-bearing wording, written as "was: ... / now: ...", then one line per locked fact confirming it is unchanged.

CONSTRAINTS
- Tone, described concretely: warm but firm: use the reader's name, thank them once, state the decision in one plain sentence, short sentences, no exclamation marks, no "unfortunately".
- Guard clause: softening must not weaken the decision. Do not turn "will" into "may", a deadline into "as soon as possible", or a refusal into "we will see". If a sentence cannot be softened without changing its meaning, keep the original sentence and say so in the change report.
- Do not add apologies, excuses or promises that are not in the original.
```

### Question 2: The answer (produced with Claude Code, not in claude.ai)

```
Dear [HIRER],

Thank you for choosing the Hall for your event on [EVENT DATE]. We hope it went well.

We understand that events can sometimes run on later than planned. On this occasion, the booking ended [MINUTES] minutes after the agreed finish time and the Hall was not cleared. Under the hire agreement, we are keeping [AMOUNT] of your deposit to cover the extra cleaning. The rest of your deposit will be refunded by [DATE].

We would be glad to welcome you back. For future bookings, please make sure the Hall is cleared and vacated by the finish time on your booking form; otherwise the full deposit will be kept.

Kind regards,
[MY NAME]

Change report
- was: "Your booking of the Hall on [EVENT DATE] ended..." / now: "On this occasion, the booking ended..."
- was: "If you book again, the Hall must be cleared and vacated..." / now: "For future bookings, please make sure the Hall is cleared and vacated..."
- Added an opening thank-you and a closing line inviting them to book again.

Locked facts
- [MINUTES] minutes after the agreed finish time: unchanged.
- The Hall was not cleared: unchanged.
- [AMOUNT] kept to cover the extra cleaning: unchanged.
- Rest of the deposit refunded by [DATE]: unchanged.
- Full deposit kept if the Hall is not cleared and vacated by the finish time: unchanged.
```

**What I found when checking it.** All five locked facts survived, "will" stayed "will", and the letter is 114 words including the greeting and sign-off. The tone change worked. One real flaw: "We understand that events can sometimes run on later than planned." No one gave that reason. It gives the group a ready-made excuse, it sounds as if we accept the overrun, and it weakens the deduction two sentences later. The change report did not list it: it reported the opening thank-you and the closing line, but not this sentence. "We hope it went well" was also added, but it is harmless.

### Question 3: My repair instruction and the corrected result

Repair instruction:

```
Remove the sentence "We understand that events can sometimes run on later than planned." It gives a reason for the overrun that I did not give, and it sounds as if we accept it. Change nothing else, and update the change report so that it lists every sentence you added.
```

Corrected result:

```
Dear [HIRER],

Thank you for choosing the Hall for your event on [EVENT DATE]. We hope it went well.

On this occasion, the booking ended [MINUTES] minutes after the agreed finish time and the Hall was not cleared. Under the hire agreement, we are keeping [AMOUNT] of your deposit to cover the extra cleaning. The rest of your deposit will be refunded by [DATE].

We would be glad to welcome you back. For future bookings, please make sure the Hall is cleared and vacated by the finish time on your booking form; otherwise the full deposit will be kept.

Kind regards,
[MY NAME]

Change report
- was: "Your booking of the Hall on [EVENT DATE] ended..." / now: "On this occasion, the booking ended..."
- was: "If you book again, the Hall must be cleared and vacated..." / now: "For future bookings, please make sure the Hall is cleared and vacated..."
- Sentences added: "Thank you for choosing the Hall for your event on [EVENT DATE]." / "We hope it went well." / "We would be glad to welcome you back."
- Sentence removed at your request: "We understand that events can sometimes run on later than planned."

Locked facts
- [MINUTES] minutes after the agreed finish time: unchanged.
- The Hall was not cleared: unchanged.
- [AMOUNT] kept to cover the extra cleaning: unchanged.
- Rest of the deposit refunded by [DATE]: unchanged.
- Full deposit kept if the Hall is not cleared and vacated by the finish time: unchanged.
```

### Question 4: What I changed in my template as a result

The test showed two gaps in the Reword template. The locked-facts rule did its job, but both gaps are about what the assistant *adds*, not what it changes.

1. **A new constraint about added explanations.** My rule banned apologies, excuses and promises. The assistant added none of those, so it followed the rule, but it still added an excuse on the reader's behalf. New line in CONSTRAINTS:
   `- Do not add statements about why something happened, or about the reader's circumstances, feelings or intentions, unless they are in the original.`
2. **A wider change report.** I had asked for changes in "meaning-bearing wording", so the assistant decided that the invented sentence was only tone and left it out. On a busy day the change report is the only part I would skim, so it must show every addition. Item 2 of FORMAT now reads:
   `2. A change report: (a) every sentence added, quoted in full; (b) every sentence removed, quoted in full; (c) every reworded phrase as "was: ... / now: ..."; then one line per locked fact confirming it is unchanged.`

What I kept: the concrete tone description ("thank them once", "no 'unfortunately'"). The assistant followed it exactly, which shows that a described tone works better than a one-word tone label.

---

## Part C: My Pre-Send Checklist

| # | My checklist item | Area it covers |
|---|---|---|
| 1 | Read every date, weekday, amount and address aloud against my notes, not against the draft. | Accuracy |
| 2 | Point to my notes for each sentence; anything I cannot trace (a reason, a time, "we understand...") goes or gets confirmed. | Invention |
| 3 | Search for "[": no placeholder, "To confirm" list or change report leaves my desk. | Accuracy |
| 4 | Check that what I was told to leave out (parking, prices, a name) is really absent. | Accuracy / Invention |
| 5 | Read the first and last lines: would I say this to this person face to face? If not, cut the filler. | Voice |
| 6 | Before pasting into the assistant, swap names, phone numbers, health details, amounts and addresses for [PLACEHOLDERS]. | Confidentiality |
| 7 | I only sign it if I could explain every sentence without the AI; if not, I rewrite that sentence myself. | Ownership |

---

## Before you share this document

| Check | ✔ |
|---|---|
| Three templates, five blocks and four or more blanks each | ✔ |
| One template tested on a task (fictional equivalent, stated above), request and answer pasted in full | ✔ |
| One repair instruction sent, with the corrected result | ✔ |
| A note on what changed in the template afterwards | ✔ |
| A five-to-seven item checklist covering all five areas | ✔ |
| Nothing confidential anywhere in this document | ✔ |

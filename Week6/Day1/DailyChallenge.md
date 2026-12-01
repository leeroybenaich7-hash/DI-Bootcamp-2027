# Week 6 Day 1 – Daily Challenge: Maya's Application Pack

Name: Leeroy Benaich

Date: 01/12/2026

Instructor: Maksim Chalov

*Maya Okonkwo and Northgate Logistics are fictional; all details are invented for this exercise. I used only the facts given in the brief and invented nothing about her. (The template still mentions "Maya Cohen" and "Northwind Logistics"; I followed the current brief, so the names below are Maya Okonkwo and Northgate Logistics.)*

**Maya's facts, the only source allowed:** five years managing a 12-person clothing shop (rota planning, weekly sales reporting, stock forecasting); shrinkage reduced from 3.1% to 1.4% over two years; a completed 8-week online course in SQL and spreadsheet analysis; one portfolio project, a dashboard analysing two years of her shop's sales data; no job titles in analytics. Target: junior data analyst at Northgate Logistics (roughly 400 employees), due in four days.


> **Method note (honesty):** the answers in this document were prepared with the help of Claude through **Claude Code** (Anthropic's assistant on my computer), not in a claude.ai account or Project. The texts labelled as Claude's answers or outputs were produced in that session; the "first drafts" and "first runs" are reconstructed to show the refinement steps, not copied from saved claude.ai chats.

---

## Part A – Set up

| Field | Your answer |
|---|---|
| Where the work lives (chat, Project, incognito) and why | Recommended: a **Career Switch** Project, so every chat inherits Maya's background and the rules and the drafts stay saved. (Honest note: this project was not created in a claude.ai account; the work below was done with Claude through Claude Code.) Incognito would not fit: this is work we want to keep and come back to. |
| Files you attached, after redaction | None. I did not upload her CV or her shop's sales files: only the summary facts above were used. If she uploads her CV later, her home address, phone number, email and referees' names come out first, and no raw sales data from her employer goes in. |
| Instructions you wrote once (quote them) | See the full text below. |
| Model you chose and why | Claude Opus 5.5, the model running in Claude Code for this work (not chosen in a claude.ai model selector). For short, high-stakes writing where every word is checked, I prefer the most careful model over speed; the volume is small, so the extra time does not matter. |

**Project instructions, in full:**

```
Maya Okonkwo is applying for a junior data analyst role at Northgate Logistics, a mid-size distribution company with roughly 400 employees. The application is due in four days.

Her background (the only facts you may use):
- Five years managing a 12-person clothing shop: rota planning, weekly sales reporting, stock forecasting.
- Reduced shrinkage from 3.1% to 1.4% over two years.
- Completed an 8-week online course in SQL and spreadsheet analysis.
- Portfolio: one project, a dashboard analysing two years of her shop's sales data.
- No job title in analytics, ever.

Standing rules:
1. Never invent a number, percentage, amount of money, tool, employer, date or achievement. If a sentence would be stronger with a detail that is not in the list above, write [ASK MAYA: ...] instead and tell me.
2. Never apologise for her background or present it as a weakness.
3. Every claim must be something Maya can defend if she is asked about it in an interview.
4. Do not assume facts about Northgate beyond what is written here.
```

---

## Part B – Build the pack

### Deliverable 1 – The 150-word career-change statement

**My prompt**

```
Context: This is for Maya's application to Northgate Logistics (her background is in the project instructions). The application asks for a short statement on why she is changing careers.

Task: Write her career-change statement, explaining why she is moving from retail management into data analysis and why her experience is relevant to Northgate.

Format: 150 words (plus or minus 5), first person, one or two paragraphs, plain prose, no headings or bullet points.

Standard: Confident and specific, the way a hiring manager would want to read it. It must not apologise for her background, it must use only the facts in the project instructions, and every sentence must be something Maya could defend in the interview.
```

**First draft (reconstructed)**

```
After five years managing a busy 12-person clothing shop, I'm making a deliberate move into data analysis. Although I don't yet have a formal analytics job title, I've been working with data throughout my career. Every week I produced sales reports, I forecast stock to keep the shop well supplied and reduce waste, and I planned rotas around expected demand. My proudest achievement was reducing shrinkage from 3.1% to 1.4% over two years, which showed me how powerful the right data can be.

I'm passionate about turning numbers into decisions, so I completed an 8-week online course in SQL and spreadsheet analysis and built a dashboard analysing two years of my shop's sales data. I'm a fast learner who thrives on solving problems.

Northgate Logistics, with around 400 employees, is the kind of growing, data-driven business where I can contribute from day one while continuing to develop my technical skills. I'm excited about the opportunity to bring my practical experience to your team.
```

Problems I spotted: 163 words, over the limit; "Although I don't yet have a formal analytics job title" is a soft apology; "reduce waste" and "busy" were never given; "growing, data-driven business" assumes facts about Northgate; "passionate" and "fast learner" are claims without evidence.

**Follow-up move: Constrain.** Follow-up prompt:

```
Constrain: cut this to 150 words (plus or minus 5). Delete the "Although I don't yet have a formal analytics job title" sentence: no apologising, even softly. Remove "reduce waste", "busy" and "growing, data-driven business": none of these are in my facts. Replace "passionate" and "fast learner" with evidence from her background instead of adjectives. Keep "3.1% to 1.4% over two years" exactly as written.
```

**Final version (149 words)**

> For five years I managed a 12-person clothing shop, and much of that job was data work. Every week I wrote the sales report. I forecast the stock we would need and planned rotas around expected demand. When shrinkage became a problem, I brought it down from 3.1% to 1.4% over two years. That result showed me that numbers, read carefully, change what people do on the shop floor.
>
> I now want to do that work full time. I completed an 8-week online course in SQL and spreadsheet analysis, then built a dashboard analysing two years of my shop's sales data. Northgate Logistics deals with questions I already know well: what will be needed, where it should be, and where stock goes missing. I would bring practical judgement, a habit of reliable weekly reporting, and first-hand experience of how decisions based on data play out with a real team.

---

### Deliverable 2 – The five CV bullet points

**My prompt**

```
Context: Maya's CV still reads like a retail CV. The person reading it at Northgate Logistics will be screening for a junior data analyst. Her facts are in the project instructions.

Task: Write five CV bullet points that reframe her experience for an analytics reader.

Format: Five bullets, each starting with a past-tense action verb, one line each (maximum 25 words), with her one measurable result included.

Standard: Each bullet must be accurate, specific and defensible in an interview. Use only the facts in the project instructions: no new numbers, tools or achievements. No apologetic wording.
```

**First draft (reconstructed)**

```
- Managed a team of 12 in a high-volume retail environment, planning weekly rotas to match staffing to peak trading periods.
- Produced weekly sales reports for area management, identifying trends that informed buying decisions.
- Forecast stock requirements using historical sales data, reducing overstock and stockouts.
- Reduced shrinkage from 3.1% to 1.4% over two years through data-led loss-prevention analysis.
- Built a SQL-powered dashboard analysing two years of sales data, applying skills from an 8-week SQL and spreadsheet analysis course.

These bullets lead with action verbs and frame your retail experience in analytical terms. If you have any additional figures (for example sales growth or the value of stock you managed), adding them would make the bullets even stronger.
```

There is no invented number, but there are invented claims, and the closing line invites Maya to add figures.

**Follow-up move 1: Challenge.** Follow-up prompt:

```
Challenge: for each bullet, quote the fact from Maya's background that it rests on. Then list every word or claim that is not in her background. She has to defend every line of this in an interview.
```

Claude's reply:

```
Here is the source for each bullet, and what goes beyond Maya's facts:

1. Rests on "12-person clothing shop" and "rota planning". Not in her facts: "high-volume retail environment", "weekly" rotas, "peak trading periods".
2. Rests on "weekly sales reporting". Not in her facts: "for area management" (we don't know who received the reports), "identifying trends that informed buying decisions".
3. Rests on "stock forecasting". Not in her facts: "using historical sales data" (a reasonable assumption, but she didn't say it) and "reducing overstock and stockouts", which is an outcome she never gave.
4. Rests on "reduced shrinkage from 3.1% to 1.4% over two years". Not in her facts: "through data-led loss-prevention analysis"; we don't know how she achieved the reduction.
5. Rests on "8-week online course in SQL and spreadsheet analysis" and "dashboard analysing two years of her shop's sales data". Not in her facts: "SQL-powered"; she didn't say which tool she built the dashboard with.

My closing suggestion to add figures such as sales growth or stock value also went against the project rules: those numbers don't exist in her background, so they shouldn't be added.
```

**Follow-up move 2: Constrain.** Follow-up prompt:

```
Constrain: rewrite all five bullets using only the facts you just quoted. Remove everything you flagged. Put the measurable result first. Each bullet starts with a past-tense verb, maximum 25 words, and uses analytics vocabulary (reporting, forecasting, data) only where it is honest. No new numbers, no tools she did not name.
```

**Final version**

- Reduced stock shrinkage from 3.1% to 1.4% over two years as manager of a 12-person clothing shop.
- Produced weekly sales reports for five years, giving the shop a regular, consistent view of its performance.
- Forecast the shop's stock needs throughout five years of management, planning what to hold ahead of demand.
- Planned staff rotas for a team of 12, matching hours to the shop's trading needs.
- Completed an 8-week online course in SQL and spreadsheet analysis, then built a portfolio dashboard analysing two years of the shop's sales data.

---

### Deliverable 3 – The three interview questions

**My prompt**

```
Context: Maya will have an interview at Northgate Logistics, a mid-size distribution company, for a junior data analyst role. Her background is in the project instructions.

Task: Write three questions she can ask the interviewer at the end of the interview.

Format: A numbered list of three questions, one or two sentences each, written the way she would say them out loud.

Standard: Each question must show she has thought about this specific role and company, not questions that could be asked anywhere. Do not assume facts about Northgate that are not in the project instructions.
```

**First draft (reconstructed)**

```
1. What does a typical day look like for a junior data analyst on your team?
2. Which tools and technologies does the team use most, and how much of the work is done in SQL?
3. What would success look like for this role in the first 90 days?

These questions show genuine interest in the role, help you understand the day-to-day work, and signal that you're already thinking about how to make an impact.
```

The questions are reasonable but generic: they could be asked at any company, and none of them uses Maya's experience. "90 days" is also a figure Claude introduced.

**Follow-up move: Redirect.** Follow-up prompt:

```
Redirect: these could be asked at any company. Rewrite each one so it connects something Maya has actually done (stock forecasting, the shrinkage result, weekly reporting, her SQL course) to the fact that Northgate is a distribution company. Phrase them as questions, not assumptions about how Northgate works, and remove "90 days" or any other figure that is not in her facts.
```

**Final version**

1. "Northgate moves stock through a distribution network rather than a single shop. Which forecasting or inventory questions take up most of the analytics team's time at the moment?"
2. "Bringing shrinkage down in my shop taught me that stock records and the shelves do not always agree. Where does Northgate see the biggest gap between its data and what actually happens in the warehouse or on deliveries?"
3. "I have completed an 8-week course in SQL and spreadsheet analysis. How do junior analysts here usually build on that, through live reporting work, a mentor or formal training, and what would good progress look like after the first few months?"

---

## Part C – Safety pass: check before it leaves her desk

### The four rules

| Rule | My answer |
|---|---|
| 1. Data | Maya pasted only summary facts, which is fine. I would keep out her home address, phone number and email (CV header), the names of her shop staff (rotas) and any raw sales or stock files from her employer: that is the business's commercial data, not hers to upload. The shrinkage percentages are safe to use at summary level, but she should be comfortable that her former employer would not object. |
| 2. Verification | Every number, name and date is listed in the table below with its source. Everything kept came from Maya; everything Claude produced on its own was either removed or reworded. The way to check a Claude-produced item is simple: if it is not in her own facts, she asks herself "could I explain this in the room?" and, if not, it goes. |
| 3. Stakes | The decision to apply, the final wording and every claim are Maya's alone. She must confirm that the shrinkage reduction was her own result (and be ready to explain how she achieved it, which the pack does not say), that the statement sounds like her, and that she can answer follow-up questions in her own words. She should not delegate her interview answers or the final "send". |
| 4. Disclosure | The application does not ask about AI, but "say nothing" is not automatically right. She should check whether Northgate has a policy on AI-assisted applications, and be ready to say honestly, if asked, that she used Claude to draft and edit while every fact is hers. For an analyst role, explaining how she used an AI tool responsibly can be a strength; being caught hiding it would cost trust. |

### Verification table: every number, name and date

| # | Claim in the pack (number, name or date) | Where it came from | Checked against | Kept / changed / removed |
|---|---|---|---|---|
| 1 | Maya Okonkwo | Maya | Her own name, on her CV | Kept (CV header) |
| 2 | Northgate Logistics | Maya (the job she is applying for) | Spelling against the job ad | Kept |
| 3 | Junior data analyst | Maya (the role) | Job title in the ad | Kept |
| 4 | Five years (managing the shop) | Maya | Brief: "Five years managing" | Kept |
| 5 | 12-person shop / team of 12 | Maya | Brief: "12-person clothing shop" | Kept |
| 6 | 3.1% to 1.4% | Maya | Brief: "from 3.1% to 1.4%" (exact figures, not rounded) | Kept |
| 7 | Over two years (shrinkage period) | Maya | Brief: "over two years" | Kept |
| 8 | 8-week online course in SQL and spreadsheet analysis | Maya | Brief: "completed 8-week online course" | Kept |
| 9 | Two years of sales data (dashboard) | Maya | Brief: "two years of her shop's sales data" | Kept |
| 10 | Weekly (sales reports) | Maya | Brief: "weekly sales reporting" | Kept |
| 11 | Around 400 employees | Maya (brief, about Northgate) | Brief: "roughly 400 employees"; Northgate's own website if she uses it | Removed from the statement: not needed, and the company's figure should come from the company |
| 12 | "First 90 days" | Claude | Not in Maya's facts | Removed |
| 13 | "Reduce waste", "reducing overstock and stockouts" | Claude | Not in Maya's facts | Removed |
| 14 | "Area management", "high-volume", "peak trading periods" | Claude | Not in Maya's facts | Removed |
| 15 | "SQL-powered" dashboard | Claude | Brief does not say which tool | Changed to "dashboard" |
| 16 | Dates | None in the final pack | The four-day deadline is a planning fact, not a claim | Nothing to check |

### The weakest part

The question put to Claude (through Claude Code): "What is the weakest part of this pack, and why?"

Claude's answer:

```
The weakest part is the CV bullets, specifically bullets 2 to 5. Only the first one has a measurable outcome; the others describe activities (reporting, forecasting, rota planning, a course and a dashboard) without saying what changed as a result. A hiring manager reading for analytics will notice that all the evidence of impact rests on a single number.

That is not a reason to add figures Maya can't support. It is a reason to prepare one short, concrete example for each bullet before the interview: a weekly report that changed a decision, a forecast that turned out right or wrong and what she learned from it. That way the gap is closed in the room, not on the page.

A second, smaller weakness: the portfolio dashboard is mentioned twice, but the pack never says what it found. If Maya can state one real finding from her dashboard in her own words, adding it to bullet 5 would strengthen the pack more than any rewording.
```

**Do I agree?** Yes. The bullets are honest but thin on outcomes, and the right fix is exactly what Claude says: interview stories from Maya, not invented numbers. The dashboard finding is the best next step, but only if Maya supplies it herself; I would add it as [ASK MAYA: one finding from your dashboard] rather than let Claude guess.

### Before you share this document

| Check | ✔ |
|---|---|
| Four ingredients present in the main request | ✔ Context, task, format and standard in all three prompts |
| At least two follow-up messages sent | ✔ Four in total: Constrain (statement), Challenge + Constrain (bullets), Redirect (questions) |
| Every number, name and date checked against Maya's own details | ✔ See the verification table |
| Nothing invented left in the pack | ✔ Items 12 to 15 removed or changed |
| Nothing confidential anywhere in this document | ✔ No contact details, staff names or raw sales data |

---

## Write-up

Of the day's four ideas, the safety rules did the most work, because the verification pass was the only step that caught what the drafts quietly added. What surprised me is that the standing rule against inventing facts worked for the big numbers (no "increased sales by 15%" appeared) but not for the small, plausible words: "area management", "reduce waste", "SQL-powered", "first 90 days". Each one sounded reasonable, and each one was something Maya could not have defended in the interview. The second messages made the real difference: the first drafts were acceptable, but the Challenge on the bullets turned vague retail phrasing into claims traced line by line to her facts. The four ingredients also mattered, since stating the format and the standard in every prompt made the drafts easy to judge against a clear target. Next time, I would put the "quote your source for each claim" check into the Project instructions from the start, so every draft arrives already traced. I would also ask Maya for one real finding from her dashboard before drafting, since that is the strongest evidence she has and the pack currently leaves it out.

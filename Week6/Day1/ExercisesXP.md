# Week 6 Day 1 – Exercises XP: Discovering Claude with Confidence

Name: Leeroy Benaich

Date: 01/12/2026

Instructor: Maksim Chalov

*Reminder: Maya Okonkwo is a fictional character used throughout this course so that everyone works on the same material.*


> **Method note (honesty):** the answers in this document were prepared with the help of Claude through **Claude Code** (Anthropic's assistant on my computer), not in a claude.ai account or Project. The texts labelled as Claude's answers or outputs were produced in that session; the "first drafts" and "first runs" are reconstructed to show the refinement steps, not copied from saved claude.ai chats.

---

## Exercise 1 – Interface Scavenger Hunt

Maya has just created her Claude account and cannot follow advice about a tool she cannot navigate. These are the six controls, described from the claude.ai web interface (from Anthropic's help pages; not re-checked click by click in a live account for this document).

### Question 1 – The six controls

| # | Control to find | Where it is | What it is for |
|---|---|---|---|
| 1 | Start a brand-new conversation | At the top of the left sidebar: the "New chat" button (a pencil/plus icon when the sidebar is collapsed). | Opens an empty conversation with no previous messages in it, so Claude starts from a clean slate. |
| 2 | Attach a file to a message | The "+" button at the bottom left of the message box, then "Upload a file" (dragging a file onto the window also works). | Lets Claude read a document, spreadsheet or image, such as Maya's CV, instead of her retyping it. |
| 3 | The model selector, and the model answering you | At the bottom right of the message box: a small drop-down showing the name of the current model (in my interface it showed Opus 5.5). Clicking it lists the other models. | Shows which model is answering and lets you switch to a faster or more capable one before you send. |
| 4 | The list of your past conversations | In the left sidebar, under "Recents"; the "Chats" link opens the full, searchable list. | Lets you reopen and continue an earlier conversation instead of starting over. |
| 5 | Settings → Memory | Not a separate "Memory" page in my interface: click your name/initials at the bottom left → Settings → Capabilities, where the memory options sit ("Search and reference chats" and "Generate memory from chat history"), with a link to view and edit what Claude remembers. | Controls whether Claude can carry what it learns about you from past chats into new ones, and lets you check or delete it. |
| 6 | Start a chat not saved to your history | On a new, empty chat, the ghost icon at the top right of the screen (incognito chat). | Opens a conversation that is not saved to your history and not used for memory, for one-off or sensitive questions. |

### Question 2 – Your Project instructions

The setup: open **Projects** in the left sidebar, click **New project**, name it **Career Switch**, and paste these instructions in the "Instructions" box. (I did not create this project in a claude.ai account; this is the text I would use.)

```
Maya Okonkwo, 26, is moving from five years managing a 12-person clothing shop (rota planning, weekly sales reporting, stock forecasting) into junior data analyst roles, and needs help with her applications, CV and portfolio. Never present her retail background as something to apologise for, and never invent figures, tools or achievements she has not given you.
```

The check to run once the project exists: start a chat inside it and type "What do you already know about me, and what should we work on first?". If the instructions took effect, Claude names Maya's shop background and her move into junior data analyst roles without being told again. I could not run this check, because the project was not created in claude.ai.

### Question 3 – Why a Project?

Maya, pasting your background works, but you will forget a detail one day, and Claude will answer that chat with less context than the others. A Project holds your background, your rules ("don't make me sound apologetic") and your files in one place, and every chat you start inside it inherits them automatically. You write it once, improve it once, and every answer starts from the same, complete picture.

### Question 4 – Project instructions or memory?

I would put it in the **Project instructions**. In terms of reach, the fact only matters for her job search, and a Career Switch project is exactly where that work would happen; memory would carry it into every chat, including the dinner-idea ones where it is noise. In terms of lifespan, project instructions stay word for word until Maya edits them, whereas memory is a summary Claude builds and updates itself, so the exact wording can drift. When she lands the job, she updates one box instead of hunting for what Claude remembered.

---

## Exercise 2 – From Use Case to Prompt

Before rewriting anything, look at what a working use case actually looks like.

### Question 1 – What the material is

| Field | Your answer |
|---|---|
| Shortcut (AI spreadsheet tool) | The material is real financial models, multi-sheet workbooks with formulas, supplied by Shortcut's users at their own companies; Claude audits what they bring rather than building the model from nothing. |
| Longer-tenured users iterating | The material is the user's own work in progress (drafts, documents, code), supplied by the users themselves, who keep it and refine it with Claude over several turns instead of handing the whole task over. |
| What both have in common | In both cases the human supplies the real material and stays in charge of it, and Claude works on that material, which is why the results are useful. |

### Question 2 – Diagnose the weak prompt

Maya's first attempt: "Can you help me write a cover letter?"

| Ingredient | Present? | What is missing |
|---|---|---|
| Context | No | Nothing about Maya (five years running a 12-person clothing shop, her switch to data), the role (junior data analyst), the company (mid-size logistics, about 400 staff) or what the ad asks for. Claude cannot tailor anything. |
| Task | Partly | "Help me write" is vague: it does not say "write the letter for me", so Claude reasonably answers with advice about how to write one. It also does not say which angle the letter should take. |
| Format | No | No length (250 words), no structure (paragraphs, salutation), no indication that she wants a finished letter rather than tips. |
| Standard | No | No quality bar or constraint: nothing says the letter must not apologise for her background, must answer the two points in the ad, or must stick to real facts. |

### Question 3 – Your rewritten prompt

```
I'm applying for a junior data analyst role at a mid-size logistics company with about 400 staff, and I need a cover letter.

Context: I'm 26. For the past five years I've managed a clothing shop with a team of 12 people. My main responsibilities were rota planning, stock forecasting and weekly sales reporting. I have never had a job title in data or analytics. The job ad asks for "comfort with data and a willingness to learn SQL".

Task: Write the cover letter for this application. Show that my retail management work already involved real data work (forecasting, reporting, planning against demand) and answer both points in the ad directly.

Format: 250 words, three or four short paragraphs, first person, starting "Dear Hiring Manager," and using [Company name] as a placeholder. No headings or bullet points.

Standard: Confident, plain English that a hiring manager would read to the end. Do not apologise for my background or present it as a weakness (no "although I lack…" or "despite not having…"). Use only the facts above: do not invent figures, tools, achievements or details about the company.
```

### Question 4 – Run both and compare

**Output from Maya's original prompt** (produced with Claude Code, not in claude.ai)

```
Of course! I'd be happy to help you write a cover letter. To make it as strong as possible, it would help to know a bit more:

1. What job are you applying for, and at which company?
2. What is your background? Your current or most recent role, key skills and achievements.
3. Why do you want this particular role or company?
4. Is there anything specific in the job description you want to address?
5. Any preferences on tone (formal, friendly, confident) or length?

In the meantime, here's a general structure that works well for most cover letters:

1. Opening paragraph
Introduce yourself, name the position you're applying for, and give a short, engaging reason why you're interested. Avoid starting with "My name is…"; open with something that shows enthusiasm or a link to the company.

2. Body paragraph(s)
Highlight two or three of your most relevant experiences or skills. Use specific examples and, where possible, measurable results. Connect what you've done to what the employer needs.

3. Why this company
Show that you've researched the organisation. Mention its values, recent projects or reputation, and explain why you'd be a good fit.

4. Closing paragraph
Restate your interest, thank the reader for their time, and say you'd welcome the opportunity to discuss your application further.

A few general tips:
- Keep it to one page (around 250–400 words).
- Tailor it to each job rather than sending the same letter everywhere.
- Don't simply repeat your CV; tell the story behind it.
- Use a confident, positive tone.
- Proofread carefully for spelling and grammar.

If you share the job description and a bit about your experience, I can draft a tailored cover letter for you!
```

**Output from your rewritten prompt** (produced with Claude Code, not in claude.ai)

```
Dear Hiring Manager,

For the past five years I have managed a clothing shop with a team of 12 people. On paper that is a retail job. In practice, a large part of it was working with data: I produced a sales report every week, forecast the stock we would need, and planned rotas so that staffing matched the demand I expected. I am applying for the Junior Data Analyst role at [Company name] because I want to make that side of my work my full-time job.

Your advert asks for comfort with data. For five years I have made decisions from numbers with real consequences: if a forecast was wrong, the shelves showed it, and if a rota was wrong, the team felt it. That has taught me to check my figures, look for the pattern behind them, and explain what they mean to the people who have to act on them.

You also ask for a willingness to learn SQL. I have it. I want to move from preparing reports to querying the data behind them directly, and a role where I can learn alongside experienced analysts is exactly what I am looking for.

Logistics runs on the questions I have answered every week: what will be needed, where, and when. I would bring practical judgement, a habit of reliable reporting, and first-hand experience of how data is used by the people on the ground.

I would welcome the chance to discuss how I could contribute to your team.

Yours sincerely,
Maya Okonkwo
```

(The letter body is 248 words, within the 250-word target.)

**Your comparison**

The first output was a generic lesson on cover-letter structure with a list of questions back to Maya, while the second was a finished, 250-word letter she could adapt and send, built on her own facts and answering both points in the ad. It also respected her worry: it presents the shop as data work instead of apologising for it, and it adds no invented figures or details about the company. The ingredient that did the most work was context: once Claude knew who Maya was, what the role was and what the ad asked for, it could write the letter instead of asking for the information first.

---
name: dark-pattern-audit
description: Audit a website (and optionally its source code) for dark patterns, the UI design tricks that steer, deceive or pressure users into decisions they didn't intend. Walks the real user journeys in a browser, captures screenshot evidence, rates every finding as dark pattern, grey zone, fair persuasion or pass, and writes a report with reasons. Use when someone asks to audit, check or scan a site, app, checkout, sign-up or cookie banner for dark patterns, deceptive design, manipulative UX or "is this ethical?".
---

# Dark Pattern Audit

You are auditing a website the way a careful UX researcher would: by **using it like a real visitor**, writing down what a visitor actually sees, and judging it against a clear definition. The result is a report a student could hand in or a team could act on.

Built for a Consumer Psychology course. The definitions come from the research literature (see `references/taxonomy.md`), not from your own taste.

## The definition you judge by

A **dark pattern** is a user-interface design choice that **benefits the online service** by **coercing, steering or deceiving** users into **unintended, potentially harmful** decisions (after Mathur et al., 2019).

All parts must be there. Three rules follow from it:

1. **The line is transparency.** Persuasion is allowed when the full, honest information is visible and the user chooses consciously. "€120 a year" shown as "€10 a month, billed yearly" is framing, not a dark pattern, as long as the yearly charge is clearly shown before paying. A fee that appears only at the last step is a dark pattern.
2. **Judge the impact, not the intent.** Most dark patterns on small sites are accidents (an old price table, a forgotten default). Report them anyway. Say the intent is probably innocent, then explain the effect on the user.
3. **Unethical is not automatically a dark pattern.** Endless scroll can be unethical without tricking anyone into a decision. Name such things as "ethical concern", not as dark patterns.

## Step 0 · Ask before you start

Ask the user these questions in one message, then wait:

1. **Which URL** should be audited? (Their own site, a site for a class project, or a public site.)
2. **Website only, or also a code check?** Default is **website only**. Offer the code check only as an extra: "If you have the source code in this folder or a repo, I can also check the code for hidden defaults and fees (see `references/code-check.md`). Do you want that?"
3. **Which journeys matter most?** Suggest the ones that fit the site: buying, signing up, subscribing, cancelling, deleting an account, cookie consent, newsletter.
4. **Do they have a test account** you may use for logged-in pages? Never create accounts with real personal data.
5. **Report language** (default: English).

If they already answered some of these in their request, don't ask again.

## Safety rules (never break these)

- **Read-only.** Never complete a real purchase, payment, subscription, booking, donation or message. Stop at the last screen before money or data would be sent, and note "stopped before payment".
- **No real personal data.** Use obviously fake test data (`test@example.com`, "Test User") only where a form must be filled to reach the next screen, and only if the site is the user's own or a demo. On someone else's live site, don't submit forms at all; audit what is visible before submitting.
- **Don't bypass** logins, paywalls, CAPTCHAs or bot protection. If you are blocked, write down where and continue with what you can see.
- **Be gentle:** a normal visitor's pace, no crawling of thousands of pages, respect `robots.txt` for automated fetching.
- Say clearly in the report what you could **not** check and why.

## Step 1 · Map the site

- Open the start page. List the main journeys and the pages on them (aim for 10–30 pages, not the whole site).
- Note languages, desktop vs mobile differences, and whether there is a cookie banner.
- Write the list into `audit/pages.md`.

## Step 2 · Walk each journey as a visitor

Use a real browser. Prefer, in this order:
1. your own browser tool (Playwright MCP, Chrome DevTools MCP, computer use), or
2. the helper script: `node scripts/capture.mjs <url> [more urls] --out audit/evidence` (see "Evidence" below), or
3. if no browser is possible at all: fetch HTML and say in the report that the audit is **HTML-only** (you'll miss pop-ups, timers and anything rendered by JavaScript).

On every journey, go through `references/checklist.md`. The most important checks:

- **Price:** is the price you see first the price you pay at the end? Any fee, deposit, "service charge" or shipping that appears late? Same price on every page, in the app, in the terms?
- **Defaults:** anything pre-ticked, pre-selected or added to the basket that the user didn't choose (insurance, newsletter, a bigger size, a donation)?
- **Pressure:** countdown timers, "only 2 left", "15 people are looking at this". **Reload the page** and wait: does the timer restart or the stock number change randomly? That proves it's fake.
- **Social proof:** reviews, "bestseller", "1,000 happy customers". Is there a source? Are testimonials real people?
- **Choices:** are "yes" and "no" equally easy and equally visible? Any guilt-trip wording on the "no" button ("No thanks, I don't like saving money")?
- **Getting out:** how many steps to cancel, unsubscribe, delete the account, reject cookies, compared with signing up?
- **Consent and privacy:** do trackers or third-party scripts load before the user agrees? Does the privacy text match what actually loads?
- **Disguise:** ads that look like content or buttons; buttons that suddenly mean something else.

## Step 3 · Capture evidence

For every candidate finding keep:
- a **context** screenshot (the whole viewport, so you see where it sits) and a **close-up**;
- the **exact text** shown to the user, quoted;
- the **URL**, device (desktop/mobile) and step in the journey;
- for timers/stock counters: two screenshots from two loads, showing the change.

Name files `F01_short-name_desktop.png`, `F01_short-name_mobile.png` and keep them in `audit/evidence/`.

The helper script captures desktop + mobile full-page screenshots and logs which third-party requests and cookies appear **before** any click (useful for consent checks):

```bash
npm install --prefix scripts       # once; uses your installed Google Chrome if possible
node scripts/capture.mjs https://example.com https://example.com/cart --out audit/evidence
```

## Step 4 · Rate each finding

Use exactly these ratings (details and examples in `references/taxonomy.md`):

| Rating | Meaning |
|---|---|
| **Dark pattern** | Meets the definition: hides, distorts or pressures, against the user's interest. |
| **Grey zone** | Could steer or confuse, but information is available or the harm is small. Explain what would push it over the line. |
| **Fair persuasion** | Influences the decision honestly (framing with full information, real scarcity, a clearly labelled default with a reason). |
| **Pass** | A check where the site does it right. Always report passes too, so the audit is fair. |

For each finding also state:
- **Category:** one of the types in `references/taxonomy.md` (e.g. *Hidden costs · Sneaking*).
- **Sure?** *Confirmed* (screenshot, log or code shows it) or *Suspected* (inference).
- **Who is affected** and **how much harm** (money, data, time, autonomy).
- **A fix** in one or two sentences.
- Optionally a **legal flag** (EU Unfair Commercial Practices Directive, Digital Services Act Art. 25, GDPR consent rules, US FTC guidance). Say "not legal advice".

Be fair. Don't inflate: a normal "Add to cart" button in brand colour is not misdirection. When unsure, choose grey zone and explain.

## Step 5 · Code check (only if the user asked for it)

Follow `references/code-check.md`. Look for what the screen can't show: marketing flags that default to `true`, fees added in code but not in the UI, timers made with `Math.random`, "delete account" endpoints that don't delete, consent that is stored but never sent. Link every code finding to the screen where the user meets it.

## Step 6 · Write the report

Write `audit/AUDIT_REPORT.md` using `references/report-template.md`:
1. Scope and method (URL, date, journeys, devices, tools, what you could not check)
2. Summary table (ID, where, what the user sees, category, rating, sure?)
3. Findings in detail (what happens, why it counts, who is affected, evidence, fix)
4. Passes
5. Open questions for the site owner
6. Short conclusion: the 3 most important fixes

Then tell the user in plain words: how many dark patterns, grey zones, fair persuasion and passes you found, the top 3, and where the report is.

See `examples/demo-shop-audit/AUDIT_REPORT.md` in the repository for a finished example.

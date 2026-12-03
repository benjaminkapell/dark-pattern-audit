# Dark Pattern Audit

**A skill for coding agents that audits a website for dark patterns**: the design tricks that steer, pressure or deceive people into decisions they didn't intend.

You give your agent a URL. It walks the site like a real visitor (browse, basket, checkout up to payment, sign-up, cancel, delete account, cookie banner), takes screenshots as evidence, rates every finding and writes a report you can hand in or act on.

*Built for a Consumer Psychology course.*

---

## What you get

A report (`audit/AUDIT_REPORT.md`) with:

- a **summary table** of every finding, rated **Dark pattern**, **Grey zone**, **Fair persuasion** or **Pass**;
- for each finding: what the user sees (quoted), **why it counts** under the definition, who is affected, the **type and category** (Mathur et al., 2019), how sure the agent is, and a **fix**;
- **screenshot evidence** for desktop and mobile;
- what the agent could not check, and open questions for the site owner.

See a finished example: **[examples/demo-shop-audit/AUDIT_REPORT.md](examples/demo-shop-audit/AUDIT_REPORT.md)**.

## The idea behind it

> A dark pattern is a user-interface design choice that **benefits the online service** by **coercing, steering or deceiving** users into **unintended, potentially harmful** decisions.

- **The line is transparency.** Persuasion is fine when the full, honest information is visible. Hiding or distorting it is a dark pattern.
- **Impact, not intent.** A forgotten default or an old price table still harms users, so it still counts.
- **Unethical is not always a dark pattern.** Endless scroll can be unethical without tricking anyone into a decision. Those are reported separately.

The full taxonomy (Mathur's 7 categories and 15 types, plus the common Brignull names like *roach motel*, *confirmshaming* and *forced continuity*) is in [`skills/dark-pattern-audit/references/taxonomy.md`](skills/dark-pattern-audit/references/taxonomy.md).

---

## Install

You need a coding agent (for example Claude Code, OpenAI Codex, Cursor, Gemini CLI, GitHub Copilot or Windsurf) and, for screenshots, **Node.js 18+** and **Google Chrome**.

```bash
git clone https://github.com/benjaminkapell/dark-pattern-audit.git
```

Then make the skill available to your agent. The skill is the folder `skills/dark-pattern-audit/` (a standard `SKILL.md` with references and a helper script).

**Agents that support skills:** copy the folder into the agent's skills directory. For Claude Code:

```bash
cp -r dark-pattern-audit/skills/dark-pattern-audit ~/.claude/skills/
```

For other agents, check their docs for "skills" or "custom instructions" and copy the same folder there.

**Any other agent:** open the cloned folder in your agent and say:

```
Read skills/dark-pattern-audit/SKILL.md and follow it to audit https://the-site-you-want-to-check.com
```

That's all the agent needs. `AGENTS.md` in this repo also points agents to the skill.

**Screenshot helper (recommended).** Once, inside the skill folder:

```bash
cd skills/dark-pattern-audit      # or ~/.claude/skills/dark-pattern-audit
npm install --prefix scripts
```

It uses your installed Google Chrome, so no extra browser download is needed. If your agent already has a browser tool (Playwright MCP, Chrome DevTools MCP, computer use), it can use that instead.

## Use

Ask your agent, for example:

```
Audit https://example-shop.com for dark patterns.
```

The agent first asks you a few questions:

1. which URL;
2. **website only (default) or also a code check.** If you have the site's source code, the agent can also look for what the screen can't show: marketing flags that default to "on", fees added in code, fake timers made with `Math.random`, delete buttons that don't delete;
3. which journeys matter most;
4. whether there's a test account;
5. the report language.

Then it audits and writes `audit/AUDIT_REPORT.md` with the evidence in `audit/evidence/`.

## Practise first: the demo shop

[`examples/demo-shop/`](examples/demo-shop/) is a small **fictional** shop ("Hollowfern Supply") with dark patterns planted on purpose: a restarting countdown, random stock numbers, a pre-ticked insurance, a hidden fee, a double-negative opt-in, a sneaky subscription and a phone-only cancellation, mixed with things it does right.

```bash
cd examples/demo-shop
python3 -m http.server 4521
# then ask your agent: "Audit http://localhost:4521/index.html for dark patterns"
```

Try finding everything yourself before you look at the [example report](examples/demo-shop-audit/AUDIT_REPORT.md). How many did your agent find? What did it miss, or over-rate?

## Rules the agent follows

- **Read-only.** It never completes a purchase, payment, subscription or booking, and stops before money or data would be sent.
- **No real personal data.** Forms are only filled with obvious test data, and only on your own or a demo site.
- **No bypassing** logins, paywalls, CAPTCHAs or bot protection.
- It **reports passes too**, so the audit is fair, and says clearly what it could not check.

Only audit sites you're allowed to look at in this way, and treat the result as a starting point for discussion, **not as legal advice**.

## For teachers

- Students can run the skill on a site of their choice (a shop, a booking platform, their own project) and **critique the agent's report**: which ratings do they agree with, and where does the agent over- or under-rate? That critique is where the learning happens.
- The demo shop works as a shared in-class exercise with a known answer key.
- Everything is plain Markdown. Adapt the definitions in `references/taxonomy.md` to the wording used in your course.

## Repository layout

```
skills/dark-pattern-audit/
├── SKILL.md                  # the instructions the agent follows
├── references/
│   ├── taxonomy.md           # definition, categories, what is NOT a dark pattern, sources
│   ├── checklist.md          # what to check on each journey
│   ├── code-check.md         # optional: what to look for in the source code
│   └── report-template.md    # the report structure
└── scripts/
    ├── capture.mjs           # screenshots + pre-consent network/cookie log + reload check
    └── package.json
examples/
├── demo-shop/                # fictional practice shop with planted dark patterns
└── demo-shop-audit/          # finished example audit of the demo shop
```

## Sources

- Mathur, A., Acar, G., Friedman, M. J., Lucherini, E., Mayer, J., Chetty, M., & Narayanan, A. (2019). Dark patterns at scale: Findings from a crawl of 11K shopping websites. *Proceedings of the ACM on Human-Computer Interaction, 3*(CSCW). https://doi.org/10.1145/3359183
- Brignull, H. (2023). *Deceptive patterns.* https://www.deceptive.design
- Gray, C. M., Kou, Y., Battles, B., Hoggatt, J., & Toombs, A. L. (2018). The dark (patterns) side of UX design. *CHI 2018.* https://doi.org/10.1145/3173574.3174108

## License

MIT. Use it, adapt it, share it with your class.

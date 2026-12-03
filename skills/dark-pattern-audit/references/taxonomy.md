# Taxonomy: what counts, and what doesn't

Use these names in the report. Each finding gets **one type** and the **Mathur category** it belongs to.

## The definition

> A dark pattern is a user-interface design choice that benefits an online service by coercing, steering or deceiving users into making unintended and potentially harmful decisions.
> — after Mathur et al. (2019), *Dark Patterns at Scale*

Test every candidate with four questions:

1. **Who benefits?** If only the user benefits, it is not a dark pattern.
2. **Is the full information visible** at the moment of the decision? (Transparency is the line.)
3. **Would the user make the same choice** if they understood exactly what happens?
4. **Is there a potential harm** (money, data, time, autonomy)?

"No" to 2 or 3 plus "yes" to 4 → dark pattern. Mixed answers → grey zone.

**Impact, not intent.** Rate by the effect on the user. Mention when the cause is probably an accident (old copy, a forgotten default), but don't lower the rating for it.

## Mathur et al. (2019): 7 categories, 15 types

Mathur and colleagues crawled about 11,000 shopping websites and found 1,818 dark-pattern instances on 1,254 of them. Their categories:

| Category | Types | What it looks like |
|---|---|---|
| **Sneaking** | Sneak into basket · Hidden costs · Hidden subscription | Something is added or charged that the user didn't clearly agree to; a fee shows up late; a one-time purchase turns into a subscription |
| **Urgency** | Countdown timer · Limited-time message | Pressure through time, often fake (the timer restarts on reload) |
| **Misdirection** | Confirmshaming · Visual interference · Trick questions · Pressured selling | Guilt-trip "no" buttons; the option the shop wants is big and bright, the other grey and small; double negatives; pushing the expensive option or add-ons |
| **Social proof** | Activity messages · Testimonials of uncertain origin | "12 people bought this in the last hour" (often random); reviews with no traceable source |
| **Scarcity** | Low-stock message · High-demand message | "Only 2 left!" when stock isn't really low |
| **Obstruction** | Hard to cancel | Easy to join, hard to leave |
| **Forced action** | Forced enrolment | You must create an account, share data or agree to marketing to continue |

## Other common names (Brignull, deceptive.design)

Many courses use Harry Brignull's names. Map them like this:

| Name | Meaning | Mathur category |
|---|---|---|
| **Roach motel** | Easy to get in, hard to get out (account deletion buried in Help) | Obstruction |
| **Forced continuity** | A free trial silently turns into a paid subscription, no reminder | Sneaking |
| **Hidden costs** | Fees that appear only at the last step | Sneaking |
| **Obscure pricing** | You can't work out what you will really pay (different prices on different pages, unclear units) | Sneaking / Misdirection |
| **Sneak into basket** | An item or add-on is added without asking | Sneaking |
| **Bait and switch** | You click for one thing and something else happens (a "close" button that buys) | Misdirection |
| **Disguised ads** | Ads that look like content, downloads or navigation | Misdirection |
| **Trick questions / checkbox trickery** | Confusing wording or ticks that do the opposite of what you think | Misdirection |
| **Confirmshaming** | "No thanks, I prefer paying full price" | Misdirection |
| **Privacy zuckering** | Tricked into sharing more data than intended; trackers before consent | Sneaking / Forced action |
| **Friend spam** | The site uses your contacts to send invites in your name | Forced action |
| **Nagging** | The same request again and again until you give in | Obstruction / Forced action |
| **Fake scarcity / urgency** | See above | Scarcity / Urgency |
| **Gift-card-only refunds** | Money only comes back as store credit | Obstruction / Sneaking |

## Fair persuasion (not a dark pattern)

These influence decisions but stay honest. Rate them **Fair persuasion** or **Pass**:

- **Framing with full information:** "96% spam-free" vs "4% spam"; a monthly price that clearly says "billed yearly".
- **A cheaper yearly plan:** the user chooses consciously.
- **A clearly disclosed free trial** with the renewal date and price shown, plus a reminder.
- **Real urgency:** a sale that really ends, surge pricing that's shown before booking ("doesn't trick you, it just incentivises you").
- **Real scarcity:** limited event seats with an honest counter.
- **Anchoring** with a real previous price.
- **A default with a visible reason** that is easy to change ("Most people choose M because…").
- **Storytelling** that is true and signed.

## Ethical concern, but not a dark pattern

Some design is unethical without tricking anyone into a decision, for example endless scroll, autoplay or variable rewards that make an app addictive. Report these separately as **ethical concern**, so the dark-pattern count stays precise.

## Rating scale

| Rating | Use when |
|---|---|
| **Dark pattern** | All parts of the definition are met. |
| **Grey zone** | Steers or confuses, but the information is findable or the harm is small. Explain what would make it a dark pattern. |
| **Fair persuasion** | Honest influence (see list above). |
| **Pass** | A check the site handles well (e.g. reject-all cookie button as visible as accept-all). |
| **Ethical concern** | Unethical design that isn't a dark pattern. |

## Sources

- Mathur, A., Acar, G., Friedman, M. J., Lucherini, E., Mayer, J., Chetty, M., & Narayanan, A. (2019). Dark patterns at scale: Findings from a crawl of 11K shopping websites. *Proceedings of the ACM on Human-Computer Interaction, 3*(CSCW), 1–32. https://doi.org/10.1145/3359183
- Brignull, H. (2023). *Deceptive patterns: Exposing the tricks tech companies use to control you.* Testimonium. Types online at https://www.deceptive.design/types
- Gray, C. M., Kou, Y., Battles, B., Hoggatt, J., & Toombs, A. L. (2018). The dark (patterns) side of UX design. *Proceedings of CHI 2018*, 1–14. https://doi.org/10.1145/3173574.3174108
- European Commission (2022). *Behavioural study on unfair commercial practices in the digital environment: dark patterns and manipulative personalisation.*

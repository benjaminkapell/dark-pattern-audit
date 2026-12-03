# Optional code check

Only do this if the user asked for it **and** the source code is available (in the working folder or a repo they point you to). Read-only: don't change code, don't run migrations, don't call production APIs.

The screen shows what users see. The code shows what actually happens. The interesting findings are the **gaps between the two**.

## Where to look

Search the code base (e.g. with `grep -rn` or your search tool) for these, then read the surrounding lines:

| Look for | Search terms (examples) | Why it matters |
|---|---|---|
| **Marketing / consent defaults** | `marketing`, `newsletter`, `optIn`, `opt_in`, `consent`, `promo`, `deals`, `default: true`, `useState(true)` | A checkbox that starts unticked in the UI but a database or API default of `true` = checkbox trickery |
| **Consent that is never sent** | the field name from the sign-up form, then follow it to the API call | The user's "no" is stored only in the browser and never reaches the server |
| **Fees in code** | `fee`, `surcharge`, `service`, `unlock`, `handling`, `deposit`, `shipping`, `+ 1`, `total =` | Fees added to the total that the UI doesn't show, or shows only in a collapsed section |
| **Price tables** | `price`, `perMin`, `perMonth`, `cap`, `max`, hard-coded numbers | Different price lists in different files = obscure pricing |
| **Caps and promises** | the promised limit ("never more than…"), then the billing code | A promised cap that billing never applies |
| **Fake urgency / scarcity** | `Math.random`, `setInterval`, `countdown`, `timer`, `stock`, `viewers`, `only`, `left` | A timer or counter generated in the browser rather than from real data |
| **Fake social proof** | `testimonial`, `reviews`, `rating`, `customers`, `people are` | Hard-coded reviews or counters with no data source |
| **Delete / cancel** | `delete`, `deleteAccount`, `cancel`, `unsubscribe`, `purge`, `scheduled` | "Delete" that only schedules and never runs; unsubscribe links without a token |
| **Trackers before consent** | `gtag`, `analytics`, `pixel`, `fbq`, `hotjar`, `<script src=` in the HTML head | Scripts that load before the cookie banner is answered |
| **Pre-selected options** | `defaultValue`, `selected`, `checked`, `initialState`, `default` | A pricier default without a reason |

## How to report code findings

- Cite file and line (`src/checkout/total.ts:42`) and quote the 1–5 relevant lines.
- Always connect the code to the **screen** where the user meets it. A code smell with no effect on users is not a dark pattern.
- Mark it *Confirmed in code* when the lines prove it, *Suspected* when it depends on runtime data you couldn't see (for example, a database value in production).
- Don't paste secrets, keys or personal data into the report. If you see them, say "credentials found in code, removed from this report" and tell the user privately.

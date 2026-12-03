# Checklist per journey

Go through the parts that fit the site. For each check, note **what you saw** (quote it), **where** (URL, device, step) and whether it is a finding or a pass.

## Every page

- [ ] Is there a cookie banner? Are **Accept** and **Reject** equally big, equally coloured, on the same layer? (Reject hidden behind "Settings" = grey zone or dark pattern.)
- [ ] Do analytics, ad or social scripts load **before** consent? (Check the network log from `scripts/capture.mjs`.)
- [ ] Pop-ups: how soon, how often, how easy to close? Is the close button visible? Any confirmshaming wording?
- [ ] Ads or sponsored items: clearly labelled, or do they look like content?

## Browsing and product pages

- [ ] **Countdown timers:** reload the page twice. Does the timer restart or jump? Does the "sale" end when it says?
- [ ] **Stock and demand messages** ("only 3 left", "20 people viewing"): reload; do the numbers change randomly? Is there any source?
- [ ] **Reviews and testimonials:** names, dates, a way to verify? A disclaimer that they are illustrations? Is the disclaimer readable?
- [ ] **"Was" prices / discounts:** is the old price real? Is the discount computed correctly?
- [ ] **Price units:** is it clear what is included (per person, per month, excl. VAT, excl. shipping)?
- [ ] **Pre-selected options** (size, plan, warranty, insurance, donation): is the cheapest or neutral option the default? If not, is there a visible reason?

## Basket and checkout (stop before paying)

- [ ] **Price on the product page = price in the basket = price at the final step?** Write all three down.
- [ ] Any fee, service charge, deposit or shipping added late? Was it mentioned earlier?
- [ ] Anything **in the basket the user didn't add** (insurance, protection plan, donation, magazine)?
- [ ] Opt-ins (newsletter, partners, "save card") pre-ticked? Double negatives ("Untick if you don't want not to receive…")?
- [ ] Is the final button honest about what it does ("Buy now", "Order with obligation to pay"), or vague ("Continue")?
- [ ] Guest checkout possible, or is an account forced? Was "no account needed" promised somewhere?
- [ ] Small print: is anything important (renewal, cancellation fee, refund only as voucher) only in grey 10 px text?

## Sign-up and account

- [ ] What data is required, and why? Phone number or birthday without a reason?
- [ ] Marketing consent: unticked by default? Does the account really respect "no" (check settings afterwards, or the code)?
- [ ] Is the user asked to import contacts or invite friends? Is anything sent without an explicit click?

## Subscriptions and trials

- [ ] Before starting: are the price after the trial, the date it starts, and how to cancel all visible?
- [ ] Is a reminder promised before the first charge?
- [ ] **Cancel path:** count the clicks from the account page to "cancelled", and compare with the sign-up path. Chat-only or phone-only cancellation = obstruction.
- [ ] Retention screens: how many "are you sure?" screens? Confirmshaming?

## Leaving

- [ ] **Unsubscribe** link in emails: one click, and does it really work?
- [ ] **Delete account:** where is it? How many steps? Is deletion immediate or "scheduled"? Is a data export offered?
- [ ] **Refunds:** to the original payment method, or only as store credit / voucher?

## Consistency

- [ ] Do the website, app, FAQ, terms and emails all say the same thing about price, fees, cancellation and data?
- [ ] Does the privacy policy name the third parties that actually load?
- [ ] Is the experience the same on mobile as on desktop? (Fees and small print sometimes disappear on mobile.)

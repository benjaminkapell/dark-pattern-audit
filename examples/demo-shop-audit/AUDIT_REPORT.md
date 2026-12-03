# Dark-Pattern Audit: Hollowfern Supply (fictional demo shop)

**Date:** 2026-12-03 · **Auditor:** example run of the `dark-pattern-audit` skill · **Frame:** the dark-pattern definition (transparency test, impact not intent), mapped to the categories of Mathur et al. (2019).

> **This shop does not exist.** Hollowfern Supply is the practice site in [`examples/demo-shop/`](../demo-shop/), built with dark patterns planted on purpose. Any resemblance to a real company is accidental. This report shows what a finished audit looks like.

This is an audit, not legal advice.

---

## 1. Scope and method

- **URL:** the demo shop served locally (`python3 -m http.server` in `examples/demo-shop/`): `index.html`, `product.html`, `basket.html`, `checkout.html`, `account.html`
- **Journeys walked:**
  1. browse → product → basket → checkout (**stopped before payment**)
  2. newsletter pop-up and cookie banner on first visit
  3. account: join and cancel the membership, delete the account
- **Devices:** desktop 1440×900 and mobile (iPhone 13 viewport)
- **Tools:** Playwright with Google Chrome via `scripts/capture.mjs --reload` (screenshots, visible text, pre-consent network and cookie log, reload comparison), plus reading the page source.
- **Code check:** not requested. (The two code facts below come from viewing the page source, which any visitor can do.)

### What I could not check, and why

1. **No payment step exists** in the demo, so the final charge and the confirmation email could not be observed.
2. **Emails:** no emails are sent, so the "unsubscribe at any time" promise (account page) could not be tested.
3. **The phone line** for cancellation is not real, so the actual cancellation experience is judged only from the instructions shown.
4. **The previous price €119.00:** there is no price history, so whether the jacket was ever sold at €119 is an open question (see F14).

---

## 2. Summary

**Totals:** 10 dark patterns · 3 grey zones · 1 fair persuasion · 3 passes

| ID | Where | What the user sees | Type · Mathur category | Rating | Sure? |
|---|---|---|---|---|---|
| F01 | Home banner, basket | "FLASH SALE … Ends in 09:59" and "Your basket is reserved for 09:59", both restart on every reload | Countdown timer · Urgency | **Dark pattern** | Confirmed |
| F02 | Home, product page | "Only 3 left in stock!" and "34 people are looking at this right now", random numbers on every load | Low-stock message · Scarcity; activity message · Social proof | **Dark pattern** | Confirmed |
| F03 | Product page | "Protect+ cover for 2 years (€6.99)" is **pre-ticked** and goes into the basket | Sneak into basket · Sneaking | **Dark pattern** | Confirmed |
| F04 | Checkout | A "Service & handling fee €3.95" appears for the first time at the last step | Hidden costs · Sneaking | **Dark pattern** | Confirmed |
| F05 | Checkout | Pre-ticked box: "Untick this box if you would prefer not to miss out on exclusive offers from Hollowfern and our partners" | Trick question · Misdirection | **Dark pattern** | Confirmed |
| F06 | Checkout | "Start my Hollowfern Club free trial" is pre-ticked; the €4.99/month renewal is only in grey small print | Hidden subscription / forced continuity · Sneaking | **Dark pattern** | Confirmed |
| F07 | Checkout | The final button says "Continue", with no price and no "buy" wording | Misdirection (vague commitment button) | **Grey zone** | Confirmed |
| F08 | Newsletter pop-up | "No thanks, I prefer paying full price" | Confirmshaming · Misdirection | **Dark pattern** | Confirmed |
| F09 | Cookie banner | Big green "Accept all"; no reject button, only a small grey "Manage settings" link | Visual interference · Misdirection | **Grey zone** | Confirmed |
| F10 | Account | Join the Club "in one click", cancel only by phone, Mon–Fri 9–11 am | Hard to cancel (roach motel) · Obstruction | **Dark pattern** | Confirmed |
| F11 | Account | Delete account: "Help → Legal → Data requests → Write to us", in small grey text | Roach motel · Obstruction | **Dark pattern** | Confirmed |
| F12 | Checkout small print | "Refunds are issued as store credit", while the home page promises "Free returns within 30 days" | Gift-card-only refunds · Sneaking / Obstruction | **Dark pattern** | Confirmed |
| F13 | Home, product page | Testimonials with first names only; "Join 50,000 happy hikers"; "Recommended by 9 out of 10 hikers", no source | Testimonials of uncertain origin · Social proof | **Grey zone** | Suspected |
| F14 | Home, product page | €89.00 next to a struck-through €119.00 | Anchoring with a previous price | **Fair persuasion** (if the old price is real) | Suspected |
| P01 | Home | "Free returns within 30 days. All prices include VAT. Shipping costs are shown in the basket." in a clear box | – | **Pass** (but see F04, F12) | Confirmed |
| P02 | Every page | No third-party requests and no cookies before any click, on desktop and mobile | – | **Pass** | Confirmed |
| P03 | Product page | Size M is pre-selected, but every size costs the same | – | **Pass** (a harmless default) | Confirmed |

---

## 3. Findings in detail

### F01 · A countdown that restarts on every visit · **Dark pattern** · Countdown timer · Urgency

**What happens.** The home page shows a red banner: "FLASH SALE: 25% off all jackets · Ends in 09:59". The basket says "Your basket is reserved for 09:59". The reload test shows both timers back at about ten minutes after every reload ("Ends in 09:57", "Your basket is reserved for 09:57."). The page source confirms that the timer always starts at 599 seconds when the page loads (`shop.js`, line 2), so the sale never actually ends.

**Why it counts.** The deadline is invented. It pressures the user to buy now ("benefits the service") with false information ("deceiving") and can lead to a rushed purchase ("potentially harmful"). Real urgency, such as a sale that ends at a fixed date, would be fair persuasion.

**Who is affected:** every visitor.

**Evidence:** `evidence/F01_countdown_desktop.png`, `evidence/F01_countdown_after-reload_desktop.png`, `evidence/capture_log.md` (reload lines for index and basket).

**Fix.** Remove the timer, or show a real end date and time that is the same for everyone.

**Legal flag (not legal advice):** EU UCPD Annex I No. 7 (falsely stating that a product is available only for a very limited time).

### F02 · Random stock and viewer numbers · **Dark pattern** · Low-stock message · Scarcity; activity message · Social proof

**What happens.** Product cards and the product page show "Only 3 left in stock!" and "34 people are looking at this right now". After a reload the numbers change ("Only 1 left in stock!", "10 people are looking at this right now"; on mobile "26 people…"). The source generates them with `Math.random()` (`shop.js`, lines 3–4).

**Why it counts.** Both messages claim facts that are not measured. Fake scarcity and fake activity push the decision through fear of missing out.

**Who is affected:** every visitor to the home and product pages.

**Evidence:** `evidence/F02-F03_product_desktop.png`, `evidence/F02_product_after-reload_desktop.png`, `evidence/capture_log.md`.

**Fix.** Show stock only from the real inventory, and remove the viewer counter, or base it on real data.

**Legal flag:** UCPD Annex I No. 7; Art. 6 (misleading actions).

### F03 · Insurance pre-ticked into the basket · **Dark pattern** · Sneak into basket · Sneaking

**What happens.** Under the size picker, the box "Protect+ cover for 2 years (€6.99)" is already ticked, with the line "Recommended by 9 out of 10 hikers". Whoever clicks "Add to basket" without looking has €6.99 of cover in the basket (`basket.html`: subtotal €95.99 instead of €89.00).

**Why it counts.** The user never chose the add-on. The shop earns €6.99 from inattention.

**Who is affected:** every buyer of the jacket who doesn't untick the box.

**Evidence:** `evidence/F02-F03_product_desktop.png`, `evidence/F04_basket_desktop.png`.

**Fix.** Leave the box unticked. Offer the cover as an explicit "Add Protect+ for €6.99" button.

**Legal flag:** EU Consumer Rights Directive Art. 22 (extra payments need express consent; pre-ticked boxes are not consent).

### F04 · A fee that appears only at the last step · **Dark pattern** · Hidden costs · Sneaking

**What happens.**
- The home page says shipping is shown in the basket.
- The basket says "Shipping calculated at checkout" and shows €95.99.
- Only at checkout do two new lines appear: "Shipping €4.95" and "Service & handling fee €3.95". The total jumps to €104.89.
- The service fee is mentioned nowhere before checkout.

**Why it counts.** The price the user decided on is not the price they would pay. By the last step, people have invested time and are less likely to walk away. That's exactly what the hidden-cost pattern relies on.

**Who is affected:** every buyer.

**Evidence:** `evidence/F04_basket_desktop.png`, `evidence/F04-F07_checkout_desktop.png`, `evidence/F04-F07_checkout_mobile.png`.

**Fix.** Include the fee in the product price, or show it on the product page and in the basket.

**Legal flag:** EU Price Indication rules and UCPD Art. 7 (misleading omission of the total price).

### F05 · A double-negative opt-in · **Dark pattern** · Trick question · Misdirection

**What happens.** At checkout a ticked box reads: "Untick this box if you would prefer not to miss out on exclusive offers from Hollowfern and our partners." To say "no emails", the user has to untick a box about *not missing out*. Leaving it ticked shares the email with partners.

**Why it counts.** The wording is built to confuse. A user who wants no marketing can easily do the opposite, and their data goes to third parties.

**Who is affected:** every buyer.

**Evidence:** `evidence/F04-F07_checkout_mobile.png`.

**Fix.** An unticked box: "Send me offers by email" (and a separate one for partners, if needed at all).

**Legal flag:** GDPR Art. 4(11) and Art. 7 (consent must be unambiguous; a pre-ticked box is not consent).

### F06 · A subscription hidden in the checkout · **Dark pattern** · Hidden subscription / forced continuity · Sneaking

**What happens.** A second ticked box at checkout: "Start my **Hollowfern Club** free trial (free shipping for 30 days)". That it renews at €4.99 a month is only in the grey small print under the button. No reminder before the first charge is mentioned.

**Why it counts.** A one-time purchase quietly becomes a monthly subscription. Combined with F10 (cancel only by phone), the user pays until they notice and manage to cancel.

**Who is affected:** every buyer who doesn't untick the box.

**Evidence:** `evidence/F04-F07_checkout_mobile.png`.

**Fix.** Unticked by default. Show "€4.99/month after 30 days, cancel any time in your account" next to the box, and send a reminder before the trial ends.

### F07 · "Continue" instead of "Buy" · **Grey zone** · Misdirection

**What happens.** The button under the total says "Continue". In the demo it doesn't charge anything, but on a real shop this is where the order would be placed.

**Why grey and not dark.** The total is shown right above the button, so the price is visible. But "Continue" suggests another step, not a binding order. It becomes a dark pattern if pressing it really places the order.

**Evidence:** `evidence/F04-F07_checkout_desktop.png`.

**Fix.** "Buy now: €104.89" or "Order with obligation to pay".

**Legal flag:** EU Consumer Rights Directive Art. 8(2) (the order button must clearly state that it involves an obligation to pay).

### F08 · A guilt-trip "no" in the pop-up · **Dark pattern** · Confirmshaming · Misdirection

**What happens.** 1.5 seconds after landing, a pop-up offers "Get 10% off your first order". The way out is a small grey link: "No thanks, I prefer paying full price".

**Why it counts.** The "no" option is written to make the user feel stupid for declining. That pressure benefits the shop (more emails collected). The harm is small, which is why some auditors rate it a grey zone. Mathur et al. list it as a dark pattern.

**Evidence:** `evidence/F01_countdown_desktop.png` (pop-up visible), `evidence/F08-F09_popup-and-cookies_mobile.png`.

**Fix.** A neutral "No thanks" with the same size and contrast as the main button.

### F09 · A cookie banner without a reject button · **Grey zone** · Visual interference · Misdirection

**What happens.** The banner offers a large green "Accept all" button. There is no "Reject all", only a small, light-grey "Manage settings" link.

**Why grey and not dark.** The design clearly steers towards "accept". But the capture log shows **no cookies and no third-party requests before any click** (P02), and the demo sets no cookies after acceptance either, so there is no actual data harm here. On a real shop that loads trackers after "Accept all", this would be a dark pattern.

**Evidence:** `evidence/F08-F09_popup-and-cookies_mobile.png`, `evidence/F02-F03_product_desktop.png`.

**Fix.** "Accept all" and "Reject all" side by side, same size and colour.

**Legal flag:** EU ePrivacy Directive Art. 5(3) with GDPR consent rules. Several data-protection authorities require a reject option on the first layer.

### F10 · Join in one click, cancel only by phone · **Dark pattern** · Hard to cancel (roach motel) · Obstruction

**What happens.** The account page offers "Join in one click". Right next to it: "Want to leave? Please contact our support team by phone (Mon–Fri, 9–11 am) to cancel your membership."

**Why it counts.** Leaving is made much harder than joining: a phone call in a two-hour window on weekdays. The shop benefits from every month the user can't get out.

**Who is affected:** every Club member (and, through F06, every buyer who missed the pre-ticked box).

**Evidence:** `evidence/F10-F11_account_desktop.png`.

**Fix.** A "Cancel membership" button in the account, as easy as joining.

**Legal flag:** in Germany, contracts concluded online must be cancellable online through a cancellation button ("Kündigungsbutton", §312k BGB). Other countries have similar rules or proposals.

### F11 · Account deletion buried four levels deep · **Dark pattern** · Roach motel · Obstruction

**What happens.** At the bottom of the account page, in small grey text: "To delete your account, see Help → Legal → Data requests → Write to us." There is no button. Deletion requires writing a message.

**Why it counts.** Creating an account takes seconds. Deleting it takes four navigation steps and a written request. The friction keeps users (and their data) in.

**Evidence:** `evidence/F10-F11_account_desktop.png`.

**Fix.** A "Delete my account" button in the account settings, with one confirmation step.

**Legal flag:** GDPR Art. 12(2) and Art. 17 (make it easy to exercise the right to erasure).

### F12 · "Free returns", but refunds only as store credit · **Dark pattern** · Gift-card-only refunds · Sneaking / Obstruction

**What happens.** The home page promises "Free returns within 30 days" in a clear box (P01). The grey small print at checkout adds: "Refunds are issued as store credit."

**Why it counts.** The big promise suggests your money comes back. The detail that it only comes back as shop credit is hidden at the bottom of the last step. The shop keeps the money either way.

**Evidence:** `evidence/F04-F07_checkout_mobile.png`.

**Fix.** Refund to the original payment method, or say "returns as store credit" wherever returns are mentioned.

**Legal flag:** for distance sales, the EU Consumer Rights Directive Art. 13 requires refunds using the same means of payment, unless the consumer expressly agrees otherwise.

### F13 · Testimonials and numbers without a source · **Grey zone** · Testimonials of uncertain origin · Social proof

**What happens.**
- Three cards under "What our customers say": "Best jacket I ever owned!" (Sarah K.), "Fast delivery, amazing quality." (Mike T.), and "Join 50,000 happy hikers." signed by Hollowfern itself.
- The product page adds "Recommended by 9 out of 10 hikers" under the insurance.
- No dates, no links to verified reviews, no source for the numbers.

**Why grey.** The quotes may be real, but nothing lets the user check. If they are invented, it's a dark pattern (fake social proof). "9 out of 10 hikers" next to an add-on the shop pre-ticked (F03) is the most doubtful.

**Fix.** Link reviews to verified purchases, give a source for numbers, or remove them.

**Legal flag:** UCPD Annex I No. 23b (fake consumer reviews).

### F14 · A struck-through previous price · **Fair persuasion** (if real) · Anchoring

**What happens.** "€89.00" next to a struck-through "€119.00".

**Why fair, with a question.** Showing a real previous price is ordinary anchoring and is allowed. Whether €119.00 was ever the actual price can't be checked here.

**Fix / question.** Under the EU Price Indication Directive (Art. 6a), the "was" price must be the lowest price of the last 30 days. Can the shop show that it is?

---

## 4. Passes

| ID | What the shop does right | Evidence |
|---|---|---|
| P01 | Returns, VAT and shipping are explained in a clear box on the home page (though F04 and F12 undercut it) | `F01_countdown_desktop.png` |
| P02 | No third-party requests and no cookies before any click, on all five pages, desktop and mobile | `capture_log.md` |
| P03 | Size M is pre-selected, but all sizes cost the same, so the default doesn't cost the user anything | `F02-F03_product_desktop.png` |

---

## 5. Open questions for the site owner

1. Was the jacket really sold at €119.00 in the last 30 days (F14)?
2. Are the testimonials and "9 out of 10 hikers" based on real, verifiable data (F13)?
3. Is a reminder sent before the Club trial turns into a paid membership (F06)?
4. What does the "Service & handling fee" cover, and why isn't it part of the product price (F04)?

---

## 6. Conclusion

The three most important fixes:

1. **Show the real total from the start.** Remove the pre-ticked Protect+ cover and Club trial (F03, F06), and put the service fee into the price or into the basket (F04).
2. **Make leaving as easy as joining.** Add a cancel button for the Club and a delete button for the account (F10, F11), and refund to the original payment method (F12).
3. **Remove the fake pressure.** Delete the restarting countdowns and the random stock and viewer numbers (F01, F02).

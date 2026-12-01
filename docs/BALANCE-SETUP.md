# Balance payments — setup

`/balance?hold=<holdId>` takes everything owed after the retainer. Same hold
id as the agreement and the retainer link: one id per booking, all the way
through.

---

## 1. Six fields on `Holds`

Type the key as the field name and check the Field Key before saving.

| Field name | Type |
|---|---|
| `balanceAmount` | Number |
| `balancePaymentId` | Text |
| `balanceStatus` | Text |
| `balanceTransactionId` | Text |
| `balancePaidAt` | Date and Time |
| `balanceVerified` | Boolean |

**`balancePaidAt` is the one to know about.** Set it by hand for any balance
settled outside the system — an invoice, cash, a transfer — and the page will
correctly tell the customer there is nothing to pay. Bess's balance was
invoiced before this existed, so hers needs setting manually once it clears.

---

## 2. New page

- Slug **`balance`**
- Indexing **OFF** — it shows a name, a date and a price
- Not in the menu
- Element: Velo file `dkdjs-page.js`, tag `dkdjs-page`, ID `dkdjsPage`
- Paste `docs/BALANCE-PAGE-SNIPPET.js`

---

## 3. How the amount is worked out

Package plus add-ons from `pricing.js`, minus `paymentAmount` on the hold.
Computed server-side on every request and never accepted from the browser.

**An empty `paymentAmount` means no retainer was recorded**, and the page
will ask for the full total. That is deliberate: assuming a retainer was paid
because one usually is would quietly discount the booking by $200. If you
took a retainer outside the system, put the figure in `paymentAmount` first.

The page refuses rather than guesses when:

| Reason | What the customer sees |
|---|---|
| Hold is not `converted` | The retainer comes first |
| `balancePaidAt` already set | Nothing to pay |
| No `packageId` | We are still finalising your figures |
| Custom-quoted package | We will invoice you directly |
| Balance works out at zero or less | Nothing left to pay |

---

## 4. After a payment

`balanceVerified` lands as **false**, exactly like `paymentVerified` on the
retainer. Velo has no server-side payment webhook, so the only word that
money arrived comes through a browser. Match it against the Wix Payments
dashboard, then set it true.

---

## Still not automated

Nothing reminds anyone that a balance is due. Bess's went three days past
before it was noticed. That needs a scheduled job and a second email
template — the remaining item in `docs/NOTIFICATIONS-SETUP.md` §3.

Until it exists, Demi's balance date — **12 June 2027** — belongs in your
own calendar.

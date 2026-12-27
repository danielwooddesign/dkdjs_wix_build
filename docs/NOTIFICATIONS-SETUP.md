# Notifications — setup

**Status as of 21 Dec 2026: none of this is set up.** No Automation exists,
no triggered email template exists, and `TEMPLATES.retainerPaid` in
`backend/notify.js` is still an empty string. Every notification in this
build is written, wired, and has never fired.

What that has cost so far: Bess paid her retainer on 19 Nov and neither she
nor Daniel was told. Cody paid on 26 Nov and Sydnie on 21 Dec — neither
received a confirmation of what they paid, what is left, or when it is due.
Every music list link has been sent by hand.

Work through this in order. The order is by what it costs to miss, not by
how hard it is.

---

## The shape of it

Two mechanisms, and they are not interchangeable.

**Wix Automations** are built in the dashboard and watch a collection. They
need no code, no template ID and no contact lookup. Use them for **alerts to
Daniel**, because an alert that runs through the same code path that just
failed is not an alert.

**Triggered emails** are built in the dashboard but sent from code. Use them
for **emails to the customer**, because those need figures only the code
knows — what they paid, what is left, when it is due.

There is exactly one triggered email in this build (`retainerPaid`) and
there should be five Automations.

---

## Before you start

This guide assumes Wix Automations offers both **"item added to a
collection"** and **"item updated in a collection"** as triggers. The first
certainly exists. If the second is not in the list, say so — three of the
five below need it, and the fallback is to put those notifications in the
backend code instead.

Also: every write in this build happens in a backend module using
`suppressAuth`. **Test each Automation by doing what a customer would do**,
not by editing a row in the CMS. A trigger that fires on a dashboard edit
does not necessarily fire on a backend write, and finding that out in May is
the whole problem this guide exists to prevent.

---

## 1. Booking confirmed — new item in `Bookings`

The most important one. This is money arriving.

**Dashboard → Automations → + New Automation**

- **Trigger:** item added to a collection → **`Bookings`**
- **Action:** email to contact@dkdjs.com, plus push if you want it on your
  phone
- Put the **title** and **event date** in the message so it is useful on a
  lock screen without opening anything

Written by `booking.js` when a retainer clears.

**Test:** take a test hold on a far-future date, pay the retainer, confirm
the alert arrives, then delete the test rows.

## 2. New enquiry — new item in `Leads`

Second, because speed is what converts. Cody contacted DKDJS through
Thumbtack ahead of every other DJ on the list, and K.T. had already
contacted another pro first. An enquiry sitting unseen overnight is the
cheapest booking you will ever lose.

- **Trigger:** item added to a collection → **`Leads`**
- **Action:** email and push

Written by `availability.web.js` when the availability form is submitted.

## 3. Song story ordered — `SongStories`

**This one has a trap, and the obvious setup is wrong.**

"Save for later" **inserts** the row with `status: 'draft'`. "Create my
Song" then **updates** that same row to `status: 'submitted'`. So an *item
added* trigger fires when a couple start typing, and has stopped firing by
the time they actually order.

That matters more than it sounds, because the site never touches money:
submitting records the order, and **Daniel adds the $199 to their balance by
hand**. An alert on the draft rather than the submission means the $199
quietly never gets billed.

- **Trigger:** item **updated** in a collection → **`SongStories`**
- **Condition, if Wix allows one:** `status` is `submitted`
- **Action:** email, with a subject that says money is owed — e.g.
  *"Song story submitted — add $199 to their balance"*

If conditions are not available you will also get an email on every draft
save. Live with the noise, but **always check `status` before acting**. A
draft is not an order.

## 4. Music list changed — item updated in `MusicLists`

- **Trigger:** item updated in a collection → **`MusicLists`**
- **Action:** email

The list stays editable to the night before. That was a deliberate choice,
and `music.web.js` states in writing that the choice is only safe because an
Automation reports changes. Until this exists, a first-dance song added in
May goes unseen.

Expect a handful of emails per booking, not a flood — a couple edits their
list perhaps a dozen times across six months.

**Test from a private window** on a real hold, then clear the test line.

## 5. Balance paid — the awkward one

A balance payment is **an update to the `Holds` row**, not a new row
anywhere. "Item updated in `Holds`" would therefore fire on every hold edit
made in the CMS, which is most days.

Three options, in order of preference:

1. **Condition on `balanceStatus`** if Wix allows filtering — fires only
   when that field becomes `Successful`
2. **Leave it out.** Rely on the Wix Payments dashboard, which is where you
   have to go to tick `balanceVerified` anyway
3. **Move it into code** in `balance.web.js`, accepting that it then shares
   a failure path with the payment it reports

Option 2 is honest and costs nothing extra, because a balance payment
already requires a manual verification step. Do not build a noisy Automation
you will learn to ignore.

## 6. Agreement signed — optional

- **Trigger:** item added to a collection → **`Agreements`**

Lower value than it looks: signing leads straight to the pay page, so #1
usually follows within a minute. Worth having only if you want to catch
people who sign and then do not pay — which happens, and is worth seeing.

---

## 7. The customer's confirmation email

The code is written, wired and correct. It needs a template built and its ID
pasted in. Until then `notifyRetainerPaid` logs
`no retainerPaid template id set — email skipped` and sends nothing.

### Build the template

**Dashboard → Developer Tools → Triggered Emails → + New Triggered Email**

Name it `Retainer received`. Add these variables **exactly** — the names
must match what `notify.js` sends, and every value arrives as a string:

| Variable | Example |
|---|---|
| `firstName` | Sydnie |
| `eventDate` | Friday, May 21, 2027 |
| `packageName` | The Full Day |
| `amountPaid` | $200 |
| `total` | $1,595 |
| `balance` | $1,395 |
| `balanceDueDate` | Friday, May 7, 2027 |
| `agreementLink` | https://www.dkdjs.com/agreement?hold=... |
| `musicLink` | https://www.dkdjs.com/music?hold=... |
| `phone` | (208) 972-1308 |

Give every one a fallback value. If a variable arrives empty, Wix inserts
the fallback rather than leaving a hole mid-sentence.

Suggested body:

> Hi {firstName},
>
> Your {amountPaid} retainer has gone through and {eventDate} is yours.
> Nobody else can have it.
>
> {packageName} — {total} in total, with {balance} due on {balanceDueDate}.
>
> Your music list is here, and you can change it whenever you like, right up
> to the week of your wedding:
> {musicLink}
>
> That is where your must-play list and your do-not-play list live. Add
> things whenever they come to mind — there is no deadline, and you can
> forward that link to anyone who is helping you.
>
> Your signed agreement is here if you want to read it again or print it:
> {agreementLink}
>
> Anything at all, call or text {phone}.
>
> Daniel & Kathy

Including `musicLink` here is what removes the by-hand step. Every booking
after this gets its music list automatically.

### Paste the ID

Open the saved template, copy its **Email ID**, and put it in
`src/backend/notify.js`:

```js
export const TEMPLATES = {
  retainerPaid: 'paste-the-id-here'
};
```

Then commit and `wix publish`. This is **code**, so the editor's blue
Publish button will not ship it.

### Confirm it works

Take a test hold, pay the retainer, check your own inbox. If nothing
arrives, **Site Monitoring** has the reason — `notify.js` logs every
failure. The two likely ones are a wrong template ID and a contact marked
unsubscribed.

---

## 8. Still to build — the balance reminder

Nothing reminds anyone that a balance is due. This is a different mechanism
from everything above: those fire on an action, a reminder fires on a date,
which means a scheduled job rather than a trigger.

It needs:

- a field on `Bookings` recording that a reminder was sent, so it does not
  send daily until the event
- an entry in `backend/jobs.config` to run the check
- a second triggered email template

**Live balances this affects:** Cody, $1,895 due 22 May 2027. Sydnie,
$1,395 due 7 May 2027. Until this is built, both are calendar reminders
Daniel sets himself.

---

## What is deliberately not emailed

**Daniel, from code.** His alerts are Automations, so they cannot be taken
down by the same failure they are meant to report.

The one defensible exception is the music list. `saveMusicList` is the only
write path to `MusicLists` — if it fails, nothing changed, so there is
nothing to report. The independence that matters for `Bookings`, where money
lands in Wix Payments regardless of whether our code runs, does not apply
there. So if the "item updated" trigger turns out not to exist, moving #4
into code is a real option and not a compromise.

**A copy of the agreement at signing.** Open as H2. Retention is satisfied
by the print button on the signed page, but most people never use it. The
confirmation email in §7 carries `agreementLink`, which covers it without
sending a second email.

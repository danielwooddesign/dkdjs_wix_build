# Notifications — setup

Nothing in this build sent an email until now. Bess paid her retainer on
19 November and neither she nor Daniel was told. The booking, signature and
payment records were all correct — there was simply no notification anywhere.

Three gaps. Two are closed below. The third needs a decision.

---

## 1. Your alert when a booking confirms — do this first, no code

Five minutes in the dashboard, and it stops the next payment going unseen.

**Wix dashboard → Automations → + New Automation**

- **Trigger:** when an item is added to a collection → **Bookings**
- **Action:** Send an email to yourself (or push notification, or both)
- Put the event date and the title in the message so the alert is useful on
  a phone without opening anything

Why this rather than code: it needs no contact lookup, no template id and no
subscription state, so there is nothing in it for the code to get wrong. An
alert that runs through the same code path that just failed is not an alert.

---

## 2. Confirmation to the customer when they pay

The code is written and wired. It needs one template built in the dashboard
and its ID pasted in — until then it logs a warning and sends nothing, which
is safe.

### Build the template

**Dashboard → Developer Tools → Triggered Emails → + New Triggered Email**

Name it something like `Retainer received`. Add these variables exactly —
the names must match, and every value arrives as a string:

| Variable | Example |
|---|---|
| `firstName` | Bess |
| `eventDate` | Saturday, December 12, 2026 |
| `packageName` | Karaoke Night |
| `amountPaid` | $200 |
| `total` | $450 |
| `balance` | $250 |
| `balanceDueDate` | Saturday, November 28, 2026 |
| `agreementLink` | https://www.dkdjs.com/agreement?hold=… |
| `phone` | (208) 972-1308 |

Give each one a sensible fallback. If a variable has no value, Wix inserts
the fallback rather than leaving a gap mid-sentence.

Suggested body:

> Hi {firstName},
>
> Your {amountPaid} retainer has gone through and {eventDate} is yours.
>
> {packageName} — {total} in total, with {balance} due on {balanceDueDate}.
>
> Your signed agreement is here if you want to read it again or print it:
> {agreementLink}
>
> Anything at all, call or text {phone}.
>
> Daniel & Kathy

### Then paste the ID

Open the template and copy its **Email ID**. Put it in
`src/backend/notify.js`:

```js
export const TEMPLATES = {
  retainerPaid: 'paste-the-id-here'
};
```

Commit, push, publish.

### How to be sure it works

Make a test hold, pay the retainer, and check your own inbox. If nothing
arrives, **Site Monitoring** has the reason — `notify.js` logs every
failure, and the two likely ones are a missing template ID and a contact
marked unsubscribed.

---

## 3. Balance reminder — still open, needs a decision

Bess's balance of $250 is due **28 November**. Nothing will remind either of
you, and unlike the other two gaps this one has a date attached.

It is a different mechanism from the other two. Those fire on an action; a
reminder fires on a date, which means a scheduled job rather than a trigger.
That needs:

- a new field on `Bookings` to record that a reminder was sent, so it is not
  sent every day until the event
- an entry in `backend/jobs.config` to run the check daily
- a second triggered email template

Not difficult, but it is a build rather than a dashboard task, and it should
be tested against a real date before it is trusted. Until then, Bess's
balance is a calendar reminder you set yourself.

---

## What is deliberately NOT emailed

**You, from code.** Your alert is the Automation in §1. Keeping it out of the
code means it cannot be taken down by the same failure it is meant to report.

**A copy of the agreement at signing.** Open as H2 since the agreement was
built. The signed page re-renders the whole contract with a print button,
which satisfies the retention requirement — but most people will not use it.
Worth adding to the confirmation email in §2 rather than sending a second
email: the link is already in there.

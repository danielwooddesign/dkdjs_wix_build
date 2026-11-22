/**
 * DKDJS notifications — shared backend helper (NOT a web module).
 *
 * Email is never allowed to break a booking. Everything in this file is
 * wrapped so that a missing template, an unsubscribed contact or a Wix
 * outage produces a log line and nothing else. A customer who has paid is
 * booked whether or not the confirmation reaches them.
 *
 * ── Why this exists ───────────────────────────────────────────────────────
 * Bess paid her retainer on 2026-11-19 and nobody was told — not her, not
 * Daniel. The booking, the signature and the payment record were all
 * correct; there was simply no notification anywhere in the build. The
 * security note in payments.web.js even assumed one existed ("which Daniel
 * will see in the notification"), which it did not.
 *
 * ── The split, and why ────────────────────────────────────────────────────
 * The CUSTOMER is emailed from here, in code, because the message needs
 * figures that only the code knows — what they paid, what is left, and when
 * it is due.
 *
 * DANIEL is NOT emailed from here. His alert is a Wix Automation on a new
 * Bookings item, set up in the dashboard. It needs no contact lookup, no
 * subscription state and no template id, so there is nothing in it for this
 * file to get wrong — and an alert that depends on the same code path that
 * just failed is not an alert.
 */

import wixData from 'wix-data';
import { contacts, triggeredEmails } from 'wix-crm-backend';
import { POLICY, getPackage, estimate, formatMoney } from 'public/pricing';
import { formatDateKey, addDays } from 'public/dates';
import { SITE } from 'public/content';

const OPTS = { suppressAuth: true };

/**
 * Triggered email IDs, from the Wix dashboard.
 *
 * Developer Tools → Triggered Emails → open the template → copy its ID.
 * An empty string means "not built yet" and the send is skipped quietly —
 * so this file is safe to deploy before the templates exist.
 */
export const TEMPLATES = {
  retainerPaid: ''
};

/**
 * Find a contact by email, creating one if there is none.
 *
 * A customer who filled in the availability form is not a site member and
 * may not be a contact either, so a lookup alone is not enough.
 */
async function contactIdFor(email, name) {
  const address = String(email || '').trim();
  if (!address) return null;

  try {
    const found = await contacts.queryContacts()
      .eq('info.emails.email', address)
      .limit(1)
      .find(OPTS);

    if (found.items.length) return found.items[0]._id;
  } catch (err) {
    console.error('[notify] contact lookup failed', err);
  }

  try {
    const parts = String(name || '').trim().split(/\s+/);
    const created = await contacts.appendOrCreateContact({
      name: { first: parts[0] || '', last: parts.slice(1).join(' ') || '' },
      emails: [{ email: address, primary: true }]
    });
    // The docs use contactId on the create result and _id on a query result.
    return created.contactId || created._id || null;
  } catch (err) {
    console.error('[notify] contact create failed', err);
    return null;
  }
}

/** Every value a triggered email receives must be a string. */
function strings(obj) {
  const out = {};
  Object.keys(obj).forEach((k) => {
    out[k] = obj[k] === null || obj[k] === undefined ? '' : String(obj[k]);
  });
  return out;
}

/**
 * Tell the customer their retainer landed and their date is held.
 *
 * Returns a result rather than throwing. The caller logs it and carries on.
 */
export async function notifyRetainerPaid(hold, lead, payment = {}) {
  const template = TEMPLATES.retainerPaid;
  if (!template) {
    console.warn('[notify] no retainerPaid template id set — email skipped');
    return { ok: false, reason: 'no-template' };
  }

  const email = (lead && lead.email) || hold.email;
  const name = (lead && lead.name) || '';

  const contactId = await contactIdFor(email, name);
  if (!contactId) return { ok: false, reason: 'no-contact' };

  /* Figures are recomputed here rather than passed in, so the email can
     never quote a number the booking does not actually carry. */
  const pkg = hold.packageId ? getPackage(hold.packageId) : null;
  const quote = pkg
    ? estimate({
        packageId: hold.packageId,
        addonIds: Array.isArray(hold.addonIds) ? hold.addonIds : [],
        extraHours: Number(hold.extraHours) || 0
      })
    : null;

  const paid = Number(payment.amount) || Number(hold.paymentAmount) || POLICY.holdAmount;
  const total = quote && quote.total ? quote.total : null;
  const balanceDue = POLICY.balanceDueDays
    ? addDays(hold.eventDate, -POLICY.balanceDueDays)
    : null;

  try {
    await triggeredEmails.emailContact(template, contactId, {
      variables: strings({
        firstName: String(name).trim().split(/\s+/)[0] || 'there',
        eventDate: formatDateKey(hold.eventDate) || hold.eventDate,
        packageName: pkg ? pkg.name : '',
        amountPaid: formatMoney(paid),
        total: total ? formatMoney(total) : '',
        balance: total ? formatMoney(total - paid) : '',
        balanceDueDate: balanceDue ? formatDateKey(balanceDue) : '',
        agreementLink: `${SITE.url}/agreement?hold=${hold._id}`,
        musicLink: `${SITE.url}/music?hold=${hold._id}`,
        phone: SITE.phone
      })
    });
    return { ok: true };
  } catch (err) {
    /* Unsubscribed contacts land here, and that is their choice, not a
       fault. Logged either way so a silent run of failures is visible. */
    console.error('[notify.notifyRetainerPaid]', hold._id, err);
    return { ok: false, reason: 'send-failed' };
  }
}

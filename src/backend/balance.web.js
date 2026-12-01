/**
 * The balance payment — everything owed after the retainer.
 *
 * Reached as /balance?hold=<holdId>.
 *
 * ── Why this is a separate module and a separate page ────────────────────
 * payments.web.js takes real money and works. Threading a second mode
 * through it would mean adding branches to a live payment path to save
 * writing a hundred lines, which is the wrong trade. Nothing in the
 * retainer flow is touched by this file.
 *
 * ── The three ways this differs from the retainer ────────────────────────
 *   1. The hold must ALREADY be converted. loadPayableHold() refuses a
 *      converted hold, which is correct for a retainer and exactly backwards
 *      here — by definition a balance is owed on a booking that exists.
 *   2. The amount is computed, not fixed. Package plus add-ons minus what
 *      has already been paid, worked out server-side every time.
 *   3. It can be settled outside the system. Daniel invoiced Bess's balance
 *      by hand before this existed, so `balancePaidAt` can be set in the CMS
 *      and this page will then correctly say there is nothing to pay.
 *
 * ── Security ─────────────────────────────────────────────────────────────
 * Same posture as the retainer, for the same reason: Velo's Pay API has no
 * server-side webhook, so the only word that money arrived comes back
 * through a browser. The amount is never accepted from the page, the
 * payment id must match the one this server created, and a reported success
 * is written with balanceVerified: false for Daniel to match against the
 * Wix Payments dashboard.
 */

import { Permissions, webMethod } from 'wix-web-module';
import wixData from 'wix-data';
import { createPayment } from 'wix-pay-backend';
import { POLICY, estimate, getPackage } from 'public/pricing';
import { formatDateKey, addDays } from 'public/dates';

const HOLDS = 'Holds';
const LEADS = 'Leads';
const OPTS = { suppressAuth: true };
const CURRENCY = 'USD';

/**
 * Load a booked hold and work out what is still owed.
 *
 * Returns whole dollars. Everything is derived from pricing.js, so this can
 * never quote a figure the agreement did not.
 */
async function loadBalance(holdId) {
  if (!holdId) return { ok: false, reason: 'missing-hold' };

  const hold = await wixData.get(HOLDS, holdId, OPTS).catch(() => null);
  if (!hold) return { ok: false, reason: 'not-found' };
  if (hold.status === 'cancelled') return { ok: false, reason: 'cancelled' };

  /* A balance is only owed on a booking. An active hold has not been
     confirmed yet, so the retainer is the thing to pay, not this. */
  if (hold.status !== 'converted') return { ok: false, reason: 'not-booked', hold };

  if (hold.balancePaidAt) return { ok: false, reason: 'already-paid', hold };

  const pkg = hold.packageId ? getPackage(hold.packageId) : null;
  if (!pkg) return { ok: false, reason: 'no-package', hold };

  const quote = estimate({
    packageId: hold.packageId,
    addonIds: Array.isArray(hold.addonIds) ? hold.addonIds : [],
    extraHours: Number(hold.extraHours) || 0
  });

  if (quote.custom || !quote.total) return { ok: false, reason: 'no-total', hold };

  /* What has already been taken. Deliberately NOT falling back to
     POLICY.holdAmount when this is empty: an empty field means no retainer
     was ever recorded, and assuming one was paid would quietly discount the
     booking by two hundred dollars. */
  const alreadyPaid = Number(hold.paymentAmount) || 0;
  const due = quote.total - alreadyPaid;

  if (due <= 0) return { ok: false, reason: 'nothing-owed', hold };

  return { ok: true, hold, pkg, total: quote.total, alreadyPaid, due };
}

/** What the balance page may know. Thin, like the pay page. */
export const getBalanceSummary = webMethod(Permissions.Anyone, async (holdId) => {
  const check = await loadBalance(holdId);

  if (!check.ok) {
    return {
      ok: false,
      reason: check.reason,
      eventDate: check.hold ? formatDateKey(check.hold.eventDate) : null
    };
  }

  const hold = check.hold;

  let firstName = '';
  if (hold.leadId) {
    const lead = await wixData.get(LEADS, hold.leadId, OPTS).catch(() => null);
    if (lead && lead.name) firstName = String(lead.name).trim().split(/\s+/)[0];
  }

  const dueDate = POLICY.balanceDueDays
    ? addDays(hold.eventDate, -POLICY.balanceDueDays)
    : null;

  return {
    ok: true,
    firstName,
    eventDate: formatDateKey(hold.eventDate),
    packageName: check.pkg.name,
    total: check.total,
    alreadyPaid: check.alreadyPaid,
    amount: check.due,
    dueDate: dueDate ? formatDateKey(dueDate) : null,
    overdue: Boolean(dueDate && isPastKey(dueDate)),
    disclosure: POLICY.processingDisclosure || ''
  };
});

/** Date-key comparison, no Date objects — the same reason dates are text. */
function isPastKey(key) {
  const today = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const todayKey = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  return key < todayKey;
}

/** Create the payment. Amount from the booking, never from the browser. */
export const createBalancePayment = webMethod(Permissions.Anyone, async (holdId) => {
  const check = await loadBalance(holdId);
  if (!check.ok) return { ok: false, reason: check.reason };

  const hold = check.hold;
  const pretty = formatDateKey(hold.eventDate) || hold.eventDate;

  let userInfo;
  if (hold.leadId) {
    const lead = await wixData.get(LEADS, hold.leadId, OPTS).catch(() => null);
    if (lead) {
      const parts = String(lead.name || '').trim().split(/\s+/);
      userInfo = {
        firstName: parts[0] || '',
        lastName: parts.slice(1).join(' ') || '',
        email: lead.email || hold.email || '',
        phone: lead.phone || ''
      };
    }
  }

  try {
    const payment = await createPayment({
      amount: check.due,
      currency: CURRENCY,
      items: [{
        name: `Balance — ${check.pkg.name}, ${pretty}`,
        price: check.due,
        quantity: 1
      }],
      userInfo
    });

    await wixData.update(HOLDS, {
      ...hold,
      balancePaymentId: payment.id,
      balanceAmount: check.due
    }, OPTS);

    return { ok: true, paymentId: payment.id, amount: check.due };
  } catch (err) {
    console.error('[balance.createBalancePayment]', holdId, err);
    return { ok: false, reason: 'error' };
  }
});

/** Record what the browser reported. The id must be the one we issued. */
export const recordBalancePayment = webMethod(Permissions.Anyone, async (holdId, result = {}) => {
  const check = await loadBalance(holdId);
  if (!check.ok) return { ok: false, reason: check.reason };

  const hold = check.hold;
  const status = String(result.status || '').trim();
  const transactionId = String(result.transactionId || '').trim();
  const paymentId = String(result.paymentId || '').trim();

  if (!paymentId || paymentId !== hold.balancePaymentId) {
    console.error('[balance] payment id mismatch', holdId, paymentId);
    return { ok: false, reason: 'payment-mismatch' };
  }

  const patch = {
    ...hold,
    balanceStatus: status,
    balanceTransactionId: transactionId || hold.balanceTransactionId || '',
    balanceVerified: false
  };

  if (status === 'Successful' || status === 'Offline') {
    patch.balancePaidAt = new Date();
  }

  await wixData.update(HOLDS, patch, OPTS)
    .catch((err) => console.error('[balance] hold update failed', err));

  if (status !== 'Successful' && status !== 'Offline') {
    return { ok: false, reason: 'not-paid', status };
  }

  return { ok: true, status, amount: Number(hold.balanceAmount) || check.due };
});

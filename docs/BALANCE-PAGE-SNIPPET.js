/**
 * Balance payment (/balance) — paste this into the page's Velo file.
 *
 * ── Setup in the editor ───────────────────────────────────────────────────
 *   1. New page, slug  balance
 *   2. SEO panel → indexing OFF. It shows a name, a date and a price.
 *   3. Not in the menu.
 *   4. Custom element: Velo file dkdjs-page.js, tag dkdjs-page, ID dkdjsPage
 *   5. Paste this file into the page code.
 *
 * The link you send:  https://www.dkdjs.com/balance?hold=<holdId>
 *
 * Same hold id as the agreement and the retainer link. One id per booking,
 * all the way through.
 */

import wixLocation from 'wix-location';
import wixWindow from 'wix-window';
import wixPayFrontend from 'wix-pay-frontend';
import { SITE } from 'public/content';
import {
  getBalanceSummary,
  createBalancePayment,
  recordBalancePayment
} from 'backend/balance.web';

const TERMS_URL = 'https://www.dkdjs.com/terms';

$w.onReady(async () => {
  const el = $w('#dkdjsPage');

  el.setAttribute('page', 'balance');
  el.setAttribute('config', JSON.stringify({
    phone: SITE.phone, email: SITE.email, images: {}
  }));

  el.on('navigate', (event) => {
    const url = event.detail && event.detail.url;
    if (url) wixLocation.to(url);
  });

  /* Fetch in the browser only. Wix also runs this page code on its server and
     caches the page it builds there, so anything fetched server-side can be
     frozen into cached HTML — showing a returning visitor the figures as they
     stood when the cache was made rather than what is owed now, and putting a
     name, a date and a price into a cached page at all. Same guard as the
     music page, where this was worked out first. If the check itself fails,
     carry on rather than render nothing. */
  let onServer = false;
  try {
    onServer = wixWindow.rendering.env === 'backend';
  } catch (err) {
    onServer = false;
  }
  if (onServer) return;

  const holdId = (wixLocation.query && wixLocation.query.hold) || '';

  if (!holdId) {
    el.setAttribute('balance', JSON.stringify({ ok: false, reason: 'missing-hold' }));
    return;
  }

  let summary;
  try {
    summary = await getBalanceSummary(holdId);
  } catch (err) {
    console.error('[balance] getBalanceSummary failed', err);
    summary = { ok: false, reason: 'error' };
  }
  el.setAttribute('balance', JSON.stringify(summary));

  if (!summary.ok) return;

  el.on('paybalance', async () => {
    el.setAttribute('balance', JSON.stringify({ ...summary, busy: true }));

    try {
      const created = await createBalancePayment(holdId);

      if (!created.ok) {
        el.setAttribute('balance', JSON.stringify({ ok: false, reason: created.reason }));
        return;
      }

      const result = await wixPayFrontend.startPayment(created.paymentId, {
        termsAndConditionsLink: TERMS_URL,
        showThankYouPage: false
      });

      /* The server re-checks everything. It does not take the browser's word
         for the amount, and the payment id has to be the one it issued. */
      const settled = await recordBalancePayment(holdId, {
        status: result.status,
        transactionId: result.transactionId,
        paymentId: created.paymentId
      });

      el.setAttribute('balance', JSON.stringify({
        ...summary,
        done: settled.ok,
        status: result.status,
        reason: settled.ok ? null : settled.reason
      }));
    } catch (err) {
      console.error('[balance] payment failed', err);
      el.setAttribute('balance', JSON.stringify({ ...summary, reason: 'error' }));
    }
  });
});

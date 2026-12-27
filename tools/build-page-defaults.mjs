/**
 * Bakes the Packages page's pricing into dkdjs-page.js as DEFAULT_PRICING.
 *
 *   node tools/build-page-defaults.mjs
 *
 * The element's header has always pointed at this file, but it was missing
 * from the repo, so the baked copy went stale: on 2026-12-27 it still listed
 * the LED booth under The Full Day, six weeks after it was unbundled.
 *
 * The shape mirrors build() in src/pages/Packages.hn2xt.js. If that function
 * changes, change this one with it. Run after any edit to public/pricing.js
 * or to PACKAGES_PAGE in public/content.js.
 */

import { readFile, writeFile, unlink } from 'fs/promises';

/** Velo resolves `public/x` against the site root; Node does not. */
async function loadPublic(name) {
  const src = new URL(`../src/public/${name}.js`, import.meta.url);
  const tmp = new URL(`../src/public/.build-${name}.mjs`, import.meta.url);
  const code = (await readFile(src, 'utf8'))
    .replace(/(["'])public\/([A-Za-z0-9_-]+)\1/g, "'./$2.js'");
  await writeFile(tmp, code);
  try {
    return await import(tmp.href + '?t=' + Date.now());
  } finally {
    await unlink(tmp).catch(() => {});
  }
}

const { PACKAGES_PAGE } = await loadPublic('content');
const {
  POLICY, policyReady, getPackage, sellableAddons, visibleIncludes, formatMoney, priceLabel
} = await loadPublic('pricing');

const WEDDING_TIERS = ['reception', 'full-day', 'whole-night'];
const EXTRA_IDS = ['private-party', 'karaoke-night', 'corporate', 'ceremony-only', 'residency'];

function includedFrom(addonId) {
  const tier = WEDDING_TIERS.map(getPackage).filter(Boolean)
    .find((pkg) => (pkg.bundledAddons || []).includes(addonId));
  return tier ? tier.name : '';
}

const tiers = WEDDING_TIERS.map(getPackage).filter(Boolean).map((pkg) => ({
  id: pkg.id,
  name: pkg.name,
  price: pkg.price,
  hours: pkg.hours,
  featured: Boolean(pkg.featured),
  badge: pkg.badge || '',
  includes: visibleIncludes(pkg)
}));

const extras = EXTRA_IDS.map(getPackage).filter(Boolean).map((pkg) => ({
  name: pkg.name,
  detail: pkg.hours ? `${pkg.hours} hours` : '',
  price: priceLabel(pkg),
  custom: Boolean(pkg.custom)
}));

const addons = sellableAddons().map((addon) => ({
  name: addon.name + (addon.perUnit ? ' (each)' : ''),
  price: priceLabel(addon),
  note: includedFrom(addon.id) ? `Included in ${includedFrom(addon.id)} and above` : ''
}));

const terms = [];
if (policyReady('holdAmount') && policyReady('holdTerm')) {
  const refund = policyReady('holdRefundDays') ? ` Refundable for ${POLICY.holdRefundDays} days.` : '';
  terms.push({
    title: `${formatMoney(POLICY.holdAmount)} holds any date`,
    copy: `A ${POLICY.holdTerm} takes your date off the calendar.${refund} It comes off your total — it isn't a fee.`
  });
}
if (policyReady('balanceDueDays')) {
  terms.push({
    title: `Balance due ${POLICY.balanceDueDays} days out`,
    copy: 'Pay online, or split it across two payments. Your call.'
  });
}
terms.push({
  title: 'Setup time is on us',
  copy: 'Load-in, sound check and teardown are never counted in your hours.'
});

const booth = { h2: PACKAGES_PAGE.boothH2, body: PACKAGES_PAGE.boothBody };
const pricing = { tiers, extras, addons, terms, booth, draft: false };

const BEGIN = '/* === GENERATED DEFAULTS — do not edit by hand. Run tools/build-page-defaults.mjs === */';
const END = '/* === END GENERATED DEFAULTS === */';

const target = new URL('../src/public/custom-elements/dkdjs-page.js', import.meta.url);
let source = await readFile(target, 'utf8');
const start = source.indexOf(BEGIN);
const stop = source.indexOf(END, start);
if (start === -1 || stop === -1) {
  throw new Error('markers missing in dkdjs-page.js — refusing to guess');
}
source = source.slice(0, start) + BEGIN + '\n'
  + 'const DEFAULT_PRICING = ' + JSON.stringify(pricing, null, 2) + ';\n'
  + END + source.slice(stop + END.length);
await writeFile(target, source);

console.log('baked page defaults');
console.log('  tiers  :', tiers.map((t) => `${t.name} ${formatMoney(t.price)}`).join(', '));
console.log('  addons :', addons.length);
console.log('  booth  :', booth.body.slice(-90));

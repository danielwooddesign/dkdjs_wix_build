/**
 * Home page — feeds <dkdjs-home>, brokers its events, and handles SEO.
 *
 * The element owns the markup and styling but holds no copy. Everything
 * visible comes from public/content.js, and the crawlable `seoMarkup` is
 * generated from those same strings — so the page a visitor reads and the page
 * Google reads cannot diverge. Wix's docs call a mismatch cloaking.
 *
 * The element on the page needs ID #dkdjsHome and tag name dkdjs-home.
 */

import wixLocation from 'wix-location';
import wixSeoFrontend from 'wix-seo-frontend';
import { checkDate } from 'backend/availability.web';
import { getPackage, visibleIncludes, formatMoney } from 'public/pricing';
import {
  SITE, HOME, CITIES, TRUST,
  homeSeoMarkup, localBusinessSchema, servicesSchema, videoSchema
} from 'public/content';

/**
 * Images and phone. Upload to the Wix Media Manager, copy the URL, paste here.
 * Anything left empty renders as a labelled box at the right aspect ratio —
 * the page is never broken and never fakes a photo it doesn't have.
 */
const CONFIG = {
  phone: SITE.phone,  // single source of truth — edit it in public/content.js
  images: {
    // Wix Media Manager URLs. Uploaded size noted where it differs from the slot.
    /* 1920x1088, 323 KB. Replaced a 2560x1440 at 886 KB — this is the
       page's LCP element, so its weight is felt before anything else
       on the page renders. Keep any replacement under ~350 KB. */
    heroDesktop: 'https://static.wixstatic.com/media/fb34fd_26c2cb83d36849129f9b5708719313fa~mv2.jpg',
    danielKathy: 'https://static.wixstatic.com/media/fb34fd_68f5518b47a549438f61efdae4a45c03~mv2.jpg',   // 1000x1250, 4:5 — 136 KB, was 418
    weddings:    'https://static.wixstatic.com/media/fb34fd_1dff170bd34e4adeb6aa9d2f3c9ef1bc~mv2.jpg',   // 1200x900 — 120 KB, was 378
    events:      'https://static.wixstatic.com/media/fb34fd_8bd8cfce9e60459881007cc8c242425d~mv2.jpg',   // 1200x900 — birthday, 120 KB, was 505
    karaoke:     'https://static.wixstatic.com/media/fb34fd_1acaf356cdde4dca810365cd0f16b818~mv2.jpg',   // 1200x900 — 99 KB, was 1109
    'line-dancing': 'https://static.wixstatic.com/media/fb34fd_50dccf37a127469db01f1939f09ef657~mv2.jpg', // 1200x900 — 116 KB, was 416
    /* 1672x941 (16:9), optimized JPG, replaced 27 Dec 2026.
       Previous: fb34fd_d5e3102786474aaea0aff602b5cdbf43 (2400x1350, 397 KB). */
    booth:       'https://static.wixstatic.com/media/fb34fd_e28b60dbd3c2448488b75ecd2a36dd71~mv2.jpg',
    // Spare, not placed: fb34fd_1a51697befa64989b95e679165ab0538 (lounge, 1536x1024)
    gallery1: '', gallery2: '', gallery3: '',
    gallery4: '', gallery5: '', gallery6: ''   // 1600x1200 each
  }
};

const WEDDING_TIERS = ['reception', 'full-day', 'whole-night'];

$w.onReady(() => {
  const el = $w('#dkdjsHome');

  // Content and behaviour first. SEO is wrapped separately below, because a
  // failure there must never take the page down with it — that is exactly
  // what happened when this file used a named import for wix-seo-frontend:
  // the throw aborted onReady and the buttons never got wired.
  el.setAttribute('content', JSON.stringify(Object.assign({}, HOME, { cities: CITIES, trust: TRUST })));
  el.setAttribute('config', JSON.stringify(CONFIG));
  el.setAttribute('pricing', JSON.stringify(buildPricing()));

  el.on('checkdate', async (event) => {
    const date = event.detail && event.detail.date;
    try {
      const result = await checkDate(date);
      el.setAttribute('availability', JSON.stringify(result));
    } catch (err) {
      console.error('[home] checkDate failed', err);
      el.setAttribute('availability', JSON.stringify({ status: 'error', dateKey: date, alternatives: [] }));
    }
  });

  el.on('navigate', (event) => {
    const url = event.detail && event.detail.url;
    if (url) wixLocation.to(url);
  });

  applySeo(el);
});

/** Nice-to-have, never load-bearing. Everything here is allowed to fail quietly. */
function applySeo(el) {
  try {
    // Crawlers that don't run JavaScript see this instead of an empty element.
    el.seoMarkup = homeSeoMarkup();
  } catch (err) {
    console.error('[home] seoMarkup failed', err);
  }

  try {
    // Structured data must be set inside onReady for search engines to read it.
    const schema = [localBusinessSchema()].concat(servicesSchema());

    // Its own try on purpose. This threw once, when content.js was reverted
    // but this file was not, and it took the whole setStructuredData call with
    // it — the home page lost LocalBusiness, Service and the address. An
    // optional extra must never be able to do that again.
    try {
      const video = videoSchema();
      if (video) schema.push(video);
    } catch (err) {
      console.error('[home] videoSchema failed', err);
    }

    wixSeoFrontend.setStructuredData(schema);
  } catch (err) {
    console.error('[home] setStructuredData failed', err);
  }
}

/** Tiers derived from public/pricing so no figure is ever typed twice. */
function buildPricing() {
  const packages = WEDDING_TIERS.map(getPackage).filter(Boolean).map((pkg) => ({
    id: pkg.id,
    name: pkg.name,
    price: pkg.price,
    hours: pkg.hours,
    featured: Boolean(pkg.featured),
    badge: pkg.badge || '',
    includes: visibleIncludes(pkg)
  }));

  const extras = ['private-party', 'karaoke-night', 'corporate']
    .map(getPackage)
    .filter(Boolean)
    .map((pkg) => `${pkg.name} from ${formatMoney(pkg.price)}`);

  return { packages, otherLine: extras.join(' · ') + ' · See all packages and add-ons' };
}

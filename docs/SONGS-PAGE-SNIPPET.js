/**
 * Personalised wedding songs (/wedding-songs) — feeds <dkdjs-page page="songs">.
 *
 * ── Setup in the editor ───────────────────────────────────────────────────
 *   1. New page, slug  wedding-songs
 *   2. Indexing ON. This one is public marketing and you want it found.
 *   3. Put it in the menu under Services, or link it from the Packages page
 *      next to the other add-ons.
 *   4. Custom element: Velo file dkdjs-page.js, tag dkdjs-page, ID dkdjsPage
 *   5. Paste this file into the page code.
 *
 * ── Adding the demo audio ─────────────────────────────────────────────────
 * Upload the MP3s to Wix Media, copy each file's URL, and paste it into the
 * matching `src` in DEMO_AUDIO below. A demo with an empty src renders
 * "Coming shortly" instead of a broken player, so the page is safe to
 * publish before all four exist.
 *
 * Keep the previews to 30–45 seconds. They are a taste, not the product.
 */

import wixLocation from 'wix-location';
import wixSeoFrontend from 'wix-seo-frontend';
import { SITE, CITIES, SERVICES, serviceSeoMarkup, faqSchema, localBusinessSchema } from 'public/content';

const KEY = 'songs';

/** Wix Media URLs for the demo previews, in the order the page lists them. */
const DEMO_AUDIO = {
  'Romantic country': '',
  'Modern hip-hop': '',
  'Reggae': '',
  'Swing': ''
};

const IMAGES = {};

$w.onReady(() => {
  const el = $w('#dkdjsPage');
  const service = SERVICES[KEY];

  /* Fill in the audio without editing content.js — the copy stays in one
     place and the file URLs stay in the page that serves them. */
  const content = {
    ...service,
    demos: (service.demos || []).map((d) => ({ ...d, src: DEMO_AUDIO[d.genre] || '' }))
  };

  el.setAttribute('page', KEY);
  el.setAttribute('config', JSON.stringify({
    phone: SITE.phone, email: SITE.email, cities: CITIES, images: IMAGES
  }));
  el.setAttribute('content', JSON.stringify({ service: content }));

  /* Emptied, not omitted. The element seeds DEFAULT_PRICING in its
     constructor, so a page that never sets this shows three wedding tiers
     with "Check my date" buttons under a heading saying "What it costs". */
  el.setAttribute('pricing', JSON.stringify({ tiers: [], also: [], addons: [] }));

  el.on('navigate', (event) => {
    const url = event.detail && event.detail.url;
    if (url) wixLocation.to(url);
  });

  applySeo(el);
});

/** Never load-bearing: a failure here must not take the page down. */
function applySeo(el) {
  try {
    el.seoMarkup = serviceSeoMarkup(KEY);
  } catch (err) {
    console.error('[songs] seoMarkup failed', err);
  }
  try {
    const schema = [localBusinessSchema()];
    const faq = faqSchema(KEY);
    if (faq) schema.push(faq);
    wixSeoFrontend.setStructuredData(schema);
  } catch (err) {
    console.error('[songs] setStructuredData failed', err);
  }
}

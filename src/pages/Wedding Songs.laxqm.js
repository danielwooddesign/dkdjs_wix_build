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
  /* The HTTPS form, not the wix:audio:// URI the Media Manager offers first.
     These go straight into an <audio src> in the browser, which cannot
     resolve a wix: URI — the media id in the middle of that URI is the same
     id as the one in these URLs, so the two forms describe the same file. */
  'Romantic country': 'https://static.wixstatic.com/mp3/fb34fd_162625ac1799413db4d622cd198dc504.mp3',
  'Modern hip-hop':   'https://static.wixstatic.com/mp3/fb34fd_c6738981a44f4cbf96b938a817d80ac1.mp3',
  'Reggae':           'https://static.wixstatic.com/mp3/fb34fd_4a975da65d964c86a54981b0d6d9f032.mp3',
  'Swing':            'https://static.wixstatic.com/mp3/fb34fd_5dbfe99ff84246879a311f1da200a1e2.mp3'

  /* Not used: Cole-Sadie-Classic-Big-Band
     (fb34fd_b862479362924c37b065876816c16e9e). An extra take, outside the
     four the demo pack was written for. Adding it means a fifth slot here
     and changing "four songs" to "five" in demosH2 and demosLead. */
};

/* The 9:16 video beside the intro copy.
   HTTPS form, not the wix:video:// URI the Media Manager hands you first —
   a <video> tag in the browser cannot resolve a wix: URI. The id in the
   middle of that URI is the same id as the one in these URLs.
   1080p on purpose: the column is 288px wide, which on a 3x phone screen is
   864 real pixels, so 720p would show softer than the poster frame. Nothing
   downloads until someone presses play (preload="none").
   `caption` is optional and currently unset — add a line if you want to say
   where it was shot. */
const VIDEO = {
  src: 'https://video.wixstatic.com/video/fb34fd_3f3e6689db494d119812ea77eb8d57b3/1080p/mp4/file.mp4',
  poster: 'https://static.wixstatic.com/media/fb34fd_3f3e6689db494d119812ea77eb8d57b3f001.jpg',
  caption: ''
};

const IMAGES = {};

$w.onReady(() => {
  const el = $w('#dkdjsPage');
  const service = SERVICES[KEY];

  /* Fill in the audio without editing content.js — the copy stays in one
     place and the file URLs stay in the page that serves them. */
  const content = {
    ...service,
    video: VIDEO,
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

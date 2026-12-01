/**
 * Song Story (/song-story) — paste this into the page's Velo file.
 *
 * ── Setup in the editor ───────────────────────────────────────────────────
 *   1. New page, slug  song-story
 *   2. SEO panel → indexing OFF. It shows a customer's first name and their
 *      answers, and it is reached by a private link.
 *   3. Leave it out of the menu. The /wedding-songs page links to it.
 *   4. Add the custom element:
 *        Velo file   dkdjs-page.js
 *        Tag name    dkdjs-page
 *        ID          dkdjsPage
 *   5. Paste this file into the page code.
 *
 * The link you send:  https://www.dkdjs.com/song-story?hold=<holdId>
 *
 * Same hold id as the agreement, the retainer, the balance and the music
 * list. One id per booking, all the way through.
 */

import wixLocation from 'wix-location';
import wixWindow from 'wix-window';
import { SITE } from 'public/content';
import { getAddon } from 'public/pricing';
import { getStory, saveStory, submitStory } from 'backend/songstory.web';

$w.onReady(async () => {
  const el = $w('#dkdjsPage');

  /* The price comes from pricing.js so there is one source of truth for it.
     If the add-on is ever renamed or pulled, this returns undefined and the
     page simply stops naming a number rather than showing a stale one. */
  const addon = getAddon('love-story-songs');

  el.setAttribute('page', 'songstory');
  el.setAttribute('config', JSON.stringify({
    phone: SITE.phone,
    email: SITE.email,
    images: {},
    songPrice: (addon && addon.price) || null
  }));

  el.on('navigate', (event) => {
    const url = event.detail && event.detail.url;
    if (url) wixLocation.to(url);
  });

  /* Fetch in the browser only. Wix also runs this page code on its server and
     caches the page it builds there, so anything fetched server-side can be
     frozen into cached HTML — showing a returning couple the answers as they
     stood when the cache was made rather than what they last saved, and
     putting their story into a cached page at all. Same guard as the music
     page, where this was worked out first. If the check itself fails, carry
     on rather than render nothing. */
  let onServer = false;
  try {
    onServer = wixWindow.rendering.env === 'backend';
  } catch (err) {
    onServer = false;
  }
  if (onServer) return;

  const holdId = (wixLocation.query && wixLocation.query.hold) || '';

  if (!holdId) {
    el.setAttribute('story', JSON.stringify({ ok: false, reason: 'missing-hold' }));
    return;
  }

  let state;
  try {
    state = await getStory(holdId);
  } catch (err) {
    console.error('[songstory] getStory failed', err);
    state = { ok: false, reason: 'error' };
  }

  /* The backend reports what is still missing on every read, but the page
     should not open with red boxes and a list of faults. Nothing is shown as
     missing until they press Create my Song. */
  if (state.ok) state = { ...state, showMissing: [] };
  el.setAttribute('story', JSON.stringify(state));

  if (!state.ok) return;

  /* Hold on to whatever is on screen before each request goes out. If the
     save fails, the repaint puts their own words back rather than the last
     saved version — eighteen questions is a long evening's work and losing
     it to a dropped connection would be the worst thing this page could do. */
  const push = () => el.setAttribute('story', JSON.stringify(state));

  el.on('savestory', async (event) => {
    const answers = event.detail || {};

    state = { ...state, answers, busy: 'save', error: null, showMissing: [] };
    push();

    let result;
    try {
      result = await saveStory(holdId, answers);
    } catch (err) {
      console.error('[songstory] saveStory failed', err);
      result = { ok: false, reason: 'error' };
    }

    state = {
      ...state,
      busy: false,
      error: result.ok ? null : (result.reason || 'error'),
      savedAt: result.ok ? result.savedAt : state.savedAt
    };
    push();
  });

  el.on('submitstory', async (event) => {
    const answers = event.detail || {};

    state = { ...state, answers, busy: 'submit', error: null, showMissing: [] };
    push();

    let result;
    try {
      result = await submitStory(holdId, answers);
    } catch (err) {
      console.error('[songstory] submitStory failed', err);
      result = { ok: false, reason: 'error' };
    }

    if (result.ok) {
      state = { ...state, busy: false, error: null, submitted: true,
                submittedAt: result.submittedAt, showMissing: [] };
      push();
      return;
    }

    /* An incomplete submission is not an error — it is the form doing its
       job. Only the three essentials are reported back, and they outline
       their own boxes rather than appearing as a wall of text. */
    if (result.reason === 'incomplete') {
      state = { ...state, busy: false, error: null, showMissing: result.missing || [] };
      push();
      return;
    }

    if (result.reason === 'already-submitted') {
      state = { ...state, busy: false, error: null, submitted: true,
                submittedAt: result.submittedAt || state.submittedAt, showMissing: [] };
      push();
      return;
    }

    state = { ...state, busy: false, error: result.reason || 'error', showMissing: [] };
    push();
  });
});

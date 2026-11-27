/**
 * Music list (/music) — paste this into the page's Velo file.
 *
 * ── Setup in the editor ───────────────────────────────────────────────────
 *   1. New page, slug  music
 *   2. SEO panel → indexing OFF. It shows a customer's first name and event
 *      date, and it is reached by a private link.
 *   3. Leave it out of the menu.
 *   4. Add the custom element:
 *        Velo file   dkdjs-page.js
 *        Tag name    dkdjs-page
 *        ID          dkdjsPage
 *   5. Paste this file into the page code.
 *
 * The link you send:  https://www.dkdjs.com/music?hold=<holdId>
 *
 * No login. The hold id is the key, exactly as it is for /agreement and
 * /pay — and a song list needs less protection than either of those. It
 * also means the couple can forward the link to a parent or a bridesmaid,
 * which is a feature rather than a leak.
 */

import wixLocation from 'wix-location';
import wixWindow from 'wix-window';
import { SITE } from 'public/content';
import { getMusicList, saveMusicList } from 'backend/music.web';

$w.onReady(async () => {
  const el = $w('#dkdjsPage');

  el.setAttribute('page', 'music');
  el.setAttribute('config', JSON.stringify({
    phone: SITE.phone, email: SITE.email, images: {}
  }));

  el.on('navigate', (event) => {
    const url = event.detail && event.detail.url;
    if (url) wixLocation.to(url);
  });

  /* Load the list in the browser only. Wix also runs this code on its server
     and caches the page it builds there — so a list fetched server-side gets
     frozen into the cached HTML, and a returning couple is shown the list as
     it was when the cache was made (empty, the first time) instead of what
     they saved. It also keeps a customer's name and songs out of cached HTML.
     If the check itself fails, carry on as before rather than show nothing. */
  let onServer = false;
  try {
    onServer = wixWindow.rendering.env === 'backend';
  } catch (err) {
    onServer = false;
  }
  if (onServer) return;

  const holdId = (wixLocation.query && wixLocation.query.hold) || '';

  if (!holdId) {
    el.setAttribute('music', JSON.stringify({ ok: false, reason: 'missing-hold' }));
    return;
  }

  let state;
  try {
    state = await getMusicList(holdId);
  } catch (err) {
    console.error('[music] getMusicList failed', err);
    state = { ok: false, reason: 'error' };
  }
  el.setAttribute('music', JSON.stringify(state));

  if (!state.ok) return;

  el.on('savemusic', async (event) => {
    const input = event.detail || {};

    /* Keep what they typed in state before the request goes out. If the save
       fails, the repaint puts their own text back rather than the last
       saved version — losing ten minutes of typing to a dropped connection
       would be the worst thing this page could do. */
    state = { ...state, list: input, busy: true, error: null };
    el.setAttribute('music', JSON.stringify(state));

    let result;
    try {
      result = await saveMusicList(holdId, input);
    } catch (err) {
      console.error('[music] saveMusicList failed', err);
      result = { ok: false, reason: 'error' };
    }

    state = {
      ...state,
      busy: false,
      error: result.ok ? null : (result.reason || 'error'),
      savedAt: result.ok ? result.savedAt : state.savedAt
    };
    el.setAttribute('music', JSON.stringify(state));
  });
});

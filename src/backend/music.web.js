/**
 * The music list — a living must-play / do-not-play list for a booking.
 *
 * Reached as /music?hold=<holdId>. No login.
 *
 * ── Why no login ──────────────────────────────────────────────────────────
 * The hold id is an unguessable GUID, and it is already the only thing
 * standing in front of a signed contract (/agreement) and a payment page
 * (/pay). A song list is considerably less sensitive than either, so adding
 * Wix Members here would put signup, passwords and resets between a couple
 * and typing "Mr. Brightside" to protect something that needs less
 * protection than what the same pattern already guards.
 *
 * It also makes a useful thing possible: the couple can forward the link to
 * a parent or a bridesmaid and let them add to it. A login would prevent
 * that, which would be a cost dressed as a feature.
 *
 * ── What this deliberately does not do ───────────────────────────────────
 * It does not lock. Daniel's call: the list stays editable to the day, and
 * a Wix Automation on this collection tells him when it changes. So there
 * is no cut-off date in this file, and nothing here should grow one without
 * that being a stated policy on the site first.
 */

import { Permissions, webMethod } from 'wix-web-module';
import wixData from 'wix-data';
import { formatDateKey } from 'public/dates';

const HOLDS = 'Holds';
const LEADS = 'Leads';
const MUSIC = 'MusicLists';
const OPTS = { suppressAuth: true };

/** Generous, but not unbounded. A song list is not a file upload. */
const MAX_CHARS = 8000;
const MAX_LINES = 300;

/**
 * Tidy a pasted list without changing what it says.
 *
 * Deliberately gentle: people paste from Spotify, from Notes, from an email,
 * and the result is theirs. Blank lines go, runaway length is cut, and
 * nothing else is touched — not the spelling, not the order, not the
 * punctuation.
 */
function cleanBlock(value) {
  return String(value == null ? '' : value)
    .replace(/\r\n?/g, '\n')
    .split('\n')
    .map((line) => line.replace(/[ \t]+/g, ' ').trimEnd())
    .filter((line, i, all) => line.trim() || (i > 0 && all[i - 1].trim()))
    .slice(0, MAX_LINES)
    .join('\n')
    .slice(0, MAX_CHARS)
    .trim();
}

/** The hold has to exist and not be cancelled. Nothing else is required. */
async function loadHold(holdId) {
  if (!holdId) return { ok: false, reason: 'missing-hold' };

  const hold = await wixData.get(HOLDS, holdId, OPTS).catch(() => null);
  if (!hold) return { ok: false, reason: 'not-found' };
  if (hold.status === 'cancelled') return { ok: false, reason: 'cancelled' };

  return { ok: true, hold };
}

async function findList(holdId) {
  const found = await wixData
    .query(MUSIC)
    .eq('holdId', holdId)
    .limit(1)
    .find(OPTS)
    .catch(() => ({ items: [] }));

  return found.items.length ? found.items[0] : null;
}

/**
 * Open the list. Creates nothing — an empty list is a valid answer.
 *
 * Returns only a first name and the event date alongside the list. The link
 * can be forwarded, so the page shows enough to prove it is the right
 * booking and no more: no email, no phone, no price, no venue.
 */
export const getMusicList = webMethod(Permissions.Anyone, async (holdId) => {
  const check = await loadHold(holdId);
  if (!check.ok) return { ok: false, reason: check.reason };

  const hold = check.hold;

  let firstName = '';
  if (hold.leadId) {
    const lead = await wixData.get(LEADS, hold.leadId, OPTS).catch(() => null);
    if (lead && lead.name) firstName = String(lead.name).trim().split(/\s+/)[0];
  }

  const row = await findList(holdId);

  return {
    ok: true,
    firstName,
    eventDate: formatDateKey(hold.eventDate) || hold.eventDate,
    eventType: hold.eventType || '',
    list: {
      mustPlay: (row && row.mustPlay) || '',
      doNotPlay: (row && row.doNotPlay) || '',
      notes: (row && row.notes) || ''
    },
    savedAt: row ? row._updatedDate : null
  };
});

/**
 * Save it. Creates the row on first save, updates it after.
 *
 * One row per booking, found by holdId — so a couple editing from two
 * devices overwrite each other's latest save rather than creating two
 * competing lists. For a song list that is the right trade: a second list
 * nobody knows about is worse than a last-write-wins one they can see.
 */
export const saveMusicList = webMethod(Permissions.Anyone, async (holdId, input = {}) => {
  const check = await loadHold(holdId);
  if (!check.ok) return { ok: false, reason: check.reason };

  const hold = check.hold;

  const payload = {
    mustPlay: cleanBlock(input.mustPlay),
    doNotPlay: cleanBlock(input.doNotPlay),
    notes: cleanBlock(input.notes)
  };

  try {
    const existing = await findList(holdId);

    if (existing) {
      const saved = await wixData.update(MUSIC, { ...existing, ...payload }, OPTS);
      return { ok: true, savedAt: saved._updatedDate };
    }

    const saved = await wixData.insert(MUSIC, {
      title: `Music · ${hold.eventDate}`,
      holdId,
      leadId: hold.leadId || '',
      eventDate: hold.eventDate,
      ...payload
    }, OPTS);

    return { ok: true, savedAt: saved._updatedDate };
  } catch (err) {
    console.error('[music.saveMusicList]', holdId, err);
    return { ok: false, reason: 'error' };
  }
});

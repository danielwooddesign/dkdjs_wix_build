/**
 * Song Story — the questionnaire behind "One Love Story, Two Sounds".
 *
 * Reached as /song-story?hold=<holdId>. No login, for the same reasons the
 * music list has none: the hold id is an unguessable GUID and it already
 * stands in front of the signed agreement and the payment pages. A couple
 * can also forward this link to each other, which matters here more than it
 * does for a song list — these questions get answered across a week, from
 * two phones, usually in bed.
 *
 * ── What this file will not do ────────────────────────────────────────────
 * It never touches money. Pressing "Create my Song" records that the couple
 * want the add-on; it does not add the $199 to their quote, and nothing in
 * here writes to Bookings or to the balance. Daniel adds the add-on when he
 * gets the alert, because an order placed by a form at 1am should not be
 * able to change what somebody owes without a human seeing it first.
 *
 * If that ever becomes automatic it should be a stated decision, written
 * down, with the customer shown the new total before they press the button —
 * not a quiet change to this function.
 *
 * ── Why a booking is required ─────────────────────────────────────────────
 * The add-on is billed on the balance, and there is no balance without a
 * booking. So an unbooked hold gets a polite refusal and a route back to
 * the date check rather than a form whose answers have nowhere to go.
 * That is a build decision, not a policy: if Daniel wants the questionnaire
 * open to anyone as a sales tool, this is the single guard to lift.
 */

import { Permissions, webMethod } from 'wix-web-module';
import wixData from 'wix-data';
import { formatDateKey } from 'public/dates';

const HOLDS = 'Holds';
const LEADS = 'Leads';
const STORIES = 'SongStories';
const OPTS = { suppressAuth: true };

/** Every answer the form can send. Anything not on this list is dropped. */
const KEYS = [
  'names', 'pronounce', 'metDate', 'metPlace',
  'howMet', 'firstDate', 'proposal', 'together',
  'places', 'phrase', 'noticed', 'ridiculous', 'creatures',
  'genres', 'voice', 'feel', 'moment',
  'avoid'
];

/**
 * What has to be there before this can be produced.
 *
 * Deliberately short. The questionnaire tells people to skip anything they
 * do not want to answer, and that invitation has to be real — so this is
 * not "all eighteen". It is the three things without which there is no song
 * to write: who it is about, what it should sound like, and at least one
 * thing that happened.
 */
const REQUIRED = ['names', 'genres'];
const STORY_KEYS = [
  'howMet', 'firstDate', 'proposal', 'places',
  'phrase', 'noticed', 'ridiculous', 'creatures'
];

/** Prose, not a file upload. Generous enough that nobody feels clipped. */
const MAX_CHARS = 2500;

/**
 * Keep what they wrote, including the rambling.
 *
 * The questionnaire asks people not to tidy their answers up, so this does
 * not tidy them either — no sentence casing, no punctuation fixes, no
 * collapsing of the run-on lines that usually contain the best detail. Only
 * stray carriage returns and runaway length are touched.
 */
function clean(value) {
  return String(value == null ? '' : value)
    .replace(/\r\n?/g, '\n')
    .slice(0, MAX_CHARS)
    .trim();
}

/** Only the known keys, each cleaned. */
function pick(input) {
  const out = {};
  KEYS.forEach((k) => { out[k] = clean(input && input[k]); });
  return out;
}

function filled(answers, key) {
  return Boolean(answers[key] && answers[key].trim());
}

/**
 * Which of the three essentials are missing, in the order the form shows
 * them, so the page can point at the first one rather than listing faults.
 */
function missingFrom(answers) {
  const missing = REQUIRED.filter((k) => !filled(answers, k));
  if (!STORY_KEYS.some((k) => filled(answers, k))) missing.push('story');
  return missing;
}

async function loadHold(holdId) {
  if (!holdId) return { ok: false, reason: 'missing-hold' };

  const hold = await wixData.get(HOLDS, holdId, OPTS).catch(() => null);
  if (!hold) return { ok: false, reason: 'not-found' };
  if (hold.status === 'cancelled') return { ok: false, reason: 'cancelled' };
  if (hold.status !== 'converted') return { ok: false, reason: 'not-booked' };

  return { ok: true, hold };
}

async function findStory(holdId) {
  const found = await wixData
    .query(STORIES)
    .eq('holdId', holdId)
    .limit(1)
    .find(OPTS)
    .catch(() => ({ items: [] }));

  return found.items.length ? found.items[0] : null;
}

/**
 * Whole days from today to the event, or null if the date will not parse.
 *
 * Used only to warn. The one-month lead time is Daniel's stated policy, and
 * a form is the wrong place to enforce it — a couple six weeks out who are
 * three days late filling this in should see "call us", not a locked page.
 */
function daysUntil(dateKey) {
  try {
    const target = new Date(`${dateKey}T12:00:00`);
    if (isNaN(target.getTime())) return null;
    const now = new Date();
    return Math.round((target - now) / 86400000);
  } catch (err) {
    return null;
  }
}

/**
 * Open the questionnaire.
 *
 * Returns a first name and the event date alongside the answers — enough to
 * prove the link opened the right booking, and no more. No email, no phone,
 * no price, no venue, for the same reason the music list withholds them:
 * this link gets forwarded.
 */
export const getStory = webMethod(Permissions.Anyone, async (holdId) => {
  const check = await loadHold(holdId);
  if (!check.ok) return { ok: false, reason: check.reason };

  const hold = check.hold;

  let firstName = '';
  if (hold.leadId) {
    const lead = await wixData.get(LEADS, hold.leadId, OPTS).catch(() => null);
    if (lead && lead.name) firstName = String(lead.name).trim().split(/\s+/)[0];
  }

  const row = await findStory(holdId);
  const answers = pick(row || {});
  const submitted = Boolean(row && row.status === 'submitted');

  return {
    ok: true,
    firstName,
    eventDate: formatDateKey(hold.eventDate) || hold.eventDate,
    daysToEvent: daysUntil(hold.eventDate),
    answers,
    submitted,
    submittedAt: (row && row.submittedAt) || null,
    savedAt: row ? row._updatedDate : null,
    missing: missingFrom(answers)
  };
});

/**
 * Save for later. One row per booking, last write wins.
 *
 * Same trade as the music list: two people editing from two phones
 * overwrite each other's latest save rather than creating two competing
 * stories. A second story nobody knows about is worse than one they can both
 * see.
 */
export const saveStory = webMethod(Permissions.Anyone, async (holdId, input = {}) => {
  const check = await loadHold(holdId);
  if (!check.ok) return { ok: false, reason: check.reason };

  const hold = check.hold;
  const answers = pick(input);

  try {
    const existing = await findStory(holdId);

    // Submitted means production has been asked for. Letting a later save
    // rewrite the answers would change the brief under Daniel's feet after
    // he had already read it.
    if (existing && existing.status === 'submitted') {
      return { ok: false, reason: 'already-submitted' };
    }

    if (existing) {
      const saved = await wixData.update(
        STORIES, { ...existing, ...answers, status: 'draft' }, OPTS
      );
      return { ok: true, savedAt: saved._updatedDate, missing: missingFrom(answers) };
    }

    const saved = await wixData.insert(STORIES, {
      title: `Song story · ${hold.eventDate}`,
      holdId,
      leadId: hold.leadId || '',
      eventDate: hold.eventDate,
      status: 'draft',
      ...answers
    }, OPTS);

    return { ok: true, savedAt: saved._updatedDate, missing: missingFrom(answers) };
  } catch (err) {
    console.error('[songstory.saveStory]', holdId, err);
    return { ok: false, reason: 'error' };
  }
});

/**
 * "Create my Song" — the order.
 *
 * Saves whatever is on screen, checks the three essentials, stamps the row
 * submitted. The $199 is not applied here; see the note at the top of this
 * file. A Wix Automation on this collection is what tells Daniel to add it.
 */
export const submitStory = webMethod(Permissions.Anyone, async (holdId, input = {}) => {
  const check = await loadHold(holdId);
  if (!check.ok) return { ok: false, reason: check.reason };

  const hold = check.hold;
  const answers = pick(input);
  const missing = missingFrom(answers);

  if (missing.length) return { ok: false, reason: 'incomplete', missing };

  const submittedAt = new Date().toISOString();

  try {
    const existing = await findStory(holdId);

    if (existing && existing.status === 'submitted') {
      return { ok: false, reason: 'already-submitted', submittedAt: existing.submittedAt };
    }

    const payload = { ...answers, status: 'submitted', submittedAt };

    if (existing) {
      await wixData.update(STORIES, { ...existing, ...payload }, OPTS);
    } else {
      await wixData.insert(STORIES, {
        title: `Song story · ${hold.eventDate}`,
        holdId,
        leadId: hold.leadId || '',
        eventDate: hold.eventDate,
        ...payload
      }, OPTS);
    }

    return { ok: true, submittedAt };
  } catch (err) {
    console.error('[songstory.submitStory]', holdId, err);
    return { ok: false, reason: 'error' };
  }
});

# Song Story — setup by hand

The questionnaire behind **One Love Story, Two Sounds**. Three things to do
in Wix, then it works. Nothing here can be imported; the field keys have to
be exact, so use the same trick that worked for the other collections.

---

## 1. The `SongStories` collection

**CMS → Create collection → Blank.** Name it exactly `SongStories`.

> **The field-key trick.** Wix generates the field *key* from the *display
> name*, and its guess is usually wrong — "Met Place" becomes `metPlace` but
> "How Met" becomes `howMet` only by luck, and one wrong key breaks the page
> silently. So **type the key itself as the field name**. The display name
> looking like code does not matter; the key being wrong does.

All of these are **Text**. Add them in this order:

| Field name to type | Holds |
|---|---|
| `holdId` | The booking this story belongs to |
| `leadId` | Copied from the hold, for your own filtering |
| `eventDate` | `YYYY-MM-DD`, as Text — never a Date field |
| `status` | `draft` or `submitted` |
| `submittedAt` | ISO timestamp, set when they press Create my Song |
| `names` | 1 |
| `pronounce` | 2 |
| `metDate` | 3 |
| `metPlace` | 4 |
| `howMet` | 5 |
| `firstDate` | 6 |
| `proposal` | 7 |
| `together` | 8 |
| `places` | 9 |
| `phrase` | 10 |
| `noticed` | 11 |
| `ridiculous` | 12 |
| `creatures` | 13 |
| `genres` | 14 |
| `voice` | 15 |
| `feel` | 16 |
| `moment` | 17 |
| `avoid` | 18 |

**Permissions → Custom.** Read: Admin. Write: Admin. Nothing else. The page
reaches it through the backend with `suppressAuth`, so the collection itself
never needs to be public — and it holds people's private answers, so it
should not be.

`eventDate` is Text on purpose. Every date on this site is a `YYYY-MM-DD`
string, and mixing in one real Date field is how timezone drift starts.

---

## 2. The alert

**Automations → New → Collection → item updated → `SongStories`.**
Action: send yourself an email.

Two things worth knowing:

- Saving a draft also counts as an update, so without a filter you will get
  an email every time a couple adds a sentence. If the trigger offers a
  condition, set it to `status` is `submitted`. If it does not, either live
  with the noise or watch the collection instead — the drafts are visible
  there whenever you want them.
- The email does **not** need to contain the answers. Open the collection
  and read the row; it is easier to read there and it keeps their story out
  of your inbox.

---

## 3. What you do when one comes in

The website deliberately does not touch money. When a story is submitted:

1. **Add `One Love Story, Two Sounds` to that booking's add-ons.** This is
   the step that puts the $199 on their balance. Nothing automatic does it.
2. Write and produce the two versions.
3. Send them.

The page tells the couple *"We will add the $199 to your balance — there is
nothing to pay now"*, so step 1 is a promise already made to them by the
time you read the alert.

> **Why it is not automatic.** An order placed by a form at 1am should not
> change what somebody owes without a person seeing it first. If you would
> rather it were automatic, that is a reasonable call — but it needs the
> customer shown their new total before they press the button, not a quiet
> change to `songstory.web.js`.

---

## Two bits of wording you may want to change

Both are in `src/public/custom-elements/dkdjs-page.js`, in `songStory()`:

- **"You will normally have the first version back within 24 hours."**
  Currently soft on purpose. Make it firm by removing "normally" — but that
  then holds on a Saturday with two gigs booked.
- **The one-month warning** appears when the event is fewer than 30 days
  away. It tells them to call rather than blocking the form, because a
  couple three days late should get a conversation, not a locked page.

The $199 is not written into the page. It comes from `love-story-songs` in
`pricing.js`, so changing it there changes it everywhere — and if that
add-on is ever removed, the page stops naming a number instead of showing a
stale one.

---

## The link you send

```
https://www.dkdjs.com/song-story?hold=<holdId>
```

Same hold id as the agreement, the retainer, the balance and the music list.
The questionnaire only opens for a **booked** date, because the song is
billed on the balance and there is no balance without a booking. An unbooked
visitor gets a short explanation and a button to check their date.

The `/wedding-songs` page also carries an "Already booked? Tell us your
story" button, for couples who arrive from an email without the link.

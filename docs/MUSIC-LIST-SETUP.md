# Music list — setup

A living must-play / do-not-play list, one per booking, that the couple can
come back and edit any time. No login.

```
https://www.dkdjs.com/music?hold=<holdId>
```

---

## 1. New collection: `MusicLists`

Type the key as the field name, same trick as before, and check the **Field
Key** box matches before saving each one.

| Field name (type this exactly) | Type |
|---|---|
| `title` | Text |
| `holdId` | Text |
| `leadId` | Text |
| `eventDate` | Text |
| `mustPlay` | Text |
| `doNotPlay` | Text |
| `notes` | Text |

Permissions: **Admin only** on all four actions. The backend writes with
`suppressAuth`, so nothing in a browser needs direct access.

`mustPlay` and `doNotPlay` hold one song per line and can run to a few
thousand characters — take the long-text option if Wix offers it.

---

## 2. New page

- Slug **`music`**
- SEO panel → indexing **OFF** (it shows a first name and an event date)
- **Not** in the menu
- Custom element: Velo file `dkdjs-page.js`, tag `dkdjs-page`, ID `dkdjsPage`
- Paste `docs/MUSIC-PAGE-SNIPPET.js`

---

## 3. Tell yourself when it changes

You chose no cut-off, so the list stays editable to the day — which means
you need to know when it moves.

**Dashboard → Automations → + New Automation**

- **Trigger:** when an item is updated in a collection → **MusicLists**
- **Action:** email or push to yourself

Same pattern as the Bookings alert. Keeping it in the dashboard rather than
in code means it cannot be taken down by the same failure it is meant to
report.

---

## 4. Sending the link

It goes in the retainer confirmation email automatically — `notify.js` now
passes a `musicLink` variable alongside `agreementLink`. Add it to that
template:

> Your music list is here, and you can change it whenever you like:
> {musicLink}

Add a fallback value in the template, as with the others.

For bookings already taken — Bess — send it by hand.

---

## Why there is no login

The hold id is an unguessable GUID, and it is already the only thing in
front of a signed contract and a payment page. A song list needs less
protection than either, so a login here would add signup, passwords and
resets to guard the least sensitive thing on the site.

It also keeps something useful possible: the couple can forward the link to
a parent or a bridesmaid and let them add to it. A login would stop that,
and stopping it would be a cost pretending to be a safety feature.

---

## Two things worth watching

**Last write wins.** One row per booking, found by `holdId`. If the couple
edit from two phones at once, the later save overwrites the earlier one.
That is the right trade for a song list — a second list nobody knows about
is worse than one that occasionally loses a line — but it is a real
behaviour, not an accident.

**No cut-off is a decision, not an oversight.** The list can change the
night before. Your Automation is what makes that safe, so if you ever turn
it off, the no-lock choice stops being reasonable.

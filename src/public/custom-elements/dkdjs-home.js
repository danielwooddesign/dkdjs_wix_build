/**
 * <dkdjs-home> — the entire DKDJS home page as one custom element.
 *
 * Lives at src/public/custom-elements/dkdjs-home.js
 * Tag name: dkdjs-home   ·   element ID: dkdjsHome
 *
 * Holds NO copy of its own. Every string arrives in the `content` attribute
 * from public/content.js, which is the same source the page code uses to build
 * `seoMarkup`. That's deliberate: if the element carried its own copy, the
 * visible page and the crawlable markup could drift apart, and Wix's docs
 * warn that a mismatch is cloaking.
 *
 *   IN   content      JSON  all page copy (public/content.js HOME + CITIES + TRUST)
 *        pricing      JSON  wedding tiers and the summary line
 *        config       JSON  phone, image URLs
 *        availability JSON  {status, dateKey, alternatives}
 *
 *   OUT  checkdate    {date}
 *        navigate     {url}
 */

const FONTS = 'https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600;700&display=swap';

const STYLES = `
:host { display: block; box-sizing: border-box; --bg:#07070B; --surface:#101018; --surface2:#0B0B12; --line:#22222F;
  --text:#F4F4F7; --muted:#A2A2B4; --dim:#8E8EA6; --pink:#FF2E9A; --cyan:#3FE0F0;
  color: var(--text); background: var(--bg);
  font-family:'Barlow','Helvetica Neue',system-ui,sans-serif; -webkit-font-smoothing:antialiased;
  /* Without this the shadow tree inherits the host page's base font-size. Wix
     sets 10px on this site, which rendered every unclassed paragraph at 10px. */
  font-size:16px; }
* { box-sizing: border-box; }
.disp { font-family:'Anton','Arial Narrow',Impact,system-ui,sans-serif; font-weight:400;
  text-transform:uppercase; line-height:.95; margin:0; }
section { padding: 56px 20px; }
.wrap { max-width: 1240px; margin: 0 auto; }
.eyebrow { display:flex; align-items:center; gap:12px; font-size:13px; letter-spacing:.24em;
  text-transform:uppercase; font-weight:600; color:var(--cyan); }
.eyebrow i { display:block; width:30px; height:2px; background:currentColor; }
.eyebrow.pink { color: var(--pink); }
p { margin:0; line-height:1.6; color:var(--muted); font-size:17px; }
.small { font-size:15px; line-height:1.55; color:var(--dim); }
.portrait, .portrait.ph { aspect-ratio:4/5; width:100%; }
.wide, .wide.ph { aspect-ratio:16/9; width:100%; }
.card-media, .card-media.ph { aspect-ratio:4/3; width:100%; }
.ph { background-image: repeating-linear-gradient(135deg, rgba(255,255,255,.045) 0 12px, rgba(255,255,255,0) 12px 24px);
  border:1px dashed #3A3A4A; display:flex; align-items:center; justify-content:center; text-align:center;
  color:var(--dim); font-size:12px; letter-spacing:.1em; text-transform:uppercase; padding:14px; }
img.photo { width:100%; height:100%; object-fit:cover; display:block; }
.frame { position:relative; overflow:hidden; border-radius:3px; }

.btn { display:inline-flex; align-items:center; justify-content:center; min-height:52px;
  padding:0 30px; border-radius:2px; font-size:15px; font-weight:700; letter-spacing:.04em;
  border:0; cursor:pointer; font-family:inherit; text-decoration:none; }
.btn-primary { background:var(--pink); color:#0A0A0F; box-shadow:0 0 28px rgba(255,46,154,.38); }
.btn-primary:hover { background:#ff4ea9; }
.btn-ghost { background:transparent; color:var(--text); border:1px solid #43435A; }
.btn-ghost:hover { border-color:var(--cyan); color:var(--cyan); }
.btn-cyan { background:var(--cyan); color:#06131A; }

/* POSTS — two links to the blog, not Wix's post-list widget.
   The widget cost 175 KB of React to render two cards. These are anchors. */
.posts { display:grid; gap:14px; margin-top:28px; }
.post { display:block; background:var(--surface); border:1px solid var(--line);
  border-radius:4px; padding:22px 22px; text-decoration:none; color:inherit;
  transition:border-color .15s ease, background .15s ease; }
.post:hover, .post:focus-visible { border-color:var(--cyan); background:var(--surface2); }
.post b { display:block; font-size:19px; color:#fff; margin:0 0 7px; line-height:1.3; }
.post p { font-size:16px; line-height:1.6; color:var(--muted); margin:0; }
.post .more { display:inline-block; margin-top:12px; font-size:14px;
  letter-spacing:.14em; text-transform:uppercase; font-weight:600; color:var(--cyan); }
@media (min-width:768px) { .posts { grid-template-columns:repeat(2,1fr); } }

/* HERO */
.hero { position:relative; padding:0; min-height:620px; display:flex; align-items:flex-end; }
.hero-bg { position:absolute; inset:0; }
.hero-bg .ph { position:absolute; inset:0; border:none; }
/* A real photo is wrapped in .frame, which is position:relative and sits in
   normal flow — so the image rendered at its natural 16:9 height and overflowed
   the hero on wide screens (514px of spill at 2560px). Pin it like the
   placeholder so object-fit:cover has a definite box to fill. */
.hero-bg .frame { position:absolute; inset:0; border-radius:0; }
.hero { overflow:hidden; }
.hero-scrim { position:absolute; inset:0;
  background:linear-gradient(to bottom, rgba(7,7,11,.72) 0%, rgba(7,7,11,.55) 30%, rgba(7,7,11,.96) 85%, var(--bg) 100%); }
.hero-inner { position:relative; width:100%; padding:80px 20px 44px; }
.hero h1 { font-size:clamp(38px,8.5vw,84px); color:#fff; margin:18px 0 0;
  text-shadow:0 0 60px rgba(255,46,154,.28); max-width:14ch; }
.hero .sub { margin-top:18px; font-size:clamp(16px,2.2vw,20px); max-width:60ch; color:#C4C4D2; }
.hero-actions { display:flex; flex-wrap:wrap; gap:12px; margin-top:26px; }

/* DATE CHECKER */
.checker { margin-top:26px; max-width:580px; background:rgba(16,16,24,.88); border:1px solid #2B2B3A;
  border-radius:4px; padding:20px; backdrop-filter:blur(8px); }
.checker label { display:block; font-size:13px; letter-spacing:.16em; text-transform:uppercase;
  font-weight:600; color:var(--dim); margin-bottom:10px; }
.checker-row { display:flex; flex-wrap:wrap; gap:10px; }
.checker input { flex:1 1 200px; min-height:52px; background:var(--bg); border:1px solid #33334A;
  border-radius:2px; padding:0 14px; color:var(--text); font-size:16px; font-family:inherit; }
.checker input:focus { outline:2px solid var(--cyan); outline-offset:1px; }
.checker .hint { margin-top:10px; font-size:15px; color:var(--dim); }
.result { margin-top:14px; border-radius:3px; padding:16px 18px; font-size:15px; line-height:1.5; display:none; }
.result.show { display:block; }
.result.open { background:rgba(63,224,240,.08); border:1px solid #1E5B66; }
.result.taken { background:rgba(255,46,154,.08); border:1px solid #5B2044; }
.result.neutral { background:var(--surface); border:1px solid var(--line); }
.result strong { display:block; font-size:17px; color:#fff; margin-bottom:4px; }
.alts { display:flex; flex-wrap:wrap; gap:8px; margin-top:12px; }
.alt { background:transparent; border:1px solid #43435A; color:var(--text); border-radius:2px;
  padding:9px 14px; font-size:15px; cursor:pointer; font-family:inherit; min-height:44px; }
.alt:hover { border-color:var(--cyan); color:var(--cyan); }

/* TRUST BAR */
/* ---------------------------------------------------------------- VIDEO ---- */
/* A facade, not an iframe: the YouTube player is ~500KB of third-party script
   and it sits high on the page, so it only loads once someone asks for it. */
.videosec .wrap { text-align:center; }
.videofacade { display:block; position:relative; width:100%; max-width:900px;
  margin:28px auto 0; padding:0; border:1px solid var(--line); border-radius:3px;
  overflow:hidden; background:var(--surface); cursor:pointer; aspect-ratio:16/9; }
.videofacade img { width:100%; height:100%; object-fit:cover; display:block; }
.videofacade:hover { border-color:var(--pink); }
.videofacade iframe { width:100%; height:100%; border:0; display:block; }
.playmark { position:absolute; inset:0; margin:auto; width:78px; height:78px;
  border-radius:50%; background:var(--pink); box-shadow:0 0 40px rgba(255,46,154,.45); }
.playmark::after { content:''; position:absolute; inset:0; margin:auto; width:0; height:0;
  border-style:solid; border-width:15px 0 15px 25px; border-color:transparent transparent transparent #0A0A0F;
  transform:translateX(3px); }
.videofacade:hover .playmark { transform:scale(1.06); transition:transform .18s ease; }
.videocap { margin-top:14px; color:var(--dim); }
.trust { background:var(--surface2); border-top:1px solid var(--line); border-bottom:1px solid var(--line);
  padding:18px 20px; }
.trust .wrap { display:flex; flex-wrap:wrap; gap:10px 28px; align-items:center; justify-content:center;
  text-align:center; }
.trust .cities { font-size:15px; color:var(--muted); letter-spacing:.04em; }
.trust ul { display:flex; flex-wrap:wrap; gap:8px 22px; list-style:none; margin:0; padding:0; }
.trust li { font-size:13px; letter-spacing:.12em; text-transform:uppercase; color:var(--dim); font-weight:600; }

/* SPLIT */
.split { display:grid; gap:36px; }
.stats { display:flex; flex-wrap:wrap; gap:28px 44px; margin-top:6px; }
.stat b { display:block; font-family:'Anton',Impact,sans-serif; font-size:34px; color:var(--cyan); font-weight:400; }
.stat span { font-size:14px; letter-spacing:.12em; text-transform:uppercase; color:var(--dim); }

/* CARD GRIDS */
h2.sec { font-size:clamp(30px,5vw,50px); color:#fff; margin:16px 0 0; }
.grid { display:grid; gap:18px; margin-top:34px; }
.card { background:var(--surface); border:1px solid var(--line); border-radius:3px; overflow:hidden;
  display:flex; flex-direction:column; text-align:left; cursor:pointer; padding:0;
  font-family:inherit; color:inherit; }
.card:hover { border-color:var(--pink); }
.card .frame, .card .ph { flex:0 0 auto; }
.card-body { padding:22px 20px 26px; display:flex; flex-direction:column; gap:10px; }
.card h3 { font-size:22px; color:#fff; margin:0; }
.card p { font-size:15px; }

.feat { display:flex; gap:16px; align-items:flex-start; }
.feat b { display:block; font-size:17px; font-weight:600; color:var(--text); margin-bottom:4px; }
.feat p { font-size:16px; }

/* PRICING */
.tiers { display:grid; gap:18px; margin-top:34px; }
.tier { background:var(--surface); border:1px solid var(--line); border-radius:3px; padding:30px 26px 34px;
  display:flex; flex-direction:column; gap:16px; position:relative; }
.tier.featured { background:#14101C; border-color:var(--pink); box-shadow:0 0 46px rgba(255,46,154,.16); }
.badge { position:absolute; top:-11px; left:26px; background:var(--pink); color:#0A0A0F; font-size:12px;
  font-weight:700; letter-spacing:.14em; padding:5px 12px; border-radius:2px; }
.tier .name { font-size:13px; letter-spacing:.2em; text-transform:uppercase; color:var(--dim); font-weight:600; }
.tier.featured .name { color:#FF8FC6; }
.tier .amount { display:flex; align-items:baseline; gap:8px; }
.tier .amount b { font-family:'Anton',Impact,sans-serif; font-weight:400; font-size:44px; color:#fff; }
.tier .amount span { font-size:15px; color:var(--dim); }
.tier hr { border:0; border-top:1px solid var(--line); margin:0; }
.tier ul { list-style:none; margin:0; padding:0; display:flex; flex-direction:column; gap:10px; }
.tier li { font-size:15px; color:#B4B4C4; }
.note { margin-top:20px; font-size:15px; color:var(--dim); }

/* BOOTH */
.booth { background:var(--surface2); border-top:1px solid var(--line); border-bottom:1px solid var(--line); }
.uses { display:grid; gap:16px; margin-top:30px; }
.use { border-left:2px solid var(--pink); padding-left:16px; }
.use b { display:block; font-size:16px; color:#fff; margin-bottom:4px; }
.use p { font-size:16px; }

/* GALLERY */
.gallery { display:grid; gap:10px; margin-top:28px; grid-template-columns:repeat(2,1fr); }
.gallery .frame, .gallery .ph { aspect-ratio:4/3; }

/* CTA */
.cta { position:relative; overflow:hidden; background:#0E0912; border-top:1px solid #2A1626; text-align:center; }
.cta .glow { position:absolute; top:-140px; left:50%; width:560px; height:440px; margin-left:-280px;
  background:radial-gradient(circle, rgba(255,46,154,.2) 0%, rgba(255,46,154,0) 70%); pointer-events:none; }
.cta h2 { font-size:clamp(30px,6vw,56px); color:#fff; margin:0 0 16px; }
.cta p { margin:0 auto; max-width:52ch; }
.cta .hero-actions { justify-content:center; }

@media (min-width:768px) {
  section { padding:76px 32px; }
  .hero-inner { padding:120px 32px 56px; }
  .hero { min-height:700px; }
  .split { grid-template-columns:1fr 1fr; gap:56px; align-items:center; }
  .grid { grid-template-columns:repeat(2,1fr); }
  .tiers { grid-template-columns:repeat(3,1fr); }
  .uses { grid-template-columns:repeat(2,1fr); gap:24px 36px; }
  .gallery { grid-template-columns:repeat(3,1fr); }
  .trust .wrap { justify-content:space-between; text-align:left; }
}
@media (min-width:1100px) {
  .grid { grid-template-columns:repeat(4,1fr); }
  .uses { grid-template-columns:repeat(4,1fr); }
  .features { grid-template-columns:repeat(3,1fr); }
}
.features { display:grid; gap:26px; margin-top:34px; grid-template-columns:1fr; }
@media (min-width:768px) { .features { grid-template-columns:repeat(2,1fr); } }
`;

function icon(paths, color) {
  return `<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="${color}"
    stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths}</svg>`;
}

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

/** A real photo when config supplies one, an honest labelled box when it doesn't. */
/**
 * The gallery section renders only when there is at least one real photo for it.
 * A "Real nights — See us work." heading over six empty boxes is worse than no
 * section at all: it advertises an absence. Drop a URL into any of gallery1-6 in
 * the page code's CONFIG and the section reappears on its own.
 */
function hasGallery(config) {
  const images = (config && config.images) || {};
  return [1, 2, 3, 4, 5, 6].some((n) => {
    const src = images['gallery' + n];
    return typeof src === 'string' && src.trim() !== '';
  });
}

/**
 * `eager` exists for exactly one image: the hero.
 *
 * Everything here renders inside a shadow DOM that JavaScript builds after
 * Wix's bundle runs, so the browser's preload scanner — which reads the raw
 * HTML and starts downloads before any script executes — cannot see these
 * images at all. loading="lazy" then defers the fetch until layout says the
 * image is near the viewport, which cannot be known until this element has
 * already rendered.
 *
 * For the hero that is three delays stacked, and it is why cutting it from
 * 886 KB to 323 KB moved LCP by under a second: the download was never the
 * slow part, the START of the download was. Measured after this change, the
 * hero began downloading at 1.5s instead of 5.1s.
 *
 * Lazy stays the default for everything else, which is correct — it is all
 * below the fold.
 */
function media(config, key, label, extraClass, eager) {
  const src = (config.images || {})[key];
  const cls = extraClass ? ` ${extraClass}` : '';
  const load = eager
    ? 'loading="eager" fetchpriority="high" decoding="async"'
    : 'loading="lazy" decoding="async"';
  return src
    ? `<div class="frame${cls}"><img class="photo" src="${esc(src)}" alt="${esc(label)}" ${load}></div>`
    : `<div class="ph${cls}">[ ${esc(label)} ]</div>`;
}

function money(n) {
  return '$' + Number(n || 0).toLocaleString('en-US');
}

/** '2026-10-10' -> 'Saturday, October 10, 2026', without touching timezones. */
function formatKey(key) {
  const parts = String(key).split('-').map(Number);
  if (parts.length !== 3) return key;
  return new Date(parts[0], parts[1] - 1, parts[2]).toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}

/* === GENERATED DEFAULTS — do not edit by hand. Run tools/build-defaults.mjs === */
const DEFAULT_CONTENT = {
  "seoTitle": "Treasure Valley DJ Services | Daniel & Kathy DJs",
  "seoDescription": "Professional DJ entertainment for weddings, birthdays, private parties, karaoke and special events throughout Boise, Eagle, Meridian and the Treasure Valley.",
  "hero": {
    "eyebrow": "Treasure Valley DJ & MC",
    "h1": "Nobody remembers the centerpieces.",
    "sub": "They remember the dance floor. Daniel & Kathy are a husband-and-wife DJ team bringing great music, professional sound, lighting and interactive entertainment to weddings, parties and special events throughout Boise and the Treasure Valley.",
    "primaryCta": "Check your date",
    "secondaryCta": "View packages",
    "checkerLabel": "Is your date still open?",
    "checkerButton": "Check it",
    "checkerHint": "Instant answer — no waiting on an email."
  },
  "about": {
    "eyebrow": "More than music",
    "h2": "You get the two of us. Every time.",
    "body": "We’re Daniel and Kathy, a husband-and-wife DJ team serving Boise and the Treasure Valley. From planning through the last song, we’re the team you work with and the team at your event. While one of us focuses on music, sound and announcements, the other can help with requests, guests, karaoke and the flow of the event.",
    "stats": [
      {
        "value": "2",
        "label": "DJs always"
      },
      {
        "value": "100%",
        "label": "Backup gear on site"
      },
      {
        "value": "8",
        "label": "Cities served"
      }
    ]
  },
  "posts": {
    "eyebrow": "Worth reading first",
    "h2": "The two questions everyone asks.",
    "items": [
      {
        "title": "When to book your DJ",
        "blurb": "Nine to twelve months for a Saturday in peak season. Why the timing works that way, and what to do if you are already later.",
        "href": "/post/when-to-book-wedding-dj-treasure-valley"
      },
      {
        "title": "What a wedding DJ costs in Boise",
        "blurb": "The honest answer is $400 to $2,500 — which is no help when you are building a budget. Here is what the number is made of.",
        "href": "/post/what-a-wedding-dj-costs-in-boise-idaho"
      }
    ],
    "cta": "Read everything"
  },
  "services": {
    "eyebrow": "What we do",
    "h2": "Four kinds of night.",
    "items": [
      {
        "id": "weddings",
        "title": "Weddings",
        "url": "/weddings",
        "img": "weddings",
        "copy": "Ceremony audio, cocktail hour, introductions, reception music, MC support and guest requests.",
        "icon": "<path d=\"M12 20s-7-4.4-7-9.3A3.7 3.7 0 0 1 12 8a3.7 3.7 0 0 1 7 2.7c0 4.9-7 9.3-7 9.3z\"/>"
      },
      {
        "id": "events",
        "title": "Parties & Events",
        "url": "/events",
        "img": "events",
        "copy": "Birthdays, anniversaries, graduations, company parties and private celebrations.",
        "icon": "<path d=\"M4 20l5-12 8 8-13 4z\"/><path d=\"M15 4l1 2M20 9l-2 1M19 3l-2 2\"/>"
      },
      {
        "id": "karaoke",
        "title": "Karaoke",
        "url": "/karaoke",
        "img": "karaoke",
        "copy": "Hosted karaoke with wireless microphones, on-screen lyrics and interactive entertainment.",
        "icon": "<rect x=\"9\" y=\"2\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v4M8 22h8\"/>"
      },
      {
        "id": "line-dancing",
        "title": "Line Dancing",
        "url": "/events",
        "img": "line-dancing",
        "copy": "Beginner-friendly line dancing and crowd favorites, wherever the room is up for it.",
        "icon": "<path d=\"M9 18V5l11-2v13\"/><circle cx=\"6\" cy=\"18\" r=\"3\"/><circle cx=\"17\" cy=\"16\" r=\"3\"/>"
      }
    ]
  },
  "included": {
    "eyebrow": "What comes with us",
    "h2": "What rolls in the door.",
    "items": [
      {
        "title": "Room-filling sound",
        "copy": "Clear sound designed for even coverage — loud on the dance floor, civil at grandma’s table.",
        "icon": "<rect x=\"3\" y=\"4\" width=\"18\" height=\"16\" rx=\"2\"/><circle cx=\"8\" cy=\"12\" r=\"3\"/><circle cx=\"16\" cy=\"12\" r=\"3\"/>"
      },
      {
        "title": "LED video DJ booth",
        "copy": "A curved LED video booth that displays visuals and custom content through your event.",
        "icon": "<path d=\"M12 3v7M8 6l4-3 4 3\"/><rect x=\"4\" y=\"12\" width=\"16\" height=\"9\" rx=\"2\"/><path d=\"M9 16h6\"/>"
      },
      {
        "title": "Dance floor lighting",
        "copy": "Lighting that changes with the energy of the event — and stays down during dinner.",
        "icon": "<path d=\"M12 2v6M5 8l3 4M19 8l-3 4\"/><rect x=\"6\" y=\"12\" width=\"12\" height=\"4\" rx=\"1\"/><path d=\"M9 16l-2 6M15 16l2 6\"/>"
      },
      {
        "title": "Wireless microphones",
        "copy": "For vows, toasts, announcements and karaoke.",
        "icon": "<rect x=\"9\" y=\"2\" width=\"6\" height=\"11\" rx=\"3\"/><path d=\"M5 11a7 7 0 0 0 14 0M12 18v4\"/>"
      },
      {
        "title": "Ceremony audio",
        "copy": "An optional second system where you say the vows, so the back row hears them too.",
        "icon": "<path d=\"M3 12a9 9 0 0 1 18 0\"/><rect x=\"3\" y=\"12\" width=\"4\" height=\"7\" rx=\"2\"/><rect x=\"17\" y=\"12\" width=\"4\" height=\"7\" rx=\"2\"/>"
      },
      {
        "title": "Backup equipment",
        "copy": "Spare microphones, cables and critical audio gear travel to every single event.",
        "icon": "<path d=\"M12 3l8 4v5c0 5-3.5 8-8 9-4.5-1-8-4-8-9V7z\"/><path d=\"M9 12l2 2 4-4\"/>"
      }
    ]
  },
  "pricing": {
    "eyebrow": "Straight pricing",
    "h2": "Here’s what it costs.",
    "intro": "No “contact us for a quote.” Every package includes both of us, all the gear, setup and teardown, backup equipment and a planning call."
  },
  "booth": {
    "eyebrow": "DKDJS visual experience",
    "h2": "Make the booth part of the show.",
    "body": "Our curved LED video DJ booth can display custom animations, names, photos, logos, event colors, themed visuals and promotions throughout your event — from personalized wedding graphics and birthday messages to corporate branding and venue promotions.",
    "uses": [
      {
        "label": "Weddings",
        "copy": "Names, monograms, photos and event visuals in your colors."
      },
      {
        "label": "Birthdays",
        "copy": "Birthday messages, themed graphics and custom transitions."
      },
      {
        "label": "Restaurants",
        "copy": "Drink specials, happy hour, food promotions and what’s on next."
      },
      {
        "label": "Corporate",
        "copy": "Logos, sponsor graphics, awards, schedules and branded visuals."
      }
    ]
  },
  "gallery": {
    "eyebrow": "Real nights",
    "h2": "See us work.",
    "cta": "See the full gallery"
  },
  "cta": {
    "h2": "Let’s see if your date is open.",
    "body": "Tell us the date and roughly what you’re planning. We answer every inquiry within 24 hours.",
    "button": "Check your date"
  },
  "cities": [
    "Boise",
    "Eagle",
    "Meridian",
    "Nampa",
    "Caldwell",
    "Kuna",
    "Star",
    "Garden City"
  ],
  "trust": [
    "Two DJs, every event",
    "Professional sound",
    "Backup equipment",
    "Treasure Valley local"
  ]
};
const DEFAULT_PRICING = {
  "packages": [
    {
      "id": "reception",
      "name": "The Reception",
      "price": 1095,
      "hours": 4,
      "featured": false,
      "badge": "",
      "includes": [
        "Daniel & Kathy",
        "DJ + MC",
        "Professional sound",
        "Dance floor lighting",
        "Wireless microphone",
        "Planning consultation",
        "Music questionnaire",
        "Guest song requests from their phones",
        "Backup equipment"
      ]
    },
    {
      "id": "full-day",
      "name": "The Full Day",
      "price": 1595,
      "hours": 6,
      "featured": true,
      "badge": "MOST BOOKED",
      "includes": [
        "Everything in The Reception",
        "Ceremony audio",
        "Officiant microphone",
        "Cocktail-hour music",
        "Two wireless microphones",
        "Timeline coordination"
      ]
    },
    {
      "id": "whole-night",
      "name": "The Whole Night",
      "price": 2095,
      "hours": 8,
      "featured": false,
      "badge": "",
      "includes": [
        "Everything in The Full Day",
        "Enhanced lighting / uplighting",
        "Karaoke hour",
        "Extended coverage",
        "Premium send-off music",
        "Full Custom LED Visual Experience"
      ]
    }
  ],
  "otherLine": "Private Party from $595 · Karaoke Night from $450 · Corporate / Holiday Event from $895 · See all packages and add-ons"
};
/* === END GENERATED DEFAULTS === */

class DkdjsHome extends HTMLElement {
  static get observedAttributes() { return ['content', 'pricing', 'config', 'availability']; }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._content = DEFAULT_CONTENT;
    this._pricing = DEFAULT_PRICING;
    this._config = { images: {} };
    this._availability = null;
    this._painted = false;
  }

  connectedCallback() {
    if (!document.querySelector('link[data-dkdjs-fonts]')) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = FONTS;
      link.setAttribute('data-dkdjs-fonts', '');
      document.head.appendChild(link);
    }
    this.render();
    this.fitToViewport();

    // Wix sizes this element's container with 100vw, which INCLUDES the
    // scrollbar. The visible area does not, so every section ends up
    // scrollbar-width too wide and the content centres that far off. The error
    // grows with the screen: ~11px at 1440, ~20px at 2560. Nothing inside the
    // shadow root can read Wix's intent, so measure the real overhang and pad
    // it away. Re-run on resize because the scrollbar can appear or vanish.
    this._onResize = () => {
      clearTimeout(this._fitTimer);
      this._fitTimer = setTimeout(() => this.fitToViewport(), 120);
    };
    window.addEventListener('resize', this._onResize);
  }

  disconnectedCallback() {
    if (this._onResize) window.removeEventListener('resize', this._onResize);
    clearTimeout(this._fitTimer);
  }

  /**
   * Trim however much of this element sits past the right edge of the visible
   * viewport. Deliberately conservative: it only ever removes a small positive
   * overhang, so if Wix's sizing changes and the element already fits, or the
   * measurement looks wrong, this does nothing at all.
   */
  fitToViewport() {
    const visible = document.documentElement.clientWidth;
    if (!visible) return;

    this.style.paddingRight = '0px';
    const rect = this.getBoundingClientRect();
    const overhang = Math.round((rect.left + rect.width) - visible);

    // A scrollbar is ~15-20px. Anything outside 1-60px is not this bug.
    this.style.paddingRight = (overhang > 0 && overhang <= 60) ? overhang + 'px' : '0px';
  }

  attributeChangedCallback(name, _old, value) {
    if (value == null) return;
    let parsed;
    try { parsed = JSON.parse(value); } catch (err) { return; }

    if (name === 'content') { this._content = parsed; this.render(); }
    if (name === 'pricing') { this._pricing = parsed; this.render(); }
    if (name === 'config') { this._config = Object.assign({ images: {} }, parsed); this.render(); }
    // Availability changes on every click — repaint that panel only.
    if (name === 'availability') { this._availability = parsed; this.paintResult(); }
  }

  emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  go(url) { this.emit('navigate', { url }); }

  render() {
    // Baked-in defaults mean the element is never blank — in the editor canvas,
    // or on the live site if the page-code handoff ever fails. Page code
    // overrides them with the same values from public/content.js.
    const c = this._content || DEFAULT_CONTENT;
    const cfg = this._config;
    const tiers = this._pricing.packages || [];

    this.shadowRoot.innerHTML = `
      <style>${STYLES}</style>

      <section class="hero">
        <div class="hero-bg">
          ${media(cfg, 'heroDesktop', 'HERO PHOTO — 1920×1088, PACKED DANCE FLOOR', '', true)}
          <div class="hero-scrim"></div>
        </div>
        <div class="hero-inner wrap">
          <div class="eyebrow"><i></i>${esc(c.hero.eyebrow)}</div>
          <h1 class="disp">${esc(c.hero.h1)}</h1>
          <p class="sub">${esc(c.hero.sub)}</p>

          <div class="checker">
            <label for="dateInput">${esc(c.hero.checkerLabel)}</label>
            <div class="checker-row">
              <input id="dateInput" type="date" aria-label="Event date">
              <button class="btn btn-cyan" id="checkBtn" type="button">${esc(c.hero.checkerButton)}</button>
            </div>
            <p class="hint">${esc(c.hero.checkerHint)}</p>
            <div class="result" id="result" role="status" aria-live="polite"></div>
          </div>

          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-go="/check-availability">${esc(c.hero.primaryCta)}</button>
            <button class="btn btn-ghost" type="button" data-go="/packages">${esc(c.hero.secondaryCta)}</button>
          </div>
        </div>
      </section>

      <div class="trust">
        <div class="wrap">
          <div class="cities">Serving ${esc((c.cities || []).join(' · '))}</div>
          <ul>${(c.trust || []).map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
        </div>
      </div>

      ${c.video && c.video.youtubeId ? `
      <section class="videosec">
        <div class="wrap">
          <div class="eyebrow pink"><i></i>${esc(c.video.eyebrow)}</div>
          <h2 class="disp sec">${esc(c.video.h2)}</h2>
          <button class="videofacade" type="button" id="videoPlay"
                  data-yt="${esc(c.video.youtubeId)}"
                  aria-label="${esc(c.video.playLabel)}">
            <img src="${esc(c.video.thumbnail)}" alt="${esc(c.video.schemaName)}"
                 loading="lazy" width="1280" height="720">
            <span class="playmark" aria-hidden="true"></span>
          </button>
          <p class="small videocap">${esc(c.video.caption)}</p>
        </div>
      </section>` : ''}

      <section>
        <div class="wrap split">
          ${media(cfg, 'danielKathy', 'DANIEL & KATHY — 1200×1500', 'portrait')}
          <div>
            <div class="eyebrow pink"><i></i>${esc(c.about.eyebrow)}</div>
            <h2 class="disp sec">${esc(c.about.h2)}</h2>
            <p style="margin-top:18px">${esc(c.about.body)}</p>
            <div class="stats">
              ${(c.about.stats || []).map((s) => `
                <div class="stat"><b>${esc(s.value)}</b><span>${esc(s.label)}</span></div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.services.eyebrow)}</div>
          <h2 class="disp sec">${esc(c.services.h2)}</h2>
          <div class="grid">
            ${(c.services.items || []).map((s) => `
              <button class="card" type="button" data-go="${esc(s.url)}">
                ${media(cfg, s.img, s.title.toUpperCase() + ' PHOTO — 1200×900', 'card-media')}
                <span class="card-body">
                  ${icon(s.icon, '#FF2E9A')}
                  <h3 class="disp">${esc(s.title)}</h3>
                  <p>${esc(s.copy)}</p>
                </span>
              </button>`).join('')}
          </div>
        </div>
      </section>

      <section style="background:var(--surface2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.included.eyebrow)}</div>
          <h2 class="disp sec">${esc(c.included.h2)}</h2>
          <div class="features">
            ${(c.included.items || []).map((f) => `
              <div class="feat">
                ${icon(f.icon, '#3FE0F0')}
                <div><b>${esc(f.title)}</b><p>${esc(f.copy)}</p></div>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.pricing.eyebrow)}</div>
          <h2 class="disp sec">${esc(c.pricing.h2)}</h2>
          <p style="margin-top:14px;max-width:56ch">${esc(c.pricing.intro)}</p>
          <div class="tiers">
            ${tiers.map((t) => `
              <div class="tier${t.featured ? ' featured' : ''}">
                ${t.badge ? `<div class="badge">${esc(t.badge)}</div>` : ''}
                <div class="name">${esc(t.name)}</div>
                <div class="amount"><b>${money(t.price)}</b><span>/ ${esc(t.hours)} hours</span></div>
                <hr>
                <ul>${(t.includes || []).map((line) => `<li>${esc(line)}</li>`).join('')}</ul>
                <button class="btn ${t.featured ? 'btn-primary' : 'btn-ghost'}" type="button"
                  data-go="/check-availability?package=${esc(t.id)}">Check my date</button>
              </div>`).join('')}
          </div>
          <p class="note">${esc(this._pricing.otherLine || '')}</p>
        </div>
      </section>

      <section class="booth">
        <div class="wrap">
          <div class="eyebrow pink"><i></i>${esc(c.booth.eyebrow)}</div>
          <h2 class="disp sec">${esc(c.booth.h2)}</h2>
          <p style="margin-top:16px;max-width:62ch">${esc(c.booth.body)}</p>
          <div class="uses">
            ${(c.booth.uses || []).map((u) => `<div class="use"><b>${esc(u.label)}</b><p>${esc(u.copy)}</p></div>`).join('')}
          </div>
          <div style="margin-top:28px">${media(cfg, 'booth', 'LED VIDEO BOOTH — 2400×1350', 'wide')}</div>
        </div>
      </section>

      ${hasGallery(cfg) ? `
      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.gallery.eyebrow)}</div>
          <h2 class="disp sec">${esc(c.gallery.h2)}</h2>
          <div class="gallery">
            ${[1, 2, 3, 4, 5, 6].map((n) => media(cfg, 'gallery' + n, 'GALLERY ' + n + ' — 1600×1200')).join('')}
          </div>
          <div class="hero-actions"><button class="btn btn-ghost" type="button" data-go="/gallery">${esc(c.gallery.cta)}</button></div>
        </div>
      </section>` : ''}

      ${c.posts && (c.posts.items || []).length ? `
      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.posts.eyebrow)}</div>
          <h2 class="disp sec">${esc(c.posts.h2)}</h2>
          <div class="posts">
            ${c.posts.items.map((post) => `
              <a class="post" href="${esc(post.href)}">
                <b>${esc(post.title)}</b>
                <p>${esc(post.blurb)}</p>
                <span class="more">Read it</span>
              </a>`).join('')}
          </div>
          ${c.posts.cta ? `
            <div class="hero-actions">
              <button class="btn btn-ghost" type="button" data-go="/blog">${esc(c.posts.cta)}</button>
            </div>` : ''}
        </div>
      </section>` : ''}

      <section class="cta">
        <div class="glow"></div>
        <div class="wrap">
          <h2 class="disp">${esc(c.cta.h2)}</h2>
          <p>${esc(c.cta.body)}</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-go="/check-availability">${esc(c.cta.button)}</button>
            ${cfg.phone ? `<a class="btn btn-ghost" href="tel:${esc(cfg.phone)}">Call ${esc(cfg.phone)}</a>` : ''}
          </div>
        </div>
      </section>
    `;

    this.wire();
    this._painted = true;
    this.paintResult();
  }

  wire() {
    const root = this.shadowRoot;

    root.querySelectorAll('[data-go]').forEach((el) => {
      el.addEventListener('click', () => this.go(el.getAttribute('data-go')));
    });

    // Swap the facade for the real player on click. Deliberately before the
    // date-checker's early return below, which would otherwise skip it.
    const play = root.getElementById('videoPlay');
    if (play) {
      play.addEventListener('click', () => {
        const id = play.getAttribute('data-yt');
        if (!id) return;
        const frame = document.createElement('iframe');
        frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id)
          + '?autoplay=1&rel=0&modestbranding=1';
        frame.title = play.getAttribute('aria-label') || 'Video';
        frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture';
        frame.setAttribute('allowfullscreen', '');
        play.replaceChildren(frame);
      }, { once: true });
    }

    const input = root.getElementById('dateInput');
    const btn = root.getElementById('checkBtn');
    if (!input || !btn) return;

    input.min = new Date().toLocaleDateString('en-CA');

    const ask = () => {
      if (!input.value) return;
      btn.disabled = true;
      btn.textContent = 'Checking…';
      this.emit('checkdate', { date: input.value });
    };

    btn.addEventListener('click', ask);
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') ask(); });
    input.addEventListener('change', () => { this._availability = null; this.paintResult(); });
  }

  paintResult() {
    if (!this._painted) return;
    const box = this.shadowRoot.getElementById('result');
    const btn = this.shadowRoot.getElementById('checkBtn');
    if (!box || !btn) return;

    btn.disabled = false;
    btn.textContent = (this._content && this._content.hero.checkerButton) || 'Check it';

    const r = this._availability;
    if (!r || !r.status) { box.className = 'result'; box.innerHTML = ''; return; }

    const pretty = r.dateKey ? formatKey(r.dateKey) : '';
    const COPY = {
      open: ['open', `<strong>${esc(pretty)} is open.</strong>Nobody else has it held. Tell us about your event and we’ll keep it for you.`],
      taken: ['taken', `<strong>${esc(pretty)} is already booked.</strong>We only take one event a day so nobody gets half of us.`],
      past: ['neutral', `<strong>That date has already passed.</strong>Pick a date in the future and we’ll check it.`],
      invalid: ['neutral', `<strong>That doesn’t look like a date.</strong>Pick a day from the calendar.`],
      error: ['neutral', `<strong>We couldn’t check that just now.</strong>Give us a call and we’ll check it by hand.`]
    };

    const [tone, html] = COPY[r.status] || COPY.error;
    box.className = `result show ${tone}`;
    box.innerHTML = html;

    if (r.status === 'taken' && (r.alternatives || []).length) {
      const alts = document.createElement('div');
      alts.className = 'alts';
      alts.innerHTML = `<div style="width:100%;font-size:15px;color:var(--muted)">Here’s what’s open nearby:</div>` +
        r.alternatives.map((k) => `<button class="alt" type="button" data-alt="${esc(k)}">${esc(formatKey(k))}</button>`).join('');
      box.appendChild(alts);
      alts.querySelectorAll('[data-alt]').forEach((b) => {
        b.addEventListener('click', () => this.go('/check-availability?date=' + b.getAttribute('data-alt')));
      });
    }

    if (r.status === 'open') {
      const go = document.createElement('div');
      go.className = 'hero-actions';
      go.innerHTML = `<button class="btn btn-primary" type="button">Request this date</button>`;
      box.appendChild(go);
      go.querySelector('button').addEventListener('click', () => {
        this.go('/check-availability?date=' + r.dateKey);
      });
    }
  }
}

customElements.define('dkdjs-home', DkdjsHome);

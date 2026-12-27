/**
 * <dkdjs-page> — the non-home DKDJS pages, one element, selected by attribute.
 *
 * Lives at src/public/custom-elements/dkdjs-page.js
 * Tag name: dkdjs-page   ·   set  page="packages"  in Set Attributes
 *
 *   IN   page      string  which page to render — currently "packages"
 *        pricing   JSON    packages, extras, add-ons, terms (page code builds it)
 *        config    JSON    phone, email, images
 *
 *   OUT  navigate  {url}
 *
 * The design system below is lifted verbatim from dkdjs-home.js so the two
 * pages cannot drift. Edit it there; this copy is regenerated from it.
 */

const FONTS = 'https://fonts.googleapis.com/css2?family=Anton&family=Barlow:wght@400;500;600;700&display=swap';

const STYLES = `
:host { display: block; box-sizing: border-box; --bg:#07070B; --surface:#101018; --surface2:#0B0B12; --line:#22222F;
  --text:#F4F4F7; --muted:#A2A2B4; --dim:#8E8EA6; --pink:#FF2E9A; --cyan:#3FE0F0;
  color: var(--text); background: var(--bg);
  font-family:'Barlow','Helvetica Neue',system-ui,sans-serif; -webkit-font-smoothing:antialiased;
  /* Without this the shadow tree inherits the host page's base font-size. Wix
     sets 10px on this site, which rendered body copy at 10px and any heading
     without an explicit size at 20px. Anchor it here. */
  font-size:16px; line-height:1.5; }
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
.body  { font-size:17px; line-height:1.6; color:var(--muted); }
.lead  { font-size:clamp(17px,1.4vw,20px); line-height:1.5; color:#C4C4D2; }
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

/* HERO */
.hero { position:relative; padding:0; min-height:620px; display:flex; align-items:flex-end; }
.hero-bg { position:absolute; inset:0; }
.hero-bg .ph { position:absolute; inset:0; border:none; }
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
h1.sec, h2.sec { font-size:clamp(30px,5vw,50px); color:#fff; margin:16px 0 0; }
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

/* --- packages page --- */
.page-head { text-align:center; padding-top:68px; padding-bottom:10px; }
.page-head .eyebrow { justify-content:center; }
.page-head h1 { font-size:clamp(34px,7vw,64px); color:#fff; margin:16px 0 0; }
.page-head p { margin:16px auto 0; max-width:60ch; font-size:17px; }
.draft { display:inline-block; margin-top:16px; font-size:13px; letter-spacing:.14em;
  text-transform:uppercase; font-weight:600; color:var(--muted);
  border:1px solid #43435A; border-radius:2px; padding:7px 14px; }
.rows { margin-top:28px; }
.row { display:flex; align-items:center; justify-content:space-between; gap:20px;
  padding:16px 0; border-bottom:1px solid var(--line); }
.row:first-child { border-top:1px solid var(--line); }
.row .who { min-width:0; }
.row .who b { display:block; font-size:16px; font-weight:600; color:var(--text); }
.row .who span { font-size:15px; color:var(--dim); }
.row .amt { font-family:'Anton',Impact,sans-serif; font-weight:400; font-size:24px; color:#fff;
  white-space:nowrap; }
.row .amt.small { font-family:inherit; font-size:15px; font-weight:600; color:var(--cyan); }
.addon-note { display:block; font-size:14px; color:var(--dim); margin-top:3px; }
.two-col { display:grid; gap:44px; }
@media (min-width:900px) { .two-col { grid-template-columns:1fr 1fr; gap:64px; } }
.terms { display:grid; gap:26px; margin-top:8px; }
@media (min-width:768px) { .terms { grid-template-columns:repeat(3,1fr); gap:36px; } }

/* ---------------------------------------------------------------- FORMS --- */
.form { margin-top:28px; max-width:760px; }
.field { margin-bottom:18px; }
.field label { display:block; font-size:13px; letter-spacing:.16em; text-transform:uppercase;
  font-weight:600; color:var(--dim); margin-bottom:8px; }
.field .opt { color:#5F5F72; letter-spacing:.06em; }
.field input, .field select, .field textarea {
  width:100%; min-height:52px; background:var(--bg); border:1px solid #33334A; border-radius:2px;
  padding:0 14px; color:var(--text); font-size:16px; font-family:inherit; }
.field textarea { min-height:120px; padding:14px; line-height:1.5; resize:vertical; }
.field select { appearance:none; cursor:pointer;
  background-image:linear-gradient(45deg,transparent 50%,#8E8EA6 50%),linear-gradient(135deg,#8E8EA6 50%,transparent 50%);
  background-position:calc(100% - 20px) 23px, calc(100% - 14px) 23px;
  background-size:6px 6px, 6px 6px; background-repeat:no-repeat; }
.field input:focus, .field select:focus, .field textarea:focus {
  outline:2px solid var(--cyan); outline-offset:1px; }
.field .err { margin-top:7px; font-size:14px; color:#FF8FC6; display:none; }
.field.invalid input, .field.invalid select { border-color:var(--pink); }
.field.invalid .err { display:block; }
.grid2 { display:grid; grid-template-columns:1fr; gap:0 16px; }
.formnote { font-size:15px; color:var(--dim); line-height:1.5; margin:4px 0 20px; }
.submitrow { display:flex; flex-wrap:wrap; align-items:center; gap:14px; margin-top:8px; }
.formstate { font-size:15px; color:var(--dim); }
.formstate.bad { color:#FF8FC6; }
.done { background:rgba(63,224,240,.08); border:1px solid #1E5B66; border-radius:3px;
  padding:26px 24px; margin-top:28px; }
.done h3 { font-family:'Anton','Arial Narrow',Impact,sans-serif; font-weight:400;
  text-transform:uppercase; font-size:26px; color:#fff; margin:0 0 10px; }

/* ------------------------------------------------------------ CONTACT ----- */
.contactgrid { display:grid; grid-template-columns:1fr; gap:28px; margin-top:28px; align-items:start; }
.infocard { background:var(--surface); border:1px solid var(--line); border-radius:3px; padding:26px 24px; }
.infocard + .infocard { margin-top:16px; }
/* These are real <h2>s so the page has a heading outline a crawler can read —
   hence the explicit margin and line-height, which a <div> did not need. */
.infocard .lbl { font-size:13px; letter-spacing:.2em; text-transform:uppercase;
  color:var(--dim); font-weight:600; margin:0 0 8px; line-height:1.3; }
.infocard a { color:var(--cyan); text-decoration:none; font-size:20px; }
.infocard a:hover { text-decoration:underline; }
.mapwrap { border:1px solid var(--line); border-radius:3px; overflow:hidden; background:var(--surface); }
.mapwrap iframe { width:100%; height:340px; border:0; display:block; filter:grayscale(.35) contrast(1.05); }
.citylist { display:flex; flex-wrap:wrap; gap:8px; margin-top:16px; }
.citylist span { font-size:14px; letter-spacing:.06em; color:#B4B4C4;
  border:1px solid var(--line); border-radius:2px; padding:6px 11px; }

/* -------------------------------------------------------------- ABOUT ----- */
.split { display:grid; grid-template-columns:1fr; gap:28px; align-items:center; margin-top:28px; }
.split .body { max-width:62ch; }
/* Widths below are in px, never rem.
   A rem resolves against the DOCUMENT root, not against :host, and Wix sets
   font-size:10px on this site's html element. So 34rem rendered as 340px
   instead of 544px, and every card written in rem came out at 62.5% of its
   intended width. The :host font-size:16px further up fixes inherited text
   size; it cannot fix rem. (The backticks that used to be around the word
   rem in this comment ended the template literal this stylesheet lives in,
   which is its own small lesson.) */
/* ------------------------------------------------------------------ PAY --- */
.paycard { max-width:544px; margin:34px auto 0; background:var(--surface);
  border:1px solid var(--line); border-radius:4px; padding:30px 28px; }
.payrow { display:flex; justify-content:space-between; align-items:baseline;
  padding:12px 0; border-bottom:1px solid var(--line); }
.payrow:last-of-type { border-bottom:0; }
.payrow .k { font-size:14px; color:var(--dim); letter-spacing:.04em; white-space:nowrap;
  padding-right:18px; }
.payrow .v { font-size:17px; color:#fff; font-weight:600; text-align:right; }
.payrow .v.big { font-family:'Anton','Arial Narrow',Impact,sans-serif;
  font-size:34px; color:var(--cyan); font-weight:400; }
.payterms { margin-top:18px; font-size:14px; line-height:1.6; color:var(--muted); }
.paydisclosure { margin-top:16px; padding-top:14px; border-top:1px solid var(--line);
  font-size:13px; line-height:1.55; color:var(--dim); }
.paybtn { width:100%; margin-top:22px; justify-content:center; }
.paynote { margin-top:14px; font-size:14px; color:var(--dim); text-align:center; }
.paybad { max-width:544px; margin:34px auto 0; background:var(--surface);
  border:1px solid var(--line); border-left:3px solid var(--pink);
  border-radius:4px; padding:26px 24px; }
.paybad b { display:block; font-size:18px; color:#fff; margin-bottom:8px; }
.paydone { text-align:center; }
.paydone .tick { font-family:'Anton','Arial Narrow',Impact,sans-serif;
  font-size:46px; color:var(--cyan); line-height:1; }

/* ------------------------------------------------------------ AGREEMENT --- */
.agr { max-width:740px; margin:30px auto 0; }
.agrsec { background:var(--surface); border:1px solid var(--line); border-radius:4px;
  padding:24px 22px; margin-bottom:14px; }
.agrsec h2 { font-size:14px; letter-spacing:.12em; text-transform:uppercase;
  color:var(--cyan); margin:0 0 14px; font-weight:600; }
.agrsec p { font-size:16px; line-height:1.65; margin:0 0 12px; }
.agrsec p:last-child { margin-bottom:0; }
.agrrow { display:flex; justify-content:space-between; gap:18px; align-items:baseline;
  padding:9px 0; border-bottom:1px solid var(--line); }
.agrrow:last-of-type { border-bottom:0; }
.agrrow .k { font-size:14px; color:var(--dim); white-space:nowrap; }
.agrrow .v { font-size:16px; color:#fff; text-align:right; }
.agrline { display:flex; justify-content:space-between; gap:18px; align-items:baseline;
  padding:9px 0; border-bottom:1px solid var(--line); font-size:16px; }
.agrline .n { color:var(--muted); }
.agrline .a { color:#fff; white-space:nowrap; font-weight:600; }
.agrtotal { display:flex; justify-content:space-between; align-items:baseline;
  margin-top:14px; padding-top:14px; border-top:2px solid var(--line); }
.agrtotal .n { font-size:14px; letter-spacing:.08em; text-transform:uppercase; color:var(--dim); }
.agrtotal .a { font-family:'Anton','Arial Narrow',Impact,sans-serif;
  font-size:32px; color:var(--cyan); line-height:1; }
/* --------------------------------------------------------------- INTAKE --- */
/* Admin-only screen. Plainer than the customer pages on purpose: it is a
   working tool, and density beats atmosphere when you are checking fields
   against an email. */
.itk { max-width:840px; margin:26px auto 0; }
.itkbox { background:var(--surface); border:1px solid var(--line); border-radius:4px;
  padding:22px 20px; margin-bottom:14px; }
.itkbox h2 { font-size:14px; letter-spacing:.12em; text-transform:uppercase;
  color:var(--cyan); margin:0 0 14px; font-weight:600; }
.itkbox > p { font-size:15px; line-height:1.6; margin:0 0 14px; }
.itk label { display:block; font-size:14px; letter-spacing:.05em; color:var(--dim);
  text-transform:uppercase; margin:0 0 6px; }
.itk input[type=text], .itk select, .itk textarea { width:100%; box-sizing:border-box;
  background:#000; border:1px solid var(--line); border-radius:3px; color:#fff;
  font:inherit; font-size:16px; padding:10px 12px; }
.itk textarea { min-height:200px; resize:vertical; line-height:1.55; }
.itk input[type=text]:focus, .itk select:focus, .itk textarea:focus {
  outline:0; border-color:var(--cyan); }
.itkgrid { display:grid; grid-template-columns:1fr; gap:14px; }
.itkwarn { background:rgba(255,255,255,.03); border:1px solid var(--line);
  border-left:3px solid var(--pink); border-radius:4px; padding:18px 18px;
  margin-bottom:14px; }
.itkwarn b { display:block; font-size:16px; color:#fff; margin-bottom:10px; }
.itkwarn ul { margin:0; padding:0 0 0 20px; }
.itkwarn li { font-size:15px; line-height:1.6; color:var(--muted); margin:0 0 7px; }
.itkask { display:flex; gap:12px; align-items:center; padding:11px 0;
  border-bottom:1px solid var(--line); }
.itkask:last-child { border-bottom:0; }
.itkask input[type=checkbox] { flex:0 0 auto; width:20px; height:20px; margin:0;
  accent-color:var(--cyan); }
.itkask input[type=text] { flex:1 1 auto; }
.itkchecks { display:grid; grid-template-columns:1fr; gap:10px; }
.itk label.itkchk { display:flex; gap:10px; align-items:center; font-size:16px;
  color:#fff; text-transform:none; letter-spacing:0; margin:0; }
.itkchk input { width:19px; height:19px; margin:0; accent-color:var(--cyan); }
.itkrow { display:flex; gap:12px; flex-wrap:wrap; margin-top:18px; }
.itkrow .btn { flex:1 1 auto; justify-content:center; }
.itkhint { font-size:14px; line-height:1.6; color:var(--dim); margin:8px 0 0; }
.itkerr { font-size:15px; color:var(--pink); margin:14px 0 0; }
.sty { max-width:680px; margin:26px auto 0; }
.styq { margin:0 0 22px; }
.styq:last-child { margin-bottom:0; }
.styq label { display:block; font-size:16px; line-height:1.5; color:#fff;
  font-weight:600; margin:0 0 5px; }
.styq .styhint { font-size:14px; line-height:1.6; color:var(--muted); margin:0 0 10px; }
.styq input, .styq textarea { width:100%; box-sizing:border-box; background:#000;
  border:1px solid var(--line); border-radius:3px; color:#fff; font:inherit;
  font-size:17px; line-height:1.6; padding:12px 14px; }
.styq input { min-height:50px; }
.styq textarea { min-height:110px; resize:vertical; }
.styq input:focus, .styq textarea:focus { outline:0; border-color:var(--cyan); }
.styq.need input, .styq.need textarea { border-color:var(--pink); }
.stywarn { background:var(--surface2); border:1px solid var(--pink); border-radius:4px;
  padding:16px 18px; margin:0 0 14px; font-size:15px; line-height:1.6; color:#fff; }
.styorder { background:var(--surface2); border:1px solid var(--line); border-radius:4px;
  padding:16px 18px; margin:14px 0 0; font-size:15px; line-height:1.65; color:var(--muted); }
.styorder b { color:#fff; }
.stydone { background:var(--surface); border:1px solid var(--cyan); border-radius:4px;
  padding:26px 24px; margin:26px auto 0; max-width:680px; }
.stydone h2 { font-size:22px; color:#fff; margin:0 0 10px; }
.stydone p { font-size:16px; line-height:1.7; color:var(--muted); margin:0 0 12px; }
.stydone p:last-child { margin-bottom:0; }
.styro { border-top:1px solid var(--line); padding:16px 0 0; margin:16px 0 0; }
.styro:first-of-type { border-top:0; padding-top:0; margin-top:0; }
.styro h3 { font-size:14px; letter-spacing:.14em; text-transform:uppercase;
  color:var(--dim); font-weight:600; margin:0 0 6px; }
.styro p { font-size:16px; line-height:1.65; color:#fff; margin:0; white-space:pre-wrap; }
/* A 9:16 video beside the intro copy. The column is pinned to a fixed width
   rather than a fraction of the row, because a vertical video given "1fr"
   grows to half the page and ends up 900px tall on a desktop. 288px wide is
   512px tall — change the one max-width below to resize it.
   Below 900px it stacks and goes FIRST, because on a phone the video is the
   thing worth leading with and the copy reads better after it. */
.svid { display:grid; gap:26px; margin-top:28px; }
.svidtext { max-width:66ch; }
.svidwrap { margin:0; }
.svidwrap video { display:block; width:100%; max-width:288px; aspect-ratio:9/16;
  background:#000; border:1px solid var(--line); border-radius:4px; }
.svidcap { font-size:14px; line-height:1.6; color:var(--dim); margin:10px 0 0; max-width:288px; }
@media (max-width:899px) {
  .svidwrap { order:-1; }
  .svidwrap video, .svidcap { margin-left:auto; margin-right:auto; }
  .svidcap { text-align:center; }
}
@media (min-width:900px) {
  .svid { grid-template-columns:minmax(0,1fr) 288px; gap:40px; align-items:start; }
}
.itkchk-col { border-top:1px solid var(--line); padding:12px 0; }
.itkchk-col:first-of-type { border-top:0; }
.itkchk-col b { display:block; font-size:16px; color:#fff; margin-bottom:5px; }
.itkchk-col .good { color:var(--cyan); font-size:15px; }
.itkchk-col .bad { color:var(--pink); font-size:15px; }
.itkpre { background:#000; border:1px solid var(--line); border-radius:3px;
  padding:12px 14px; margin:10px 0 0; font-family:ui-monospace,Menlo,Consolas,monospace;
  font-size:14px; line-height:1.55; color:var(--muted); white-space:pre-wrap;
  word-break:break-word; max-height:280px; overflow:auto; }
@media (min-width:700px) {
  .itkgrid { grid-template-columns:1fr 1fr; }
  .itkchecks { grid-template-columns:1fr 1fr; }
}
/* ---------------------------------------------------------------- MUSIC --- */
/* ---------------------------------------------------------------- DEMOS --- */
/* preload="none" on every player is deliberate: six audio files that all
   start downloading on page load would be most of a megabyte before anyone
   has pressed anything. */
.demos { display:grid; grid-template-columns:1fr; gap:14px; margin-top:26px; }
.demo { background:var(--surface); border:1px solid var(--line); border-radius:4px;
  padding:18px 18px 16px; }
.demohead { display:flex; justify-content:space-between; align-items:baseline;
  gap:12px; flex-wrap:wrap; margin-bottom:12px; }
.demohead b { font-size:17px; color:#fff; }
.demohead span { font-size:14px; color:var(--dim); }
.demo audio { width:100%; display:block; }
.demosoon { font-size:15px; color:var(--dim); margin:0; }
@media (min-width:768px) { .demos { grid-template-columns:1fr 1fr; } }
.mus { max-width:680px; margin:26px auto 0; }
.musbox { background:var(--surface); border:1px solid var(--line); border-radius:4px;
  padding:24px 22px; margin-bottom:14px; }
.musbox h2 { font-size:18px; color:#fff; margin:0 0 6px; }
.musbox .why { font-size:15px; line-height:1.6; color:var(--muted); margin:0 0 14px; }
.mus textarea { width:100%; box-sizing:border-box; background:#000;
  border:1px solid var(--line); border-radius:3px; color:#fff; font:inherit;
  font-size:17px; line-height:1.6; padding:13px 14px; min-height:170px;
  resize:vertical; }
.mus textarea:focus { outline:0; border-color:var(--cyan); }
/* Not sticky. It was, and on a short viewport it floated over the notes
   box underneath it — a save button that hides the field you are typing in
   is worse than one you have to scroll to. */
.musbar { background:var(--surface2); border:1px solid var(--line);
  border-radius:4px; padding:14px 16px; display:flex; gap:14px;
  align-items:center; flex-wrap:wrap; }
.musbar .btn { flex:0 0 auto; }
.mussaved { font-size:15px; color:var(--cyan); }
.musfail { font-size:15px; color:var(--pink); }
.agrsnap { white-space:pre-wrap; font-size:16px; line-height:1.65; color:var(--text);
  margin:0; word-break:break-word; }
.agrlist { margin:4px 0 0; padding:0 0 0 20px; }
.agrlist li { font-size:16px; line-height:1.6; color:#fff; margin:0 0 8px; }
.agrlist li:last-child { margin-bottom:0; }
.agrlinks { list-style:none; margin:14px 0 0; padding:0; }
.agrlinks li { margin:0 0 8px; }
.agrlinks a { color:var(--cyan); font-size:16px; }
.agrsign { background:var(--surface); border:1px solid var(--line);
  border-left:3px solid var(--cyan); border-radius:4px; padding:26px 22px; }
.agrsign label { display:block; font-size:14px; letter-spacing:.06em; color:var(--dim);
  text-transform:uppercase; margin:0 0 8px; }
.agrsign input[type=text] { width:100%; box-sizing:border-box; background:#000;
  border:1px solid var(--line); border-radius:3px; color:#fff; font:inherit;
  font-size:19px; padding:13px 14px; }
.agrsign input[type=text]:focus { outline:0; border-color:var(--cyan); }
.agrhint { font-size:14px; color:var(--dim); margin:8px 0 0; }
.agrconsent { display:flex; gap:12px; align-items:flex-start; margin-top:22px; }
.agrconsent input { flex:0 0 auto; width:22px; height:22px; margin:2px 0 0;
  accent-color:var(--cyan); }
.agrconsent span { font-size:15px; line-height:1.6; color:var(--muted); }
.agrerr { margin-top:16px; font-size:15px; color:var(--pink); }
.story { margin-top:48px; max-width:72ch; }
.story h2 { font-size:clamp(22px,2.8vw,32px); color:#fff; line-height:1.15; margin:40px 0 14px;
  letter-spacing:.2px; }
.story h2:first-child { margin-top:0; }
.story .body { margin:0 0 16px; }
.signoff { margin:34px 0 0; padding-top:20px; border-top:1px solid var(--line);
  color:var(--dim); font-size:15px; }
.valuegrid { display:grid; grid-template-columns:1fr; gap:18px; margin-top:28px; }
.value { background:var(--surface); border:1px solid var(--line); border-radius:3px; padding:22px 20px; }
.value b { display:block; font-size:17px; color:#fff; margin-bottom:6px; }
.value p { font-size:16px; }

@media (min-width:768px) {
  .grid2 { grid-template-columns:repeat(2,1fr); }
  .valuegrid { grid-template-columns:repeat(2,1fr); }
}
@media (min-width:900px) {
  .contactgrid { grid-template-columns:1fr 1fr; }
  .split { grid-template-columns:5fr 7fr; gap:36px; }
}
@media (min-width:1100px) {
  .valuegrid { grid-template-columns:repeat(3,1fr); }
}

/* ---------------------------------------------------------------- FAQ ----- */
.faq { display:grid; grid-template-columns:1fr; gap:0; margin-top:28px; }
.qa { border-top:1px solid var(--line); padding:22px 0; }
.qa:last-child { border-bottom:1px solid var(--line); }
.qa b { display:block; font-size:18px; color:#fff; margin-bottom:8px; }
.qa p { font-size:16px; max-width:70ch; }
@media (min-width:900px) {
  .faq { grid-template-columns:repeat(2,1fr); column-gap:40px; }
  .qa:nth-last-child(2):nth-child(odd) { border-bottom:1px solid var(--line); }
}

/* ---------------------------------------------------------------- LEGAL --- */
.legal { max-width:76ch; margin-top:28px; }
.legal .updated { font-size:14px; letter-spacing:.14em; text-transform:uppercase;
  color:var(--dim); margin-bottom:24px; }
.legal h2 { font-family:'Anton','Arial Narrow',Impact,sans-serif; font-weight:400;
  text-transform:uppercase; font-size:22px; color:#fff; margin:36px 0 12px;
  padding-top:24px; border-top:1px solid var(--line); line-height:1.1; }
.legal h2:first-of-type { border-top:0; padding-top:0; margin-top:28px; }
.legal p { font-size:16px; line-height:1.65; margin-bottom:14px; }
.legal .note { background:rgba(255,46,154,.07); border:1px solid #5B2044;
  border-radius:3px; padding:16px 18px; margin:24px 0; font-size:16px; }
`;

function esc(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (ch) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]
  ));
}

function money(n) {
  return '$' + Number(n || 0).toLocaleString('en-US');
}

function media(config, key, label, extraClass) {
  const src = (config.images || {})[key];
  const cls = extraClass ? ` ${extraClass}` : '';
  return src
    ? `<div class="frame${cls}"><img class="photo" src="${esc(src)}" alt="${esc(label)}" loading="lazy"></div>`
    : `<div class="ph${cls}">[ ${esc(label)} ]</div>`;
}

/* === PAGE COPY — defaults. Page code may override via the `content` attribute. */
/* === GENERATED AVAILABILITY — do not edit by hand. Run tools/build-defaults.mjs === */
const DEFAULT_AVAILABILITY = {
  "eyebrow": "Check your date",
  "h1": "Is your date still open?",
  "intro": "We only take one event a day, so the answer is always a straight yes or no. Tell us about your event and we will come back to you personally — not with an automated quote.",
  "note": "Sending this does not commit you to anything and does not take a payment. It tells us you are interested and puts your date on our radar while we talk.",
  "submit": "Send it over",
  "doneTitle": "Got it.",
  "doneBody": "We have your details and we will be in touch shortly. If your event is close, call or text and you will hear back faster."
};
/* === END GENERATED AVAILABILITY === */

/* === GENERATED CONTACT — do not edit by hand. Run tools/build-defaults.mjs === */
const DEFAULT_CONTACT = {
  "eyebrow": "Get in touch",
  "h1": "Talk to the people who show up.",
  "intro": "Call, text or email and you reach Daniel or Kathy directly. There is no office, no account manager, and no call centre.",
  "areaBody": "We cover Boise and the Treasure Valley. If your venue is a little further out, ask anyway — we travel for the right event.",
  "labels": {
    "phone": "Call or text",
    "email": "Email",
    "area": "Where we work",
    "book": "Fastest way to book"
  },
  "cta": "Check your date",
  "ctaBody": "The quickest route is to check whether your date is free. It takes a few seconds.",
  "mapQuery": "Boise, Idaho",
  "mapZoom": 9,
  "mapTitle": "Map of the Treasure Valley service area",
  "mapNote": "We are a mobile service — we come to your venue. The map shows the area we cover rather than a shopfront."
};
/* === END GENERATED CONTACT === */

/* === GENERATED ABOUT — do not edit by hand. Run tools/build-defaults.mjs === */
const DEFAULT_ABOUT = {
  "eyebrow": "More than music",
  "h1": "We met because we could dance.",
  "intro": [
    "We are Daniel and Kathy Wood, a husband-and-wife DJ team serving Boise and the Treasure Valley. DKDJS started with something that has been part of our lives for more than two decades: music, dancing and bringing people together.",
    "Long before DKDJS was a business, music and dancing were already a big part of who we were.",
    "After more than 22 years of marriage, they still are."
  ],
  "story": [
    {
      "h2": "Brooklyn, Springfield, and a dance floor in Colorado.",
      "paras": [
        "Daniel was born in Brooklyn, New York. Growing up in a military family meant moving, traveling and experiencing different places and cultures from an early age, including time in Germany and a good deal of the United States.",
        "Kathy was born in Springfield, Oregon. She lived in Oregon until she was seven, when her family moved to the Los Angeles area of California, where she grew up.",
        "Our paths eventually crossed in Colorado, and appropriately enough, we met on the dance floor."
      ]
    },
    {
      "h2": "Twenty-two years of West Coast Swing.",
      "paras": [
        "We met at Stampede in Aurora, Colorado, a country-western dance club. A mutual friend introduced us because we both knew how to West Coast Swing. That introduction turned into a partnership that has now lasted more than 22 years.",
        "Daniel went on to compete in the UCWDC Pro-Am division as a West Coast Swing dancer. Kathy took West Coast Swing lessons as well and became an accomplished social dancer in her own right.",
        "We never really stopped. West Coast Swing is still something we enjoy together, including at The Farm in Garden City, and line dancing is part of Kathy’s regular weekly routine."
      ]
    },
    {
      "h2": "From the dance floor to the sound system.",
      "paras": [
        "Our path toward becoming DJs happened naturally. Through line dancing we became friends with the people behind the Friday night line dancing at the Nampa Eagles in Nampa, Idaho.",
        "We started by simply wanting to help. Daniel began assisting with the sound and saw opportunities to make Friday nights better. We contributed speakers, an upgraded sound system and lighting, to give the dancers a more energetic room to work with.",
        "It worked. Friday nights became something we looked forward to, and helping build a room where people could dance, socialize and have a great time made us realize how much we enjoyed the entertainment side of an event.",
        "We still DJ that Friday night. It has been our residency for months now: same room, same night, the same crowd coming back for it. If you would like to see how we work before deciding anything, that is where to find us. Friday is free to get in."
      ]
    },
    {
      "h2": "The party that started DKDJS.",
      "paras": [
        "The real turning point came when we were invited to provide music for a birthday party.",
        "What started as simply playing music quickly became something bigger. We took requests, adjusted the music to the crowd and kept the party moving. Then the karaoke started, and before long the whole room had joined in.",
        "By the end of the night, people were asking whether we had a business card. We did not. But the question kept coming up.",
        "Nothing about that night had been forced or planned. We already understood music and dancing. We already had professional sound and lighting equipment. We enjoyed reading a room and taking requests. And we had fun doing it together. That night is what inspired DKDJS."
      ]
    },
    {
      "h2": "Why we do it this way.",
      "paras": [
        "We did not get into this because we wanted to stand behind a booth and play a predetermined playlist. We got into it because we genuinely enjoy music, dancing, people and the atmosphere you can build out of all three.",
        "Years of West Coast Swing and line dancing give you a particular view of what makes a dance floor work. Different crowds respond to different music, and a good night is not about the DJ showing off. It is about the people in the room having a great time.",
        "That is why requests are welcome, why we watch the crowd rather than the playlist, and why what we do has grown beyond playing music to include MC work, karaoke, line dancing, professional sound, lighting and our LED video DJ booth."
      ]
    },
    {
      "h2": "You get the two of us. Every time.",
      "paras": [
        "DKDJS is a husband-and-wife team. When you talk with us, you are talking with the same two people who will be there for your event. No wondering which DJ will be assigned to you, and no meeting one person and having a stranger turn up on the day.",
        "We work together, we dance together, and now we DJ together. Whether it is a wedding, a birthday, a company event, a private party or a karaoke night, the goal is the same: a fun, welcoming room, music people actually want to hear, and a night they remember."
      ]
    }
  ],
  "signoff": "Daniel & Kathy Wood · Music. Dancing. Karaoke. Entertainment. And a whole lot of fun.",
  "valuesEyebrow": "How we work",
  "valuesH2": "What you can count on.",
  "values": [
    {
      "title": "Two of us, always",
      "copy": "Every booking includes both of us. It is not an upgrade and it is not conditional on the package."
    },
    {
      "title": "One event a day",
      "copy": "We never double-book a date. Your event gets the whole day, including setup and teardown."
    },
    {
      "title": "Backup gear on site",
      "copy": "Spare microphones, cables and critical audio equipment travel to every single event."
    },
    {
      "title": "Straight pricing",
      "copy": "Every package is published on the site. No \"contact us for a quote\" and no surprise line items."
    },
    {
      "title": "We plan with you",
      "copy": "A planning call and a music questionnaire come with every package, so nothing is improvised."
    },
    {
      "title": "Dancers first",
      "copy": "Two decades of West Coast Swing and line dancing behind the booth. We read the floor, not a script."
    }
  ],
  "ctaH2": "Let us know what you are planning.",
  "ctaBody": "Tell us the date and we will tell you straight away whether we are free.",
  "cta": "Check your date"
};
/* === END GENERATED ABOUT === */

/**
 * The eighteen questions, in the order they are asked.
 *
 * The wording matters more than it looks. "What do you love about each
 * other" returns "she's my best friend" — true, and impossible to write a
 * lyric from. "What does the other one do that nobody else would notice"
 * returns "she hums when she's concentrating", which is already half a line.
 * So these are kept as they were written and should not be smoothed into
 * friendlier, vaguer versions.
 *
 * `kind` is only about how much room the answer needs on screen. Nothing
 * here is validated by shape — a date is a text box because "the summer we
 * both turned thirty" is a better answer than 06/14.
 */
const STORY_SECTIONS = [
  {
    key: 'basics',
    title: 'The basics',
    why: 'Quick ones first.',
    qs: [
      { k: 'names', n: 1, kind: 'input', label: 'Your two names, as you would want to hear them sung.' },
      { k: 'pronounce', n: 2, kind: 'input', label: 'How do you say them?',
        hint: 'Write it how it sounds &mdash; &ldquo;Kathy, KATH-ee.&rdquo;' },
      { k: 'metDate', n: 3, kind: 'input', label: 'The date.',
        hint: 'However you think of it. A year on its own is fine.' },
      { k: 'metPlace', n: 4, kind: 'input', label: 'Where.' }
    ]
  },
  {
    key: 'started',
    title: 'How it started',
    why: 'Tell these the way you would tell a friend, not the way you would write them down.',
    qs: [
      { k: 'howMet', n: 5, kind: 'text',
        label: 'Where were you when you met, and what was actually going on?',
        hint: 'Not &ldquo;at a party&rdquo; &mdash; what was the room, what were you doing, who spoke first, what did they say?' },
      { k: 'firstDate', n: 6, kind: 'text',
        label: 'Your first date. Where did you go, and what do you actually remember about it?' },
      { k: 'proposal', n: 7, kind: 'text',
        label: 'The proposal &mdash; or the moment you knew.',
        hint: 'Where, what time of day, and did it go to plan?' },
      { k: 'together', n: 8, kind: 'input', label: 'How long have you been together?' }
    ]
  },
  {
    key: 'small',
    title: 'The small stuff',
    why: 'This is the section that makes it yours. Everything above could be any couple. Nothing below could.',
    qs: [
      { k: 'places', n: 9, kind: 'text', label: 'Name three places that belong to the two of you.',
        hint: 'A road, a bar, a lake, a booth in a particular diner &mdash; anywhere you would both recognise from a single word.' },
      { k: 'phrase', n: 10, kind: 'text', label: 'Is there something one of you always says?',
        hint: 'A phrase, a joke, a nickname, a thing you say every single time.' },
      { k: 'noticed', n: 11, kind: 'text',
        label: 'What does the other one do that nobody else would notice?',
        hint: 'If you only answer one question properly, make it this one. It does more work than any other question here.' },
      { k: 'ridiculous', n: 12, kind: 'text',
        label: 'What is the most ridiculous thing that has happened to the two of you?' },
      { k: 'creatures', n: 13, kind: 'text',
        label: 'Anything with four legs or four wheels that belongs in this song?',
        hint: 'Dogs, horses, a truck that should not still be running.' }
    ]
  },
  {
    key: 'sound',
    title: 'The sound',
    why: 'You get two versions of the same song, so you get two answers to the first one.',
    qs: [
      { k: 'genres', n: 14, kind: 'input', label: 'Two genres. One to walk in to, one to dance to.',
        hint: 'Country, hip-hop, reggae, swing, pop rock, R&amp;B, acoustic &mdash; or name a song you love and we will work from that.' },
      { k: 'voice', n: 15, kind: 'input', label: 'Who sings it? A man, a woman, or both.' },
      { k: 'feel', n: 16, kind: 'input', label: 'How should it feel?',
        hint: 'Romantic, funny, big, quiet &mdash; or some of each.' },
      { k: 'moment', n: 17, kind: 'input', label: 'Where in the night does it play?',
        hint: 'Entrance, first dance, last dance, or somewhere else.' }
    ]
  },
  {
    key: 'bounds',
    title: 'Boundaries',
    why: 'The one question we will not work around.',
    qs: [
      { k: 'avoid', n: 18, kind: 'text', label: 'Anything we should not mention?',
        hint: 'A name, a chapter, somebody who has passed. Tell us and it will not appear anywhere in the song.' }
    ]
  }
];

/** Mirrors REQUIRED and STORY_KEYS in backend/songstory.web.js. */
const STORY_NEEDED = {
  names: 'your two names',
  genres: 'the two genres',
  story: 'at least one thing that happened &mdash; any question from 5 to 13'
};

const DEFAULT_PAGE_CONTENT = {
  availability: DEFAULT_AVAILABILITY,
  contact: DEFAULT_CONTACT,
  about: DEFAULT_ABOUT
};

/* === GENERATED DEFAULTS — do not edit by hand. Run tools/build-page-defaults.mjs === */
const DEFAULT_PRICING = {
  "tiers": [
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
  "extras": [
    {
      "name": "Private Party",
      "detail": "3 hours",
      "price": "$595",
      "custom": false
    },
    {
      "name": "Karaoke Night",
      "detail": "3 hours",
      "price": "$450",
      "custom": false
    },
    {
      "name": "Corporate / Holiday Event",
      "detail": "4 hours",
      "price": "$895",
      "custom": false
    },
    {
      "name": "Ceremony Audio Only",
      "detail": "2 hours",
      "price": "$395",
      "custom": false
    },
    {
      "name": "Restaurant / Venue Residency",
      "detail": "",
      "price": "Custom recurring pricing",
      "custom": true
    }
  ],
  "addons": [
    {
      "name": "Extra hour (each)",
      "price": "$175",
      "note": ""
    },
    {
      "name": "Karaoke hour",
      "price": "$150",
      "note": "Included in The Whole Night and above"
    },
    {
      "name": "Enhanced uplighting",
      "price": "$295",
      "note": "Included in The Whole Night and above"
    },
    {
      "name": "Custom monogram projection",
      "price": "$195",
      "note": ""
    },
    {
      "name": "Ceremony audio + officiant microphone",
      "price": "$395",
      "note": "Included in The Full Day and above"
    },
    {
      "name": "Curved LED Video Booth",
      "price": "$349",
      "note": "Included in The Whole Night and above"
    },
    {
      "name": "Custom Animated Visual Package",
      "price": "$250",
      "note": "Included in The Whole Night and above"
    },
    {
      "name": "Full Booth + Custom Visual Experience",
      "price": "$599",
      "note": ""
    },
    {
      "name": "Corporate / Branded Visual Package",
      "price": "Starting at $595",
      "note": ""
    },
    {
      "name": "Restaurant promotional content updates",
      "price": "Starting at $150/month",
      "note": ""
    },
    {
      "name": "One Love Story, Two Sounds",
      "price": "$199",
      "note": ""
    }
  ],
  "terms": [
    {
      "title": "$200 holds any date",
      "copy": "A retainer takes your date off the calendar. It comes off your total — it isn't a fee."
    },
    {
      "title": "Balance due 14 days out",
      "copy": "Pay online, or split it across two payments. Your call."
    },
    {
      "title": "Setup time is on us",
      "copy": "Load-in, sound check and teardown are never counted in your hours."
    }
  ],
  "booth": {
    "h2": "Make the booth part of your night.",
    "body": "Names, monograms, photos, event colors, logos, drink specials, themed animations — the curved LED video booth displays custom content through your whole event. It’s included in The Whole Night, and can be added to any other package for $349."
  },
  "draft": false
};
/* === END GENERATED DEFAULTS === */

/**
 * Which page to render, when the `page` attribute has not been set.
 *
 * The attribute is set in two places — the editor's Set Attributes panel and the
 * page code — and if BOTH are missed the element used to silently fall back to
 * the packages page, putting a pricing table on /contact. Reading the URL is a
 * third safety net: the one thing that is always right.
 */
function pageFromPath() {
  const path = (typeof location !== 'undefined' ? location.pathname : '').toLowerCase();
  if (path.indexOf('check-availability') !== -1) return 'availability';
  if (path.indexOf('music') !== -1) return 'music';
  if (path.indexOf('intake') !== -1) return 'intake';
  if (path.indexOf('agreement') !== -1) return 'agreement';
  if (path.indexOf('balance') !== -1) return 'balance';
  if (path.indexOf('/pay') !== -1) return 'pay';
  if (path.indexOf('contact') !== -1) return 'contact';
  if (path.indexOf('about') !== -1) return 'about';
  if (path.indexOf('packages') !== -1) return 'packages';
  /* Order matters: /song-story and /wedding-songs both contain a word that
     an earlier, looser check would have claimed. */
  if (path.indexOf('song-story') !== -1) return 'songstory';
  if (path.indexOf('wedding-song') !== -1) return 'songs';
  if (path.indexOf('wedding') !== -1) return 'weddings';
  if (path.indexOf('song') !== -1) return 'songs';
  if (path.indexOf('venue') !== -1) return 'residency';
  if (path.indexOf('karaoke') !== -1) return 'karaoke';
  if (path.indexOf('event') !== -1) return 'events';
  if (path.indexOf('privacy') !== -1 || path.indexOf('terms') !== -1
      || path.indexOf('refund') !== -1) return 'legal';
  return null;
}

/* === GENERATED LEGAL DEFAULTS — do not edit by hand. Run tools/build-legal-defaults.mjs === */
const DEFAULT_LEGAL = {
  "privacy": {
    "slug": "privacy",
    "title": "Privacy Policy",
    "updated": "November 15, 2026",
    "intro": "DKDJS LLC (\"we\", \"us\") runs dkdjs.com. This policy explains what we collect, why, and what you can do about it. It is written to describe what this site actually does rather than to cover every eventuality.",
    "sections": [
      {
        "h": "Who we are",
        "body": [
          "DKDJS LLC, a DJ and event entertainment service operating in Boise and the Treasure Valley, Idaho.",
          "Email: contact@dkdjs.com",
          "Phone: (208) 972-1308",
          "Mailing address: 715 N Synergy Way, Eagle, ID 83616"
        ]
      },
      {
        "h": "What you give us",
        "body": [
          "When you check a date or send an enquiry, we collect what you type into the form: your name, email address and phone number; your event date, type, and start and end times; the venue name and city; an estimated guest count; the package and any add-ons you were looking at; and any notes you add.",
          "Only your email address and event date are required. Everything else helps us quote accurately and can be left blank."
        ]
      },
      {
        "h": "What is collected automatically",
        "body": [
          "This site is hosted on Wix. Wix collects standard technical information from visitors — IP address, browser and device type, pages visited, referring site and timestamps — and sets cookies to keep the site working and measure traffic. Wix describes its own practices at wix.com/about/privacy.",
          "Our pages load two typefaces from Google Fonts, and our contact page embeds a Google map. Both tell Google your IP address and basic browser information. We receive nothing from either."
        ]
      },
      {
        "h": "Payments",
        "body": [
          "We never see or store your card details. Payments are processed by our payment provider, which handles card data under its own privacy and security standards."
        ]
      },
      {
        "h": "How we use it",
        "body": [
          "To tell you whether your date is available; to hold a date and prepare a quote; to plan and run your event and contact you about it; to answer your questions; to keep the business records we are required to keep; and to understand how the site is used so we can improve it.",
          "We do not sell your personal information. We do not share it with advertisers, and we do not use it to build profiles for marketing to anyone other than you.",
          "We will only send you marketing email if you ask us to, and every such email will have an unsubscribe link."
        ]
      },
      {
        "h": "Who else sees it",
        "body": [
          "Wix — site hosting and our booking database.",
          "Our payment provider — your name, contact details and the amount, in order to take payment.",
          "We may disclose information where the law requires it, or to protect our rights or someone’s safety.",
          "If the business is ever sold or merged, customer records may transfer as part of it. We would tell you before that happened."
        ]
      },
      {
        "h": "Photos and video at events",
        "body": [
          "We photograph and record some of the events we work, and may use that material in our portfolio, on this website and on social media.",
          "You can opt out. Tell us in writing before your event — email is fine — and we will not photograph or record it for our own use. There is no cost and it does not affect anything else about your booking.",
          "If a guest at an event asks us not to photograph them, we will respect that on the day."
        ]
      },
      {
        "h": "How long we keep it",
        "body": [
          "Enquiries that do not become bookings: about 24 months, then deleted.",
          "Date holds that expire: marked expired automatically; the underlying enquiry follows the rule above.",
          "Completed bookings: about 7 years, because tax and accounting records generally need to be kept.",
          "Account holders: until you ask us to close the account."
        ]
      },
      {
        "h": "Your choices",
        "body": [
          "You can ask us to tell you what we hold about you, correct anything wrong, delete it where we are not required to keep it, stop sending you marketing, or give you a copy of what you gave us.",
          "Email contact@dkdjs.com and we will respond within 30 days. We may need to verify who you are first.",
          "Depending on where you live you may have additional rights under your state’s law. Contact us and we will tell you how we handle your request."
        ]
      },
      {
        "h": "Children",
        "body": [
          "Our services are sold to adults and this site is not directed at children. We do not knowingly collect personal information from anyone under 13. If you believe a child has given us information, email us and we will delete it."
        ]
      },
      {
        "h": "Security",
        "body": [
          "We use Wix’s hosting and security infrastructure. Our booking records are stored in collections that are not publicly readable — the website asks our server whether a date is free, and a visitor only ever learns \"open\" or \"taken\", never whose event is on a given day.",
          "No system is perfectly secure and we cannot guarantee absolute security."
        ]
      },
      {
        "h": "Changes",
        "body": [
          "If we change this policy we will update the date at the top. Material changes will be announced on this page."
        ]
      }
    ]
  },
  "terms": {
    "slug": "terms",
    "title": "Terms & Conditions",
    "updated": "November 15, 2026",
    "intro": "These terms apply to bookings with DKDJS LLC. Booking an event with us means agreeing to them. If anything here does not suit your event, tell us before you book — most of it is negotiable if we agree it in writing first.",
    "sections": [
      {
        "h": "Booking and confirmation",
        "body": [
          "A date is only held once we have received the $200 retainer and confirmed the booking in writing. Until then the date remains available to others, however far the conversation has gone.",
          "We accept one event per calendar day. This is not a scheduling preference — both of us attend every event, which is what the service is."
        ]
      },
      {
        "h": "Payment",
        "body": [
          "The retainer is $200 and comes off your total. It is not an additional fee.",
          "The balance is due 14 days before your event.",
          "Payments are processed by our payment provider.",
          "If the balance is not paid by the due date we will contact you. We reserve the right to treat a booking as cancelled if the balance remains unpaid at the time of the event."
        ]
      },
      {
        "h": "What we provide",
        "body": [
          "The package you booked, as described on this website at the time of booking, including both DJs, the equipment for the package, setup and teardown, a planning consultation and a music questionnaire.",
          "Spare microphones, cables and critical audio equipment travel to every event.",
          "We will use the equipment appropriate to your venue and guest count. Where a specific configuration matters to you, agree it with us in writing before the event."
        ]
      },
      {
        "h": "What we need from you",
        "body": [
          "Access to the venue with enough time to set up and sound-check before guests arrive.",
          "Access to adequate mains power at the performance location.",
          "A safe, dry, level area to set up, and shelter if the event is outdoors.",
          "Accurate timings, and reasonable notice of changes. We will do our best to accommodate late changes but cannot guarantee them."
        ]
      },
      {
        "h": "Timings and overtime",
        "body": [
          "Your package covers a set number of hours, starting at the agreed time. If the event starts late for reasons outside our control, the finish time does not automatically move.",
          "Additional hours can usually be added on the night if the venue permits, charged at our published extra-hour rate and payable afterwards."
        ]
      },
      {
        "h": "Travel",
        "body": [
          "We serve Boise, Eagle, Meridian, Nampa, Caldwell, Kuna, Star, Garden City and the surrounding Treasure Valley.",
          "Travel to venues within that area is included in your package price.",
          "For venues outside it we are usually still happy to come, and will quote any travel cost before you book. You will never be charged for travel you did not agree to in advance."
        ]
      },
      {
        "h": "Music and requests",
        "body": [
          "You can give us a must-play list and a do-not-play list, and we will hold to both.",
          "We take guest requests at our discretion, filtered through your lists. If you would rather we took no requests at all, tell us.",
          "We cannot guarantee that any specific recording is available to us."
        ]
      },
      {
        "h": "Photos and video",
        "body": [
          "We may photograph or record your event for our portfolio, website and social media. You can opt out in writing before the event at no cost. See our Privacy Policy."
        ]
      },
      {
        "h": "Conduct and safety",
        "body": [
          "We may stop performing, without refund, if we reasonably believe there is a threat to the safety of guests, our team or our equipment, or if we are asked to do something unlawful.",
          "You are responsible for damage to our equipment caused by you or your guests."
        ]
      },
      {
        "h": "Things outside anyone’s control",
        "body": [
          "If we cannot perform because of something genuinely beyond our control — severe weather, serious illness, accident, venue closure, power failure — we will tell you as soon as we can and will make reasonable efforts to arrange a replacement DJ of comparable standard.",
          "If no replacement can be arranged, our liability is limited to refunding what you have paid us. See the Refund Policy."
        ]
      },
      {
        "h": "Limitation of liability",
        "body": [
          "Our total liability in connection with a booking is limited to the amount you have paid us for that booking.",
          "We are not liable for indirect or consequential losses."
        ]
      },
      {
        "h": "Governing law",
        "body": [
          "These terms are governed by the laws of the State of Idaho."
        ]
      },
      {
        "h": "Changes to these terms",
        "body": [
          "The terms that apply to your booking are the ones published when you booked. We may update these terms for future bookings at any time."
        ]
      }
    ]
  },
  "refund": {
    "slug": "refund-policy",
    "title": "Cancellation & Refund Policy",
    "updated": "November 15, 2026",
    "intro": "We would rather be straight with you about this before you book than have it come as a surprise later. Here is exactly what happens if a booking is cancelled.",
    "sections": [
      {
        "h": "The retainer is non-refundable",
        "body": [
          "The $200 retainer reserves your date and is non-refundable.",
          "The reason is simple: once we hold your date we turn down every other enquiry for it. We only take one event a day. By the time a cancellation comes through, the work we could have taken instead is usually gone.",
          "The retainer comes off your total. It is not an extra charge."
        ]
      },
      {
        "h": "If you cancel",
        "body": [
          "More than 14 days before the event: you lose the retainer. Nothing further is owed, and anything you have paid beyond the retainer is refunded.",
          "Within 14 days of the event: the balance is due and payable, because at that point the date cannot realistically be refilled.",
          "Cancellations must be sent in writing to contact@dkdjs.com. The date we receive it is the date that counts."
        ]
      },
      {
        "h": "If you move the date",
        "body": [
          "If we are free on your new date and you tell us more than 14 days before the original one, we will move your booking and your retainer with it, at no charge.",
          "If we are already booked on your new date, the cancellation terms above apply.",
          "A date can be moved once without charge. Beyond that, talk to us."
        ]
      },
      {
        "h": "If we cancel",
        "body": [
          "If we cannot perform for any reason, we will tell you immediately and make reasonable efforts to arrange a replacement DJ of comparable standard at no extra cost to you.",
          "If no suitable replacement can be arranged, you receive a full refund of everything you have paid us, including the retainer.",
          "This is the one circumstance in which the retainer is refunded."
        ]
      },
      {
        "h": "If something goes wrong on the night",
        "body": [
          "If equipment fails, we carry spares and will keep your event running. Backup gear travels to every event for exactly this reason.",
          "If you believe we did not deliver what you booked, tell us within 7 days of the event and we will discuss it properly. We would rather sort out a genuine problem than argue about it."
        ]
      },
      {
        "h": "How refunds are paid",
        "body": [
          "Refunds go back to the original payment method, and are processed within 10 business days of being agreed.",
          "Refunds are issued by DKDJS LLC through the same payment provider that took the original payment."
        ]
      }
    ]
  }
};
/* === END GENERATED LEGAL DEFAULTS === */

class DkdjsPage extends HTMLElement {
  static get observedAttributes() { return ['page', 'pricing', 'config', 'content', 'availability', 'submission', 'payment', 'agreement', 'intake', 'music', 'balance', 'story']; }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._page = null;
    this._pricing = DEFAULT_PRICING;
    this._config = { images: {} };
    this._content = DEFAULT_PAGE_CONTENT;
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

    // Identical to dkdjs-home.js: Wix sizes the container with 100vw, which
    // includes the scrollbar, so content centres slightly off. Measure the real
    // overhang and pad it away. Re-run on resize.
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

  /** Trim any overhang past the right edge of the visible viewport. */
  fitToViewport() {
    const visible = document.documentElement.clientWidth;
    if (!visible) return;
    this.style.paddingRight = '0px';
    const rect = this.getBoundingClientRect();
    const overhang = Math.round((rect.left + rect.width) - visible);
    this.style.paddingRight = (overhang > 0 && overhang <= 60) ? overhang + 'px' : '0px';
  }

  attributeChangedCallback(name, _old, value) {
    if (value == null) return;
    if (name === 'page') { this._page = value; this.render(); return; }
    try {
      const parsed = JSON.parse(value);
      if (name === 'pricing') this._pricing = parsed;
      if (name === 'config') this._config = Object.assign({ images: {} }, parsed);
      if (name === 'content') this._content = parsed;
      // These paint in place — repainting the whole page would wipe what the
      // visitor has typed into the form.
      if (name === 'availability') { this.paintDate(parsed); return; }
      if (name === 'submission')   { this.paintSubmission(parsed); return; }
      if (name === 'payment')      { this._payment = parsed; this.render(); return; }
      // Repaints in place: a full render would wipe the typed signature.
      if (name === 'agreement')    { this.paintAgreement(parsed); return; }
      if (name === 'intake')       { this.paintIntake(parsed); return; }
      if (name === 'music')        { this.paintMusic(parsed); return; }
      if (name === 'story')        { this.paintStory(parsed); return; }
      if (name === 'balance')      { this._balance = parsed; this.render(); return; }
      this.render();
    } catch (err) { /* half-written attribute; the next one wins */ }
  }

  go(url) {
    this.dispatchEvent(new CustomEvent('navigate', { detail: { url }, bubbles: true, composed: true }));
  }

  render() {
    const pages = {
      packages: () => this.packages(),
      availability: () => this.availability(),
      contact: () => this.contact(),
      about: () => this.about(),
      weddings: () => this.service(),
      events: () => this.service(),
      karaoke: () => this.service(),
      residency: () => this.service(),
      songs: () => this.service(),
      legal: () => this.legal(),
      pay: () => this.pay(),
      balance: () => this.balance(),
      agreement: () => this.agreement(),
      intake: () => this.intake(),
      music: () => this.music(),
      songstory: () => this.songStory()
    };
    const wanted = this._page || pageFromPath() || 'packages';
    const build = pages[wanted] || pages.packages;
    this._resolvedPage = wanted;
    this.shadowRoot.innerHTML = `<style>${STYLES}</style>${build()}`;
    this.shadowRoot.querySelectorAll('[data-go]').forEach((el) => {
      el.addEventListener('click', () => this.go(el.getAttribute('data-go')));
    });
    if (wanted === 'availability') this.wireForm();
    if (wanted === 'pay') this.wirePay();
    if (wanted === 'balance') this.wireBalance();
    if (wanted === 'agreement') this.wireAgreement();
    if (wanted === 'intake') this.wireIntake();
    if (wanted === 'music') this.wireMusic();
    if (wanted === 'songstory') this.wireStory();
  }



  /* ------------------------------------------------- AVAILABILITY FORM --- */

  /**
   * The element never talks to the backend itself. It validates, then emits:
   *   checkdate    { date }    — page code replies by setting the `availability` attribute
   *   requesthold  { details } — page code calls requestHold() and sets `submission`
   * Same contract as dkdjs-home.js, so the backend stays server-side.
   */
  wireForm() {
    const root = this.shadowRoot;
    const form = root.getElementById('holdForm');
    if (!form) return;

    const dateInput = root.getElementById('fDate');
    // Never let anyone pick yesterday.
    dateInput.min = new Date().toLocaleDateString('en-CA');

    dateInput.addEventListener('change', () => {
      this.paintDate(null);
      const v = dateInput.value;
      if (v) this.emit('checkdate', { date: v });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (this._sending) return;

      const invalid = this.validate();
      if (invalid) {
        invalid.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const input = invalid.querySelector('input, select, textarea');
        if (input) input.focus();
        return;
      }

      this.setSending(true);
      this.emit('requesthold', { details: this.collect() });
    });
  }

  emit(type, detail) {
    this.dispatchEvent(new CustomEvent(type, { detail, bubbles: true, composed: true }));
  }

  /** Returns the first invalid .field, or null when everything required is present. */
  validate() {
    const root = this.shadowRoot;
    let first = null;
    const check = (id, ok) => {
      const field = root.getElementById(id).closest('.field');
      field.classList.toggle('invalid', !ok);
      if (!ok && !first) first = field;
    };
    const email = root.getElementById('fEmail').value.trim();
    check('fDate', Boolean(root.getElementById('fDate').value));
    check('fName', root.getElementById('fName').value.trim().length > 0);
    // Deliberately loose: a real address check is the server's job, and an
    // over-strict pattern rejects valid addresses and loses the enquiry.
    check('fEmail', email.includes('@') && email.indexOf('@') > 0 && email.lastIndexOf('.') > email.indexOf('@'));
    return first;
  }

  collect() {
    const root = this.shadowRoot;
    const val = (id) => {
      const el = root.getElementById(id);
      return el ? String(el.value || '').trim() : '';
    };
    const guests = parseInt(val('fGuests'), 10);
    return {
      eventDate: val('fDate'),
      name: val('fName'),
      email: val('fEmail').toLowerCase(),
      phone: val('fPhone'),
      eventType: val('fType'),
      venue: val('fVenue'),
      city: val('fCity'),
      guestCount: Number.isFinite(guests) ? guests : null,
      packageId: val('fPkg'),
      notes: val('fNotes'),
      source: 'check-availability'
    };
  }

  setSending(on) {
    const root = this.shadowRoot;
    this._sending = on;
    const btn = root.getElementById('holdSubmit');
    const state = root.getElementById('formState');
    if (btn) btn.disabled = on;
    if (state) {
      state.className = 'formstate';
      state.textContent = on ? 'Sending…' : '';
    }
  }

  /** Page code sets the `availability` attribute; this paints the answer. */
  paintDate(result) {
    const box = this.shadowRoot.getElementById('dateResult');
    if (!box) return;
    if (!result || !result.status) { box.className = 'result'; box.innerHTML = ''; return; }

    const copy = {
      open:    ['That date is open.', 'Nobody else has it held. Fill this in and we will keep it for you.', 'open'],
      taken:   ['That date is already booked.', 'We only take one event a day so nobody gets half of us. Send the form anyway and we will suggest what is close.', 'taken'],
      past:    ['That date has already passed.', 'Pick a date in the future and we will check it.', 'neutral'],
      invalid: ['That does not look like a date.', 'Pick a day from the calendar.', 'neutral'],
      error:   ['We could not check that just now.', 'Send the form anyway, or call us and we will check by hand.', 'neutral']
    };
    const row = copy[result.status] || copy.error;
    box.className = 'result show ' + row[2];
    box.innerHTML = `<strong>${esc(row[0])}</strong>${esc(row[1])}`;
  }

  /** Page code sets `submission` to {ok:true} or {ok:false, reason}. */
  paintSubmission(result) {
    const root = this.shadowRoot;
    const form = root.getElementById('holdForm');
    const done = root.getElementById('holdDone');
    this.setSending(false);
    if (!form || !done) return;

    if (result && result.ok) {
      form.hidden = true;
      done.hidden = false;
      done.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    const state = root.getElementById('formState');
    if (state) {
      state.className = 'formstate bad';
      const reasons = {
        'invalid-date': 'That date did not look right — check it and try again.',
        'invalid-email': 'That email address did not look right.',
        taken: 'That date was taken while you were filling this in. Change the date and resend.',
        error: 'Something went wrong on our end. Call or text us and we will sort it out.'
      };
      state.textContent = reasons[(result && result.reason)] || reasons.error;
    }
  }



  /* ================================================================== LEGAL = */

  /** Privacy, Terms and the refund policy. Long-form, one column, readable. */
  legal() {
    const path = (typeof location !== 'undefined' ? location.pathname : '').toLowerCase();
    const which = path.indexOf('refund') !== -1 ? 'refund'
                : path.indexOf('terms') !== -1 ? 'terms'
                : 'privacy';
    // Page code wins; the baked copy is the fallback so these pages are never blank.
    const d = (this._content && this._content.legal) || DEFAULT_LEGAL[which] || null;
    if (!d) return '';
    return `
      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(d.eyebrow || 'Legal')}</div>
          <h1 class="disp sec">${esc(d.title)}</h1>
          <div class="legal">
            <div class="updated">Last updated ${esc(d.updated)}</div>
            ${d.intro ? `<p class="lead">${esc(d.intro)}</p>` : ''}
            ${(d.sections || []).map((sec) => `
              <h2>${esc(sec.h)}</h2>
              ${(sec.body || []).map((t) => `<p>${esc(t)}</p>`).join('')}
            `).join('')}
          </div>
          <div class="hero-actions" style="margin-top:36px">
            <button class="btn btn-ghost" type="button" data-go="/contact">Questions? Get in touch</button>
          </div>
        </div>
      </section>`;
  }

  /* =============================================================== SERVICE == */

  /**
   * Weddings, Events and Karaoke share one layout and differ only in copy and
   * which packages apply. Copy arrives in the `content` attribute from
   * public/content.js SERVICES, which is the same source the page code uses to
   * build seoMarkup.
   */
  service() {
    const c = (this._content && this._content.service) || null;
    if (!c) {
      // The page code has not handed over copy yet. Render nothing rather than
      // a half page — the attribute lands a moment later and repaints.
      return '';
    }
    const cfg = this._config || {};
    const tiers = (this._pricing && this._pricing.tiers) || [];
    const addons = (this._pricing && this._pricing.addons) || [];
    const also = (this._pricing && this._pricing.also) || [];

    const introHtml = (c.intro || [])
      .map((t) => `<p class="body" style="margin-bottom:16px">${esc(t)}</p>`)
      .join('');

    return `
      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.eyebrow)}</div>
          <h1 class="disp sec">${esc(c.h1)}</h1>
          <p class="lead" style="margin-top:16px;max-width:62ch">${esc(c.lead)}</p>
          ${cfg.images && cfg.images.hero
            ? `<div style="margin-top:32px">${media(cfg, 'hero', esc(c.h1), 'wide')}</div>` : ''}
          ${c.video && c.video.src ? `
            <div class="svid">
              <div class="svidtext">${introHtml}</div>
              <figure class="svidwrap">
                <video controls playsinline preload="none"${c.video.poster
                  ? ` poster="${esc(c.video.poster)}"` : ''} src="${esc(c.video.src)}"></video>
                ${c.video.caption ? `<figcaption class="svidcap">${esc(c.video.caption)}</figcaption>` : ''}
              </figure>
            </div>`
          : `<div style="margin-top:28px;max-width:66ch">${introHtml}</div>`}
        </div>
      </section>

      <section class="band">
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.stepsEyebrow)}</div>
          <h2 class="disp sec">${esc(c.stepsH2)}</h2>
          <div class="valuegrid">
            ${(c.steps || []).map((st) => `
              <div class="value"><b>${esc(st.title)}</b><p>${esc(st.copy)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      ${tiers.length ? `
      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>Straight pricing</div>
          <h2 class="disp sec">What it costs.</h2>
          <div class="tiers">
            ${tiers.map((t) => `
              <div class="tier${t.featured ? ' featured' : ''}">
                ${t.badge ? `<div class="badge">${esc(t.badge)}</div>` : ''}
                <div class="name">${esc(t.name)}</div>
                <div class="amount"><b>${money(t.price)}</b>${t.hours ? `<span>/ ${esc(t.hours)} hours</span>` : ''}</div>
                <ul>${(t.includes || []).map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
                <button class="btn ${t.featured ? 'btn-primary' : 'btn-ghost'}" type="button"
                  data-go="/check-availability?package=${esc(t.id)}">Check my date</button>
              </div>`).join('')}
          </div>
          ${also.length ? `
          <p class="small" style="margin-top:20px">Also available: ${also.map((a) =>
            `${esc(a.name)} — ${esc(a.price)}${a.hours ? ` for ${esc(a.hours)} hours` : ''}`).join(' · ')}.</p>` : ''}
          ${addons.length ? `
          <p class="small" style="margin-top:8px">Add-ons: ${addons.map((a) => esc(a.name)).join(' · ')}.</p>` : ''}
          <div class="hero-actions" style="margin-top:20px">
            <button class="btn btn-ghost" type="button" data-go="/packages">See every package and add-on</button>
          </div>
        </div>
      </section>` : ''}

      ${(c.demos || []).length ? `
      <section>
        <div class="wrap">
          <div class="eyebrow pink"><i></i>${esc(c.demosEyebrow || 'Hear it')}</div>
          <h2 class="disp sec">${esc(c.demosH2 || 'Same couple. Same words.')}</h2>
          ${c.demosLead ? `<p class="lead" style="margin-top:14px;max-width:62ch">${esc(c.demosLead)}</p>` : ''}
          <div class="demos">
            ${c.demos.map((d) => `
              <div class="demo">
                <div class="demohead">
                  <b>${esc(d.genre)}</b>
                  ${d.moment ? `<span>${esc(d.moment)}</span>` : ''}
                </div>
                ${d.src
                  ? `<audio controls preload="none" src="${esc(d.src)}"></audio>`
                  : '<p class="demosoon">Coming shortly</p>'}
              </div>`).join('')}
          </div>
          ${c.demosNote ? `<p class="small" style="margin-top:18px;max-width:62ch">${esc(c.demosNote)}</p>` : ''}
        </div>
      </section>` : ''}

      <section class="band">
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.faqEyebrow)}</div>
          <h2 class="disp sec">${esc(c.faqH2)}</h2>
          <div class="faq">
            ${(c.faq || []).map((f) => `
              <div class="qa">
                <b>${esc(f.q)}</b>
                <p>${esc(f.a)}</p>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <section>
        <div class="wrap" style="text-align:center">
          <h2 class="disp sec">${esc(c.ctaH2)}</h2>
          <p class="lead" style="margin:16px auto 24px;max-width:52ch">${esc(c.ctaBody)}</p>
          <button class="btn btn-primary" type="button"
            data-go="${esc(c.ctaHref || '/check-availability')}">${esc(c.ctaLabel || 'Check your date')}</button>
          ${c.ctaAltLabel && c.ctaAltHref ? `
            <p style="margin:18px 0 0">
              <button class="btn btn-ghost" type="button"
                data-go="${esc(c.ctaAltHref)}">${esc(c.ctaAltLabel)}</button>
            </p>` : ''}
        </div>
      </section>`;
  }

  /* =================================================== CHECK AVAILABILITY == */

  availability() {
    const c = (this._content && this._content.availability) || DEFAULT_PAGE_CONTENT.availability;
    const cfg = this._config || {};
    const types = [
      ['', 'Select one'], ['wedding', 'Wedding'], ['birthday', 'Birthday'],
      ['anniversary', 'Anniversary'], ['graduation', 'Graduation'],
      ['corporate', 'Corporate / holiday party'], ['karaoke', 'Karaoke night'],
      ['private', 'Private party'], ['other', 'Something else']
    ];
    const pkgs = (this._pricing && this._pricing.tiers) || [];

    return `
      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.eyebrow)}</div>
          <h1 class="disp sec">${esc(c.h1)}</h1>
          <p class="lead" style="margin-top:16px;max-width:62ch">${esc(c.intro)}</p>

          <form class="form" id="holdForm" novalidate>
            <div class="field">
              <label for="fDate">Event date</label>
              <input type="date" id="fDate" name="eventDate" required>
              <div class="err">Pick the date of your event.</div>
            </div>

            <div class="result" id="dateResult"></div>

            <div class="grid2">
              <div class="field">
                <label for="fName">Your name</label>
                <input type="text" id="fName" name="name" autocomplete="name">
                <div class="err">Tell us who you are.</div>
              </div>
              <div class="field">
                <label for="fEmail">Email</label>
                <input type="email" id="fEmail" name="email" autocomplete="email" required>
                <div class="err">We need an email to reply to.</div>
              </div>
              <div class="field">
                <label for="fPhone">Phone <span class="opt">optional</span></label>
                <input type="tel" id="fPhone" name="phone" autocomplete="tel">
              </div>
              <div class="field">
                <label for="fType">Event type</label>
                <select id="fType" name="eventType">
                  ${types.map((t) => `<option value="${esc(t[0])}">${esc(t[1])}</option>`).join('')}
                </select>
              </div>
              <div class="field">
                <label for="fVenue">Venue <span class="opt">if you know it</span></label>
                <input type="text" id="fVenue" name="venue">
              </div>
              <div class="field">
                <label for="fCity">City</label>
                <input type="text" id="fCity" name="city" list="cityOptions">
                <datalist id="cityOptions">
                  ${(cfg.cities || []).map((n) => `<option value="${esc(n)}"></option>`).join('')}
                </datalist>
              </div>
              <div class="field">
                <label for="fGuests">Roughly how many guests <span class="opt">optional</span></label>
                <input type="number" id="fGuests" name="guestCount" min="1" max="2000">
              </div>
              <div class="field">
                <label for="fPkg">Package you're looking at <span class="opt">optional</span></label>
                <select id="fPkg" name="packageId">
                  <option value="">Not sure yet</option>
                  ${pkgs.map((p) => `<option value="${esc(p.id)}">${esc(p.name)}</option>`).join('')}
                </select>
              </div>
            </div>

            <div class="field">
              <label for="fNotes">Anything else <span class="opt">optional</span></label>
              <textarea id="fNotes" name="notes" placeholder="Timings, must-play songs, questions — whatever helps."></textarea>
            </div>

            <p class="formnote">${esc(c.note)}</p>

            <div class="submitrow">
              <button class="btn btn-primary" type="submit" id="holdSubmit">${esc(c.submit)}</button>
              <span class="formstate" id="formState"></span>
            </div>
          </form>

          <div class="done" id="holdDone" hidden>
            <h3>${esc(c.doneTitle)}</h3>
            <p>${esc(c.doneBody)}</p>
          </div>
        </div>
      </section>`;
  }

  /* ================================================================ CONTACT = */

  contact() {
    const c = (this._content && this._content.contact) || DEFAULT_PAGE_CONTENT.contact;
    const cfg = this._config || {};
    const cities = cfg.cities || [];
    // Service area, deliberately not a pinned home address.
    const mapSrc = 'https://www.google.com/maps?q=' + encodeURIComponent(c.mapQuery)
      + '&z=' + encodeURIComponent(c.mapZoom || 10) + '&output=embed';

    return `
      <section>
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.eyebrow)}</div>
          <h1 class="disp sec">${esc(c.h1)}</h1>
          <p class="lead" style="margin-top:16px;max-width:60ch">${esc(c.intro)}</p>

          <div class="contactgrid">
            <div>
              ${cfg.phone ? `
              <div class="infocard">
                <h2 class="lbl">${esc(c.labels.phone)}</h2>
                <a href="tel:${esc(String(cfg.phone).replace(/[^0-9+]/g, ''))}">${esc(cfg.phone)}</a>
              </div>` : ''}
              ${cfg.email ? `
              <div class="infocard">
                <h2 class="lbl">${esc(c.labels.email)}</h2>
                <a href="mailto:${esc(cfg.email)}">${esc(cfg.email)}</a>
              </div>` : ''}
              <div class="infocard">
                <h2 class="lbl">${esc(c.labels.area)}</h2>
                <p>${esc(c.areaBody)}</p>
                <div class="citylist">${cities.map((n) => `<span>${esc(n)}</span>`).join('')}</div>
              </div>
              <div class="infocard">
                <h2 class="lbl">${esc(c.labels.book)}</h2>
                <p style="margin-bottom:16px">${esc(c.ctaBody)}</p>
                <button class="btn btn-primary" type="button" data-go="/check-availability">${esc(c.cta)}</button>
              </div>
            </div>
            <div>
              <div class="mapwrap">
                <iframe src="${esc(mapSrc)}" loading="lazy" title="${esc(c.mapTitle)}"
                        referrerpolicy="no-referrer-when-downgrade"></iframe>
              </div>
              <p class="small" style="margin-top:12px">${esc(c.mapNote)}</p>
            </div>
          </div>
        </div>
      </section>`;
  }

  /* ==================================================================== PAY = */

  /**
   * One-to-one retainer page, reached as /pay?hold=<id>.
   *
   * Everything shown here arrives already filtered by the backend: an event
   * date, an amount and a first name. The element never sees the lead row,
   * and it never decides the price — if `amount` is missing, it refuses to
   * render a pay button rather than inventing a number.
   */
  pay() {
    const p = this._payment;
    const cfg = this._config || {};

    if (!p) {
      return `
        <section><div class="wrap">
          <div class="eyebrow"><i></i>Secure payment</div>
          <h1 class="disp sec">Checking your date&hellip;</h1>
        </div></section>`;
    }

    if (p.done) {
      return `
        <section><div class="wrap">
          <div class="paycard paydone">
            <div class="tick">&#10003;</div>
            <h1 class="disp sec" style="font-size:30px">That date is yours.</h1>
            <p class="body" style="margin-top:14px">
              ${esc(p.eventDate || '')} is off our calendar. We will be in touch to start planning.
            </p>
            ${cfg.phone ? `<p class="paynote">Questions? Call or text ${esc(cfg.phone)}.</p>` : ''}
          </div>
        </div></section>`;
    }

    if (!p.ok) {
      const why = {
        'missing-hold': 'This link is incomplete. Check the address, or ask us to resend it.',
        'not-found': 'We could not find this hold. It may have been cancelled.',
        'already-booked': 'This date is already booked — no payment is needed.',
        'cancelled': 'This hold was cancelled. Get in touch and we will sort it out.',
        'expired': 'This hold has expired. Ask us to re-open it and we will send a new link.',
        'date-taken': 'That date has since been booked. Nothing has been charged.',
        'payment-mismatch': 'Something did not line up with that payment. Nothing has been charged.',
        'not-paid': 'The payment did not go through. Nothing has been charged.',
        'no-policy': 'Our payment settings are not ready yet. Please get in touch.'
      }[p.reason] || 'Something went wrong. Nothing has been charged.';

      return `
        <section><div class="wrap">
          <div class="paybad">
            <b>We cannot take this payment</b>
            <p class="body">${esc(why)}</p>
            ${cfg.phone ? `<p class="paynote" style="text-align:left">Call or text ${esc(cfg.phone)}.</p>` : ''}
          </div>
        </div></section>`;
    }

    const term = p.term || 'retainer';
    const balance = p.balanceDueDays
      ? `The balance is due ${esc(p.balanceDueDays)} days before your event.`
      : '';
    const refund = p.refundable ? '' : `This ${esc(term)} is non-refundable.`;

    return `
      <section>
        <div class="wrap" style="text-align:center">
          <div class="eyebrow pink" style="justify-content:center"><i></i>Secure payment</div>
          <h1 class="disp sec">${p.firstName ? `Let’s lock it in, ${esc(p.firstName)}.` : 'Let’s lock it in.'}</h1>
        </div>

        <div class="wrap">
          <div class="paycard">
            <div class="payrow">
              <span class="k">Your date</span>
              <span class="v">${esc(p.eventDate || '')}</span>
            </div>
            <div class="payrow">
              <span class="k">Date ${esc(term)}</span>
              <span class="v big">${money(p.amount)}</span>
            </div>

            <p class="payterms">
              This ${esc(term)} takes your date off our calendar and comes off your
              total &mdash; it is not an extra fee. ${refund} ${balance}
            </p>

            <button class="btn btn-primary paybtn" type="button" id="payBtn"
              ${p.busy ? 'disabled' : ''}>
              ${p.busy ? 'Opening secure payment…' : `Pay ${money(p.amount)}`}
            </button>

            ${p.reason ? `<p class="paynote" style="color:var(--pink)">That payment did not complete. Nothing has been charged.</p>` : ''}

            ${p.disclosure ? `<p class="paydisclosure">${esc(p.disclosure)}</p>` : ''}
          </div>
        </div>
      </section>`;
  }

  wirePay() {
    const btn = this.shadowRoot.getElementById('payBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      btn.disabled = true;
      this.emit('payretainer', {});
    });
  }

  /* ================================================================== MUSIC = */

  /**
   * The music list, reached as /music?hold=<id>.
   *
   * A living page, not a form submission: it opens with whatever was saved
   * last and saves over it. No login — the hold id is the key, the same way
   * it is for the agreement and the pay page.
   *
   * It does not lock. Daniel's decision: the list stays editable to the day
   * and an Automation tells him when it changes. Nothing here should grow a
   * cut-off without that being published as a policy first.
   */
  music() {
    const m = this._music;
    const cfg = this._config || {};

    if (!m) {
      return `
        <section><div class="wrap">
          <div class="eyebrow"><i></i>Your music</div>
          <h1 class="disp sec">Opening your list&hellip;</h1>
        </div></section>`;
    }

    if (!m.ok) {
      const why = {
        'missing-hold': 'This link is incomplete. Check the address, or ask us to resend it.',
        'not-found': 'We could not find this booking. It may have been cancelled.',
        'cancelled': 'This booking was cancelled. Get in touch and we will sort it out.'
      }[m.reason] || 'Something went wrong. Nothing has been lost.';

      return `
        <section><div class="wrap">
          <div class="paybad">
            <b>We cannot open this list</b>
            <p class="body">${esc(why)}</p>
            ${cfg.phone ? `<p class="paynote" style="text-align:left">Call or text ${esc(cfg.phone)}.</p>` : ''}
          </div>
        </div></section>`;
    }

    const l = m.list || {};
    const wedding = /wedding/i.test(m.eventType || '');

    return `
      <section>
        <div class="wrap" style="text-align:center">
          <div class="eyebrow pink" style="justify-content:center"><i></i>Your music</div>
          <h1 class="disp sec">${m.firstName
            ? `${esc(m.firstName)}, this is your list.`
            : 'This is your list.'}</h1>
          <p class="body" style="margin-top:12px">
            For ${esc(m.eventDate || 'your event')}. Add to it whenever you think of
            something — it saves over the last version, and you can come back as
            often as you like.
          </p>
        </div>

        <div class="wrap">
          <div class="mus">
            <div class="musbox">
              <h2>Must play</h2>
              <p class="why">
                One per line. Artist and title is ideal, but we will find it from
                whatever you give us. ${wedding
                  ? 'Put the ones that matter most at the top — the first dance, anything with a story behind it.'
                  : 'Put the ones that matter most at the top.'}
              </p>
              <textarea id="musMust" spellcheck="false"
                placeholder="Fleetwood Mac — Everywhere&#10;Earth, Wind &amp; Fire — September">${esc(l.mustPlay || '')}</textarea>
            </div>

            <div class="musbox">
              <h2>Do not play</h2>
              <p class="why">
                Just as useful as the first list, sometimes more. Songs, artists or
                a whole genre — "no country" is a perfectly good line.
              </p>
              <textarea id="musAvoid" spellcheck="false"
                placeholder="Chicken Dance&#10;Anything by…">${esc(l.doNotPlay || '')}</textarea>
            </div>

            <div class="musbox">
              <h2>Anything else</h2>
              <p class="why">
                ${wedding
                  ? 'Announcements, who walks in to what, whether guests can request songs, or anything we should know about the room.'
                  : 'Announcements, whether guests can request songs, or anything we should know about the room.'}
              </p>
              <textarea id="musNotes" spellcheck="false" style="min-height:120px"
                placeholder="Happy for guests to request, but check with us first.">${esc(l.notes || '')}</textarea>
            </div>

            <div class="musbar">
              <button class="btn btn-primary" type="button" id="musSave"
                ${m.busy ? 'disabled' : ''}>
                ${m.busy ? 'Saving…' : 'Save'}
              </button>
              <span id="musStatus" class="${m.error ? 'musfail' : 'mussaved'}">${
                m.error
                  ? esc('That did not save. Your text is still here — try again.')
                  : (m.savedAt ? `Saved ${esc(this.when(m.savedAt))}` : '')
              }</span>
            </div>

            <p class="itkhint" style="text-align:center">
              Nothing here is final. We work from whatever it says the week of
              ${esc(m.eventDate || 'your event')}.
            </p>
          </div>
        </div>
      </section>`;
  }

  /** "today at 2:14 PM" / "19 November" — in the reader's own timezone. */
  when(value) {
    try {
      const d = new Date(value);
      const today = new Date();
      const sameDay = d.toDateString() === today.toDateString();
      return sameDay
        ? `today at ${d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' })}`
        : d.toLocaleDateString('en-US', { month: 'long', day: 'numeric' });
    } catch (err) {
      return '';
    }
  }

  /**
   * Repaint without touching the textareas.
   *
   * A full render here would throw away whatever is half-typed, and this is
   * a page people sit on for ten minutes adding songs. Only the button and
   * the status line move, unless the whole state changed shape.
   */
  paintMusic(data) {
    const before = this._music;
    this._music = data;

    const save = this.shadowRoot.getElementById('musSave');
    if (!save || !before || !before.ok || !data || !data.ok) {
      this.render();
      return;
    }

    save.disabled = Boolean(data.busy);
    save.textContent = data.busy ? 'Saving…' : 'Save';

    const status = this.shadowRoot.getElementById('musStatus');
    if (status) {
      if (data.error) {
        status.className = 'musfail';
        status.textContent = 'That did not save. Your text is still here — try again.';
      } else {
        status.className = 'mussaved';
        status.textContent = data.savedAt ? `Saved ${this.when(data.savedAt)}` : '';
      }
    }
  }

  wireMusic() {
    const sr = this.shadowRoot;
    const save = sr.getElementById('musSave');
    if (!save) return;

    const read = (id) => {
      const el = sr.getElementById(id);
      return el ? String(el.value || '') : '';
    };

    save.addEventListener('click', () => {
      if (save.disabled) return;
      this.emit('savemusic', {
        mustPlay: read('musMust'),
        doNotPlay: read('musAvoid'),
        notes: read('musNotes')
      });
    });
  }

  /* ============================================================ SONG STORY = */

  /**
   * The Song Story questionnaire, reached as /song-story?hold=<id>.
   *
   * Three things in here are deliberate:
   *
   *   - "Create my Song" is never disabled. A greyed-out button with no
   *     explanation reads as a broken page; pressing it and being told
   *     exactly what is still needed reads as a form. So the check happens
   *     on press, and the missing boxes get outlined.
   *
   *   - Once submitted the answers become read-only rather than vanishing.
   *     People want to see what they sent, and the alternative — an empty
   *     form with a thank-you over it — looks like the answers were lost.
   *
   *   - The price is only shown if the page passed one in. The number lives
   *     in pricing.js and nowhere else, and a hardcoded "$199" here would go
   *     stale the first time Daniel changes it.
   */
  songStory() {
    const s = this._story;
    const cfg = this._config || {};

    if (!s) {
      return `
        <section><div class="wrap">
          <div class="eyebrow"><i></i>Your song</div>
          <h1 class="disp sec">Opening your story&hellip;</h1>
        </div></section>`;
    }

    if (!s.ok) {
      const why = {
        'missing-hold': 'This link is incomplete. Check the address, or ask us to resend it.',
        'not-found': 'We could not find this booking. It may have been cancelled.',
        'cancelled': 'This booking was cancelled. Get in touch and we will sort it out.',
        'not-booked': 'These questions open once your date is booked, because the song is added to your balance. Check your date first and we will send you the link.'
      }[s.reason] || 'Something went wrong. Nothing has been lost.';

      return `
        <section><div class="wrap">
          <div class="paybad">
            <b>${s.reason === 'not-booked' ? 'Not quite yet' : 'We cannot open this page'}</b>
            <p class="body">${esc(why)}</p>
            ${s.reason === 'not-booked'
              ? `<p style="margin-top:18px"><button class="btn btn-primary" type="button"
                   data-go="/check-availability">Check your date</button></p>`
              : (cfg.phone ? `<p class="paynote" style="text-align:left">Call or text ${esc(cfg.phone)}.</p>` : '')}
          </div>
        </div></section>`;
    }

    const a = s.answers || {};

    if (s.submitted) {
      const answered = [];
      STORY_SECTIONS.forEach((sec) => {
        sec.qs.forEach((q) => {
          if (a[q.k] && a[q.k].trim()) {
            answered.push(`
              <div class="styro">
                <h3>${q.n}. ${q.label.replace(/<[^>]+>/g, '')}</h3>
                <p>${esc(a[q.k])}</p>
              </div>`);
          }
        });
      });

      return `
        <section>
          <div class="wrap" style="text-align:center">
            <div class="eyebrow pink" style="justify-content:center"><i></i>Your song</div>
            <h1 class="disp sec">We have got it.</h1>
          </div>

          <div class="stydone">
            <h2>Your story is with us</h2>
            <p>
              You will normally have the first version back within 24 hours, in
              both of the sounds you chose.
            </p>
            ${cfg.songPrice
              ? `<p>We will add the $${esc(String(cfg.songPrice))} to your balance &mdash;
                   there is nothing to pay now.</p>`
              : `<p>The add-on will be added to your balance &mdash; there is nothing
                   to pay now.</p>`}
            <p>
              Thought of something after the fact, or need a line taken out?
              ${cfg.phone ? `Call or text ${esc(cfg.phone)}` : 'Get in touch'} and we
              will change it. Nothing is locked until you have heard it.
            </p>
          </div>

          <div class="sty">
            <div class="musbox">
              <h2>What you told us</h2>
              ${answered.join('')}
            </div>
          </div>
        </section>`;
    }

    const tight = typeof s.daysToEvent === 'number' && s.daysToEvent < 30;
    const missing = Array.isArray(s.showMissing) ? s.showMissing : [];

    const boxes = STORY_SECTIONS.map((sec) => `
      <div class="musbox">
        <h2>${esc(sec.title)}</h2>
        <p class="why">${sec.why}</p>
        ${sec.qs.map((q) => {
          const need = missing.indexOf(q.k) !== -1
            || (missing.indexOf('story') !== -1 && sec.key === 'small');
          return `
            <div class="styq${need ? ' need' : ''}">
              <label for="sty_${q.k}">${q.n}. ${q.label}</label>
              ${q.hint ? `<p class="styhint">${q.hint}</p>` : ''}
              ${q.kind === 'input'
                ? `<input type="text" id="sty_${q.k}" spellcheck="false"
                     value="${esc(a[q.k] || '')}">`
                : `<textarea id="sty_${q.k}" spellcheck="false">${esc(a[q.k] || '')}</textarea>`}
            </div>`;
        }).join('')}
      </div>`).join('');

    return `
      <section>
        <div class="wrap" style="text-align:center">
          <div class="eyebrow pink" style="justify-content:center"><i></i>Your song</div>
          <h1 class="disp sec">${s.firstName
            ? `${esc(s.firstName)}, tell us your story.`
            : 'Tell us your story.'}</h1>
          <p class="body" style="margin-top:12px">
            Answer in your own words and do not tidy them up. Rambling is useful;
            polished is not. The best lines come from the details people almost
            leave out because they seem too small to matter.
          </p>
          <p class="body" style="margin-top:10px">
            Skip anything you would rather not answer, and come back as often as
            you like &mdash; nothing is sent until you press Create my Song.
          </p>
        </div>

        <div class="sty">
          ${tight ? `
            <div class="stywarn">
              Your date is ${esc(String(s.daysToEvent))} days away. We ask for a
              month to write, produce and get a song back to you, so please
              ${cfg.phone ? `call or text ${esc(cfg.phone)}` : 'get in touch'}
              before you fill this in and we will tell you straight whether we
              can still do it.
            </div>` : ''}

          ${boxes}

          <div class="musbar">
            <button class="btn" type="button" id="stySave" ${s.busy ? 'disabled' : ''}>
              ${s.busy === 'save' ? 'Saving&hellip;' : 'Save for later'}
            </button>
            <button class="btn btn-primary" type="button" id="stySubmit" ${s.busy ? 'disabled' : ''}>
              ${s.busy === 'submit' ? 'Sending&hellip;' : 'Create my Song'}
            </button>
            <span id="styStatus" class="${s.error || missing.length ? 'musfail' : 'mussaved'}">${
              missing.length
                ? `Still needed: ${missing.map((k) => STORY_NEEDED[k] || k).join(', ')}`
                : (s.error
                    ? 'That did not save. Your answers are still here &mdash; try again.'
                    : (s.savedAt ? `Saved ${esc(this.when(s.savedAt))}` : ''))
            }</span>
          </div>

          <div class="styorder">
            <b>Create my Song</b> sends your answers and orders the song.
            ${cfg.songPrice
              ? `The $${esc(String(cfg.songPrice))} is added to your balance, due with
                 the rest of it &mdash; nothing is charged today.`
              : `The add-on is added to your balance, due with the rest of it &mdash;
                 nothing is charged today.`}
            You will normally hear back within 24 hours.
          </div>
        </div>
      </section>`;
  }

  /**
   * Repaint without touching what is half-typed.
   *
   * Same reasoning as paintMusic, and it matters more here: there are
   * eighteen boxes and people fill them in over a week. A full render on
   * every save would throw away whatever is in progress. Only the two
   * buttons and the status line move, unless the page changed shape — which
   * is what submitting does, so that one does re-render.
   */
  paintStory(data) {
    const before = this._story;
    this._story = data;

    const save = this.shadowRoot.getElementById('stySave');
    const shapeChanged = !before || !before.ok || !data || !data.ok
      || Boolean(before.submitted) !== Boolean(data.submitted);

    // Missing answers outline their own boxes, so that needs a real render.
    const missingChanged =
      JSON.stringify((before && before.showMissing) || []) !==
      JSON.stringify((data && data.showMissing) || []);

    if (!save || shapeChanged || missingChanged) {
      this.render();
      return;
    }

    const submit = this.shadowRoot.getElementById('stySubmit');
    save.disabled = Boolean(data.busy);
    save.textContent = data.busy === 'save' ? 'Saving…' : 'Save for later';
    if (submit) {
      submit.disabled = Boolean(data.busy);
      submit.textContent = data.busy === 'submit' ? 'Sending…' : 'Create my Song';
    }

    const status = this.shadowRoot.getElementById('styStatus');
    if (status) {
      if (data.error) {
        status.className = 'musfail';
        status.textContent = 'That did not save. Your answers are still here — try again.';
      } else {
        status.className = 'mussaved';
        status.textContent = data.savedAt ? `Saved ${this.when(data.savedAt)}` : '';
      }
    }
  }

  wireStory() {
    const sr = this.shadowRoot;
    const save = sr.getElementById('stySave');
    const submit = sr.getElementById('stySubmit');
    if (!save && !submit) return;

    const collect = () => {
      const out = {};
      STORY_SECTIONS.forEach((sec) => {
        sec.qs.forEach((q) => {
          const el = sr.getElementById(`sty_${q.k}`);
          out[q.k] = el ? String(el.value || '') : '';
        });
      });
      return out;
    };

    if (save) {
      save.addEventListener('click', () => {
        if (save.disabled) return;
        this.emit('savestory', collect());
      });
    }

    if (submit) {
      submit.addEventListener('click', () => {
        if (submit.disabled) return;
        this.emit('submitstory', collect());
      });
    }
  }

  /* ================================================================= INTAKE = */

  /**
   * Admin-only intake screen, reached as /intake?hold=<id>.
   *
   * Paste an email, get a proposal, check every field, save. The element
   * holds no opinion about what any of it means — it renders what the backend
   * proposed and sends back what Daniel left on screen.
   *
   * Two deliberate choices in here:
   *
   *   - Every extracted request starts UNTICKED. A request becomes a promise
   *     only by Daniel ticking it, because he is the only one who knows what
   *     he is willing to commit to. Pre-ticking them would make the default
   *     outcome "promise everything the customer asked for".
   *
   *   - The date is shown but not editable. It is what the hold, the
   *     availability check and the booking all key on; changing it from a
   *     parsed email would silently move a reserved date.
   */
  intake() {
    const k = this._intake || {};
    const stage = k.stage || 'idle';
    const p = k.proposal || {};
    const busy = stage === 'busy';

    const warn = (k.flags || []).length
      ? `<div class="itkwarn">
           <b>Check these before you save</b>
           <ul>${k.flags.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
         </div>`
      : '';

    const err = k.error
      ? `<p class="itkerr">${esc({
          'too-short': 'That is too short to read anything from.',
          'too-long': 'That is too long — paste just the relevant email, not the whole thread.',
          'no-key': 'No API key is set. Add the anthropicApiKey secret in the Wix dashboard.',
          'bad-key': 'The API key was rejected. Check it in the Wix Secrets Manager.',
          'api-error': 'The parsing service returned an error. Nothing has been saved.',
          'network': 'Could not reach the parsing service. Nothing has been saved.',
          'no-fields': 'Nothing usable came back. Fill the fields in by hand.',
          'missing-hold': 'Enter the hold id first.',
          'not-found': 'No hold with that id.'
        }[k.error] || 'Something went wrong. Nothing has been saved.')}</p>`
      : '';

    if (stage === 'saved') {
      return `
        <section><div class="wrap"><div class="itk">
          <div class="itkbox">
            <h2>Saved</h2>
            <p>The hold is updated. The agreement will now render with these details.</p>
            ${warn}
            <a class="btn btn-primary paybtn" href="/agreement?hold=${esc(k.holdId || '')}"
               target="_blank" rel="noopener">Open the agreement</a>
            <p class="itkhint">Read it as the customer will see it before you send the link.</p>
            <div class="itkrow">
              <button class="btn" type="button" id="itkReset">Do another</button>
            </div>
          </div>
        </div></div></section>`;
    }

    /* ----------------------------------------------------------- paste box */
    if (stage === 'idle' || busy) {
      return `
        <section><div class="wrap"><div class="itk">
          <div class="eyebrow"><i></i>Internal — enquiry intake</div>
          <h1 class="disp sec" style="font-size:30px">Read an email into a booking</h1>

          <div class="itkbox" style="margin-top:22px">
            <label for="itkHold">Hold id</label>
            <input type="text" id="itkHold" spellcheck="false"
                   value="${esc(k.holdId || '')}" placeholder="From the Holds collection, _id column">
            <p class="itkhint">
              The date on the hold is the one that counts. This never changes it.
            </p>
          </div>

          ${this.intakeCheck()}

          <div class="itkbox">
            <label for="itkText">Paste the customer's email</label>
            <textarea id="itkText" spellcheck="false"
              placeholder="Paste the whole message. Signatures and quoted replies are fine.">${esc(k.text || '')}</textarea>
            <div class="itkrow">
              <button class="btn btn-primary" type="button" id="itkParse" ${busy ? 'disabled' : ''}>
                ${busy ? 'Reading…' : 'Read this email'}
              </button>
            </div>
            ${err}
            <p class="itkhint">
              Nothing is saved at this step. You will get a proposal to check first.
            </p>
          </div>
        </div></div></section>`;
    }

    /* -------------------------------------------------------- review form */
    const field = (id, label, value, type) => `
      <div>
        <label for="${id}">${esc(label)}</label>
        <input type="text" id="${id}" spellcheck="false" value="${esc(value || '')}"
               ${type === 'time' ? 'placeholder="e.g. 4:30 PM"' : ''}>
      </div>`;

    const settingOptions = ['', 'Indoors', 'Outdoors', 'Both']
      .map((opt) => `<option value="${esc(opt)}" ${p.setting === opt ? 'selected' : ''}>${
        esc(opt || '—')}</option>`).join('');

    const packageOptions = [{ id: '', name: '— none chosen —' }]
      .concat(k.packages || [])
      .map((pkg) => `<option value="${esc(pkg.id)}" ${p.packageId === pkg.id ? 'selected' : ''}>${
        esc(pkg.name)}</option>`).join('');

    const addonBoxes = (k.addons || []).map((addon) => `
      <label class="itkchk">
        <input type="checkbox" class="itkAddon" value="${esc(addon.id)}"
          ${(p.addonIds || []).indexOf(addon.id) !== -1 ? 'checked' : ''}>
        <span>${esc(addon.name)}</span>
      </label>`).join('');

    const requestRows = (p.requests || []).length
      ? (p.requests || []).map((req, i) => `
          <div class="itkask">
            <input type="checkbox" class="itkAskOn" data-i="${i}">
            <input type="text" class="itkAskText" data-i="${i}" value="${esc(req)}" spellcheck="false">
          </div>`).join('')
      : '<p class="itkhint">Nothing was asked for beyond the package.</p>';

    return `
      <section><div class="wrap"><div class="itk">
        <div class="eyebrow pink"><i></i>Check before saving</div>
        <h1 class="disp sec" style="font-size:30px">What the email says</h1>

        ${warn}

        <div class="itkbox">
          <h2>The event</h2>
          <div class="itkgrid">
            ${field('itkType', 'Event type', p.eventType)}
            ${field('itkVenue', 'Venue', p.venue)}
            ${field('itkCity', 'City', p.city)}
            ${field('itkGuests', 'Approximate guests', p.guestCount)}
            <div>
              <label for="itkSetting">Indoors or outdoors</label>
              <select id="itkSetting">${settingOptions}</select>
            </div>
          </div>
        </div>

        <div class="itkbox">
          <h2>Times</h2>
          <div class="itkgrid">
            ${field('itkArrival', 'We arrive', p.arrivalTime, 'time')}
            ${field('itkCeremony', 'Ceremony begins', p.ceremonyTime, 'time')}
            ${field('itkReception', 'Reception begins', p.receptionTime, 'time')}
            ${field('itkStart', 'We start', p.startTime, 'time')}
            ${field('itkFinish', 'Music finishes', p.finishTime, 'time')}
          </div>
          <p class="itkhint">
            Anything the email did not say is blank. Blank is better than a guess —
            these print into the contract.
          </p>
        </div>

        <div class="itkbox">
          <h2>Package and add-ons</h2>
          <label for="itkPackage">Package</label>
          <select id="itkPackage">${packageOptions}</select>
          <p class="itkhint">
            The agreement will not render without a package, because the total is
            the thing being signed for.
          </p>
          <label style="margin-top:18px">Add-ons</label>
          <div class="itkchecks">${addonBoxes}</div>
          <p class="itkhint">Prices come from the pricing module, never from the email.</p>
        </div>

        <div class="itkbox">
          <h2>What they asked for</h2>
          <p>
            Tick only what you are willing to commit to. Ticked lines print into
            the contract as things DKDJS has agreed to do. Unticked lines are
            just notes and go nowhere.
          </p>
          ${requestRows}
        </div>

        <div class="itkbox">
          <h2>What they are providing</h2>
          <label for="itkProvides">One per line</label>
          <textarea id="itkProvides" style="min-height:110px" spellcheck="false">${
            esc((p.clientProvides || []).join('\n'))}</textarea>
          <p class="itkhint">
            Printed into the contract as things you are not bringing.
          </p>
        </div>

        <div class="itkbox">
          <div class="itkrow">
            <button class="btn btn-primary" type="button" id="itkSave"
              ${stage === 'saving' ? 'disabled' : ''}>
              ${stage === 'saving' ? 'Saving…' : 'Save to the hold'}
            </button>
            <button class="btn" type="button" id="itkReset">Start over</button>
          </div>
          ${err}
        </div>
      </div></div></section>`;
  }

  /**
   * CMS setup panel.
   *
   * Lives on the intake page rather than in a one-off script because the
   * question it answers — "are the fields my code writes to actually there,
   * under the keys it uses?" — comes back every time a collection is touched.
   * A CSV export cannot answer it: exports show display names, code uses keys.
   */
  intakeCheck() {
    const k = this._intake || {};
    const check = k.check;

    if (!check) {
      return `
        <div class="itkbox">
          <h2>CMS setup</h2>
          <p>
            Checks that every field this build writes to exists, under the key
            it writes to. Reads only — it changes nothing.
          </p>
          <div class="itkrow">
            <button class="btn" type="button" id="itkCheck"
              ${k.checking ? 'disabled' : ''}>
              ${k.checking ? 'Checking…' : 'Check CMS setup'}
            </button>
          </div>
          ${k.applied ? `<p class="itkerr">${esc(k.applied)}</p>` : ''}
          <p class="itkhint">
            You have to be signed in to this site as the owner. These calls are
            admin-only, so for anyone else they fail and nothing is shown.
          </p>
        </div>`;
    }

    const cols = check.collections || {};
    const blocks = Object.keys(cols).map((name) => {
      const c = cols[name];
      if (!c.exists) {
        return `<div class="itkchk-col"><b>${esc(name)}</b>
          <span class="bad">Not found. ${esc(c.error || '')}</span></div>`;
      }
      const missing = c.missing || [];
      return `<div class="itkchk-col">
        <b>${esc(name)}</b>
        ${missing.length
          ? `<span class="bad">Missing ${missing.length}: ${esc(missing.join(', '))}</span>`
          : '<span class="good">All expected fields present.</span>'}
      </div>`;
    }).join('');

    /* The full key list, formatted to be copied straight into a message.
       This is the bit that resolves a display-name-versus-key mismatch. */
    const dump = Object.keys(cols).map((name) => {
      const c = cols[name];
      if (!c.exists) return `${name}: NOT FOUND`;
      return `${name}:\n` + (c.fields || [])
        .filter((f) => !f.system)
        .map((f) => `  ${f.key}  [${f.type}]  "${f.name}"`).join('\n');
    }).join('\n\n');

    const holdsMissing = (cols.Holds && cols.Holds.missing) || [];

    return `
      <div class="itkbox">
        <h2>CMS setup</h2>
        ${blocks}
        ${holdsMissing.length ? `
          <div class="itkrow">
            <button class="btn btn-primary" type="button" id="itkAddFields"
              ${k.adding ? 'disabled' : ''}>
              ${k.adding ? 'Adding…' : `Add the ${holdsMissing.length} missing Holds fields`}
            </button>
            <button class="btn" type="button" id="itkCheck">Re-check</button>
          </div>
          <p class="itkhint">
            Adds only what is missing, under the exact keys the code uses.
            Existing fields and data are untouched.
          </p>` : `
          <div class="itkrow">
            <button class="btn" type="button" id="itkCheck">Re-check</button>
          </div>`}
        ${k.applied ? `<p class="itkhint">${esc(k.applied)}</p>` : ''}
        <label style="margin-top:18px">Every field, as the code sees it</label>
        <div class="itkpre">${esc(dump)}</div>
      </div>`;
  }

  /**
   * Repaint the intake screen.
   *
   * Full render on a stage change, because the layout is different. Within a
   * stage only the button and the error line move, so the pasted email and
   * any hand-corrected field survive a failed request.
   */
  paintIntake(data) {
    const before = this._intake || {};
    this._intake = data || {};

    /* The setup panel lives inside the idle stage, so a stage comparison alone
       would leave it frozen while it is working. These four move it. */
    const panelChanged = ['check', 'checking', 'adding', 'applied']
      .some((key) => before[key] !== this._intake[key]);

    if (panelChanged
        || (before.stage || 'idle') !== (this._intake.stage || 'idle')
        || !this.shadowRoot.querySelector('.itk')) {
      this.render();
      return;
    }

    const err = this.shadowRoot.querySelector('.itkerr');
    if (err && !this._intake.error) err.textContent = '';
    if (this._intake.error && !err) this.render();
  }

  wireIntake() {
    const sr = this.shadowRoot;
    const val = (id) => {
      const el = sr.getElementById(id);
      return el ? String(el.value || '').trim() : '';
    };

    const parse = sr.getElementById('itkParse');
    if (parse) parse.addEventListener('click', () => {
      const text = val('itkText');
      const holdId = val('itkHold');
      /* Both are kept in the emitted detail so the page can put them straight
         back into state — a failed parse must not cost him the paste. */
      this.emit('parseintake', { holdId, text });
    });

    const check = sr.getElementById('itkCheck');
    if (check) check.addEventListener('click', () => this.emit('checkschema', {}));

    const addFields = sr.getElementById('itkAddFields');
    if (addFields) addFields.addEventListener('click', () => this.emit('applyschema', {}));

    const reset = sr.getElementById('itkReset');
    if (reset) reset.addEventListener('click', () => this.emit('resetintake', {}));

    const save = sr.getElementById('itkSave');
    if (save) save.addEventListener('click', () => {
      if (save.disabled) return;

      const addonIds = [...sr.querySelectorAll('.itkAddon')]
        .filter((box) => box.checked).map((box) => box.value);

      // Only ticked requests become promises.
      const agreedItems = [...sr.querySelectorAll('.itkAskOn')]
        .filter((box) => box.checked)
        .map((box) => {
          const text = sr.querySelector(`.itkAskText[data-i="${box.getAttribute('data-i')}"]`);
          return text ? String(text.value || '').trim() : '';
        })
        .filter(Boolean);

      const clientProvides = val('itkProvides')
        .split('\n').map((line) => line.trim()).filter(Boolean);

      this.emit('saveintake', {
        patch: {
          eventType: val('itkType'),
          venue: val('itkVenue'),
          city: val('itkCity'),
          guestCount: val('itkGuests'),
          setting: val('itkSetting'),
          arrivalTime: val('itkArrival'),
          ceremonyTime: val('itkCeremony'),
          receptionTime: val('itkReception'),
          startTime: val('itkStart'),
          finishTime: val('itkFinish'),
          packageId: val('itkPackage'),
          addonIds,
          agreedItems,
          clientProvides,
          /* Sent back so a save failure can repaint the form with his edits
             rather than the original proposal. */
          requests: [...sr.querySelectorAll('.itkAskText')].map((i) => String(i.value || '').trim())
        }
      });
    });
  }

  /* ============================================================== AGREEMENT = */

  /**
   * The booking agreement, reached as /agreement?hold=<id>.
   *
   * The element renders what the backend hands it and nothing else. It does
   * not know the prices, it does not compose the clauses, and it never
   * decides whether a signature is valid — it collects a name and a tick and
   * emits them. Everything that matters legally is recorded server-side.
   */
  agreement() {
    const a = this._agreement;
    const cfg = this._config || {};

    if (!a) {
      return `
        <section><div class="wrap">
          <div class="eyebrow"><i></i>Booking agreement</div>
          <h1 class="disp sec">Loading your agreement&hellip;</h1>
        </div></section>`;
    }

    /* Already signed.
     *
     * Rendered from the STORED SNAPSHOT, verbatim — not from a fresh build of
     * whatever the hold says today. If a hold is edited after signing, a
     * re-render would show the customer a document they never agreed to. The
     * snapshot is the record, so the record is what is shown.
     *
     * Checked BEFORE the refusal below, on purpose. Once the retainer is paid
     * the hold stops being "payable", and in the old order that made a
     * customer who had just paid unable to open their own contract — quietly
     * undoing the retention requirement the print button exists to satisfy.
     */
    if (a.signed) {
      const when = a.signed.signedAt
        ? new Date(a.signed.signedAt).toLocaleDateString('en-US',
            { year: 'numeric', month: 'long', day: 'numeric' })
        : '';

      return `
        <section>
          <div class="wrap" style="text-align:center">
            <div class="eyebrow"><i></i>Signed agreement</div>
            <h1 class="disp sec">${esc(a.title || 'Booking Agreement')}</h1>
          </div>

          <div class="wrap">
            <div class="agr">
              <div class="agrsec">
                <div class="agrsnap">${esc(a.signed.snapshot || '')}</div>
              </div>

              <div class="agrsign">
                <h2 style="font-size:14px;letter-spacing:.12em;text-transform:uppercase;
                           color:var(--cyan);margin:0 0 14px;font-weight:600">Signed</h2>
                <div class="agrrow">
                  <span class="k">Signature</span>
                  <span class="v">${esc(a.signed.signerName || '')}</span>
                </div>
                ${when ? `<div class="agrrow"><span class="k">Date signed</span>
                  <span class="v">${esc(when)}</span></div>` : ''}
                <div class="agrrow">
                  <span class="k">Terms version</span>
                  <span class="v">${esc(a.signed.termsVersion || '')}</span>
                </div>

                <button class="btn paybtn" type="button" id="agrPrintBtn">
                  Print or save a copy
                </button>

                ${a.paid
                  ? `<p class="paynote">Your retainer is paid and the date is yours.</p>`
                  : `<button class="btn btn-primary paybtn" type="button" id="agrPayBtn">
                       Pay the ${money(a.retainer)} retainer
                     </button>
                     <p class="paynote">Your date is reserved once the retainer is in.</p>`}
              </div>
            </div>
          </div>
        </section>`;
    }

    if (!a.ok) {
      const why = {
        'missing-hold': 'This link is incomplete. Check the address, or ask us to resend it.',
        'not-found': 'We could not find this booking. It may have been cancelled.',
        'already-booked': 'This booking is already confirmed — nothing left to sign.',
        'cancelled': 'This hold was cancelled. Get in touch and we will sort it out.',
        'expired': 'This hold has expired. Ask us to re-open it and we will send a new link.',
        'date-taken': 'That date has since been booked. Nothing has been signed.',
        // Daniel's side is unfinished — say so plainly rather than blaming the link.
        'not-ready': 'We are still putting your figures together. This link will work '
          + 'as soon as we have, and we will let you know.'
      }[a.reason] || 'Something went wrong. Nothing has been signed.';

      /* 'not-ready' is our side being unfinished, not their link being
         broken. Under a heading saying we cannot open the agreement, the
         reassuring sentence below it reads as a contradiction. */
      const heading = a.reason === 'not-ready'
        ? 'Your agreement is not quite ready'
        : 'We cannot open this agreement';

      return `
        <section><div class="wrap">
          <div class="paybad">
            <b>${esc(heading)}</b>
            <p class="body">${esc(why)}</p>
            ${cfg.phone ? `<p class="paynote" style="text-align:left">Call or text ${esc(cfg.phone)}.</p>` : ''}
          </div>
        </div></section>`;
    }

    const doc = a.agreement;

    const sections = doc.sections.map((sec) => {
      const rows = (sec.rows || []).map(([k, v]) => `
        <div class="agrrow"><span class="k">${esc(k)}</span><span class="v">${esc(v)}</span></div>`).join('');

      const lines = (sec.lines || []).map((l) => `
        <div class="agrline"><span class="n">${esc(l.label)}</span><span class="a">${esc(l.amount)}</span></div>`).join('');

      const total = sec.total
        ? `<div class="agrtotal"><span class="n">Total</span><span class="a">${esc(sec.total)}</span></div>`
        : '';

      const body = (sec.body || []).map((para) => `<p>${esc(para)}</p>`).join('');

      const list = (sec.list || []).length
        ? `<ul class="agrlist">${sec.list.map((item) => `<li>${esc(item)}</li>`).join('')}</ul>`
        : '';

      const links = (sec.links || []).length
        ? `<ul class="agrlinks">${sec.links.map((l) => `
            <li><a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('')}</ul>`
        : '';

      return `<div class="agrsec"><h2>${esc(sec.h)}</h2>${rows}${lines}${total}${body}${list}${links}</div>`;
    }).join('');

    return `
      <section>
        <div class="wrap" style="text-align:center">
          <div class="eyebrow pink" style="justify-content:center"><i></i>Booking agreement</div>
          <h1 class="disp sec">${esc(doc.title)}</h1>
          <p class="body" style="margin-top:12px">
            ${esc(doc.firstName)}, here is your booking in writing. Read it, then sign at the bottom.
          </p>
        </div>

        <div class="wrap">
          <div class="agr">
            ${sections}

            <form class="agrsign" id="agrForm" novalidate>
              <label for="agrName">Your full legal name</label>
              <input type="text" id="agrName" name="fullName" autocomplete="name"
                     spellcheck="false" placeholder="First and last name">
              <p class="agrhint">Type it as it appears on your ID. This is your signature.</p>

              <div class="agrconsent">
                <input type="checkbox" id="agrConsent">
                <span>${esc(a.consent || '')}</span>
              </div>

              <button class="btn btn-primary paybtn" type="submit" id="agrBtn">
                Sign and continue to payment
              </button>
              <p class="agrerr" id="agrErr"></p>
              <p class="paynote">
                Signing does not take a payment. The next page asks for the
                ${money(doc.retainer)} retainer.
              </p>
            </form>
          </div>
        </div>
      </section>`;
  }

  /**
   * Repaint without destroying what the visitor has typed.
   *
   * The pay page can afford a full re-render because it has no input. This one
   * has a name in a text field, so a blanket render() while the request is in
   * flight would wipe it — the same class of bug the availability form's
   * paintSubmission() exists to avoid.
   */
  paintAgreement(data) {
    const previous = this._agreement;
    this._agreement = data;

    const form = this.shadowRoot.getElementById('agrForm');

    // No form on screen yet, or the state changed in a way that needs a new
    // layout (it just got signed, or it failed to load) — paint it all.
    if (!form || !data || !data.ok || data.signed
        || !previous || !previous.ok || previous.signed) {
      this.render();
      return;
    }

    const btn = this.shadowRoot.getElementById('agrBtn');
    if (btn) {
      btn.disabled = Boolean(data.busy);
      btn.textContent = data.busy ? 'Signing…' : 'Sign and continue to payment';
    }

    const err = this.shadowRoot.getElementById('agrErr');
    if (err) {
      err.textContent = data.error
        ? ({
            'bad-name': 'Please type your first and last name.',
            'no-consent': 'Please tick the box to confirm you agree.',
            'not-ready': 'We are still preparing your figures. Nothing has been signed.',
            'date-taken': 'That date has just been booked. Nothing has been signed.',
            'expired': 'This hold has expired. Get in touch and we will re-open it.'
          }[data.error] || 'That did not go through. Nothing has been signed.')
        : '';
    }
  }

  wireAgreement() {
    const pay = this.shadowRoot.getElementById('agrPayBtn');
    if (pay) pay.addEventListener('click', () => this.emit('payaftersigning', {}));

    /* window.print() prints the host page, which is what we want: the Wix page
       around this element is nothing but the agreement. */
    const print = this.shadowRoot.getElementById('agrPrintBtn');
    if (print) print.addEventListener('click', () => {
      try { window.print(); } catch (err) { console.error('[agreement] print failed', err); }
    });

    const form = this.shadowRoot.getElementById('agrForm');
    if (!form) return;

    form.addEventListener('submit', (event) => {
      event.preventDefault();

      const name = this.shadowRoot.getElementById('agrName');
      const consent = this.shadowRoot.getElementById('agrConsent');
      const err = this.shadowRoot.getElementById('agrErr');

      const fullName = String(name.value || '').trim().replace(/\s+/g, ' ');

      /* Checked here only so the visitor gets an instant answer. The backend
         checks both again and is the one that decides — this is a courtesy,
         not a gate. */
      if (fullName.length < 3 || !/\s/.test(fullName)) {
        if (err) err.textContent = 'Please type your first and last name.';
        name.focus();
        return;
      }
      if (!consent.checked) {
        if (err) err.textContent = 'Please tick the box to confirm you agree.';
        consent.focus();
        return;
      }

      if (err) err.textContent = '';
      this.emit('signagreement', { fullName, consent: true });
    });
  }

  /* ================================================================ BALANCE = */

  /**
   * The balance page, reached as /balance?hold=<id>.
   *
   * Deliberately its own renderer rather than a second mode inside pay().
   * That page takes real money and works; adding branches to it to save a
   * few lines here is not a trade worth making.
   *
   * The amount is never computed in the browser. It arrives already worked
   * out by the backend from the package, the add-ons and whatever has
   * already been paid.
   */
  balance() {
    const b = this._balance;
    const cfg = this._config || {};

    if (!b) {
      return `
        <section><div class="wrap">
          <div class="eyebrow"><i></i>Secure payment</div>
          <h1 class="disp sec">Checking your booking&hellip;</h1>
        </div></section>`;
    }

    if (b.done) {
      return `
        <section><div class="wrap">
          <div class="paycard paydone">
            <div class="tick">&#10003;</div>
            <h1 class="disp sec" style="font-size:30px">Paid in full.</h1>
            <p class="body" style="margin-top:14px">
              That is everything settled for ${esc(b.eventDate || 'your event')}.
              We will see you there.
            </p>
            ${cfg.phone ? `<p class="paynote">Questions? Call or text ${esc(cfg.phone)}.</p>` : ''}
          </div>
        </div></section>`;
    }

    if (!b.ok) {
      const why = {
        'missing-hold': 'This link is incomplete. Check the address, or ask us to resend it.',
        'not-found': 'We could not find this booking. It may have been cancelled.',
        'cancelled': 'This booking was cancelled. Get in touch and we will sort it out.',
        /* Not an error on their side — the retainer comes first. */
        'not-booked': 'This date is not booked yet. The retainer comes first, and we '
          + 'will have sent you a separate link for that.',
        'already-paid': 'This is already paid in full. Nothing more to do.',
        'nothing-owed': 'There is nothing left to pay on this booking.',
        'no-package': 'We are still finalising your figures. This link will work as '
          + 'soon as we have.',
        'no-total': 'This booking is quoted by hand rather than priced online. We '
          + 'will invoice you directly.',
        'payment-mismatch': 'Something did not line up with that payment. Nothing has been charged.',
        'not-paid': 'The payment did not go through. Nothing has been charged.'
      }[b.reason] || 'Something went wrong. Nothing has been charged.';

      const soft = b.reason === 'already-paid' || b.reason === 'nothing-owed';

      return `
        <section><div class="wrap">
          <div class="paybad" ${soft ? 'style="border-left-color:var(--cyan)"' : ''}>
            <b>${esc(soft ? 'Nothing to pay' : 'We cannot take this payment')}</b>
            <p class="body">${esc(why)}</p>
            ${cfg.phone ? `<p class="paynote" style="text-align:left">Call or text ${esc(cfg.phone)}.</p>` : ''}
          </div>
        </div></section>`;
    }

    return `
      <section>
        <div class="wrap" style="text-align:center">
          <div class="eyebrow pink" style="justify-content:center"><i></i>Secure payment</div>
          <h1 class="disp sec">${b.firstName
            ? `Last bit, ${esc(b.firstName)}.`
            : 'The balance.'}</h1>
        </div>

        <div class="wrap">
          <div class="paycard">
            <div class="payrow">
              <span class="k">Your date</span>
              <span class="v">${esc(b.eventDate || '')}</span>
            </div>
            ${b.packageName ? `
            <div class="payrow">
              <span class="k">Booked</span>
              <span class="v">${esc(b.packageName)}</span>
            </div>` : ''}
            <div class="payrow">
              <span class="k">Total</span>
              <span class="v">${money(b.total)}</span>
            </div>
            ${b.alreadyPaid ? `
            <div class="payrow">
              <span class="k">Already paid</span>
              <span class="v">&minus;${money(b.alreadyPaid)}</span>
            </div>` : ''}
            <div class="payrow">
              <span class="k">Balance</span>
              <span class="v big">${money(b.amount)}</span>
            </div>

            <p class="payterms">
              ${b.dueDate
                ? (b.overdue
                    ? `This was due on ${esc(b.dueDate)}. No problem — settle it whenever suits.`
                    : `Due by ${esc(b.dueDate)}.`)
                : ''}
            </p>

            <button class="btn btn-primary paybtn" type="button" id="balBtn"
              ${b.busy ? 'disabled' : ''}>
              ${b.busy ? 'Opening secure payment…' : `Pay ${money(b.amount)}`}
            </button>

            ${b.reason ? `<p class="paynote" style="color:var(--pink)">That payment did not complete. Nothing has been charged.</p>` : ''}
            ${b.disclosure ? `<p class="paydisclosure">${esc(b.disclosure)}</p>` : ''}
          </div>
        </div>
      </section>`;
  }

  wireBalance() {
    const btn = this.shadowRoot.getElementById('balBtn');
    if (!btn) return;
    btn.addEventListener('click', () => {
      if (btn.disabled) return;
      btn.disabled = true;
      this.emit('paybalance', {});
    });
  }

  /* ================================================================== ABOUT = */

  about() {
    const c = (this._content && this._content.about) || DEFAULT_PAGE_CONTENT.about;
    const cfg = this._config || {};

    // `intro` is the short lead beside the portrait; `body` is the older flat
    // array. Accept either so a page passing legacy content still renders.
    const intro = c.intro || c.body || [];

    return `
      <section>
        <div class="wrap">
          <div class="eyebrow pink"><i></i>${esc(c.eyebrow)}</div>
          <h1 class="disp sec">${esc(c.h1)}</h1>
          <div class="split">
            <div>${media(cfg, 'danielKathy', 'DANIEL & KATHY \u2014 1600\u00d72000', 'portrait')}</div>
            <div>
              ${intro.map((t) => `<p class="body" style="margin-bottom:16px">${esc(t)}</p>`).join('')}
            </div>
          </div>

          ${(c.story || []).length ? `
            <div class="story">
              ${(c.story || []).map((sec) => `
                <h2 class="disp">${esc(sec.h2)}</h2>
                ${(sec.paras || []).map((p) => `<p class="body">${esc(p)}</p>`).join('')}
              `).join('')}
              ${c.signoff ? `<p class="signoff">${esc(c.signoff)}</p>` : ''}
            </div>` : ''}
        </div>
      </section>

      <section class="band">
        <div class="wrap">
          <div class="eyebrow"><i></i>${esc(c.valuesEyebrow)}</div>
          <h2 class="disp sec">${esc(c.valuesH2)}</h2>
          <div class="valuegrid">
            ${(c.values || []).map((v) => `
              <div class="value"><b>${esc(v.title)}</b><p>${esc(v.copy)}</p></div>`).join('')}
          </div>
        </div>
      </section>

      <section>
        <div class="wrap" style="text-align:center">
          <h2 class="disp sec">${esc(c.ctaH2)}</h2>
          <p class="lead" style="margin:16px auto 24px;max-width:52ch">${esc(c.ctaBody)}</p>
          <button class="btn btn-primary" type="button" data-go="/check-availability">${esc(c.cta)}</button>
        </div>
      </section>`;
  }

  packages() {
    const p = this._pricing;
    const cfg = this._config;
    const booth = p.booth || DEFAULT_PRICING.booth || {};

    return `
      <section class="page-head">
        <div class="wrap">
          <div class="eyebrow"><i></i>Packages &amp; pricing</div>
          <h1 class="disp">Here\u2019s what it costs.</h1>
          <p>Every package includes both of us, all the gear, setup and teardown, backup
            equipment, and a planning call. No surprise line items on the invoice.</p>
          ${p.draft ? '<span class="draft">Draft rates</span>' : ''}
        </div>
      </section>

      <section style="padding-top:18px">
        <div class="wrap">
          <div class="tiers">
            ${(p.tiers || []).map((t) => `
              <div class="tier${t.featured ? ' featured' : ''}">
                ${t.badge ? `<div class="badge">${esc(t.badge)}</div>` : ''}
                <div class="name">${esc(t.name)}</div>
                <div class="amount"><b>${money(t.price)}</b><span>/ ${esc(t.hours)} hours</span></div>
                <hr>
                <ul>${(t.includes || []).map((l) => `<li>${esc(l)}</li>`).join('')}</ul>
                <button class="btn ${t.featured ? 'btn-primary' : 'btn-ghost'}" type="button"
                  data-go="/check-availability?package=${esc(t.id)}">Check my date</button>
              </div>`).join('')}
          </div>
        </div>
      </section>

      <section style="background:var(--surface2);border-top:1px solid var(--line);border-bottom:1px solid var(--line)">
        <div class="wrap two-col">
          <div>
            <h2 class="disp sec">Not a wedding?</h2>
            <div class="rows">
              ${(p.extras || []).map((e) => `
                <div class="row">
                  <div class="who"><b>${esc(e.name)}</b><span>${esc(e.detail)}</span></div>
                  <div class="amt${e.custom ? ' small' : ''}">${esc(e.price)}</div>
                </div>`).join('')}
            </div>
          </div>
          <div>
            <h2 class="disp sec">Add anything</h2>
            <div class="rows">
              ${(p.addons || []).map((a) => `
                <div class="row">
                  <div class="who">
                    <b>${esc(a.name)}</b>
                    ${a.note ? `<span class="addon-note">${esc(a.note)}</span>` : ''}
                  </div>
                  <div class="amt small">${esc(a.price)}</div>
                </div>`).join('')}
            </div>
          </div>
        </div>
      </section>

      <section class="booth">
        <div class="wrap">
          <div class="eyebrow pink"><i></i>DKDJS visual experience</div>
          <h2 class="disp sec">${esc(booth.h2 || '')}</h2>
          <p style="margin-top:16px;max-width:62ch">${esc(booth.body || '')}</p>
          <div style="margin-top:28px">${media(cfg, 'booth', 'LED VIDEO BOOTH \u2014 2400\u00d71350', 'wide')}</div>
        </div>
      </section>

      ${(p.terms || []).length ? `
      <section>
        <div class="wrap">
          <div class="terms">
            ${p.terms.map((t) => `<div class="feat"><div><b>${esc(t.title)}</b><p>${esc(t.copy)}</p></div></div>`).join('')}
          </div>
        </div>
      </section>` : ''}

      <section class="cta">
        <div class="glow"></div>
        <div class="wrap">
          <h2 class="disp">Still deciding? Check the date anyway.</h2>
          <p>Saturdays in June through September go first. Tell us your date and we\u2019ll tell you
            straight away whether it\u2019s open.</p>
          <div class="hero-actions">
            <button class="btn btn-primary" type="button" data-go="/check-availability">Check your date</button>
            ${cfg.phone ? `<a class="btn btn-ghost" href="tel:${esc(cfg.phone)}">Call ${esc(cfg.phone)}</a>` : ''}
          </div>
        </div>
      </section>
    `;
  }
}

customElements.define('dkdjs-page', DkdjsPage);

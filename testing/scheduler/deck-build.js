/* Builds testing/scheduler/Scheduled-Publishing-EDS.pptx
 * Request Publish revamp, 10 Dec 2026 (after the review feedback).
 * Previous builder: archive/deck-build-2026-12-08.js
 * Run: npm i --prefix /tmp/deckbuild pptxgenjs@3
 *      NODE_PATH=/tmp/deckbuild/node_modules node testing/scheduler/deck-build.js
 */
const PptxGenJS = require('pptxgenjs');

const EV = `${__dirname}/evidence/`;
const OUT = `${__dirname}/Scheduled-Publishing-EDS.pptx`;

const RED = 'EB1000';
const DARK = '2C2C2C';
const GREY = '6E6E6E';
const LIGHT = 'F5F5F5';
const LINE = 'D9D9D9';
const GREEN = '2D9D78';
const AMBER = 'E68619';
const BLUE = '1473E6';
const FONT = 'Arial';
const FOOTER = '© 2026 Adobe. All Rights Reserved. Adobe Confidential.';
const UC = 'Request Publish';

const pptx = new PptxGenJS();
pptx.layout = 'LAYOUT_WIDE'; // 13.33 x 7.5 in
pptx.author = 'ALAN RAJI MANI';
pptx.company = 'Adobe';
pptx.title = 'Request Publish: scheduled publish and unpublish requests in Edge Delivery Services';
pptx.subject = 'Request Publish use case (scheduled publish and unpublish requests): Experience Workspace, CX Enterprise Coworker; tested 19 Oct – 10 Dec 2026';

const W = 13.33;
let n = 0;
const WARN = [];

// ---------------------------------------------------------------- QA helpers (rough text-fit estimate)
function lines(text, wIn, pt) {
  const cpl = Math.max(1, Math.floor(wIn / ((pt / 72) * 0.5)));
  return String(text).split('\n').reduce((a, l) => a + Math.max(1, Math.ceil(l.length / cpl)), 0);
}
function fit(label, needIn, haveIn) { if (needIn > haveIn + 0.05) WARN.push(`slide ${n}: ${label} needs ~${needIn.toFixed(2)} in, has ${haveIn.toFixed(2)} in`); }

function footer(s) {
  s.addText(FOOTER, { x: 0.5, y: 7.05, w: 8, h: 0.3, fontFace: FONT, fontSize: 9, color: GREY });
  s.addText(String(n), { x: W - 1.0, y: 7.05, w: 0.5, h: 0.3, fontFace: FONT, fontSize: 9, color: GREY, align: 'right' });
}

// Every slide in the use case gets the heading "Request Publish | <topic>".
function base(topic, section = UC.toUpperCase()) {
  n += 1;
  const s = pptx.addSlide();
  s.background = { color: 'FFFFFF' };
  s.addImage({ path: `${EV}adobe-logo.png`, x: W - 1.75, y: 0.32, w: 1.24, h: 0.3, altText: 'Adobe' });
  s.addText(section, { x: 0.5, y: 0.3, w: 10, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: RED, charSpacing: 1 });
  const title = topic ? `${UC} | ${topic}` : UC;
  const tfs = title.length > 44 ? 22 : 26;
  s.addText(title, { x: 0.5, y: 0.62, w: 11.2, h: 0.7, fontFace: FONT, fontSize: tfs, bold: true, color: DARK, valign: 'middle' });
  fit('title', lines(title, 11.2 * 0.85, tfs) * (tfs / 60), 0.7);
  s.addShape(pptx.ShapeType.rect, { x: 0.5, y: 1.36, w: 1.2, h: 0.06, fill: { color: RED }, line: { color: RED } });
  footer(s);
  return s;
}

function bullets(s, items, opt = {}) {
  const fs = opt.fontSize || 16;
  const w = opt.w ?? 12.3; const h = opt.h ?? 5.0;
  const runs = [];
  let need = 0;
  items.forEach((it) => {
    const t = typeof it === 'string' ? { text: it } : it;
    const size = t.size || fs;
    need += lines(t.text, w - (t.sub ? 0.6 : 0.35), size) * (size / 72) * 1.2 + 0.06;
    runs.push({ text: t.text, options: { bullet: t.sub ? { indent: 18 } : { code: '25A0', indent: 14 }, indentLevel: t.sub ? 1 : 0, bold: !!t.bold, color: t.color || DARK, fontSize: size, breakLine: true, paraSpaceAfter: 5 } });
  });
  fit('bullets', need, h);
  s.addText(runs, { x: opt.x ?? 0.5, y: opt.y ?? 1.65, w, h, fontFace: FONT, valign: 'top', color: DARK });
}

function table(s, rows, opt = {}) {
  const fs = opt.fontSize || 12;
  const colW = opt.colW;
  let need = 0;
  const data = rows.map((r, i) => {
    let rowLines = 1;
    const cells = r.map((c, j) => {
      const cell = typeof c === 'string' ? { text: c } : c;
      if (colW) rowLines = Math.max(rowLines, lines(cell.text, colW[j] - 0.15, fs));
      const o = { fontFace: FONT, fontSize: fs, color: DARK, valign: 'middle', margin: [3, 5, 3, 5], border: { type: 'solid', pt: 0.5, color: LINE } };
      if (i === 0) Object.assign(o, { bold: true, color: 'FFFFFF', fill: { color: RED } });
      else if (i % 2 === 0) o.fill = { color: LIGHT };
      if (cell.color) o.color = cell.color;
      if (cell.bold) o.bold = true;
      return { text: cell.text, options: o };
    });
    need += rowLines * (fs / 72) * 1.2 + 0.1;
    return cells;
  });
  fit('table', need, opt.maxH ?? (6.55 - (opt.y ?? 1.65)));
  s.addTable(data, { x: opt.x ?? 0.5, y: opt.y ?? 1.65, w: opt.w ?? 12.3, colW, rowH: opt.rowH, autoPage: false });
}

const FIGS = [];
// Places a screenshot, returns its box so callouts can be drawn on top of it.
function img(s, file, x, y, maxW, maxH, pxW, pxH, caption, capGap = 0.03) {
  let cap = caption;
  if (cap) { FIGS.push({ fig: FIGS.length + 1, file, caption, slide: n }); cap = `Figure ${FIGS.length}: ${caption}`; }
  const r = Math.min(maxW / pxW, maxH / pxH);
  const w = pxW * r; const h = pxH * r;
  const ox = x + (maxW - w) / 2;
  s.addImage({ path: EV + file, x: ox, y, w, h, altText: cap || 'Screenshot' });
  s.addShape(pptx.ShapeType.rect, { x: ox, y, w, h, fill: { type: 'none' }, line: { color: LINE, width: 0.75 } });
  if (cap) s.addText(cap, { x: x - 0.2, y: y + h + capGap, w: maxW + 0.4, h: 0.28, fontFace: FONT, fontSize: 9, italic: true, color: GREY, align: 'center' });
  return { x: ox, y, w, h, r };
}

// Red callout box around a UI control (pixel rectangle on the original screenshot) + numbered badge.
function callout(s, box, px, num, labelSide = 'left') {
  const [x1, y1, x2, y2] = px;
  const bx = box.x + x1 * box.r; const by = box.y + y1 * box.r;
  s.addShape(pptx.ShapeType.rect, { x: bx, y: by, w: (x2 - x1) * box.r, h: (y2 - y1) * box.r, fill: { type: 'none' }, line: { color: RED, width: 2.25 } });
  const cx = labelSide === 'left' ? bx - 0.34 : bx + (x2 - x1) * box.r + 0.04;
  s.addShape(pptx.ShapeType.ellipse, { x: cx, y: by - 0.04, w: 0.3, h: 0.3, fill: { color: RED }, line: { color: RED } });
  s.addText(String(num), { x: cx, y: by - 0.04, w: 0.3, h: 0.3, fontFace: FONT, fontSize: 11, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle' });
}

function mark(s, box, px, num, pos = 'below') {
  const [x1, y1, x2, y2] = px;
  const bx = box.x + x1 * box.r - 0.03; const by = box.y + y1 * box.r - 0.03;
  const bw = (x2 - x1) * box.r + 0.06; const bh = (y2 - y1) * box.r + 0.06;
  s.addShape(pptx.ShapeType.rect, { x: bx, y: by, w: bw, h: bh, fill: { type: 'none' }, line: { color: RED, width: 2.5 } });
  const d = 0.28;
  let cx = bx + bw / 2 - d / 2; let cy = by + bh + 0.03;
  if (pos === 'above') cy = by - d - 0.03;
  if (pos === 'right') { cx = bx + bw + 0.04; cy = by + bh / 2 - d / 2; }
  if (pos === 'left') { cx = bx - d - 0.04; cy = by + bh / 2 - d / 2; }
  s.addShape(pptx.ShapeType.ellipse, { x: cx, y: cy, w: d, h: d, fill: { color: RED }, line: { color: 'FFFFFF', width: 1 } });
  s.addText(String(num), { x: cx, y: cy, w: d, h: d, fontFace: FONT, fontSize: 12, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });
}

function pending(s, title, lines2, x, y, w, h) {
  s.addShape(pptx.ShapeType.rect, { x, y, w, h, fill: { color: 'FAFAFA' }, line: { color: 'B3B3B3', width: 1, dashType: 'dash' } });
  s.addText([
    { text: 'SCREENSHOT PENDING', options: { bold: true, fontSize: 12, color: RED, breakLine: true } },
    { text: title, options: { bold: true, fontSize: 13, color: DARK, breakLine: true } },
    { text: lines2, options: { fontSize: 11, color: GREY } },
  ], { x: x + 0.2, y, w: w - 0.4, h, fontFace: FONT, align: 'center', valign: 'middle' });
}

function box(s, text, x, y, w, h, fill, color = 'FFFFFF', fs = 13) {
  s.addShape(pptx.ShapeType.roundRect, { x, y, w, h, fill: { color: fill }, line: { color: fill }, rectRadius: 0.08 });
  s.addText(text, { x, y, w, h, fontFace: FONT, fontSize: fs, bold: true, color, align: 'center', valign: 'middle' });
}
function arrow(s, x1, y, x2) {
  s.addShape(pptx.ShapeType.line, { x: x1, y, w: x2 - x1, h: 0, line: { color: GREY, width: 1.5, endArrowType: 'triangle' } });
}
function down(s, x, y1, y2) {
  s.addShape(pptx.ShapeType.line, { x, y: y1, w: 0, h: y2 - y1, line: { color: GREY, width: 1.5, endArrowType: 'triangle' } });
}

// Clickable documentation links at the bottom of a slide.
function links(s, list, y = 6.6) {
  const runs = [{ text: 'Docs:  ', options: { bold: true, color: DARK } }];
  list.forEach(([label, url], i) => {
    runs.push({ text: label, options: { color: BLUE, hyperlink: { url, tooltip: url } } });
    if (i < list.length - 1) runs.push({ text: '   ·   ', options: { color: GREY } });
  });
  s.addText(runs, { x: 0.5, y, w: 12.3, h: 0.32, fontFace: FONT, fontSize: 11 });
}

function legend(s, y = 6.68) {
  s.addText([
    { text: 'Tested', options: { bold: true, color: GREEN } }, { text: ' = proved on our site   ', options: { color: GREY } },
    { text: 'Documented', options: { bold: true, color: BLUE } }, { text: ' = aem.live docs   ', options: { color: GREY } },
    { text: 'Limitation', options: { bold: true, color: AMBER } }, { text: ' = observed constraint   ', options: { color: GREY } },
    { text: 'Pending', options: { bold: true, color: GREY } }, { text: ' = not yet tested / needs access', options: { color: GREY } },
  ], { x: 0.5, y, w: 12.3, h: 0.3, fontFace: FONT, fontSize: 9 });
}

const T = (t) => ({ text: t, color: GREEN, bold: true });
const D = (t) => ({ text: t, color: BLUE, bold: true });
const L = (t) => ({ text: t, color: AMBER, bold: true });
const P = (t) => ({ text: t, color: GREY, bold: true });
const NO = (t) => ({ text: t, color: RED, bold: true });

const notes = (o) => [
  `SAY:\n${o.say}`,
  o.click ? `CLICK / DEMONSTRATE:\n${o.click}` : null,
  o.explain ? `MORE DETAIL (not on the slide):\n${o.explain}` : null,
  o.labels ? `EVIDENCE:\n${o.labels}` : null,
  o.transition ? `TRANSITION:\n${o.transition}` : null,
  o.qa ? `LIKELY QUESTIONS AND ANSWERS:\n${o.qa}` : null,
  o.time ? `TIME: ${o.time}` : null,
].filter(Boolean).join('\n\n');

const DOC = {
  rp: 'https://www.aem.live/docs/ew/administering/request-publish',
  sp: 'https://www.aem.live/docs/ew/administering/schedule-publish',
  pub: 'https://www.aem.live/docs/ew/authoring/publishing',
  prep: 'https://www.aem.live/docs/ew/administering/prepare-menu',
  agent: 'https://www.aem.live/docs/ew/administering/agentic-plugins',
  cron: 'https://www.aem.live/docs/scheduling',
  media: 'https://www.aem.live/docs/media',
  snap: 'https://www.aem.live/docs/snapshots-reviews',
  perms: 'https://www.aem.live/docs/ew/administering/permissions',
};
const SITE = 'main--bv-poc-wknd-aln--araji-adobe';

// ================================================================ 1 Title
{
  n += 1;
  const s = pptx.addSlide();
  s.background = { color: 'FFFFFF' };
  s.addShape(pptx.ShapeType.rect, { x: 0, y: 0, w: 0.22, h: 7.5, fill: { color: RED }, line: { color: RED } });
  s.addImage({ path: `${EV}adobe-logo.png`, x: 0.8, y: 0.6, w: 2.07, h: 0.5, altText: 'Adobe' });
  s.addText('USE CASE  ·  EDGE DELIVERY SERVICES  ·  EXPERIENCE WORKSPACE', { x: 0.8, y: 1.75, w: 11.5, h: 0.4, fontFace: FONT, fontSize: 14, bold: true, color: RED, charSpacing: 1 });
  s.addText('Request Publish', { x: 0.8, y: 2.2, w: 11.5, h: 1.0, fontFace: FONT, fontSize: 44, bold: true, color: DARK });
  s.addText('Getting the right content live, and off again, at the right time', { x: 0.8, y: 3.2, w: 11.5, h: 0.5, fontFace: FONT, fontSize: 20, color: GREY });
  s.addText('How business users raise requests to publish and unpublish content at a set time in Experience Workspace, and what CX Enterprise Coworker can do for them. Tested on a live sandbox site.', { x: 0.8, y: 3.9, w: 11, h: 0.8, fontFace: FONT, fontSize: 14, color: DARK });
  s.addText([
    { text: 'ALAN RAJI MANI', options: { bold: true, breakLine: true } },
    { text: 'araji@adobe.com  ·  revised 10 Dec 2026 after the review', options: { color: GREY } },
  ], { x: 0.8, y: 5.2, w: 11, h: 0.8, fontFace: FONT, fontSize: 14, color: DARK });
  footer(s);
  s.addNotes(notes({
    say: 'Hi everyone. My use case is Request Publish: how business users raise a request to publish content at a set time, or to take it down again when a campaign ends, in Edge Delivery Services. Since the last review I have reworked this around the business workflow and the product interface, and I have put CX Enterprise Coworker in place of Ema as the AI-assisted option. Everything I show is either tested on our sandbox site or labelled as documented.',
    time: '0:20',
  }));
}

// ================================================================ 2 Business use case
{
  const s = base('Business use case');
  s.addText('The problem: content has a start and an end, and someone has to be there for both.', { x: 0.5, y: 1.6, w: 12.3, h: 0.5, fontFace: FONT, fontSize: 18, bold: true, color: DARK });
  const cards = [
    ['Campaign launch', 'Pages must go live at an exact time, often outside office hours or in another time zone'],
    ['Visibility and control', 'Someone must see what is queued, who requested it and when it runs, and be able to cancel it'],
    ['Campaign expiry', 'Offers and promotions must come down on time, or they become a liability'],
    ['Coordinated launches', 'Several pages, fragments and files must go live together'],
  ];
  cards.forEach(([h, t], i) => {
    const x = 0.5 + i * 3.1;
    s.addShape(pptx.ShapeType.rect, { x, y: 2.3, w: 2.95, h: 2.6, fill: { color: LIGHT }, line: { color: LINE } });
    s.addShape(pptx.ShapeType.rect, { x, y: 2.3, w: 2.95, h: 0.08, fill: { color: RED }, line: { color: RED } });
    s.addText(h, { x: x + 0.15, y: 2.5, w: 2.65, h: 0.5, fontFace: FONT, fontSize: 16, bold: true, color: DARK });
    s.addText(t, { x: x + 0.15, y: 3.0, w: 2.65, h: 1.8, fontFace: FONT, fontSize: 14, color: DARK, valign: 'top' });
  });
  s.addText('Goal: authors raise a publish or unpublish request for a date and time, the platform executes it on time, and requests stay visible and cancellable.', { x: 0.5, y: 5.25, w: 12.3, h: 0.7, fontFace: FONT, fontSize: 16, color: RED, bold: true });
  s.addNotes(notes({
    say: 'Let me start with the business problem. Marketing content has a start and an end. A campaign has to launch at an exact time, often in another time zone. When the offer ends, the page has to come down, or we keep promoting something that no longer exists. Someone also needs to see what is queued and be able to stop it. Today that often means a person clicking Publish at the right minute. The goal: authors raise a request with a date and time, the platform executes it on time, and every request stays visible and cancellable.',
    transition: '"In the product, this is not one button but a few building blocks. Let me name them precisely."',
    qa: 'Q: Who are the users?\nA: Content authors and the people who oversee what goes live, the business users in Experience Workspace. Admins only do the one-time setup.',
    time: '0:50',
  }));
}

// ================================================================ 3 Building blocks / terminology
{
  const s = base('Types of request');
  table(s, [
    ['Request', 'How it is raised (UI name)', 'Who', 'Runs'],
    ['Publish at a date and time', 'Prepare menu → Schedule Publish', 'Author', 'At the set minute (browser time zone)'],
    ['Unpublish at a date and time (expiry)', 'An unpublish row in the schedule sheet, or via CX Enterprise Coworker', 'Admin / Coworker', 'On the next 5-minute tick (UTC)'],
    ['Reschedule a request', 'Reopen Schedule Publish (old time prefilled)', 'Author', 'At the new time only'],
    ['Cancel a request', 'Delete in the scheduler app (da.live/apps/scheduler)', 'Author / reviewer', 'Immediately; nothing is published'],
    ['Unpublish now', 'Prepare menu → Unpublish (type YES)', 'Author', 'Immediately'],
  ], { colW: [3.0, 4.9, 1.9, 2.5], fontSize: 13, y: 1.65 });
  s.addText('Note: aem.live also documents a separate approval plugin called "Request Publish" (approve & publish now). This use case is about scheduled requests.', { x: 0.5, y: 5.65, w: 12.3, h: 0.6, fontFace: FONT, fontSize: 12, italic: true, color: GREY });
  links(s, [['Schedule Publish', DOC.sp], ['Unpublish', DOC.pub], ['Schedule sheet', DOC.cron]]);
  s.addNotes(notes({
    say: 'A request in this use case is one of five things. A request to publish at a date and time, raised from the Prepare menu with Schedule Publish. A request to unpublish at a date and time, for campaign expiry: there is no button for that, so it is a row in the schedule sheet, which Coworker can write for you. A reschedule, by reopening the dialog. A cancellation, by deleting the request in the scheduler app. And an immediate unpublish, straight from the Prepare menu.',
    explain: 'Terminology: "Request Publish" is the name we use for this use case, as the team raises scheduled publish and unpublish requests. The individual actions keep their exact UI names (Schedule Publish, Unpublish, Delete). aem.live also has a separate "Request Publish" approval plugin (author submits, approver gets an email and approves and publishes immediately; no date field). It is not used here; mention it only if someone asks or searches the docs.',
    labels: 'Tested on our site: all five rows (22 Oct, 19 Oct, 8 Dec). Documented: aem.live Schedule Publish, Publishing, Scheduling.',
    transition: '"Here is how a request flows through the system."',
    qa: 'Q: Is "Request Publish" the product name?\nA: It is our name for the use case. The product actions are Schedule Publish, Unpublish and the scheduler. aem.live uses "Request Publish" for a separate approval plugin, which we are not using here.\n\nQ: Can a request need approval?\nA: The scheduler has no approve step. The separate approval plugin publishes immediately on approval, with no date.',
    time: '0:50',
  }));
}

// ================================================================ 4 How it works
{
  const s = base('How it works');
  s.addText('A. Publish request', { x: 0.5, y: 1.6, w: 6, h: 0.35, fontFace: FONT, fontSize: 14, bold: true, color: DARK });
  box(s, 'Author\nPrepare → Schedule Publish', 0.5, 2.05, 2.6, 0.95, DARK);
  arrow(s, 3.15, 2.52, 3.75);
  box(s, 'Page auto-previewed\nrequest queued', 3.8, 2.05, 2.9, 0.95, '505050');
  arrow(s, 6.75, 2.52, 7.35);
  box(s, 'At the set time:\npreview copied to live', 7.4, 2.05, 2.6, 0.95, RED);
  arrow(s, 10.05, 2.52, 10.65);
  box(s, 'Live on time', 10.7, 2.05, 2.1, 0.95, GREEN);
  s.addText('B. Unpublish request (campaign expiry)', { x: 0.5, y: 3.4, w: 8, h: 0.35, fontFace: FONT, fontSize: 14, bold: true, color: DARK });
  box(s, 'Admin or Coworker\nadds an unpublish row', 0.5, 3.85, 2.6, 0.95, DARK);
  arrow(s, 3.15, 4.32, 3.75);
  box(s, 'Schedule sheet\nswitched on (preview)', 3.8, 3.85, 2.9, 0.95, '505050');
  arrow(s, 6.75, 4.32, 7.35);
  box(s, 'At the set time:\npage removed', 7.4, 3.85, 2.6, 0.95, RED);
  arrow(s, 10.05, 4.32, 10.65);
  box(s, 'Off live on time', 10.7, 3.85, 2.1, 0.95, GREEN);
  bullets(s, [
    { text: 'See and manage requests: da.live/apps/scheduler (requested by, publishes on, Open, Delete)', size: 14 },
    { text: 'Check the result: the live URL, or the page status in the editor', size: 14 },
  ], { y: 5.15, h: 1.3 });
  s.addNotes(notes({
    say: 'A publish request: the author opens the Prepare menu and picks Schedule Publish. The page is previewed automatically and the request is queued. At the set time, the platform copies the preview to live. An unpublish request for campaign expiry works through the schedule sheet: a row says unpublish this page at this time; once the sheet is switched on, the page is removed at that time. Requests are visible in the scheduler app, with who requested them and when they run.',
    explain: 'Tested on our site: publish path 22 Oct (run 7–8 s after the minute, executed by the system account helix@adobe.com). Unpublish path 19 Oct (Ema) and 8 Dec (Coworker). The schedule sheet runs on 5-minute ticks in UTC and only takes effect after it is previewed. The scheduler app lists editor requests; whether it also lists schedule-sheet rows is not confirmed.',
    transition: '"What does a project need to set up first?"',
    time: '0:50',
  }));
}

// ================================================================ 5 Setup
{
  const s = base('Setup and prerequisites');
  table(s, [
    ['What', 'One-time setup (summary)', 'Our sandbox site'],
    ['Publish requests (Schedule Publish)', '"prepare" config row titled Schedule Publish + register the site in the scheduler app', T('Enabled and tested')],
    ['Unpublish requests', 'Schedule sheet /.helix/crontab, switched on by previewing it (admin access)', T('Available and tested')],
    ['Permissions', 'Authors need edit and publish rights on the site (Experience Workspace permissions)', T('In place')],
    ['Optional: assistant actions', 'Register the "AEM agentic plugins" connector in the Skills Editor', P('Not registered (to verify)')],
  ], { colW: [3.0, 6.3, 3.0], fontSize: 14, y: 1.65 });
  s.addText('No code changes. Configuration only, done once per site by someone with config-write access.', { x: 0.5, y: 5.6, w: 12.3, h: 0.5, fontFace: FONT, fontSize: 15, bold: true, color: DARK });
  links(s, [['Schedule Publish setup', DOC.sp], ['Prepare menu', DOC.prep], ['Schedule sheet', DOC.cron], ['Agentic plugins', DOC.agent]]);
  s.addNotes(notes({
    say: 'Is there project setup? Yes, but it is configuration only. For publish requests: one row in the Prepare configuration, titled Schedule Publish, and a one-click registration of the site in the scheduler app. For unpublish requests: the schedule sheet, which an admin switches on by previewing it. Authors need normal edit and publish rights. Optionally, to let the Experience Workspace assistant handle requests, you register a connector. On our sandbox, everything except the connector is in place and tested. The step-by-step setup is in the linked docs.',
    explain: 'Details (aem.live Schedule Publish): add the row to the prepare tab of the site or org config; the path field is not needed because it is an Adobe plugin found by its title; the "ref" field can limit it to testers. Registration: da.live/apps/scheduler → enter /org/site/ → Load schedules → Register site. On our site, registration also created an admin API key (22 Oct). Schedule sheet: "when" (UTC) + "command" rows; the sheet JSON needs numeric total/limit/offset or the preview returns 400 (seen 8 Dec).',
    labels: 'Documented: setup steps. Tested: enabled on our site 22 Oct; config re-read 10 Dec.',
    transition: '"Now the author\'s view in Experience Workspace."',
    qa: 'Q: Who can do the setup?\nA: Anyone with config-write access to the site.\n\nQ: Does it need a developer?\nA: No code. Only the schedule sheet is an admin task.',
    time: '0:50',
  }));
}

// ================================================================ 6 Author workflow: schedule + unpublish (real UI)
{
  const s = base('Author workflow: schedule & unpublish');
  const b1 = img(s, 'M3-prepare-menu-crop.png', 0.5, 1.7, 4.6, 2.9, 410, 240, 'Experience Workspace editor: Prepare menu (cropped)', 0.08);
  mark(s, b1, [287, 32, 328, 73], 1, 'above');
  mark(s, b1, [52, 136, 326, 179], 2, 'right');
  mark(s, b1, [52, 183, 326, 225], 3, 'right');
  const b2 = img(s, 'M5-dialog-crop.png', 5.55, 1.7, 4.0, 3.4, 365, 295, 'Schedule Publish dialog (cropped)', 0.36);
  mark(s, b2, [42, 167, 322, 200], 4, 'below');
  mark(s, b2, [236, 223, 322, 255], 5, 'below');
  bullets(s, [
    { text: '1  Open the page; click the Prepare menu icon', size: 13 },
    { text: '2  Unpublish: removes preview and live now (type YES to confirm)', size: 13 },
    { text: '3  Schedule Publish', size: 13 },
    { text: '4  Pick date and time; time zone = your browser\'s', size: 13 },
    { text: '5  Schedule. Reopen to reschedule (old time prefilled)', size: 13 },
    { text: 'Tested 22 Oct', size: 13, bold: true, color: GREEN },
  ], { x: 9.95, y: 1.6, w: 2.9, h: 4.9 });
  s.addNotes(notes({
    say: 'This is the real author interface in Experience Workspace, from our sandbox. The author opens the page and clicks the Prepare menu, number one. From there, Unpublish, number two, takes the page down immediately, from both preview and live; you type YES to confirm. Schedule Publish, number three, opens this dialog. The author picks a date and time, number four, which uses the author\'s browser time zone, here Asia/Calcutta. Then Schedule, number five. To change it, the author reopens the dialog and the previous time is prefilled.',
    click: 'Optional live: open the test page in the editor and open the Prepare menu. Do not schedule live.',
    explain: 'Scheduling auto-previews the page (Tested: preview 404 → 200 at scheduling time). One page per dialog. No unpublish date in this dialog. The screenshots are from 22 Oct 2026, cropped to the relevant area.',
    labels: 'Tested: all five steps (22 Oct, test log A2). Figures are real screenshots from the sandbox site.',
    transition: '"And for campaign expiry, how does an author request an unpublish?"',
    time: '1:00',
  }));
}

// ================================================================ 7 Author workflow: unpublish request
{
  const s = base('Author workflow: request an unpublish');
  const b = img(s, 'E1-crontab-sheet-crop.png', 0.5, 1.7, 6.6, 4.4, 1065, 390, 'Schedule sheet in Experience Workspace: publish and unpublish rows (cropped)', 0.08);
  mark(s, b, [60, 240, 358, 262], 1, 'left');
  mark(s, b, [360, 343, 658, 367], 2, 'right');
  mark(s, b, [913, 50, 957, 94], 3, 'below');
  bullets(s, [
    { text: 'No unpublish date in the Schedule Publish dialog: expiry is a row in the schedule sheet', size: 14, bold: true },
    { text: '1  "when": e.g. at 6:30 pm on the 31st day of December in 2026 (UTC)', size: 14 },
    { text: '2  "command": unpublish /us/en/<page>; several pages, one per line', size: 14 },
    { text: '3  Preview the sheet to switch it on', size: 14 },
    { text: 'Business users: ask an admin, or ask CX Enterprise Coworker to add the row (slide 13)', size: 14 },
    { text: 'Tested 19 Oct and 8 Dec', size: 14, bold: true, color: GREEN },
  ], { x: 7.4, y: 1.6, w: 5.4, h: 4.9 });
  links(s, [['Schedule sheet commands', DOC.cron]]);
  s.addNotes(notes({
    say: 'For campaign expiry there is no unpublish date in the dialog. The unpublish request is a row in the schedule sheet, which lives in Experience Workspace like any other sheet. Column one, when: the date and time, in UTC. Column two, the command: unpublish, and the page path; you can list several pages. Then you preview the sheet, number three, and that switches the schedule on. Business users would normally ask an admin, or, as we tested, ask Coworker to add the row.',
    explain: 'The 5 rows shown are the 19 Oct test (Ema); row 5 is the scheduled unpublish of arctic-surfing, which ran on time. On 8 Dec Coworker added rows the same way, including an unpublish that removed whistler-mountain-biking at 19:05 IST. Risks: one syntax error in the shared sheet disables every row; times must be UTC; the past rows should be cleared before real use.',
    labels: 'Tested (19 Oct, 8 Dec). Figure is a real screenshot from the sandbox.',
    transition: '"Who sees these requests, and how are they managed?"',
    time: '0:50',
  }));
}

// ================================================================ 8 Reviewer workflow
{
  const s = base('Reviewer workflow: manage requests');
  const b = img(s, '10-scheduler-list-crop.png', 0.5, 1.7, 7.6, 4.3, 745, 285, 'Scheduler app: the queued request with Open and Delete (cropped)', 0.36);
  mark(s, b, [258, 216, 374, 270], 1, 'below');
  mark(s, b, [413, 230, 520, 254], 2, 'below');
  mark(s, b, [574, 229, 625, 255], 3, 'below');
  mark(s, b, [628, 229, 683, 255], 4, 'below');
  bullets(s, [
    { text: 'da.live/apps/scheduler → enter /org/site/ → Load schedules', size: 14 },
    { text: '1  Publishes on: date, time zone, countdown', size: 14 },
    { text: '2  Requested by: who raised the request', size: 14 },
    { text: '3  Open: review the previewed page that will go live', size: 14 },
    { text: '4  Delete: cancel the request (no confirmation). It never unpublishes a live page', size: 14, color: AMBER },
    { text: 'There is no approve / reject step in the scheduler', size: 14, bold: true },
    { text: 'Tested 22 Oct', size: 14, bold: true, color: GREEN },
  ], { x: 8.4, y: 1.6, w: 4.4, h: 4.9 });
  s.addNotes(notes({
    say: 'This is the reviewer\'s view: the scheduler app in Experience Workspace. It lists every pending request for the site. Number one, when it publishes, with the time zone and a countdown. Number two, who requested it. Number three, Open shows the previewed page, which is exactly what will go live. Number four, Delete cancels the request; be careful, there is no confirmation. What the scheduler does not have is an approve or reject step: anyone with access can review and cancel, but it doesn\'t hold a request until someone approves it.',
    explain: 'Screenshot from 22 Oct shows the request for /us/en/scheduled-publish-test, 12:30 PM GMT+5:30, requested by the site admin. The header also mentions snapshots ("View scheduled pages and snapshots"); scheduling snapshots is not tested. If a formal approval is needed, aem.live has a separate approval plugin (named "Request Publish" in the docs) that publishes immediately on approval; it is not set up on our sandbox.',
    labels: 'Tested (22 Oct, appendix A2 step 7). Real screenshot.',
    transition: '"What actually happens when the request runs? This is our most important finding."',
    qa: 'Q: Can a reviewer edit the time here?\nA: No. The list has Open and Delete. To change the time, reopen Schedule Publish on the page.\n\nQ: Does the list show schedule-sheet (unpublish) rows?\nA: Not confirmed. We saw editor requests in it.',
    time: '0:50',
  }));
}

// ================================================================ 9 What runs at the scheduled time
{
  const s = base('What runs at the scheduled time');
  img(s, '11b-editor-shows-v1-and-v2.jpg', 0.5, 1.6, 5.9, 3.7, 895, 724, 'Editor at run time: V1 + V2 (V2 never previewed)');
  img(s, '11-live-page-after-publish.jpg', 6.9, 1.6, 5.9, 3.7, 934, 442, 'Live page after the scheduled run: V1 only');
  s.addText('The scheduled run publishes the last PREVIEW, not the latest edit. Rule for authors: edit → preview again → (re)schedule.', { x: 0.5, y: 5.75, w: 12.3, h: 0.7, fontFace: FONT, fontSize: 16, bold: true, color: RED });
  s.addNotes(notes({
    say: 'This is the most useful thing we learned. We scheduled a page, then edited it and added a second line, but did not preview again. At the scheduled time, only the first version went live. So the scheduler publishes the last preview, not what is in the editor. The rule for authors is simple: after any edit, preview again before the go-live time, or reschedule, which previews automatically.',
    explain: 'The docs say a scheduled publish uses "the content as it exists at the time of the scheduled publish". Our test clarifies that means the previewed content. Run executed by helix@adobe.com, 7–8 s after the minute (22 Oct).',
    labels: 'Tested (22 Oct, steps 5–6 in appendix A2).',
    transition: '"Authors can also change their mind: rescheduling and cancelling."',
    time: '0:50',
  }));
}

// ================================================================ 10 Reschedule / cancel
{
  const s = base('Reschedule and cancel a request');
  img(s, '13-scheduler-list-after-delete.jpg', 0.5, 1.6, 5.9, 3.5, 941, 548, 'After Delete: the request is gone');
  img(s, '14-live-still-404-after-cancel.jpg', 6.9, 1.6, 5.9, 3.5, 1275, 1143, 'Cancelled page: still not live after its time');
  bullets(s, [
    { text: 'Reschedule: reopen Schedule Publish and change the time (re-previews). The old time is not used', size: 14 },
    { text: 'Cancel: Delete in the scheduler app. No confirmation prompt, so be careful', size: 14, color: AMBER },
    { text: 'Cancelling a request does NOT unpublish anything: a live page stays live', size: 14, bold: true },
  ], { y: 5.35, h: 1.25 });
  s.addNotes(notes({
    say: 'To reschedule, the author reopens the Schedule Publish dialog and picks a new time; the old time is not used. To cancel, someone deletes the request in the scheduler app, and the page never goes live, as you can see on the right. One distinction to keep clear: cancelling a request is not unpublishing. If the page is already live, it stays live. Cancelling only stops a future action.',
    explain: 'Tested 22 Oct: reschedule 12:25 → 12:30 IST honoured, nothing at 12:25; cancel via Delete logged as deleted-scheduled-publish; the page stayed 404 after its slot. In the schedule sheet, cancel = remove the row before its time, reschedule = change the "when" cell (Tested 19 Oct and 8 Dec, including by Coworker).',
    labels: 'Tested (appendix A2 steps 7–8).',
    transition: '"So how do we take content down, now or at a set time?"',
    time: '0:45',
  }));
}

// ================================================================ 11 Unpublishing
{
  const s = base('Unpublishing: now or at a set time');
  table(s, [
    ['Unpublish an already published page', 'Now', 'At a set time'],
    ['Scheduler (dialog + scheduler app)', NO('No: Delete only cancels a pending request'), NO('No: publish-only (Adobe source checked)')],
    ['Experience Workspace editor', T('Yes: Prepare → Unpublish (preview + live)'), NO('No: dialog is publish-only')],
    ['Experience Workspace assistant', NO('No unpublish tool documented'), NO('No: tools are publish-only')],
    ['CX Enterprise Coworker', P('Reported (has an unpublish tool); not tested'), T('Yes: schedule sheet (tested 8 Dec)')],
    ['Ema (developer view)', P('Possible via admin API; not used'), T('Yes: schedule sheet (tested 19 Oct)')],
    ['Sidekick (browser extension)', D('Yes, with publish role; keeps preview'), NO('No')],
  ], { colW: [3.4, 4.45, 4.45], fontSize: 13, rowH: 0.42, y: 1.6, maxH: 3.6 });
  s.addText('Unpublish now = Experience Workspace editor. At a set time = schedule sheet only (an admin or Coworker writes the row). No expiry from metadata.', { x: 0.5, y: 5.5, w: 12.3, h: 0.7, fontFace: FONT, fontSize: 15, bold: true, color: DARK });
  links(s, [['Unpublish', DOC.pub], ['Schedule sheet commands', DOC.cron], ['Agentic plugins', DOC.agent]]);
  s.addNotes(notes({
    say: 'Can we take down a page that is already live? From the scheduler, no: Delete in the scheduler only cancels a request that has not run yet, and the scheduler can only publish, never unpublish; I checked Adobe\'s source code for it. In the Experience Workspace editor, yes: Prepare, Unpublish, type YES, and the page is removed from preview and live immediately. The Experience Workspace assistant has no unpublish tool in the docs. Coworker reported an unpublish tool, which we have not tested; what we did test is a timed unpublish through the schedule sheet, which worked. Ema could call the admin API directly, but we keep it preview-only; it also did timed unpublish through the sheet. The Sidekick can unpublish too, with the publish role. So: unpublish now is the editor; unpublish at a set time is the schedule sheet only.',
    explain: 'Evidence (register §9, SU-01…11): Schedule Publish plugin source adobe/da-live (payload = page + publish time only); scheduler service adobe/helix-snapshot-scheduler (job only POSTs to live/snapshot; Delete removes the schedule); editor Unpublish tested 22 Oct (DELETE preview + DELETE live); scheduled unpublish via sheet 19 Oct and 8 Dec; aem.live agentic plugins tools (no unpublish); aem.live sidekick (unpublish needs the publish role, keeps preview). Sheet: UTC, 5-minute ticks, active only after it is previewed. Expiry from metadata is not a native feature.',
    labels: 'Tested: editor Unpublish, sheet unpublish, cancel. Verified in source: scheduler publish-only. Documented: assistant, Sidekick. Not tested: Coworker immediate unpublish.',
    transition: '"Business users work in Experience Workspace, so let\'s look at what it can do today."',
    qa: 'Q: If I delete a request in the scheduler, does the live page come down?\nA: No. Delete only cancels a request that has not run yet.\n\nQ: Why not let Ema unpublish directly?\nA: It is technically possible through the admin API, but we keep Ema preview-only so all live changes are controlled.',
    time: '0:50',
  }));
}

// ================================================================ 12 Experience Workspace
{
  const s = base('Experience Workspace (business users)');
  s.addText('Experience Workspace is where authors work: the editor, the Prepare menu, sheets and the scheduler app. Everything on slides 6–11 happens there.', { x: 0.5, y: 1.55, w: 12.3, h: 0.6, fontFace: FONT, fontSize: 15, bold: true, color: DARK });
  table(s, [
    ['Capability', 'Status (10 Dec)', 'Evidence'],
    ['Publish request, reschedule, cancel, Unpublish now (UI)', T('Tested'), '22 Oct, slides 6, 8–10'],
    ['Unpublish request (schedule sheet, edited in Experience Workspace)', T('Tested'), '19 Oct, 8 Dec, slide 7'],
    ['Assistant: "Publish this page Friday at 17:00", "What\'s scheduled?", cancel', D('Documented (needs the agentic plugins connector)'), 'aem.live agentic plugins'],
    ['Assistant: unpublish a live page (now or at a set time)', NO('No documented tool'), 'aem.live agentic plugins'],
    ['Assistant on our site, 22 Oct: could not schedule (no clock, sheet errors)', L('Historical; retest pending'), 'Appendix A4'],
  ], { colW: [5.6, 3.9, 2.8], fontSize: 13, y: 2.3 });
  links(s, [['Experience Workspace assistant actions', DOC.agent], ['Schedule Publish', DOC.sp]]);
  s.addNotes(notes({
    say: 'Business users work in Experience Workspace, so it gets the main focus. The native interface already covers publish requests, rescheduling, cancelling and unpublishing, and unpublish requests through the schedule sheet; we tested all of that. The assistant inside Experience Workspace is the part that is changing: the documentation now describes a connector called AEM agentic plugins. With it, the assistant can schedule a page, list and cancel what is scheduled, always asking for confirmation and acting as the signed-in user. It has no documented tool for a timed unpublish. In October the assistant could not schedule on our site; that result is now historical, because the connector was probably not set up, so I treat it as needing a retest rather than a current limitation.',
    explain: 'Assistant tools (agentic plugins doc): schedule_page_publish, get_schedule, cancel_page_publish, cancel_snapshot_publish. Retest: register the connector at da.live/apps/skills#/araji-adobe/bv-poc-wknd-aln (config write), add the skill, then run scenarios EW-01…10 in testing/scheduler/coworker-sites-internal-retest.md §B.',
    labels: 'Tested: native UI. Documented: assistant actions. Pending: assistant retest.',
    transition: '"The AI-assisted option we tested end to end is CX Enterprise Coworker."',
    qa: 'Q: Can Experience Workspace schedule an unpublish?\nA: Not in the dialog, and the documented assistant tools only schedule publishing. Timed unpublish is the schedule sheet, which you edit in Experience Workspace.\n\nQ: Why did the assistant fail in October?\nA: It reported no clock and sheet errors. The new connector gives it a scheduling tool, so the old finding should not be presented as current.',
    time: '1:00',
  }));
}

// ================================================================ 13 Coworker
{
  const s = base('CX Enterprise Coworker');
  bullets(s, [
    { text: 'Tested 8 Dec (Adobe ACS Internal org), same 8 sandbox pages:', bold: true, size: 14 },
    { text: 'Publish one page at a set time · schedule then cancel · reschedule · publish 4 pages together · publish and later unpublish', sub: true, size: 13 },
    { text: 'Result: all 5 ran on time (6:25–7:05 PM IST); the cancelled page never went live', bold: true, color: GREEN, size: 14 },
    { text: 'How: wrote rows to the schedule sheet and switched it on; supports timed unpublish. Reported an immediate unpublish tool (not tested)', size: 14 },
    { text: 'Asked for the time (no clock) and refused to guess; fixed its own first error', size: 14 },
    { text: 'Limitation: cannot read page status or open the live site, so it cannot confirm go-live itself', bold: true, color: AMBER, size: 14 },
    { text: 'Its actions show in the audit log under the user\'s account', color: GREY, size: 14 },
  ], { w: 7.4, h: 4.9 });
  img(s, 'CW-04-approved-times.jpg', 8.2, 1.6, 4.6, 4.6, 1229, 1281, 'Coworker: computed times, actions, one retry');
  s.addNotes(notes({
    say: 'CX Enterprise Coworker is the AI-assisted option I now focus on. On 8 December I gave it five tasks on our sandbox pages: publish one page at a set time, schedule and then cancel, reschedule, publish four pages together, and publish one page and unpublish it later. That is what "five out of five" means. All five ran on time, and the cancelled page never went live. Coworker does this by writing to the schedule sheet, which is why it can also unpublish on a schedule, something the editor dialog cannot do. It has no clock, so it asked me for the time and refused to guess. The big limitation: it cannot read page status or open the live site, so it cannot prove the result. We verified every run independently in the admin status and audit log. That is why, for business use, I recommend pairing Coworker with a quick check of the live page.',
    explain: 'Its actions appear in the audit log under the user\'s account, so the log cannot tell Coworker from the user. It used the guided prompt (testing/scheduler/phase6b-workspace-prompt.md), which included the current time and the schedule-sheet format. Org used on 8 Dec: Adobe ACS Internal (experience.adobe.com). Further page-URL prompts: testing/scheduler/coworker-sites-internal-retest.md.',
    labels: 'Tested 8 Dec (5/5; execution verified by the status API + audit log).',
    transition: '"Here are prompts business users can try."',
    qa: 'Q: Does Coworker use the Schedule Publish dialog?\nA: No. It cannot drive a browser; it writes requests to the schedule sheet, which also lets it unpublish on a schedule.\n\nQ: Does Coworker show who scheduled what?\nA: The audit log shows the user\'s account, not Coworker.',
    time: '1:00',
  }));
}

// ================================================================ 14 Sample prompts
{
  const s = base('Sample prompts');
  const P1 = [
    ['1 · Schedule a publish', `"Schedule the publication of https://${SITE}.aem.page/us/en/adventures/<page> on 15 December 2026 at 10:00 IST. Confirm the time in IST and UTC."`, 'CX Enterprise Coworker: tested 8 Dec'],
    ['2 · Schedule an unpublish (expiry)', `"Schedule the unpublishing of https://${SITE}.aem.page/us/en/adventures/<page> on 31 December 2026 at 23:55 IST."`, 'CX Enterprise Coworker: tested 8 Dec (timed unpublish)'],
    ['3 · Campaign window, several pages', '"Publish these 4 pages on 15 December 2026 at 10:00 IST and unpublish them on 31 December 2026 at 23:55 IST: <URL 1>, <URL 2>, <URL 3>, <URL 4>."', 'CX Enterprise Coworker: bulk and publish + unpublish tested 8 Dec'],
  ];
  P1.forEach(([h, p, st], i) => {
    const y = 1.6 + i * 1.6;
    s.addShape(pptx.ShapeType.rect, { x: 0.5, y, w: 12.3, h: 1.45, fill: { color: LIGHT }, line: { color: LINE } });
    s.addText(h, { x: 0.7, y: y + 0.08, w: 11.9, h: 0.35, fontFace: FONT, fontSize: 15, bold: true, color: RED });
    s.addText(p, { x: 0.7, y: y + 0.45, w: 11.9, h: 0.6, fontFace: 'Courier New', fontSize: 12, color: DARK });
    s.addText(st, { x: 0.7, y: y + 1.05, w: 11.9, h: 0.32, fontFace: FONT, fontSize: 11, italic: true, color: GREY });
  });
  s.addText('In the Experience Workspace assistant (with the connector, documented, not tested): "Publish this page next Monday at 09:00" · "What\'s scheduled to publish?" · "Cancel the scheduled publish for this page"', { x: 0.5, y: 6.4, w: 12.3, h: 0.5, fontFace: FONT, fontSize: 12, color: BLUE });
  s.addNotes(notes({
    say: 'Here are three prompts a business user can type. One: schedule a page to publish at a date and time, and ask the assistant to repeat the time in both time zones. Two: schedule a page to come down, for campaign expiry. Three: a whole campaign window, several pages going live together and coming down together. With Coworker, we tested all three on 8 December. In the Experience Workspace assistant, the documented prompts are shorter because it already knows the page you are on.',
    explain: 'Always give the time zone and a full date. Coworker has no clock: if you say "in 10 minutes", it will ask for the current time. A real campaign should be run on test pages first. Prompt 3 needs schedule-sheet access (Coworker); the Experience Workspace assistant tools listed in the docs do not include timed unpublish.',
    labels: 'Tested with Coworker (8 Dec; the test prompt also gave the current time). Documented: Workspace assistant prompts.',
    transition: '"Finally, what happens to images, fragments and PDFs when pages are scheduled or unpublished?"',
    time: '1:00',
  }));
}

// ================================================================ 15 Page and asset behaviour
{
  const s = base('Page and asset behaviour');
  table(s, [
    ['', 'Goes live with the page?', 'Own publish / schedule?', 'Can be unpublished?', 'After the page is unpublished'],
    ['Page', '—', T('Yes / Yes'), T('Yes (now or timed)'), '—'],
    ['Image in the page', T('Yes, on preview'), 'No own lifecycle', NO('No'), L('Still reachable by URL (re-checked 10 Dec)')],
    ['Fragment', NO('No'), T('Yes / Yes'), D('Yes, like a page'), 'Unaffected. If the page goes live first: a broken button (Tested)'],
    ['PDF', 'No (linked file)', T('Preview tested; schedule option shown'), D('Immediate Unpublish shown; timed not tested'), P('Link would 404 (not tested)')],
  ], { colW: [1.9, 2.4, 2.6, 2.4, 3.0], fontSize: 13 });
  bullets(s, [
    { text: 'Publish or schedule fragments before, or with, the pages that use them', size: 14, bold: true },
    { text: 'Keep embargoed images off previewed pages: once previewed, they are reachable by URL', size: 14, bold: true },
  ], { y: 5.25, h: 1.1 });
  links(s, [['Media (images, PDFs)', DOC.media], ['Snapshots for coordinated launches', DOC.snap]]);
  s.addNotes(notes({
    say: 'Last finding: dependencies. A page brings its own images: when the page is previewed, its images are copied to the media store and go live with it. But they cannot be unpublished, and they stay reachable by their URL even after the page is unpublished; I re-checked that today. Fragments are different: they are not published with the page. If the page goes live first, visitors see a broken button until the fragment is published, and then it fixes itself. PDFs have their own lifecycle: we previewed one and saw the Schedule Publish and Unpublish options for it, but we did not run a timed PDF unpublish. Two rules for authors: publish fragments before or with their pages, and keep embargoed images off previewed pages.',
    explain: 'Evidence: fragment tests A1–A10 (22 Oct; browser may cache the fragment 404 for up to 2 h); image tests B1–B5 (22 Oct), image URL re-checked 200 on 10 Dec under three paths; PDF tests X1–X1c (22 Oct) and status re-checked 10 Dec (preview 200, live 404). Not tested: fragment unpublished while its page is live (expected: the fragment area becomes a broken link), PDF unpublish runs. Snapshots (documented) bundle pages for a coordinated launch; scheduling a snapshot is not tested. Correction vs the previous version: PDFs do show an immediate Unpublish option; what is missing is a timed unpublish in the UI.',
    labels: 'Tested: page, image, fragment rows; PDF preview + menu. Documented: fragment unpublish. Pending: PDF unpublish runs.',
    transition: '"Let me summarise."',
    qa: 'Q: Does unpublishing a page remove its images?\nA: No. We tested it and re-checked it today: the image is still served.\n\nQ: Can we delete an image from the media store?\nA: No UI option exists, and the docs describe the media store as immutable.',
    time: '1:00',
  }));
}

// ================================================================ 16 Key findings
{
  const s = base('Key findings and next steps');
  s.addText('Verified', { x: 0.5, y: 1.55, w: 6, h: 0.35, fontFace: FONT, fontSize: 15, bold: true, color: GREEN });
  bullets(s, [
    { text: 'Publish requests work from the UI, on time, and publish the last preview', size: 14 },
    { text: 'Requests are visible (who, when) and can be rescheduled or cancelled', size: 14 },
    { text: 'Unpublish now = editor; at a set time = schedule sheet only (Coworker can raise it). The scheduler never unpublishes', size: 14 },
    { text: 'Coworker cannot confirm go-live itself', size: 14 },
    { text: 'Fragments need their own request; images outlive their page', size: 14 },
  ], { y: 1.95, w: 6.0, h: 3.6 });
  s.addText('Next', { x: 6.8, y: 1.55, w: 6, h: 0.35, fontFace: FONT, fontSize: 15, bold: true, color: RED });
  bullets(s, [
    { text: 'Retest the Experience Workspace assistant with the agentic plugins connector', size: 14 },
    { text: 'Ask product: an unpublish date in the Schedule Publish dialog?', size: 14 },
    { text: 'Clear the old test rows from the schedule sheet before real use', size: 14 },
    { text: 'Optional: the approval plugin, if requests must be approved', size: 14 },
  ], { x: 6.8, y: 1.95, w: 6.0, h: 3.6 });
  links(s, [['Schedule Publish', DOC.sp], ['Scheduling', DOC.cron], ['Agentic plugins', DOC.agent], ['Publishing', DOC.pub]], 5.9);
  s.addNotes(notes({
    say: 'To summarise. Publish requests work well from the interface and run on time, with one rule: they publish the last preview. Every request is visible, with who raised it and when it runs, and it can be rescheduled or cancelled. Unpublish requests go through the schedule sheet, and Coworker can raise them reliably, but it cannot confirm the result itself. Fragments need their own request, and images outlive their page. Next steps: re-test the Experience Workspace assistant with the new connector, ask product for an unpublish date in the dialog, and clean up the test rows. If a formal approval step is needed, there is a separate approval plugin we can evaluate.',
    transition: '"Happy to take questions. Details are in the appendix."',
    time: '1:00',
  }));
}

// ================================================================ 17 Q&A
{
  const s = base('Questions');
  s.addText([
    { text: 'ALAN RAJI MANI', options: { bold: true, fontSize: 22, breakLine: true } },
    { text: 'araji@adobe.com', options: { fontSize: 16, color: BLUE, breakLine: true } },
    { text: ' ', options: { breakLine: true } },
    { text: 'Appendix: environment and links, test logs, developer view (Ema and the schedule sheet), capability register, open items.', options: { fontSize: 14, color: GREY } },
  ], { x: 0.5, y: 2.4, w: 12.3, h: 2.5, fontFace: FONT, color: DARK });
  s.addNotes(notes({
    say: 'Thank you. Happy to take questions.',
    qa: 'Q: Where is Ema in this?\nA: Ema is a developer-oriented assistant. It ran the same schedule-sheet tests in October; that technical view is in appendix A3. For business users, Experience Workspace and Coworker are the relevant options.\n\nQ: Is any of this live on a customer site?\nA: No, everything was tested on our sandbox site.',
    time: '1:15',
  }));
}

// ================================================================ Appendix
function appendixSlide(code, topic, rows, colW, fontSize, notesText) {
  const s = base(topic, `APPENDIX ${code}  ·  ${UC.toUpperCase()}`);
  table(s, rows, { y: 1.6, colW, fontSize: fontSize || 11 });
  s.addNotes(`Reference slide, not presented. ${notesText || ''}`);
  return s;
}

{
  const s = appendixSlide('A1', 'Environment and documentation', [
    ['Item', 'Value'],
    ['Sandbox site', 'araji-adobe / bv-poc-wknd-aln (branch main); content in Experience Workspace (DA)'],
    ['Preview / live', `${SITE}.aem.page · ${SITE}.aem.live (home /us/en)`],
    ['Scheduler app', 'da.live/apps/scheduler (site registered 22 Oct)'],
    ['Schedule sheet', '/.helix/crontab: UTC, 5-minute ticks, active after Preview; 5 past rows from 19 Oct'],
    ['Request list (reviewer view)', 'da.live/apps/scheduler → /araji-adobe/bv-poc-wknd-aln/ → Load schedules'],
    ['Skills Editor (assistant connector)', 'da.live/apps/skills#/araji-adobe/bv-poc-wknd-aln'],
    ['Evidence', 'testing/scheduler/: demo-progress.md, request-publish-evidence-register.md, evidence/'],
  ], [3.3, 9.0], 12, 'Docs links are on this slide (bottom).');
  links(s, [['Schedule Publish', DOC.sp], ['Publishing', DOC.pub], ['Prepare menu', DOC.prep], ['Agentic plugins', DOC.agent], ['Scheduling', DOC.cron], ['Media', DOC.media], ['Approval plugin (separate)', DOC.rp]]);
}

appendixSlide('A2', 'Schedule Publish test log (22 Oct, IST)', [
  ['Step', 'Test', 'Result'],
  ['1', 'Is Schedule Publish enabled?', 'No: site and org config absent'],
  ['2', 'Add the "prepare" row', 'Pass: config saved and read back'],
  ['3', 'Register in the scheduler app', '"Not registered" → registered; empty queue'],
  ['4', 'Prepare menu', 'Pass: Preflight, Unpublish, Schedule Publish'],
  ['5', 'Never-previewed page, schedule for 12:00', 'Auto-preview at scheduling; dialog "Schedule (Asia/Calcutta)"'],
  ['6', 'Edit V2 after scheduling, no preview', 'Published 12:00:08 by helix@adobe.com; live = V1 only'],
  ['7', 'Schedule 12:25, reschedule to 12:30', 'Nothing at 12:25; live V1 + V2 at 12:30:07'],
  ['8', 'New page for 12:45; Delete in the list', 'No confirmation; still 404 after 12:45'],
  ['9', 'Prepare → Unpublish (page with image)', 'Preview and live removed; image still served'],
], [1.0, 5.0, 6.3], 11);

{
  const s = base('Developer view: Ema and the schedule sheet', `APPENDIX A3  ·  ${UC.toUpperCase()}`);
  s.addText('Audience note: Ema is a developer-oriented assistant (code and repository work). Business users use Experience Workspace; Coworker is the business-facing AI option.', { x: 0.5, y: 1.55, w: 12.3, h: 0.6, fontFace: FONT, fontSize: 13, bold: true, color: AMBER });
  table(s, [
    ['Item', 'Detail'],
    ['Sheet format', '"when" e.g. "at 10:30 am on the 19th day of October in 2026" (UTC) · "command" e.g. "publish /path" or "unpublish /path"; several commands per cell, one per line'],
    ['Switch on', 'Preview /.helix/crontab.json. The sheet JSON needs numeric total/limit/offset (else 400)'],
    ['Ema test (19 Oct)', 'The same 5 tasks as Coworker on other pages: all passed; verified by status API + audit log'],
    ['Limits', 'No list of queued sheet jobs; one syntax error disables every row; runs show in the audit log only as index/sitemap side effects'],
  ], { y: 2.3, colW: [2.4, 9.9], fontSize: 12 });
  s.addNotes('Reference slide, not presented. Ema is kept only as the technical point of view, as requested in the review.');
}

appendixSlide('A4', 'Experience Workspace assistant, 22 Oct', [
  ['Step', 'Observation'],
  ['1', 'Pre-check meant to change nothing re-previewed all 8 pages, twice'],
  ['2', 'Read the schedule sheet after 3 errors; listed its rows correctly'],
  ['3', '"No real-time clock": "I cannot schedule a publish action"'],
  ['4', 'Given an exact time: 3 more errors; then said it cannot read or write the sheet'],
  ['5', 'Fallback row had a past date (Jul 2025) and a wrong activation step'],
  ['6', 'No schedule created, no page published'],
  ['Status', 'HISTORICAL. The assistant has since gained documented scheduling tools (agentic plugins). Retest pending'],
], [1.4, 10.9], 12);

appendixSlide('A5', 'CX Enterprise Coworker test log (8 Dec, IST)', [
  ['Step', 'Observation'],
  ['1', 'Read-only check: Document Authoring tools; status API and aem.page/aem.live blocked; read the 5 sheet rows correctly'],
  ['2', 'Approval sent with a placeholder instead of the time: refused to guess. Resent with 18:02 → first slot 18:25'],
  ['3', 'Wrote 6 rows; first switch-on rejected (missing number field); fixed by itself; second try OK'],
  ['4', 'Cancelled one row and moved another; read back all rows; old rows intact'],
  ['5', 'Runs: 18:25 · cancelled page never live · rescheduled page 18:45 only · 4 pages 18:50 · publish 18:50 + unpublish 19:05'],
  ['6', 'Final report listed the retry and its limits; labelled go-live evidence "user-reported"'],
  ['7', 'Clean-up on request: removed only its rows (checked)'],
], [1.4, 10.9], 12);

appendixSlide('A6', 'Fragment, image and PDF tests', [
  ['Test', 'Result', 'Date'],
  ['Preview / schedule a page that uses a fragment', 'Fragment not previewed or published with it; page shows a broken button', '22 Oct'],
  ['Schedule the fragment alone', 'Page fixed itself, without republishing', '22 Oct'],
  ['Browser cache of the fragment 404', 'Up to 2 h (max-age 7200)', '22 Oct'],
  ['New image in a page, scheduled', 'Copied to the media store on preview; live with the page', '22 Oct'],
  ['Image after the page is unpublished', 'Still 200 on preview and live, under any path', '22 Oct · re-checked 10 Dec'],
  ['PDF in the media viewer', 'Preview works; Prepare menu: Preflight, Unpublish, Schedule Publish', '22 Oct'],
  ['PDF state today', 'Preview 200, live 404 (never published)', '10 Dec'],
], [4.4, 6.0, 1.9], 12);

appendixSlide('A7', 'Capability register', [
  ['Capability', 'Status'],
  ['Schedule Publish: schedule, reschedule, cancel; auto-preview; publishes last preview', 'Tested'],
  ['Unpublish now (Prepare menu) / Sidekick', 'Tested / Documented'],
  ['Scheduler unpublishes a live page (Delete or schedule)', 'No: Delete only cancels; service is publish-only (source checked)'],
  ['Experience Workspace assistant unpublish', 'No tool documented'],
  ['Coworker immediate unpublish', 'Reported; not tested'],
  ['Timed unpublish via schedule sheet', 'Tested (19 Oct, 8 Dec)'],
  ['Request list: requested by, publishes on, Open, Delete', 'Tested'],
  ['Unpublish date in the Schedule Publish dialog', 'Not available'],
  ['Experience Workspace assistant scheduling (agentic plugins)', 'Documented; retest pending'],
  ['CX Enterprise Coworker: 5 scheduling tasks via schedule sheet', 'Tested 8 Dec; can\'t verify go-live itself'],
  ['Separate approval plugin (aem.live "Request Publish")', 'Documented; not used / not set up'],
  ['Fragment with page / image with page / image after unpublish', 'Tested: No / Yes / still reachable'],
  ['PDF unpublish runs; snapshot scheduling; metadata expiry', 'Not tested / Not tested / Not native'],
], [8.3, 4.0], 11);

appendixSlide('A8', 'Open items and sandbox state', [
  ['Item', 'State / action'],
  ['Experience Workspace assistant', 'Register the agentic plugins connector; run retest scenarios 1–10'],
  ['Coworker extra prompts', 'Page-URL and status prompts ready (optional)'],
  ['Live test pages', '6 adventure pages from 8 Dec, scheduled-publish-test, sched-frag-page + fragment'],
  ['Schedule sheet', '5 past rows (19 Oct): clear before real use'],
  ['Product questions', 'Unpublish date in the dialog? Expiry for media? Does the request list show sheet rows?'],
], [3.0, 9.3], 12);

{
  const TEST = {
    'M3-prepare-menu-schedule-publish.jpg': 'A2 · 4', 'M5-schedule-dialog-asia-calcutta.jpg': 'A2 · 5', 'M3-prepare-menu-crop.png': 'A2 · 4', 'M5-dialog-crop.png': 'A2 · 5', '10-scheduler-list-crop.png': 'A2 · 7', 'E1-crontab-sheet-crop.png': 'A3', '11b-editor-shows-v1-and-v2.jpg': 'A2 · 6', '11-live-page-after-publish.jpg': 'A2 · 6',
    '10-scheduler-list-pending.jpg': 'A2 · 7', '13-scheduler-list-after-delete.jpg': 'A2 · 8', '14-live-still-404-after-cancel.jpg': 'A2 · 8', 'E1-crontab-sheet.jpg': 'A3', 'CW-04-approved-times.jpg': 'A5 · 2–3',
  };
  const s = base('Figure index', `APPENDIX A9  ·  ${UC.toUpperCase()}`);
  table(s, [['Fig.', 'Slide', 'Shows', 'Log · step']].concat(FIGS.map((f) => [String(f.fig), String(f.slide), f.caption, TEST[f.file] || ''])), { colW: [0.8, 0.8, 8.4, 2.3], fontSize: 11, y: 1.6 });
  s.addText('All figures are real screenshots from the sandbox site (testing/scheduler/evidence/).', { x: 0.5, y: 6.6, w: 12.3, h: 0.3, fontFace: FONT, fontSize: 10, color: GREY });
  s.addNotes('Reference slide, not presented. Maps every figure to its test.');
}

pptx.writeFile({ fileName: OUT }).then((f) => {
  console.log('written', f, `slides=${n}`, `figures=${FIGS.length}`);
  console.log(WARN.length ? `FIT WARNINGS:\n${WARN.join('\n')}` : 'fit check: no warnings');
});

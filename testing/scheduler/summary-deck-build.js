/* Builds testing/scheduler/Request-Publish-POC-Summary.pptx (4-slide POC summary)
 * Helpers copied from deck-build.js (full 26-slide deck).
 * Request Publish revamp, 10 Dec 2026 (after the review feedback).
 * Previous builder: archive/deck-build-2026-12-08.js
 * Run: npm i --prefix /tmp/deckbuild pptxgenjs@3
 *      NODE_PATH=/tmp/deckbuild/node_modules node testing/scheduler/deck-build.js
 */
const PptxGenJS = require('pptxgenjs');

const EV = `${__dirname}/evidence/`;
const OUT = `${__dirname}/Request-Publish-POC-Summary.pptx`;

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
pptx.title = 'Request Publish: POC summary';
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
function img(s, file, x, y, maxW, maxH, pxW, pxH, caption) {
  let cap = caption;
  if (cap) { FIGS.push({ fig: FIGS.length + 1, file, caption, slide: n }); cap = `Figure ${FIGS.length}: ${caption}`; }
  const r = Math.min(maxW / pxW, maxH / pxH);
  const w = pxW * r; const h = pxH * r;
  const ox = x + (maxW - w) / 2;
  s.addImage({ path: EV + file, x: ox, y, w, h, altText: cap || 'Screenshot' });
  s.addShape(pptx.ShapeType.rect, { x: ox, y, w, h, fill: { type: 'none' }, line: { color: LINE, width: 0.75 } });
  if (cap) s.addText(cap, { x: x - 0.2, y: y + h + 0.03, w: maxW + 0.4, h: 0.28, fontFace: FONT, fontSize: 9, italic: true, color: GREY, align: 'center' });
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


// ================================================================ S1 Use case and how it works
{
  const s = base('Use case and how it works', 'POC SUMMARY  ·  1 / 4');
  s.addText('ALAN RAJI MANI  ·  araji@adobe.com  ·  10 Dec 2026', { x: 6.4, y: 0.3, w: 5.0, h: 0.3, fontFace: FONT, fontSize: 10, color: GREY, align: 'right' });
  s.addText('Problem: campaign content must go live at an exact time and come down when the offer ends, without someone clicking Publish at midnight.', { x: 0.5, y: 1.55, w: 12.3, h: 0.6, fontFace: FONT, fontSize: 15, bold: true, color: DARK });
  s.addText('Publish request', { x: 0.5, y: 2.3, w: 6, h: 0.3, fontFace: FONT, fontSize: 13, bold: true, color: DARK });
  box(s, 'Author: Prepare →\nSchedule Publish', 0.5, 2.65, 2.7, 0.85, DARK, 'FFFFFF', 12);
  arrow(s, 3.25, 3.07, 3.75);
  box(s, 'Auto-preview;\nrequest queued', 3.8, 2.65, 2.7, 0.85, '505050', 'FFFFFF', 12);
  arrow(s, 6.55, 3.07, 7.05);
  box(s, 'At the set time:\npreview → live', 7.1, 2.65, 2.7, 0.85, RED, 'FFFFFF', 12);
  arrow(s, 9.85, 3.07, 10.35);
  box(s, 'Live on time', 10.4, 2.65, 2.4, 0.85, GREEN, 'FFFFFF', 12);
  s.addText('Unpublish request (campaign expiry)', { x: 0.5, y: 3.7, w: 6, h: 0.3, fontFace: FONT, fontSize: 13, bold: true, color: DARK });
  box(s, 'Admin or Coworker:\nunpublish row in sheet', 0.5, 4.05, 2.7, 0.85, DARK, 'FFFFFF', 12);
  arrow(s, 3.25, 4.47, 3.75);
  box(s, 'Sheet switched on\n(preview)', 3.8, 4.05, 2.7, 0.85, '505050', 'FFFFFF', 12);
  arrow(s, 6.55, 4.47, 7.05);
  box(s, 'At the set time:\npage removed', 7.1, 4.05, 2.7, 0.85, RED, 'FFFFFF', 12);
  arrow(s, 9.85, 4.47, 10.35);
  box(s, 'Off live on time', 10.4, 4.05, 2.4, 0.85, GREEN, 'FFFFFF', 12);
  table(s, [
    ['Setup (once, configuration only, no code)', 'Our sandbox'],
    ['Schedule Publish: one "prepare" config row + register the site in the scheduler app', T('Enabled, tested')],
    ['Unpublish requests: schedule sheet /.helix/crontab (UTC, 5-minute ticks, switched on by preview)', T('Available, tested')],
  ], { y: 5.1, colW: [9.8, 2.5], fontSize: 12, maxH: 1.45 });
  links(s, [['Schedule Publish', DOC.sp], ['Schedule sheet', DOC.cron], ['Unpublish', DOC.pub]]);
  s.addNotes(notes({
    say: 'My use case is Request Publish: business users raising a request to publish content at a set time, or to take it down when a campaign ends. There are two request types. A publish request: the author opens the Prepare menu in Experience Workspace and picks Schedule Publish; the page is previewed automatically, the request is queued, and at the set time the preview is copied to live. An unpublish request for campaign expiry: there is no button for that today, so it is a row in the schedule sheet, written by an admin or by Coworker, and the page is removed at that time. Setup is configuration only: one row in the Prepare config plus a one-click site registration, and the schedule sheet for unpublishing. Both are in place and tested on our sandbox. Full setup steps are in the linked docs.',
    explain: 'Terminology: "Request Publish" is our use-case name (we raise scheduled requests). Product UI names: Schedule Publish, Unpublish, scheduler app, schedule sheet. aem.live also has a separate approval plugin named "Request Publish" (approve & publish now, no date): not used here. Evidence: full deck slides 2–5, 11.',
    transition: '"Here is what the author and the reviewer actually see."',
    time: '2:00',
  }));
}

// Numbered badge centred ON the top edge of a red box drawn around a UI control (pixel rect on the image).
function mark(s, box, px, num) {
  const [x1, y1, x2, y2] = px;
  const bx = box.x + x1 * box.r; const by = box.y + y1 * box.r;
  const bw = (x2 - x1) * box.r; const bh = (y2 - y1) * box.r;
  s.addShape(pptx.ShapeType.rect, { x: bx - 0.03, y: by - 0.03, w: bw + 0.06, h: bh + 0.06, fill: { type: 'none' }, line: { color: RED, width: 2.5 } });
  const d = 0.28;
  const cx = bx + bw / 2 - d / 2; const cy = by + bh + 0.05;
  s.addShape(pptx.ShapeType.ellipse, { x: cx, y: cy, w: d, h: d, fill: { color: RED }, line: { color: 'FFFFFF', width: 1 } });
  s.addText(String(num), { x: cx, y: cy, w: d, h: d, fontFace: FONT, fontSize: 12, bold: true, color: 'FFFFFF', align: 'center', valign: 'middle', margin: 0 });
}

// ================================================================ S2 Author and reviewer workflow
{
  const s = base('Author and reviewer workflow', 'POC SUMMARY  ·  2 / 4');
  // Author (left)
  s.addText('Author: raise the request', { x: 0.5, y: 1.55, w: 4.6, h: 0.32, fontFace: FONT, fontSize: 14, bold: true, color: DARK });
  s.addText('Page → Prepare menu → Schedule Publish', { x: 0.5, y: 1.88, w: 4.6, h: 0.3, fontFace: FONT, fontSize: 12, color: GREY });
  const a = img(s, 'M5-dialog-crop.png', 0.5, 2.3, 4.2, 2.3, 365, 295, null);
  s.addText('Figure 1: Schedule Publish dialog (cropped)', { x: 0.5, y: 4.78, w: 4.2, h: 0.25, fontFace: FONT, fontSize: 9, italic: true, color: GREY, align: 'center' });
  mark(s, a, [42, 167, 322, 200], 1);
  mark(s, a, [236, 223, 322, 255], 2);
  // Reviewer (right)
  s.addText('Reviewer: see and manage requests', { x: 5.0, y: 1.55, w: 7.8, h: 0.32, fontFace: FONT, fontSize: 14, bold: true, color: DARK });
  s.addText('da.live/apps/scheduler → Load schedules', { x: 5.0, y: 1.9, w: 7.8, h: 0.3, fontFace: FONT, fontSize: 12, color: GREY });
  const b = img(s, '10-scheduler-list-crop.png', 5.0, 2.3, 7.8, 2.3, 745, 285, null);
  s.addText('Figure 2: Scheduler app, the queued request (cropped)', { x: 5.0, y: 4.78, w: 7.8, h: 0.25, fontFace: FONT, fontSize: 9, italic: true, color: GREY, align: 'center' });
  mark(s, b, [258, 216, 374, 270], 3);
  mark(s, b, [413, 230, 520, 254], 4);
  mark(s, b, [574, 229, 625, 255], 5);
  mark(s, b, [628, 229, 683, 255], 6);
  // Legend for the numbers
  table(s, [
    ['#', 'Author', '#', 'Reviewer'],
    ['1', 'Date and time (browser time zone)', '3', 'Publishes on (time zone + countdown)'],
    ['2', 'Schedule (reopen to reschedule)', '4', 'Requested by'],
    ['', 'Unpublish now: Prepare → Unpublish', '5 / 6', 'Open = review the preview · Delete = cancel (no confirmation)'],
  ], { x: 0.5, y: 5.05, w: 12.3, colW: [0.45, 4.6, 0.75, 6.5], fontSize: 11, rowH: 0.27, maxH: 1.15 });
  s.addText([
    { text: 'Key rule (tested): ', options: { bold: true, color: RED } },
    { text: 'a request publishes the last PREVIEW, not later edits. Cancelling never unpublishes a live page. No approve/reject step.', options: { color: DARK } },
  ], { x: 0.5, y: 6.25, w: 12.3, h: 0.4, fontFace: FONT, fontSize: 12 });
  legend(s, 6.72);
  s.addNotes(notes({
    say: 'This is the real interface, from our sandbox. On the left, the author: on the page, open the Prepare menu and choose Schedule Publish. Number one is the date and time, which uses the author\'s browser time zone; number two, Schedule. To change it, reopen the dialog. To take a page down immediately, Prepare and Unpublish. On the right, the reviewer: the scheduler app lists every request. Number three, when it publishes, with the time zone and a countdown. Number four, who requested it. Number five, Open, to review the exact preview that will go live, and number six, Delete, to cancel; there is no confirmation on Delete. The key rule we found: a request publishes the last preview, not later edits, so authors must preview again after editing. Cancelling never unpublishes a page that is already live, and the scheduler has no approve or reject step.',
    explain: 'Tested 22 Oct: auto-preview at scheduling; run 7–8 s after the minute by helix@adobe.com; reschedule honoured (old time not used); Delete cancelled the publish (page stayed 404). Screenshots are real (22 Oct), cropped to the relevant area; full screenshots are in the 26-slide deck (slides 6 and 8).',
    labels: 'Tested: every statement on this slide.',
    transition: '"Business users work in Experience Workspace, and the AI option we tested is Coworker."',
    time: '2:00',
  }));
}

// ================================================================ S3 Publish and unpublish results
{
  const s = base('Publish and unpublish results', 'POC SUMMARY  ·  3 / 4');
  table(s, [
    ['', 'Experience Workspace editor + scheduler', 'Experience Workspace assistant', 'CX Enterprise Coworker', 'Ema (developer view)'],
    ['Publish at a set time', T('Yes: Schedule Publish'), D('Documented (connector)'), T('Yes (tested 8 Dec)'), T('Yes (tested 19 Oct)')],
    ['Several pages at once', L('One page per dialog'), P('Not tested'), T('Yes: 4 pages, one request'), T('Yes: 4 pages, one row')],
    ['Reschedule / cancel', T('Yes (tested)'), D('Cancel documented'), T('Yes (tested)'), T('Yes (tested)')],
    ['Unpublish a live page now', T('Yes: Prepare → Unpublish'), NO('No tool documented'), P('Reported; not tested'), P('Possible; not used')],
    ['Unpublish at a set time', NO('No: publish-only'), NO('No'), T('Yes: schedule sheet'), T('Yes: schedule sheet')],
    ['Confirms go-live itself', 'Author checks the live page', P('Not tested'), L('No: can\'t read status'), T('Yes: status + audit log')],
  ], { y: 1.55, colW: [2.3, 2.5, 2.5, 2.5, 2.5], fontSize: 11, rowH: 0.33, maxH: 2.9 });
  s.addText('Scheduler: Delete only cancels a request that has not run yet; it never takes a live page down. Assistant column = documented tools; retest pending.', { x: 0.5, y: 4.5, w: 12.3, h: 0.3, fontFace: FONT, fontSize: 10, italic: true, color: GREY });
  s.addShape(pptx.ShapeType.rect, { x: 0.5, y: 4.88, w: 12.3, h: 1.45, fill: { color: LIGHT }, line: { color: LINE } });
  s.addText('Sample prompts (CX Enterprise Coworker, tested 8 Dec)', { x: 0.7, y: 4.95, w: 11.9, h: 0.3, fontFace: FONT, fontSize: 12, bold: true, color: RED });
  s.addText([
    { text: '1  "Schedule the publication of <page URL> on 15 December 2026 at 10:00 IST. Confirm the time in IST and UTC."', options: { breakLine: true } },
    { text: '2  "Schedule the unpublishing of <page URL> on 31 December 2026 at 23:55 IST."', options: { breakLine: true } },
    { text: '3  "Publish these 4 pages on 15 December at 10:00 IST and unpublish them on 31 December at 23:55 IST: <URLs>."', options: {} },
  ], { x: 0.7, y: 5.27, w: 11.9, h: 1.0, fontFace: 'Courier New', fontSize: 10.5, color: DARK, valign: 'top', paraSpaceAfter: 3 });
  links(s, [['Experience Workspace assistant actions', DOC.agent], ['Unpublish', DOC.pub], ['Schedule sheet', DOC.cron]], 6.42);
  s.addNotes(notes({
    say: 'Here are all the results in one place, publishing and unpublishing. Business users work in Experience Workspace, so that column comes first. In the editor, publishing at a set time works with Schedule Publish, one page per dialog, and reschedule and cancel work. To take a live page down now, the author uses Prepare and Unpublish. What the editor and its scheduler cannot do is unpublish at a set time: the scheduler only publishes, and Delete in the scheduler only cancels a pending request; it never takes a live page down. The Experience Workspace assistant, with the new agentic plugins connector, is documented to schedule and cancel publishes, but has no unpublish tool; we still need to retest it. CX Enterprise Coworker did everything we asked on 8 December, including four pages in one request and a timed unpublish through the schedule sheet. It reported an unpublish tool for immediate takedown, which we have not tested, and it cannot check page status itself. Ema, our developer-oriented agent, got the same scheduling results and can verify them, but it is only the technical view here. And these are three prompts that worked with Coworker.',
    explain: 'Evidence: editor and scheduler tests 22 Oct (Schedule Publish, reschedule, Delete = cancel, Prepare → Unpublish removed preview + live); scheduler publish-only verified in Adobe source (adobe/da-live plugin payload, adobe/helix-snapshot-scheduler worker only POSTs to live/snapshot); assistant tools from aem.live agentic plugins (schedule_page_publish, get_schedule, cancel_page_publish, cancel_snapshot_publish; no unpublish); Coworker 8 Dec (Adobe ACS Internal org, verified by status API + audit log); Ema 19 Oct workbook. Ema could unpublish immediately via the admin API, but stays preview-only by our rule. Register: SU-01…11, CW-01…08.',
    labels: 'Tested: editor + scheduler, Coworker, Ema. Documented: assistant. Not tested: Coworker immediate unpublish, assistant.',
    transition: '"Last slide: what happens to images, fragments and PDFs, and what we recommend."',
    qa: 'Q: If I delete a request in the scheduler, does the live page come down?\nA: No. Delete only cancels a request that has not run yet.\n\nQ: How do I unpublish at a set time today?\nA: Only with the schedule sheet, which Coworker can write for you.\n\nQ: Is Coworker the same as Experience Workspace?\nA: No. Coworker is a separate app on experience.adobe.com; Experience Workspace is the authoring environment with its own assistant.',
    time: '2:15',
  }));
}

// ================================================================ S4 Assets, findings, next steps
{
  const s = base('Assets, findings and next steps', 'POC SUMMARY  ·  4 / 4');
  table(s, [
    ['Asset', 'Goes live with the page?', 'After the page is unpublished'],
    ['Image in the page', T('Yes (on preview)'), L('Still reachable by URL (re-checked 10 Dec)')],
    ['Fragment', NO('No: needs its own request'), 'Unaffected; page first = broken button until the fragment is live'],
    ['PDF', 'No: own lifecycle (Schedule Publish offered)', P('Timed unpublish not tested')],
  ], { y: 1.6, colW: [2.4, 4.0, 5.9], fontSize: 12, rowH: 0.36, maxH: 1.7 });
  s.addText('Findings', { x: 0.5, y: 3.55, w: 6, h: 0.32, fontFace: FONT, fontSize: 14, bold: true, color: GREEN });
  bullets(s, [
    { text: 'Publishing at a set time is reliable from the UI', size: 13 },
    { text: 'Unpublish now = editor; at a set time = schedule sheet only (Coworker can do it)', size: 13 },
    { text: 'Publish fragments before or with their pages', size: 13 },
    { text: 'Keep embargoed images off previewed pages', size: 13 },
  ], { y: 3.9, w: 6.0, h: 2.5 });
  s.addText('Next steps', { x: 6.8, y: 3.55, w: 6, h: 0.32, fontFace: FONT, fontSize: 14, bold: true, color: RED });
  bullets(s, [
    { text: 'Product ask: an unpublish date in Schedule Publish', size: 13 },
    { text: 'Retest the Experience Workspace assistant (agentic plugins connector)', size: 13 },
    { text: 'Optional: test Coworker\'s immediate unpublish on a test page', size: 13 },
    { text: 'Clear old test rows from the schedule sheet before real use', size: 13 },
  ], { x: 6.8, y: 3.9, w: 6.0, h: 2.5 });
  links(s, [['Schedule Publish', DOC.sp], ['Scheduling', DOC.cron], ['Media', DOC.media], ['Agentic plugins', DOC.agent]]);
  s.addNotes(notes({
    say: 'Finally, dependencies. Images inside a page go live with it, but they cannot be unpublished and stay reachable by URL even after the page is gone; I re-checked that. Fragments are not published with the page: they need their own request, otherwise visitors see a broken button until the fragment is live. PDFs have their own lifecycle and offer Schedule Publish; we did not test a timed PDF unpublish. To sum up: publishing at a set time is reliable from the interface; unpublishing now is done in the editor, and at a set time only through the schedule sheet, which Coworker can handle; publish fragments first; keep embargoed images off previewed pages. Next, a product ask for an unpublish date in Schedule Publish, a retest of the Experience Workspace assistant with the new connector, and optionally a test of Coworker\'s immediate unpublish. Thank you, happy to take questions; the full deck has all the evidence.',
    explain: 'Evidence: fragment tests 22 Oct (browser may cache the fragment 404 for up to 2 h); image tests 22 Oct, re-checked 10 Dec under three paths (all 200); PDF preview and Prepare menu 22 Oct (Preflight, Unpublish, Schedule Publish). Full deck slide 15, appendix A6.',
    labels: 'Tested: image and fragment rows, PDF menu. Pending: PDF timed unpublish, assistant retest, Coworker immediate unpublish.',
    time: '1:45',
  }));
}

pptx.writeFile({ fileName: OUT }).then((f) => {
  console.log('written', f, `slides=${n}`, `figures=${FIGS.length}`);
  console.log(WARN.length ? `FIT WARNINGS:\n${WARN.join('\n')}` : 'fit check: no warnings');
});

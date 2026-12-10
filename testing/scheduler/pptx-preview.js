// Approximate renderer: one pptx slide -> absolutely positioned HTML (96 px per inch), for layout QA only.
const fs = require('fs');
const JSZip = require('jszip');

const EMU = 914400; const PX = 96;
const px = (v) => (Number(v) / EMU) * PX;
const attr = (s, name) => { const m = s.match(new RegExp(`${name}="([^"]*)"`)); return m ? m[1] : null; };
const esc = (t) => t.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&')
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function paras(txBody) {
  const out = [];
  for (const p of txBody.match(/<a:p>[\s\S]*?<\/a:p>|<a:p\/>/g) || []) {
    const bullet = /<a:buChar/.test(p) || /<a:buAutoNum/.test(p);
    const lvl = Number(attr(p.match(/<a:pPr[^>]*>/)?.[0] || '', 'lvl') || 0);
    const algn = attr(p.match(/<a:pPr[^>]*>/)?.[0] || '', 'algn');
    let html = '';
    for (const r of p.match(/<a:r>[\s\S]*?<\/a:r>/g) || []) {
      const rpr = r.match(/<a:rPr[^>]*>/)?.[0] || '';
      const sz = attr(rpr, 'sz'); const b = attr(rpr, 'b') === '1'; const i = attr(rpr, 'i') === '1';
      const col = r.match(/<a:solidFill><a:srgbClr val="([0-9A-Fa-f]{6})"/)?.[1];
      const face = r.match(/<a:latin typeface="([^"]+)"/)?.[1];
      const t = (r.match(/<a:t>([\s\S]*?)<\/a:t>/) || [])[1] || '';
      html += `<span style="${sz ? `font-size:${Number(sz) / 100}pt;` : ''}${b ? 'font-weight:bold;' : ''}${i ? 'font-style:italic;' : ''}${col ? `color:#${col};` : ''}${face ? `font-family:'${face}';` : ''}">${esc(t)}</span>`;
    }
    out.push(`<div style="margin:0 0 4px ${lvl * 18}px;${algn === 'ctr' ? 'text-align:center;' : algn === 'r' ? 'text-align:right;' : ''}">${bullet ? '▪ ' : ''}${html || '&nbsp;'}</div>`);
  }
  return out.join('');
}

async function render(pptxPath, slideNo) {
  const zip = await JSZip.loadAsync(fs.readFileSync(pptxPath));
  const xml = await zip.file(`ppt/slides/slide${slideNo}.xml`).async('string');
  const rels = await zip.file(`ppt/slides/_rels/slide${slideNo}.xml.rels`).async('string');
  const relMap = {};
  for (const m of rels.matchAll(/<Relationship [^>]*Id="([^"]+)"[^>]*Target="([^"]+)"/g)) relMap[m[1]] = m[2];
  const els = [];
  const tree = xml.match(/<p:spTree>([\s\S]*)<\/p:spTree>/)[1];
  const parts = tree.match(/<p:(sp|pic|graphicFrame|cxnSp)>[\s\S]*?<\/p:\1>/g) || [];
  for (const part of parts) {
    const off = part.match(/<a:off x="(\d+)" y="(\d+)"\/>/); const ext = part.match(/<a:ext cx="(\d+)" cy="(\d+)"\/>/);
    if (!off || !ext) continue;
    const [x, y, w, h] = [px(off[1]), px(off[2]), px(ext[1]), px(ext[2])];
    const base = `position:absolute;left:${x}px;top:${y}px;width:${w}px;height:${h}px;box-sizing:border-box;`;
    if (part.startsWith('<p:pic>')) {
      const rid = part.match(/r:embed="([^"]+)"/)[1];
      const target = relMap[rid].replace('../', 'ppt/');
      const data = await zip.file(target).async('base64');
      const mime = target.endsWith('.png') ? 'image/png' : 'image/jpeg';
      els.push(`<img style="${base}" src="data:${mime};base64,${data}">`);
    } else if (part.startsWith('<p:graphicFrame>')) {
      const cols = [...part.matchAll(/<a:gridCol w="(\d+)"/g)].map((m) => px(m[1]));
      let t = `<table style="${base}height:auto;border-collapse:collapse;table-layout:fixed;font-family:Arial;">`;
      t += `<colgroup>${cols.map((c) => `<col style="width:${c}px">`).join('')}</colgroup>`;
      for (const tr of part.match(/<a:tr [\s\S]*?<\/a:tr>/g) || []) {
        const rh = px(attr(tr, 'h'));
        t += `<tr style="height:${rh}px">`;
        for (const tc of tr.match(/<a:tc>[\s\S]*?<\/a:tc>/g) || []) {
          const fill = tc.match(/<a:tcPr[\s\S]*?<a:solidFill><a:srgbClr val="([0-9A-Fa-f]{6})"/)?.[1];
          const tb = tc.match(/<a:txBody>[\s\S]*?<\/a:txBody>/)?.[0] || '';
          t += `<td style="border:0.5pt solid #D9D9D9;padding:3px 5px;vertical-align:middle;${fill ? `background:#${fill};` : ''}">${paras(tb)}</td>`;
        }
        t += '</tr>';
      }
      els.push(`${t}</table>`);
    } else {
      const prst = attr(part.match(/<a:prstGeom[^>]*>/)?.[0] || '', 'prst');
      const spPr = part.match(/<p:spPr>[\s\S]*?<\/p:spPr>/)?.[0] || '';
      const fill = spPr.replace(/<a:ln[\s\S]*?<\/a:ln>/, '').match(/<a:solidFill><a:srgbClr val="([0-9A-Fa-f]{6})"/)?.[1];
      const ln = spPr.match(/<a:ln( w="(\d+)")?[^>]*>[\s\S]*?<a:srgbClr val="([0-9A-Fa-f]{6})"/);
      const lw = ln && ln[2] ? Math.max(1, (Number(ln[2]) / 12700) * 1.33) : 1;
      let style = base;
      if (prst === 'line') style += `border-top:${lw}px solid #${ln ? ln[3] : '888'};height:0;`;
      else {
        if (fill) style += `background:#${fill};`;
        if (ln && !/<a:noFill\/><\/a:ln>/.test(spPr)) style += `border:${lw}px solid #${ln[3]};`;
        if (prst === 'ellipse') style += 'border-radius:50%;';
        if (prst === 'roundRect') style += 'border-radius:8px;';
      }
      const tb = part.match(/<p:txBody>[\s\S]*?<\/p:txBody>/)?.[0];
      let inner = '';
      if (tb) {
        const anchor = attr(tb.match(/<a:bodyPr[^>]*>/)?.[0] || '', 'anchor');
        const jc = anchor === 'ctr' ? 'center' : anchor === 'b' ? 'flex-end' : 'flex-start';
        inner = `<div style="position:absolute;inset:0;padding:4.8px 9.6px;display:flex;flex-direction:column;justify-content:${jc};font-family:Arial;overflow:visible;">${paras(tb)}</div>`;
      }
      els.push(`<div style="${style}">${inner}</div>`);
    }
  }
  return `<div style="position:relative;width:1280px;height:720px;background:#fff;overflow:hidden;font-family:Arial;outline:1px solid #ccc">${els.join('\n')}</div>`;
}

(async () => {
  const [pptxPath, out, ...slides] = process.argv.slice(2);
  const pages = [];
  for (const s of slides) pages.push(`<h3 style="font-family:Arial">Slide ${s}</h3>${await render(pptxPath, s)}`);
  fs.writeFileSync(out, `<html><body style="margin:10px;background:#eee">${pages.join('<br>')}</body></html>`);
  console.log('html', out, fs.statSync(out).size);
})();

/**
 * Remark plugin that turns a ```chart fenced block into an inline SVG chart
 * drawn at build time, with the numbers as a plain HTML table underneath.
 *
 * Why: the RSS feed carries full post HTML, and feed readers drop the site's
 * CSS. CSS-drawn bars vanish there ("Cache reads7.53B"). Here the shapes are
 * SVG with their own colours, and all words and numbers are either HTML or
 * fixed-size SVG text, so nothing shrinks on a phone.
 *
 * Bars become a table (label, bar, value). Columns become one fluid SVG plus
 * a collapsed table of the numbers, in case a reader strips the SVG.
 *
 * In markdown:
 *
 *   ```chart
 *   type: bars                 (bars = horizontal, columns = vertical)
 *   title: Cache reads dwarf everything else
 *   caption: Bars to scale. All sessions, 6 Nov to 7 Dec 2026.
 *   columns: Type, Tokens      (table headings, optional)
 *   ticks: 7                   (columns only: label every 7th column)
 *   ---
 *   ! Cache reads: 7.53B       (! marks the one bar the text is about)
 *   Cache writes: 94.7M
 *   Output: 19.0M
 *   Input: 51K
 *   ```
 *
 * Values take K, M or B suffixes and are drawn to scale against the largest.
 *
 * Rule: every component must read fine as plain HTML, with no stylesheet.
 */

const QUIET = '#8a857f'; // reads on both black and white feed reader backgrounds
const ACCENT = '#d97706';
const FONT = "system-ui, -apple-system, 'Segoe UI', Roboto, Arial, sans-serif";

let chartCount = 0;

function esc(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function toNumber(text) {
  const m = String(text).trim().replace(/,/g, '').match(/^(-?[\d.]+)\s*([KMB])?/i);
  if (!m) throw new Error(`remark-chart: can't read a number from "${text}"`);
  const scale = { K: 1e3, M: 1e6, B: 1e9 }[(m[2] || '').toUpperCase()] || 1;
  return parseFloat(m[1]) * scale;
}

export function parseChart(source) {
  const [head, body] = source.includes('\n---')
    ? source.split(/\n---\s*\n/)
    : ['', source];
  const opts = {};
  for (const line of head.split('\n')) {
    const m = line.match(/^\s*(\w+):\s*(.*)$/);
    if (m) opts[m[1]] = m[2].trim();
  }
  const rows = body
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean)
    .map((line) => {
      const hi = line.startsWith('!');
      const text = hi ? line.slice(1).trim() : line;
      const cut = text.lastIndexOf(':');
      const label = text.slice(0, cut).trim();
      const display = text.slice(cut + 1).trim();
      return { label, display, value: toNumber(display), hi };
    });
  return { type: opts.type || 'bars', ...opts, rows };
}

// Bars: an HTML table, so labels and values are real text that never shrinks
// and reads as a table with no CSS. Only the bar itself is a tiny SVG, which
// carries its own colour and length.
function barsHtml(c) {
  const max = Math.max(...c.rows.map((r) => r.value));
  const rows = c.rows.map((r) => {
    const pct = Math.max(0.4, (r.value / max) * 100).toFixed(2);
    const label = r.hi ? `<strong>${esc(r.label)}</strong>` : esc(r.label);
    return (
      `<tr${r.hi ? ' class="hi"' : ''}><th scope="row" align="left">${label}</th>` +
      `<td class="bar-cell" width="60%"><svg width="100%" height="12" aria-hidden="true" focusable="false">` +
      `<rect class="bar${r.hi ? ' hi' : ''}" width="${pct}%" height="12" rx="2" fill="${r.hi ? ACCENT : QUIET}"/></svg></td>` +
      `<td class="num" align="right">${esc(r.display)}</td></tr>`
    );
  });
  const [h1, h2] = (c.columns || 'Item, Value').split(',').map((x) => x.trim());
  return (
    `<table class="chart-bars" width="100%"><thead><tr><th scope="col" align="left">${esc(h1)}</th>` +
    `<td></td><th scope="col" align="right">${esc(h2)}</th></tr></thead><tbody>${rows.join('')}</tbody></table>`
  );
}

// Columns: one SVG with no viewBox. Positions are percentages and text is in
// pixels, so it stretches to any width while labels stay 13px. (A viewBox
// would scale the text down to ~7px on a phone.)
function columnsSvg(c, id) {
  const plotH = 150, top = 20, H = top + plotH + 22;
  const n = c.rows.length;
  const slot = 100 / n;
  const colW = slot * 0.7;
  const max = Math.max(...c.rows.map((r) => r.value));
  const every = parseInt(c.ticks || '1', 10);
  const pct = (v) => `${v.toFixed(2)}%`;
  const parts = c.rows.map((r, i) => {
    const h = (r.value / max) * plotH;
    const x = i * slot + (slot - colW) / 2;
    const y = top + plotH - h;
    let s = h > 0
      ? `<rect class="bar${r.hi ? ' hi' : ''}" x="${pct(x)}" y="${y.toFixed(1)}" width="${pct(colW)}" height="${h.toFixed(1)}" fill="${r.hi ? ACCENT : QUIET}"/>`
      : '';
    if (r.hi) {
      s += `<text x="${pct(x + colW / 2)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" fill="currentColor" fill-opacity="0.75">${esc(r.display)}</text>`;
    }
    if (i % every === 0) {
      // First label starts at the left edge so it isn't clipped.
      const tx = i === 0 ? 0 : i * slot + slot / 2;
      s += `<text x="${pct(tx)}" y="${top + plotH + 17}" text-anchor="${i === 0 ? 'start' : 'middle'}" fill="currentColor" fill-opacity="0.6">${esc(r.label)}</text>`;
    }
    return s;
  });
  parts.push(`<line x1="0" x2="100%" y1="${top + plotH + 0.5}" y2="${top + plotH + 0.5}" stroke="currentColor" stroke-opacity="0.35"/>`);
  const desc = c.rows.map((r) => `${r.label} ${r.display}`).join(', ');
  return (
    `<svg class="chart-svg" xmlns="http://www.w3.org/2000/svg" width="100%" height="${H}" ` +
    `role="img" aria-labelledby="${id}-t ${id}-d" font-family="${esc(FONT)}" font-size="13">` +
    `<title id="${id}-t">${esc(c.title || 'Chart')}</title><desc id="${id}-d">${esc(desc)}</desc>` +
    parts.join('') +
    `</svg>`
  );
}

function numbersTable(c) {
  const [h1, h2] = (c.columns || 'Item, Value').split(',').map((s) => s.trim());
  return (
    `<details class="chart-numbers"><summary>The numbers</summary>` +
    `<table class="chart-data"><thead><tr><th>${esc(h1)}</th><th align="right">${esc(h2)}</th></tr></thead><tbody>` +
    c.rows.map((r) => `<tr><td>${esc(r.label)}</td><td align="right">${esc(r.display)}</td></tr>`).join('') +
    `</tbody></table></details>`
  );
}

export function renderChart(c) {
  const id = `chart-${++chartCount}`;
  const body = c.type === 'columns' ? columnsSvg(c, id) + numbersTable(c) : barsHtml(c);
  return (
    `<figure class="chart">` +
    (c.title ? `<p class="ct"><strong>${esc(c.title)}</strong></p>` : '') +
    body +
    (c.caption ? `<figcaption class="src">${esc(c.caption)}</figcaption>` : '') +
    `</figure>`
  );
}

export function remarkChart() {
  return (tree) => {
    const walk = (node) => {
      if (!node.children) return;
      node.children.forEach((child, i) => {
        if (child.type === 'code' && child.lang === 'chart') {
          node.children[i] = { type: 'html', value: renderChart(parseChart(child.value)) };
        } else {
          walk(child);
        }
      });
    };
    walk(tree);
  };
}

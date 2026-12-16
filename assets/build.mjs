// Generates the animated SVGs used in the profile README: node assets/build.mjs
import { writeFileSync } from 'node:fs';

const C = { bg: '#12151d', win: '#1b1f2a', bar: '#252a37', line: '#3a4152', ink: '#e8ebf2', soft: '#a3acbf', dim: '#6b7489',
  key: '#ff8fa3', type: '#ffd479', call: '#8ecbff', ok: '#7ee2a0', bad: '#ff8a7a' };
const MONO = `ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace`;
const SANS = `'Segoe UI',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const save = (file, w, h, title, desc, css, body) => writeFileSync(new URL(file, import.meta.url),
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${title}</title>
<desc id="d">${desc}</desc>
<style>
text{font-family:${SANS};fill:${C.ink}}.m,.m text{font-family:${MONO}}.soft{fill:${C.soft}}.dim{fill:${C.dim}}
.key{fill:${C.key}}.type{fill:${C.type}}.call{fill:${C.call}}.ok{fill:${C.ok}}.bad{fill:${C.bad}}
${css}
</style>
<rect width="${w}" height="${h}" rx="14" fill="${C.bg}"/>
${body}
</svg>
`);
const pct = n => +n.toFixed(2) + '%';

// Small highlighter for the Java excerpt.
const paint = code => esc(code).replace(/\b(for|return)\b|\b(ProductionOrder|Assignment)\b|\b(\w+)(?=\()/g,
  (m, k, t) => `<tspan class="${k ? 'key' : t ? 'type' : 'call'}">${m}</tspan>`);

// Editor typing the scheduling loop of production-scheduling-api, then its tests running.
function editor({ file, w, h, win, size, lead, code, results, intro }) {
  const cw = size * .605, pad = 22, barH = lead * 1.45, [x, y, ww, wh] = win;
  const left = x + pad + cw * 3, top = y + barH + lead * 1.15, T = 16;
  const css = [], rows = [];
  let t = 4;
  const typed = (text, html, tx, ty, speed) => {
    const i = rows.length, n = text.length, end = t + n * speed, dist = n * cw + 8;
    css.push(`.c${i}{transform:translateX(${ww}px)}`,
      `@keyframes c${i}{0%,${pct(t)}{transform:translateX(0);animation-timing-function:steps(${n})}${pct(end)}{transform:translateX(${dist.toFixed(1)}px);animation-timing-function:step-end}${pct(end + .6)},100%{transform:translateX(${ww}px)}}`,
      `@keyframes k${i}{0%,${pct(t - .01)}{opacity:0}${pct(t)},${pct(end + .59)}{opacity:1}${pct(end + .6)},100%{opacity:0}}`);
    rows.push(`<text x="${tx}" y="${ty}" font-size="${size}">${html}</text>` +
      `<g class="c c${i}"><rect x="${tx - 2}" y="${ty - size * 1.05}" width="${ww}" height="${size * 1.45}" fill="${C.win}"/>` +
      `<rect class="k" style="animation-name:k${i}" x="${tx}" y="${ty - size * .9}" width="${cw}" height="${size * 1.15}" fill="${C.ink}"/></g>`);
    css.push(`.c${i}{--n:c${i}}`);
    t = end + .6;
  };
  code.forEach(([indent, text], i) => {
    rows.gutter = (rows.gutter || '') + `<text class="dim" x="${x + pad + cw * 1.4}" y="${top + i * lead}" font-size="${size}" text-anchor="end">${i + 1}</text>`;
    typed(text, paint(text), left + indent * cw, top + i * lead, .16);
  });
  const ty = top + (code.length - .45) * lead, cmdY = ty + lead * 1.25;
  t += 3;
  rows.push(''); // keeps ids unique after the prompt
  typed('mvn test', 'mvn test', x + pad + cw * 2, cmdY, .5);
  const out = results.map(([cls, text], i) => {
    const at = t + 4 + i * 2.5;
    css.push(`@keyframes o${i}{0%,${pct(at)}{opacity:0}${pct(at + .3)},100%{opacity:1}}`);
    return `<text class="o ${cls}" style="animation-name:o${i}" x="${x + pad}" y="${cmdY + (i + 1) * lead}" font-size="${size}">${text}</text>`;
  }).join('\n');
  css.push(`.k{opacity:0}
@media (prefers-reduced-motion:no-preference){.c{animation:var(--n) ${T}s infinite}.k,.o{animation-duration:${T}s;animation-iteration-count:infinite}.scene{animation:scene ${T}s linear infinite}}
@media (prefers-reduced-motion:reduce){.k,.o{animation:none!important}}
@keyframes scene{0%,96%{opacity:1}98.5%{opacity:0}99.9%{opacity:0}100%{opacity:1}}`);
  const r = size * .33, cy = y + barH / 2;
  save(file, w, h, 'Andrey Pascoa, Software Engineer',
    'A code editor types the scheduling loop of the Production Scheduling API and a terminal runs its 18 tests, all passing.', css.join('\n'),
`${intro}
<clipPath id="w"><rect x="${x}" y="${y}" width="${ww}" height="${wh}" rx="10"/></clipPath>
<g class="m" clip-path="url(#w)">
<rect x="${x}" y="${y}" width="${ww}" height="${wh}" fill="${C.win}"/>
<rect x="${x}" y="${y}" width="${ww}" height="${barH}" fill="${C.bar}"/>
${['#ff6b5e', '#f5bf4f', '#61c554'].map((f, i) => `<circle cx="${x + pad + r + i * r * 3.2}" cy="${cy}" r="${r}" fill="${f}"/>`).join('')}
<text class="soft" x="${x + pad + r * 12}" y="${cy + size * .33}" font-size="${size * .92}">EarliestFinishScheduler.java</text>
${rows.gutter}
<g class="scene">
${rows.filter(Boolean).join('\n')}
${out}
</g>
<line x1="${x}" x2="${x + ww}" y1="${ty}" y2="${ty}" stroke="${C.line}" stroke-width="2"/>
<text class="ok" x="${x + pad}" y="${cmdY}" font-size="${size}">$</text>
</g>
<rect x="${x}" y="${y}" width="${ww}" height="${wh}" rx="10" fill="none" stroke="${C.line}" stroke-width="2"/>`);
}

editor({ file: 'editor.svg', w: 1200, h: 448, win: [520, 28, 652, 392], size: 18.5, lead: 27,
  code: [[0, 'for (ProductionOrder order : sortByPriority(orders)) {'], [4, 'Assignment assignment = findEarliestFinish('],
    [8, 'order, machines, downtimes, nextFreeTime);'], [4, 'nextFreeTime.put('], [8, 'assignment.machine().getId(), assignment.end());'],
    [4, 'assignments.add(assignment);'], [0, '}'], [0, 'return assignments;']],
  results: [['soft', 'Tests run: 18, Failures: 0, Errors: 0, Skipped: 0'], ['ok', 'BUILD SUCCESS']],
  intro: `<text x="48" y="196" font-size="60" font-weight="700">Andrey Pascoa</text>
<text x="50" y="246" font-size="31">Software Engineer</text>
<text class="soft" x="50" y="292" font-size="22">Java and Spring Boot, C# and .NET</text>` });
editor({ file: 'editor-narrow.svg', w: 640, h: 824, win: [18, 206, 604, 600], size: 22.5, lead: 35,
  code: [[0, 'for (ProductionOrder order'], [8, ': sortByPriority(orders)) {'], [4, 'Assignment assignment ='], [6, 'findEarliestFinish(order,'],
    [8, 'machines, downtimes,'], [8, 'nextFreeTime);'], [4, 'nextFreeTime.put('], [6, 'assignment.machine().getId(),'], [6, 'assignment.end());'],
    [4, 'assignments.add(assignment);'], [0, '}']],
  results: [['soft', 'Tests run: 18, Failures: 0, Errors: 0'], ['ok', 'BUILD SUCCESS']],
  intro: `<text x="30" y="84" font-size="62" font-weight="700">Andrey Pascoa</text>
<text x="32" y="132" font-size="36">Software Engineer</text>
<text class="soft" x="32" y="176" font-size="29">Java and Spring Boot, C# and .NET</text>` });

// Two approvals of the same stock: the row version lets only the first one through.
function requests({ file, w, h, size, nodes, links, rest, caption }) {
  const T = 13, css = [], { a, b, api, db } = nodes, pw = n => n * size * .605 + 26, ph = size * 1.8;
  const pill = (id, text, cls, from, to, t0, t1, stay) => {
    const wd = pw(text.length), [x0, y0] = from, [x1, y1] = to, dx = x1 - x0, dy = y1 - y0;
    css.push(`.${id}{transform:translate(${dx}px,${dy}px);opacity:${stay ? 1 : 0}}`,
      `@keyframes ${id}{0%,${t0}%{transform:translate(0,0);opacity:0}${t0 + 2}%{transform:translate(0,0);opacity:1}${t1}%{transform:translate(${dx}px,${dy}px);opacity:1}${stay ? '95%' : pct(t1 + 2)}{transform:translate(${dx}px,${dy}px);opacity:${stay ? 1 : 0}}${stay ? '98%,' : ''}100%{transform:translate(${dx}px,${dy}px);opacity:0}}`);
    return `<g class="p ${id}" style="animation-name:${id}"><rect x="${x0 - wd / 2}" y="${y0 - ph / 2}" width="${wd}" height="${ph}" rx="6" fill="${C.bg}" stroke="${C[cls] || C.ink}" stroke-width="2"/>` +
      `<text class="${cls}" x="${x0}" y="${y0 + size * .34}" font-size="${size}" text-anchor="middle">${text}</text></g>`;
  };
  const show = (id, t0, t1, last) => css.push(`.${id}{opacity:${last ? 1 : 0}}`,
    `@keyframes ${id}{${t0 ? `0%,${t0}%{opacity:0}` : ''}${t0 ? pct(t0 + 1) : '0%'},${t1}%{opacity:1}${last ? '' : `${pct(t1 + 1)},100%{opacity:0}`}}`);
  const box = ([x, y, bw, bh], title, sub) => `<rect x="${x}" y="${y}" width="${bw}" height="${bh}" rx="10" fill="${C.win}" stroke="${C.line}" stroke-width="2"/>` +
    `<text x="${x + bw / 2}" y="${y + bh / 2 - size * .25}" font-size="${size * 1.1}" font-weight="600" text-anchor="middle">${title}</text>` +
    `<text class="soft m" x="${x + bw / 2}" y="${y + bh / 2 + size * 1.15}" font-size="${size * .92}" text-anchor="middle">${sub}</text>`;
  const [dx, dy, dw, dh] = db, e = dh * .13, mid = dx + dw / 2;
  show('v1', 0, 45); show('v2', 45, 100, true); show('s1', 0, 44); show('s2', 45, 100, true);
  const ver = (id, n) => `<text class="m v ${id}" style="animation-name:${id}" x="${mid}" y="${dy + dh / 2 + size * 1.5}" font-size="${size * .92}" text-anchor="middle">Version = ${n}</text>`;
  const cap = (id, text) => `<text class="soft v ${id}" style="animation-name:${id}" x="${caption[0]}" y="${caption[1]}" font-size="${size}" text-anchor="middle">${text}</text>`;
  const pills = [
    pill('q1', 'POST approve', '', links.a[0], links.a[1], 5, 20), pill('q2', 'POST approve', '', links.b[0], links.b[1], 8, 23),
    pill('u1', 'Version = 1', '', links.d1[0], links.d1[1], 27, 42), pill('u2', 'Version = 1', '', links.d2[0], links.d2[1], 34, 49),
    pill('r1', '200 OK', 'ok', links.a[1], rest.a, 52, 66, true), pill('r2', '409 Conflict', 'bad', links.b[1], rest.b, 57, 71, true)];
  css.push(`.l{stroke:${C.line};stroke-width:2;stroke-dasharray:6 7}
@media (prefers-reduced-motion:no-preference){.p,.v{animation-duration:${T}s;animation-iteration-count:infinite;animation-timing-function:ease-in-out}}
@media (prefers-reduced-motion:reduce){.p,.v{animation:none!important}}`);
  const line = ([[x1, y1], [x2, y2]]) => `<line class="l" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
  save(file, w, h, 'Optimistic concurrency in Stock Transfer',
    'Two managers approve transfers of the same stock at the same time. The API saves the first one and answers 200 OK; the second one gets 409 Conflict.', css.join('\n'),
`${[links.a, links.b, links.line].map(line).join('')}
<g class="m">${pills.join('\n')}</g>
${box(a, 'Manager A', 'Next.js')}${box(b, 'Manager B', 'Next.js')}${box(api, 'Stock Transfer API', 'ASP.NET Core')}
<path d="M${dx} ${dy + e}v${dh - 2 * e}a${dw / 2} ${e} 0 0 0 ${dw} 0v-${dh - 2 * e}" fill="${C.win}" stroke="${C.line}" stroke-width="2"/>
<ellipse cx="${mid}" cy="${dy + e}" rx="${dw / 2}" ry="${e}" fill="${C.bar}" stroke="${C.line}" stroke-width="2"/>
<text x="${mid}" y="${dy + dh / 2 + size * .1}" font-size="${size * 1.1}" font-weight="600" text-anchor="middle">SQL Server</text>
${ver('v1', 1)}${ver('v2', 2)}
${cap('s1', 'Two managers approve the same stock')}${cap('s2', 'Only the first approval is saved')}`);
}

requests({ file: 'requests.svg', w: 1200, h: 320, size: 19,
  nodes: { a: [40, 36, 190, 92], b: [40, 164, 190, 92], api: [560, 90, 230, 112], db: [1000, 76, 160, 140] },
  links: { a: [[230, 82], [560, 126]], b: [[230, 210], [560, 166]], line: [[790, 146], [1000, 146]], d1: [[790, 146], [1000, 146]], d2: [[790, 146], [1000, 146]] },
  rest: { a: [325, 94.7], b: [345, 194.7] }, caption: [600, 296] });
requests({ file: 'requests-narrow.svg', w: 640, h: 700, size: 25,
  nodes: { a: [24, 26, 270, 110], b: [346, 26, 270, 110], api: [165, 300, 310, 120], db: [215, 506, 210, 136] },
  links: { a: [[159, 136], [240, 300]], b: [[481, 136], [400, 300]], line: [[320, 420], [320, 506]], d1: [[320, 420], [320, 506]], d2: [[320, 420], [320, 506]] },
  rest: { a: [186, 190.7], b: [454, 190.7] }, caption: [320, 682] });

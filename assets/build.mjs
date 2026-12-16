// Generates the animated SVGs used in the profile README: node assets/build.mjs
import { writeFileSync } from 'node:fs';

const C = { bg: '#12151d', ink: '#eef0f6', soft: '#aab3c5', line: '#3a4152', red: '#e5484d', sky: '#8ecbff', sun: '#ffd479', mint: '#7ee2a0' };
const SANS = `'Segoe UI',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif`;
const MONO = `ui-monospace,SFMono-Regular,Menlo,Consolas,'Liberation Mono',monospace`;
const save = (file, w, h, title, desc, css, body) => writeFileSync(new URL(file, import.meta.url),
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${title}</title>
<desc id="d">${desc}</desc>
<style>
text{font-family:${SANS};fill:${C.ink}}.soft{fill:${C.soft}}
${css}
</style>
<rect width="${w}" height="${h}" rx="14" fill="${C.bg}"/>
${body}
</svg>
`);
const pct = n => +n.toFixed(2) + '%';

// Someone coding with headphones on, seen from behind. Drawn in a 440 x 380 box.
const codeLines = [[0, 70, C.red], [18, 120, C.sky], [18, 84, C.ink], [36, 132, C.sun], [36, 64, C.mint], [18, 104, C.sky], [0, 40, C.ink]];
const desk = `<rect width="440" height="380" rx="18" fill="#232b40"/>
<circle cx="372" cy="62" r="24" fill="#f6e7b8"/><circle cx="362" cy="55" r="21" fill="#232b40"/>
${[[40, 52], [92, 30], [404, 128], [30, 132]].map(([x, y], i) => `<circle class="star s${i}" cx="${x}" cy="${y}" r="2.5" fill="#f6e7b8"/>`).join('')}
<rect x="78" y="62" width="284" height="178" rx="10" fill="#0c0f16"/><rect x="88" y="72" width="264" height="158" rx="4" fill="#1a2030"/>
${codeLines.map(([x, w, f], i) => `<rect class="code c${i}" x="${106 + x}" y="${88 + i * 19}" width="${w}" height="8" rx="4" fill="${f}"/>`).join('')}
<rect x="204" y="240" width="32" height="30" fill="#0c0f16"/>
<rect y="268" width="440" height="14" fill="#b9825a"/><rect y="282" width="440" height="98" fill="#7d5238"/>
<path class="steam" d="M376 218q-8-10 0-20t0-20" fill="none" stroke="#dfe4f2" stroke-width="3" stroke-linecap="round"/>
<path d="M392 238h10a9 9 0 0 1 0 18h-10" fill="none" stroke="#dfe4f2" stroke-width="5"/><path d="M358 228h36v32a8 8 0 0 1-8 8h-20a8 8 0 0 1-8-8z" fill="#f2f4fa"/>
<path d="M34 238h36l-5 30H39z" fill="#d8734f"/><path d="M52 240c-4-26-22-30-30-48 20 2 30 18 30 34 0-22 6-42 22-50 4 24-10 42-18 64z" fill="#5fae7b"/>
<g class="note n1"><path d="M300 178v-26l14-4v26" fill="none" stroke="${C.sun}" stroke-width="4"/><ellipse cx="295" cy="179" rx="7" ry="5" fill="${C.sun}"/><ellipse cx="309" cy="175" rx="7" ry="5" fill="${C.sun}"/></g>
<g class="note n2"><path d="M146 186v-28q10 2 12 12" fill="none" stroke="${C.red}" stroke-width="4"/><ellipse cx="141" cy="187" rx="7" ry="5" fill="${C.red}"/></g>
<path d="M112 380c0-62 34-92 84-98h48c50 6 84 36 84 98z" fill="#39466b"/>
<g class="head"><rect x="202" y="252" width="36" height="40" rx="12" fill="#c98e6b"/>
<ellipse cx="177" cy="226" rx="7" ry="11" fill="#c98e6b"/><ellipse cx="263" cy="226" rx="7" ry="11" fill="#c98e6b"/>
<path d="M178 226c-4-36 14-58 42-58s46 22 42 58c-2 26-18 44-42 44s-40-18-42-44z" fill="#2a1d18"/>
<path d="M194 186c8-8 18-10 28-9" fill="none" stroke="#4a352c" stroke-width="5" stroke-linecap="round"/>
<path d="M172 218c-2-38 18-62 48-62s50 24 48 62" fill="none" stroke="#0c0f16" stroke-width="10"/>
<rect x="160" y="208" width="20" height="38" rx="9" fill="#0c0f16"/><rect x="260" y="208" width="20" height="38" rx="9" fill="#0c0f16"/>
<rect x="160" y="216" width="6" height="22" rx="3" fill="${C.red}"/><rect x="274" y="216" width="6" height="22" rx="3" fill="${C.red}"/></g>
<path d="M150 380v-48c0-20 14-32 34-32h72c20 0 34 12 34 32v48z" fill="#0f121a"/>
<path d="M168 380v-44c0-10 6-16 14-18v62zM272 380v-44c0-10-6-16-14-18v62z" fill="${C.red}"/>
<rect x="196" y="318" width="48" height="12" rx="6" fill="#262c3b"/>`;
const deskCss = `.code{transform-box:fill-box;transform-origin:left}.note{opacity:0}.steam{opacity:.6}
@media (prefers-reduced-motion:no-preference){
.head{animation:nod 1.6s ease-in-out infinite}.steam{animation:steam 3s ease-in-out infinite}
.code{animation:9s linear infinite}${codeLines.map((_, i) => `.c${i}{animation-name:w${i}}`).join('')}
.note{animation:note 4.8s ease-out infinite}.n2{animation-delay:2.4s}.star{animation:star 4s ease-in-out infinite}.s1{animation-delay:1s}.s2{animation-delay:2s}.s3{animation-delay:3s}
}
@keyframes nod{50%{transform:translateY(4px)}}
@keyframes steam{0%{transform:translateY(8px);opacity:0}50%{opacity:.7}100%{transform:translateY(-10px);opacity:0}}
@keyframes note{0%{transform:translateY(16px);opacity:0}25%{opacity:1}100%{transform:translateY(-70px);opacity:0}}
@keyframes star{50%{opacity:.25}}
${codeLines.map((_, i) => `@keyframes w${i}{0%,${4 + i * 10}%{transform:scaleX(0)}${12 + i * 10}%,94%{transform:scaleX(1);opacity:1}98%,100%{transform:scaleX(1);opacity:0}}`).join('\n')}`;

const phrases = ['Software Engineer from Sorocaba, Brazil', 'From IT apprentice to leading 5 developers', 'Building with Java, C# and React', 'Studying for an MBA at USP'];
function hello({ file, w, h, scene, x, hi, name, y, size, area }) {
  const cw = size * .605, n = phrases.length, span = 100 / n, css = [deskCss];
  const rows = phrases.map((p, i) => {
    const s = i * span, len = p.length, d = (len * cw + 6).toFixed(1), on = s + 1 + len * .26, off = s + span - .6;
    css.push(`.p${i}{opacity:${i ? 0 : 1}}
@keyframes p${i}{${i ? `0%,${pct(s)}{opacity:0}` : ''}${pct(s + .01)},${pct(off)}{opacity:1}${pct(off + .01)},100%{opacity:0}}
@keyframes m${i}{0%,${pct(s + 1)}{transform:translateX(0);animation-timing-function:steps(${len})}${pct(on)},100%{transform:translateX(${d}px)}}`);
    return `<g class="p p${i}" style="animation-name:p${i}"><text x="${x}" y="${y}" font-size="${size}" style="font-family:${MONO.replace(/'/g, '')};fill:${C.sun}">${p}</text>` +
      `<g class="p mask" style="animation-name:m${i}"><rect x="${x - 2}" y="${y - size * 1.1}" width="${area + 40}" height="${size * 1.6}" fill="${C.bg}"/><rect class="caret" x="${x}" y="${y - size * .92}" width="${size * .12}" height="${size * 1.2}" fill="${C.ink}"/></g></g>`;
  }).join('\n');
  css.push(`.mask{transform:translateX(${area + 60}px)}
@media (prefers-reduced-motion:no-preference){.p{animation-duration:18s;animation-iteration-count:infinite}.caret{animation:caret 1s step-end infinite}}
@media (prefers-reduced-motion:reduce){.p{animation:none!important}}
@keyframes caret{50%{opacity:0}}`);
  save(file, w, h, "Hi, I'm Andrey Pascoa", `A person with headphones codes at a desk at night while these lines are typed: ${phrases.join('; ')}.`, css.join('\n'),
`<text class="soft" x="${x}" y="${hi[0]}" font-size="${hi[1]}">Hi, I'm</text>
<text x="${x - 2}" y="${name[0]}" font-size="${name[1]}" font-weight="700">Andrey Pascoa</text>
<clipPath id="a"><rect x="${x - 4}" y="${y - size * 1.3}" width="${area}" height="${size * 2}"/></clipPath>
<g clip-path="url(#a)">
${rows}
</g>
<clipPath id="r"><rect width="440" height="380" rx="18"/></clipPath>
<g transform="${scene}"><g clip-path="url(#r)">${desk}</g></g>`);
}
hello({ file: 'hello.svg', w: 1200, h: 420, scene: 'translate(740 20)', x: 52, hi: [140, 32], name: [218, 78], y: 282, size: 23.5, area: 660 });
hello({ file: 'hello-narrow.svg', w: 640, h: 800, scene: 'translate(24 270) scale(1.345)', x: 30, hi: [58, 34], name: [138, 80], y: 206, size: 22.5, area: 600 });

// Career so far: a marker travels along the line and each step lights up when it arrives.
const steps = [['Nov 2023', 'IT Apprentice', 'Seiren do Brasil'], ['Jan 2025', 'Junior Software Engineer', 'Seiren do Brasil'],
  ['Aug 2025', 'Mid-Level Software Engineer', 'Seiren, leading 5 developers'], ['Mar 2026', 'Mid-Level Software Engineer', 'Primos Lar e Construção']];
function journey({ file, w, h, at, size, vertical }) {
  const [p0, p3] = [at(0), at(3)], at0 = [6, 26, 46, 66], axis = vertical ? 'Y' : 'X', len = vertical ? p3[1] - p0[1] : p3[0] - p0[0];
  const css = [`.bar{transform-box:fill-box;transform-origin:0 0}.me{transform:translate${axis}(${len}px)}
@media (prefers-reduced-motion:no-preference){.bar,.me,.st,.pop{animation:12s ease-in-out infinite}.bar{animation-name:bar}.me{animation-name:me}${steps.map((_, i) => `.t${i}{animation-name:t${i}}.o${i}{animation-name:o${i}}`).join('')}}`,
    `.pop{transform-box:fill-box;transform-origin:center;opacity:0}`];
  const stops = f => `0%,${at0[0]}%{transform:${f(0)}}` + [1, 2, 3].map(i => `${at0[i] - 9}%{transform:${f(i - 1)}}${at0[i]}%{transform:${f(i)}}`).join('') + `100%{transform:${f(3)}}`;
  css.push(`@keyframes bar{${stops(i => `scale${axis}(${+(i / 3).toFixed(4)})`)}}`, `@keyframes me{${stops(i => `translate${axis}(${+(len * i / 3).toFixed(1)}px)`)}}`);
  steps.forEach((_, i) => css.push(`@keyframes t${i}{0%,${at0[i] - 3}%{opacity:.5}${at0[i]}%,96%{opacity:1}100%{opacity:.5}}`,
    `@keyframes o${i}{0%,${at0[i] - 1}%{transform:scale(.4);opacity:0}${at0[i]}%{opacity:.9}${at0[i] + 8}%,100%{transform:scale(1);opacity:0}}`));
  const col = [C.soft, C.sky, C.sun, C.mint];
  const items = steps.map(([date, role, where], i) => {
    const [x, y] = at(i), a = vertical ? 'start' : 'middle', tx = vertical ? x + 48 : x, ty = vertical ? y - size * .9 : y;
    const ys = vertical ? [ty, ty + size * 1.35, ty + size * 2.6] : [y - 40, y + 62, y + 62 + size * 1.4];
    return `<circle class="pop o${i}" cx="${x}" cy="${y}" r="34" fill="none" stroke="${col[i]}" stroke-width="4"/><g class="st t${i}" text-anchor="${a}"><circle cx="${x}" cy="${y}" r="13" fill="${col[i]}"/>` +
      `<text x="${tx}" y="${ys[0]}" font-size="${size}" style="fill:${col[i]}" font-weight="600">${date}</text><text x="${tx}" y="${ys[1]}" font-size="${size * 1.06}" font-weight="600">${role}</text><text class="soft" x="${tx}" y="${ys[2]}" font-size="${size * .95}">${where}</text></g>`;
  }).join('\n');
  const bar = (c, f) => vertical ? `<rect class="${c}" x="${p0[0] - 3}" y="${p0[1]}" width="6" height="${len}" rx="3" fill="${f}"/>` : `<rect class="${c}" x="${p0[0]}" y="${p0[1] - 3}" width="${len}" height="6" rx="3" fill="${f}"/>`;
  save(file, w, h, 'My path so far', `Timeline: ${steps.map(s => s.join(', ')).join('; ')}.`, css.join('\n'),
`${bar('', C.line)}${bar('bar', C.red)}
${items}
<g class="me"><circle cx="${p0[0]}" cy="${p0[1]}" r="19" fill="${C.bg}" stroke="${C.red}" stroke-width="5"/><circle cx="${p0[0]}" cy="${p0[1]}" r="8" fill="${C.ink}"/></g>`);
}
journey({ file: 'journey.svg', w: 1200, h: 250, at: i => [160 + i * 293, 104], size: 20 });
journey({ file: 'journey-narrow.svg', w: 640, h: 600, at: i => [56, 78 + i * 146], size: 28, vertical: true });

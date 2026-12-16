// Generates the animated SVGs used in the profile README: node assets/build.mjs
import { writeFileSync } from 'node:fs';

const FONT = `font-family:'Segoe UI',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif`;
const svg = (w, h, title, desc, css, body) =>
`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="t d">
<title id="t">${title}</title>
<desc id="d">${desc}</desc>
<style>
text{${FONT}}
${css}
</style>
${body}
</svg>
`;

// Production schedule: machine 2 stops and the order it was about to run moves to machine 1.
function schedule({ file, w, h, unit, x0, y0, row, bar, label, small, intro }) {
  const X = u => x0 + u * unit, Y = m => y0 + m * row;
  const order = (cls, name, m, from, to) =>
    `<g class="${cls}"><rect x="${X(from) + 2}" y="${Y(m)}" width="${(to - from) * unit - 4}" height="${bar}" rx="5"/>` +
    `<text x="${X(from) + 14}" y="${Y(m) + bar / 2 + small * .35}" font-size="${small}" font-weight="600">${name}</text></g>`;
  const lanes = [0, 1, 2].map(m =>
    `<rect class="lane" x="${x0}" y="${Y(m)}" width="${12 * unit}" height="${bar}" rx="5"/>` +
    `<text class="soft" x="${x0 - 14}" y="${Y(m) + bar / 2 + small * .35}" font-size="${small}" text-anchor="end">${label} ${m + 1}</text>`).join('\n');
  const dx = 3 * unit, dy = -row, sy = Y(3) + small * .9;
  const css = `
.lane{fill:#2c3bc9}.soft{fill:#c9d1ff}.name{fill:#fff}
.a rect{fill:#dfe4ff}.a text{fill:#141c6b}
.e{transform:translate(${dx}px,${dy}px)}.e rect{fill:#ffd84d}.e text{fill:#141c6b}
.stop rect{fill:#ff6b57}.stop text{fill:#2a0b06}
.head line{stroke:#fff;stroke-width:3}.head .edge{stroke:#141c6b;stroke-width:9}
.head{transform:translateX(${4 * unit}px)}
.s text{fill:#fff}.s1,.s2{opacity:0}
@media (prefers-reduced-motion:no-preference){
.e{animation:e 13s ease-in-out infinite}.stop{animation:stop 13s linear infinite}
.head{animation:head 13s linear infinite}.scene{animation:scene 13s linear infinite}
.s1{animation:s1 13s linear infinite}.s2{animation:s2 13s linear infinite}.s3{animation:s3 13s linear infinite}
}
@keyframes head{0%,3%{transform:translateX(0)}30%,60%{transform:translateX(${4 * unit}px)}92%,100%{transform:translateX(${12 * unit}px)}}
@keyframes stop{0%,30%{opacity:0}33%,100%{opacity:1}}
@keyframes e{0%,43%{transform:translate(0,0)}53%,100%{transform:translate(${dx}px,${dy}px)}}
@keyframes scene{0%{opacity:0}3%,94%{opacity:1}98%,100%{opacity:0}}
@keyframes s1{0%,30%{opacity:1}31%,100%{opacity:0}}
@keyframes s2{0%,31%{opacity:0}32%,47%{opacity:1}48%,100%{opacity:0}}
@keyframes s3{0%,48%{opacity:0}50%,100%{opacity:1}}`;
  const status = (c, t) => `<g class="s ${c}"><text x="${x0}" y="${sy}" font-size="${small * 1.1}" font-weight="600">${t}</text></g>`;
  const body = `<rect width="${w}" height="${h}" rx="14" fill="#1d2bb8"/>
${intro}
${lanes}
<g class="scene">
${order('a', 'Order A', 0, 0, 4)}
${order('a', 'Order D', 0, 4, 7)}
${order('a', 'Order B', 1, 0, 4)}
${order('a', 'Order G', 1, 9, 12)}
${order('a', 'Order C', 2, 0, 6)}
${order('a', 'Order F', 2, 6, 10)}
${order('e', 'Order E', 1, 4, 8)}
${order('stop', 'Stopped', 1, 4, 9)}
<g class="head">${["edge", "core"].map(c => `<line class="${c}" x1="${x0}" x2="${x0}" y1="${y0 - 10}" y2="${Y(2) + bar + 10}"/>`).join("")}</g>
${status('s1', 'Running to plan')}
${status('s2', 'Machine 2 stopped')}
${status('s3', 'Order E moved to machine 1')}
</g>`;
  // The order waiting on machine 2 has to stay visible above the stopped block while it moves.
  const stop = order('stop', 'Stopped', 1, 4, 9), e = order('e', 'Order E', 1, 4, 8);
  writeFileSync(new URL(file, import.meta.url), svg(w, h, 'Andrey Pascoa, Software Engineer',
    'Animated production schedule: machine 2 stops and the order waiting on it moves to machine 1.', css,
    body.replace(`${e}\n${stop}`, `${stop}\n${e}`)));
}

schedule({ file: 'schedule.svg', w: 1200, h: 360, unit: 41, x0: 670, y0: 72, row: 70, bar: 54, label: 'Machine', small: 20,
  intro: `<text class="name" x="52" y="150" font-size="62" font-weight="700">Andrey Pascoa</text>
<text class="name" x="54" y="202" font-size="32">Software Engineer</text>
<text class="soft" x="54" y="250" font-size="23">Java and Spring Boot, C# and .NET</text>` });
schedule({ file: 'schedule-narrow.svg', w: 640, h: 590, unit: 43, x0: 96, y0: 236, row: 90, bar: 70, label: 'M', small: 29,
  intro: `<text class="name" x="34" y="84" font-size="62" font-weight="700">Andrey Pascoa</text>
<text class="name" x="36" y="134" font-size="37">Software Engineer</text>
<text class="soft" x="36" y="182" font-size="30">Java and Spring Boot, C# and .NET</text>` });

// Stock transfer: units are reserved on approval, leave the origin and arrive at the other store.
function transfer({ file, w, h, box, gap, ax, bx, y, size, steps, from, to }) {
  const p = box + gap, names = ['Requested', 'Approved', 'In transit', 'Received'], widths = [4.6, 4.45, 4.15, 4.1];
  const at = (x, i) => `x="${x + i * p}" y="${y}" width="${box}" height="${box}" rx="5"`;
  const slot = (x, i) => `x="${x + i * p + 2}" y="${y + 2}" width="${box - 4}" height="${box - 4}" rx="4"`;
  const dx = bx + p - (ax + 3 * p);
  const css = `
text{fill:#141c6b}.box{fill:#1d2bb8}.slot{fill:none;stroke:#141c6b;stroke-width:3;stroke-dasharray:7 6}
.move{transform:translateX(${dx}px)}.move rect{fill:#1d2bb8}
.road{stroke:#141c6b;stroke-width:3;stroke-dasharray:3 9;stroke-linecap:round}
.off{opacity:.8}.on{opacity:0}.on.k3{opacity:1}
@media (prefers-reduced-motion:no-preference){
.move{animation:move 11s ease-in-out infinite}.move rect{animation:paint 11s linear infinite}
${names.map((_, i) => `.k${i}{animation:k${i} 11s linear infinite}`).join('')}
}
@keyframes move{0%{transform:translateX(0);opacity:0}4%,46%{transform:translateX(0);opacity:1}68%,94%{transform:translateX(${dx}px);opacity:1}99%,100%{transform:translateX(${dx}px);opacity:0}}
@keyframes paint{0%,22%{fill:#1d2bb8}24%,70%{fill:#e8432c}73%,100%{fill:#1d2bb8}}
@keyframes k0{0%,22%{opacity:1}23%,100%{opacity:0}}
@keyframes k1{0%,22%{opacity:0}23%,46%{opacity:1}47%,100%{opacity:0}}
@keyframes k2{0%,46%{opacity:0}47%,69%{opacity:1}70%,100%{opacity:0}}
@keyframes k3{0%,69%{opacity:0}70%,100%{opacity:1}}`;
  const body = `<rect width="${w}" height="${h}" rx="14" fill="#ffd84d"/>
<text x="${ax}" y="${y - size * .8}" font-size="${size}" font-weight="600">${from}</text>
<text x="${bx}" y="${y - size * .8}" font-size="${size}" font-weight="600">${to}</text>
<line class="road" x1="${ax + 5 * p + 4}" x2="${bx - 16}" y1="${y + box / 2}" y2="${y + box / 2}"/>
${[0, 1, 2].map(i => `<rect class="box" ${at(ax, i)}/>`).join('')}
${[3, 4].map(i => `<rect class="slot" ${slot(ax, i)}/>`).join('')}
<rect class="box" ${at(bx, 0)}/>${[1, 2].map(i => `<rect class="slot" ${slot(bx, i)}/>`).join('')}
<g class="move">${[3, 4].map(i => `<rect ${at(ax, i)}/>`).join('')}</g>
${names.map((n, i) => { const [x, sy] = steps(i);
    return `<text class="off" x="${x}" y="${sy}" font-size="${size}">${n}</text>` +
      `<g class="on k${i}"><rect x="${x - 14}" y="${sy - size * 1.15}" width="${widths[i] * size + 28}" height="${size * 1.65}" rx="6" fill="#1d2bb8"/>` +
      `<text x="${x}" y="${sy}" font-size="${size}" style="fill:#fff">${n}</text></g>`; }).join('\n')}`;
  writeFileSync(new URL(file, import.meta.url), svg(w, h, 'Stock transfer between two stores',
    'Animated transfer: two units are requested, reserved on approval, shipped and received by the store below its minimum.', css, body));
}

transfer({ file: 'transfer.svg', w: 1200, h: 230, box: 58, gap: 12, ax: 52, bx: 880, y: 76, size: 21, from: 'Store with surplus', to: 'Store below minimum', steps: i => [66 + i * 276, 190] });
transfer({ file: 'transfer-narrow.svg', w: 640, h: 330, box: 44, gap: 8, ax: 30, bx: 366, y: 84, size: 28, from: 'Surplus', to: 'Below minimum', steps: i => [44 + (i % 2) * 336, 198 + (i >> 1) * 66] });

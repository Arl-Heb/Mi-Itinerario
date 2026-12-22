// Draws the pop-up book at the top of the README, and writes the nine days under it.
// Run with: node scripts/readme.mjs
// The trip comes from TRIP_DATA in app.js, so run it again after changing the plan.
// GitHub doesn't run scripts in a README, so the book is CSS animation inside a picture.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { n, ease, scenes, draw, paper } from './readme/drawings.mjs';

const { shape, line, oval, box, at } = draw;
mkdirSync('readme', { recursive: true });
const file = name => readFileSync(`scripts/readme/${name}`);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');

const source = readFileSync('app.js', 'utf8');
const { days: DAYS } = new Function(`return ${source.match(/TRIP_DATA = (\{[\s\S]*?\n\});/)[1]}`)();
const COUNT = scenes(() => '').length;
if (DAYS.length !== COUNT) throw new Error(`The trip has ${DAYS.length} days but the book has ${COUNT} pages. Draw the missing ones in scripts/readme/drawings.mjs.`);
const KM = DAYS.reduce((sum, day) => sum + day.distance, 0);
const number = v => v.toLocaleString('en-NZ');

const WIDTHS = JSON.parse(file('letter-widths.json'));
const measure = (words, size, font) => [...words].reduce((sum, c) => sum + (WIDTHS[font][c] ?? 0.6), 0) * size;
const FONTS = `@font-face{font-family:'Caprasimo';src:url(data:font/woff2;base64,${file('caprasimo.woff2').toString('base64')}) format('woff2')}@font-face{font-family:'Mali';src:url(data:font/woff2;base64,${file('mali.woff2').toString('base64')}) format('woff2')}
.big{font-family:'Caprasimo',Georgia,serif}.hand{font-family:'Mali','Comic Sans MS',cursive}`;
const text = (x, y, words, size, fill, style, more = '') => `<text x="${n(x)}" y="${n(y)}" font-size="${size}" fill="${fill}" class="${style}" ${more}>${esc(words)}</text>`;
// Caprasimo has no letters with macrons, so the one in Taupō is an o with a bar drawn over it
const place = (x, y, words, size) => text(x, y, words.replace(/ō/g, 'o'), size, '#c03f22', 'big')
  + [...words.matchAll(/ō/g)].map(m => box(x + measure(words.slice(0, m.index), size, 'caprasimo') + size * 0.13, y - size * 0.68, size * 0.34, size * 0.09, '#c03f22')).join('');
const measurePlace = (words, size) => measure(words.replace(/ō/g, 'o'), size, 'caprasimo');
const STILL = '@media (prefers-reduced-motion:reduce){*{animation:none!important}}';

// ─── Animation ────────────────────────────────────────────────────────────────
// Turns a function of time into keyframes, leaving out the ones that change nothing
function keyframes(name, length, css, times) {
  const list = [...new Set([0, ...times.map(t => ((t % length) + length) % length), length].map(t => Math.round(t * 1000) / 1000))].sort((a, b) => a - b).map(t => [t, css(t)]);
  const kept = list.filter(([, now], i) => i === 0 || i === list.length - 1 || now !== list[i - 1][1] || now !== list[i + 1][1]);
  return `@keyframes ${name}{${kept.map(([t, now]) => `${+(t / length * 100).toFixed(3)}%{${now}}`).join('')}}`;
}
const every = (step, to) => Array.from({ length: Math.ceil(to / step) }, (_, i) => i * step);

// The moving parts of a scene. `length` is how long the loop is, `start` is how far in the page already is at 0
function mechanisms(css, length, start) {
  let count = 0;
  const pose = p => [
    `transform:${[p.x || p.y ? `translate(${n(p.x ?? 0)}px,${n(p.y ?? 0)}px)` : '', p.turn ? `rotate(${n(p.turn)}deg)` : '', p.wide !== undefined || p.tall !== undefined ? `scale(${n(p.wide ?? 1)},${n(p.tall ?? 1)})` : ''].filter(Boolean).join(' ') || 'none'}`,
    p.see === undefined ? '' : `opacity:${n(p.see)}`].filter(Boolean).join(';');
  return (where, what) => {
    const name = `m${count++}`;
    css.push(`.${name}{${pose(where(2.2))};animation:${name} ${length}s linear -${start}s infinite}`, keyframes(name, length, t => pose(where(t)), every(0.1, length)));
    return `<g class="${name}">${what}</g>`;
  };
}

// ─── The book ─────────────────────────────────────────────────────────────────
// Drawn with the fold at x=0 and the back edge of the pages at y=0
const PAGE = 282;
const DEPTH = 196;
const LIFT = 0.8;        // how high a page stands when it's halfway over
const RED = '#d4553a';
const DEFS = `<linearGradient id="fold"><stop offset="0" stop-color="#000" stop-opacity="0"/><stop offset=".499" stop-color="#fff" stop-opacity=".12"/><stop offset=".5" stop-color="#000" stop-opacity=".17"/><stop offset="1" stop-color="#000" stop-opacity=".03"/></linearGradient>`
  + ['L', 'R'].map((side, i) => `<linearGradient id="gutter${side}"><stop offset="${i ? 0 : 1}" stop-color="#2b1a0c" stop-opacity=".35"/><stop offset="${i ? 1 : 0}" stop-color="#2b1a0c" stop-opacity="0"/></linearGradient>`.replace(/(<stop offset="1"[^>]*>)(<stop offset="0"[^>]*>)/, '$2$1')).join('');
const printed = (scene, side) => {
  const x = side === 'L' ? -PAGE : 0;
  return box(x, 0, PAGE, DEPTH, '#fbf3e0') + box(x + (side === 'L' ? 9 : 0), 8, PAGE - 9, DEPTH - 16, side === 'L' ? scene.left : scene.right)
    + Array.from({ length: 26 }, (_, i) => oval(x + 16 + ((i * 97) % 250), 14 + ((i * 61) % (DEPTH - 30)), 7, 2.4, scene.specks)).join('') + box(side === 'L' ? -46 : 0, 0, 46, DEPTH, `url(#gutter${side})`);
};
const cover = shape(`M${-PAGE - 8} 4H${PAGE + 24}V${DEPTH + 32}H${-PAGE - 8}z`, '#1a0f08', 'opacity=".28"') + box(-PAGE - 14, -8, PAGE * 2 + 28, DEPTH + 24, '#1f5c63', 'rx="8"')
  + [[10, '#f6ecd6'], [6, '#e6d9bd'], [2, '#f6ecd6']].map(([y, colour]) => box(-PAGE - 1, y, PAGE * 2 + 2, DEPTH, colour)).join('');
const standing = depth => 8 + depth * (DEPTH - 22);
const rug = (w, h) => {
  const stripes = (size, place) => Array.from({ length: Math.ceil(size / 80) }, (_, i) => place(i * 80)).join('');
  return box(0, 0, w, h, RED) + stripes(w, x => box(x, 0, 26, h, '#000', 'opacity=".08"') + box(x + 40, 0, 8, h, '#ffe3a8', 'opacity=".3"')) + stripes(h, y => box(0, y + 10, w, 26, '#000', 'opacity=".08"') + box(0, y + 50, w, 8, '#ffe3a8', 'opacity=".3"'));
};
// Paper springs up a little too far, then settles
const spring = u => (u <= 0 ? 0 : u >= 1 ? 1 : 1 + 2.2 * (u - 1) ** 3 + 1.2 * (u - 1) ** 2);
const standUp = k => `transform:skewX(${n((1 - Math.min(1, k)) * -24)}deg) scaleY(${n(Math.max(0.001, k))})`;

const HOLD = 2.7;       // each page stays open
const TURN = 1;         // turning to the next
const LEG = HOLD + TURN;
const TOTAL = LEG * COUNT;
const EARLY = 0.5;      // the next page starts popping up this long before the turn is over

function book(phone) {
  const w = phone ? 460 : 900;
  const h = phone ? 590 : 784;
  const size = phone ? 0.76 : 1.2;
  const bookX = w / 2;
  const bookY = phone ? 300 : 424;
  const css = [];
  const SCENES = scenes(mechanisms(css, LEG, EARLY));

  // Seconds since page k finished opening, from half a loop before to half a loop after
  const since = (t, k) => ((t - k * LEG + TOTAL * 1.5) % TOTAL) - TOTAL / 2;
  const around = (k, offsets) => offsets.map(o => k * LEG + o);
  const loop = (name, css1, first) => css.push(`.${name}{${first};animation:${name} ${n(TOTAL)}s linear infinite}`, css1);
  const shown = (name, k, from, to) => loop(name, keyframes(name, TOTAL, t => { const s = since(t, k); return `visibility:${s >= from - 0.005 && s < to - 0.005 ? 'visible' : 'hidden'}`; }, around(k, [from - 0.01, from, to - 0.01, to])), `visibility:${k === 0 && to > 0.1 && from <= 0 ? 'visible' : 'hidden'}`);

  // The page that's turning. It does the same thing every time, so all nine share it
  const over = t => Math.PI * ease((t - HOLD) / TURN);
  const steps = every(0.05, TURN).map(t => HOLD + t).concat(LEG);
  const face = side => t => {
    const a = side === 'R' ? over(t) : Math.PI - over(t);
    return `transform:matrix(${Math.max(0, Math.cos(a)).toFixed(4)},${((side === 'R' ? -1 : 1) * LIFT * Math.sin(a)).toFixed(4)},0,1,0,0);opacity:${Math.cos(a) > 0 ? 1 : 0}`;
  };
  for (const side of ['R', 'L']) css.push(`.face${side}{opacity:0;animation:face${side} ${LEG}s linear infinite}`, keyframes(`face${side}`, LEG, face(side), steps));
  css.push(`.shade{opacity:0;animation:shade ${LEG}s linear infinite}`, keyframes('shade', LEG, t => `opacity:${n(0.32 * Math.sin(over(t)))}`, steps));

  const layers = [];
  const pagesL = [];
  const pagesR = [];
  const turning = k => {
    const next = (k + 1) % COUNT;
    shown(`turn${k}`, k, HOLD, LEG);
    return `<g class="turn${k}"><g class="faceR"><use href="#R${k}"/>${box(0, 0, PAGE, DEPTH, '#2b1a0c', 'class="shade"')}</g><g class="faceL"><use href="#L${next}"/>${box(-PAGE, 0, PAGE, DEPTH, '#2b1a0c', 'class="shade"')}</g></g>`;
  };
  // The turn back to page one goes underneath, so the last page folds away a little sooner
  layers.push(turning(COUNT - 1));
  SCENES.forEach((scene, k) => {
    const last = k === COUNT - 1;
    const folds = last ? HOLD - 0.42 : HOLD;
    shown(`left${k}`, k, 0, LEG);
    shown(`right${k}`, k, -TURN, HOLD);
    pagesL.push(`<g class="left${k}"><use href="#L${k}"/></g>`);
    pagesR.push(`<g class="right${k}"><use href="#R${k}"/></g>`);
    shown(`page${k}`, k, -EARLY, folds + 0.5);
    layers.push(`<g class="page${k}">${scene.layers.map(([depth, art], i) => {
      const name = `up${k}_${i}`;
      const height = t => { const s = since(t, k); return s < HOLD / 2 ? spring((s + EARLY - i * 0.07) / 0.42) : 1 - ease((s - folds - i * 0.05) / 0.36); };
      loop(name, keyframes(name, TOTAL, t => standUp(height(t)), around(k, [...every(0.05, 0.75).map(t => t - EARLY), ...every(0.06, 0.6).map(t => t + folds)])), standUp(1));
      return at(0, standing(depth), `<g class="${name}">${oval(10, 3, 235, 9, '#1a120a', 'opacity=".16"')}${art}</g>`);
    }).join('')}</g>`);
    if (!last) layers.push(turning(k));
  });

  // The rug goes dark for the glowworms
  const night = SCENES.findIndex(s => s.dark);
  loop('night', keyframes('night', TOTAL, t => { const s = since(t, night); return `opacity:${n(0.72 * ease((s + 0.6) / 0.6) * (1 - ease((s - HOLD) / 0.6)))}`; }, around(night, [...every(0.1, 0.7).map(t => t - 0.6), ...every(0.1, 0.7).map(t => t + HOLD)])), 'opacity:0');

  // The ribbon with the day on it
  const ribbonH = phone ? 100 : 82;
  const ribbonY = h - ribbonH / 2 - 14;
  const half = phone ? 216 : 330;
  const placeSize = phone ? 25 : 32;
  const saySize = phone ? 18.5 : 22;
  css.push(`.ribbon{animation:ribbon ${LEG}s linear infinite}`, keyframes('ribbon', LEG, t => `transform:translateY(${n(t < 0.5 ? (ribbonH + 30) * (1 - ease(t / 0.35)) : (ribbonH + 30) * ease((t - HOLD) / 0.35))}px)`, [...every(0.05, 0.4), ...every(0.05, 0.4).map(t => t + HOLD)]));
  const captions = SCENES.map((scene, k) => {
    shown(`day${k}`, k, 0, LEG);
    const lines = [''];
    for (const word of scene.says.split(' ')) { const longer = `${lines.at(-1)} ${word}`.trim(); if (measure(longer, saySize, 'mali') > half * 2 - 44) lines.push(word); else lines[lines.length - 1] = longer; }
    const top = phone ? (lines.length > 1 ? -19 : -8) : -6;
    const km = DAYS[k].distance ? `${number(DAYS[k].distance)} km` : '';
    let fits = placeSize;
    while (measurePlace(`Day ${k + 1}: ${scene.name}`, fits) + measurePlace(km, fits * 0.84) > half * 2 - 62) fits -= 1;
    return `<g class="day${k}">${place(-half + 24, top, `Day ${k + 1}: ${scene.name}`, fits)}${km ? text(half - 24, top, km, n(fits * 0.84), '#1f5c63', 'big', 'text-anchor="end"') : ''}`
      + `${lines.map((words, i) => text(-half + 24, top + (phone ? 27 : 30) + i * 24, words, saySize, '#3b2a20', 'hand')).join('')}</g>`;
  }).join('');
  const ribbon = `<g class="ribbon">${paper(`M${-half} ${-ribbonH / 2}H${half}l-13 ${ribbonH / 2} 13 ${ribbonH / 2}H${-half}l13 ${-ribbonH / 2}z`, '#fff6df')}${captions}</g>`;

  const title = (x, y, words, s) => text(x, y, words, s, '#fff6df', 'big', `text-anchor="middle" stroke="#7d2413" stroke-width="${n(s * 0.18)}" paint-order="stroke" stroke-linejoin="round"`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<title>Mi Itinerario: a pop-up book of a ${COUNT} day road trip. ${SCENES.map((s, k) => `Day ${k + 1}, ${s.sees}`).map(esc).join('. ')}.</title>
<style>${FONTS}
${css.join('\n')}
${STILL}</style>
<defs>${DEFS}<clipPath id="edge"><rect width="${w}" height="${h}" rx="18"/></clipPath>${SCENES.map((s, k) => `<g id="L${k}">${printed(s, 'L')}</g><g id="R${k}">${printed(s, 'R')}</g>`).join('')}</defs>
<g clip-path="url(#edge)">${rug(w, h)}${box(0, 0, w, h, '#0a1626', 'class="night"')}
${title(w / 2, phone ? 54 : 70, 'Mi Itinerario', phone ? 46 : 62)}${phone ? '' : title(112, 66, `${COUNT} days`, 32) + title(w - 112, 66, `${number(KM)} km`, 32)}
<g transform="translate(${bookX} ${bookY}) scale(${size})">${cover}${pagesR.join('')}${pagesL.join('')}${layers.join('\n')}</g>
${at(w / 2, ribbonY, ribbon)}</g>
</svg>
`;
}

// ─── One page at a time, for the days underneath ──────────────────────────────
const PAGE_LOOP = 7;
function onePage(k) {
  const css = [];
  const scene = scenes(mechanisms(css, PAGE_LOOP, 0))[k];
  const [w, h] = [640, 540];
  const used = new Set();
  const art = scene.layers.map(([depth, drawing], i) => {
    const height = t => (t < 3 ? spring((t - i * 0.07) / 0.42) : 1 - ease((t - 6.5 - i * 0.03) / 0.36));
    css.push(`.up${i}{animation:up${i} ${PAGE_LOOP}s linear infinite}`, keyframes(`up${i}`, PAGE_LOOP, t => standUp(height(t)), [...every(0.05, 0.75), ...every(0.05, 0.5).map(t => t + 6.5)]));
    for (const [, name] of drawing.matchAll(/class="(m\d+)"/g)) used.add(name);
    return at(0, standing(depth), `<g class="up${i}">${oval(10, 3, 235, 9, '#1a120a', 'opacity=".16"')}${drawing}</g>`);
  }).join('');
  const kept = css.filter(rule => { const name = rule.match(/^(?:\.|@keyframes )(m\d+)/)?.[1]; return !name || used.has(name); });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
<title>${esc(scene.sees[0].toUpperCase() + scene.sees.slice(1))}</title>
<style>${kept.join('\n')}
${STILL}</style>
<defs>${DEFS}<clipPath id="edge"><rect width="${w}" height="${h}" rx="14"/></clipPath></defs>
<g clip-path="url(#edge)">${rug(w, h)}${scene.dark ? box(0, 0, w, h, '#0a1626', 'opacity=".72"') : ''}${at(w / 2, 316, cover + printed(scene, 'L') + printed(scene, 'R') + art)}</g>
</svg>
`;
}

// Buttons: a strip of paper with a little still of the page
function button(k) {
  const scene = scenes((where, what) => { const p = where(2.2); return `<g transform="translate(${n(p.x ?? 0)} ${n(p.y ?? 0)}) rotate(${n(p.turn ?? 0)}) scale(${n(p.wide ?? 1)} ${n(p.tall ?? 1)})"${p.see === undefined ? '' : ` opacity="${n(p.see)}"`}>${what}</g>`; })[k];
  const name = scene.name[0].toUpperCase() + scene.name.slice(1);
  let size = 25;
  while (measurePlace(name, size) > 190) size -= 1;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="380" height="84" viewBox="0 0 380 84" role="img"><title>Day ${k + 1}: ${esc(name)}</title><style>${FONTS}</style><defs>${DEFS}<clipPath id="photo"><rect x="12" y="11" width="112" height="60" rx="5"/></clipPath></defs>`
    + paper('M3 3H372V77H3z', '#fff6df', { edge: 0 }) + `<g clip-path="url(#photo)">${box(12, 11, 112, 60, scene.dark ? '#0a1626' : '#f6b89a')}<g transform="translate(68 50) scale(.2)">${box(-290, 0, 580, 200, scene.left)}${scene.layers.map(([depth, art]) => at(0, standing(depth) * 0.6, art)).join('')}</g></g>`
    + text(140, 36, `Day ${k + 1}`, 18, '#1f5c63', 'hand') + place(140, 62, name, size) + line('M346 37l7 7 7 -7', '#c03f22', 3.5) + '</svg>\n';
}

// ─── The days in the README ───────────────────────────────────────────────────
const PAGES = scenes((where, what) => what);
const point = ([lat, lng]) => `${lat},${lng}`;
const answers = DAYS.map((day, k) => {
  const scene = PAGES[k];
  const plan = day.activities.filter((words, i) => !/fuel/i.test(words) && !scene.leaveOut?.includes(i));
  const route = day.prevCoords && `https://www.google.com/maps/dir/?api=1&origin=${point(day.prevCoords)}&destination=${point(day.coords)}${day.waypoints ? `&waypoints=${day.waypoints.map(point).join('%7C')}` : ''}`;
  const drive = route ? `**Drive:** [${number(day.distance)} km, ${day.drive.replace(/ total( driving)?/, '')}](${route})` : day.distance ? `**Drive:** ${number(day.distance)} km around town` : '**Drive:** none yet';
  return `<details>
<summary><picture><img src="./readme/day-${k + 1}-button.svg" height="66" align="middle" alt="Day ${k + 1}: ${esc(day.subtitle)}"></picture></summary>
<br>

<picture><img src="./readme/day-${k + 1}.svg" width="560" alt="Day ${k + 1} of the pop-up book: ${esc(scene.sees)}"></picture>

${drive}<br>
**Sleep:** ${day.accommodation.replace(/^TBD - (.)/, (_, first) => `Not booked yet, ${first.toLowerCase()}`).replace('Friends', 'friends')}

${plan.map(words => `- ${words.replace(/\?$/, '')}`).join('\n')}

</details>
`;
}).join('\n');

writeFileSync('readme/book.svg', book(false));
writeFileSync('readme/m-book.svg', book(true));
DAYS.forEach((_, k) => {
  writeFileSync(`readme/day-${k + 1}.svg`, onePage(k));
  writeFileSync(`readme/day-${k + 1}-button.svg`, button(k));
});
const readme = readFileSync('README.md', 'utf8');
const [START, END] = ['<!-- days: written by scripts/readme.mjs -->', '<!-- end of days -->'];
if (!readme.includes(START) || !readme.includes(END)) throw new Error('README.md is missing the days markers');
writeFileSync('README.md', `${readme.split(START)[0]}${START}\n${answers}${END}${readme.split(END)[1]}`);
console.log(`Drew ${COUNT} pages, ${number(KM)} km`);

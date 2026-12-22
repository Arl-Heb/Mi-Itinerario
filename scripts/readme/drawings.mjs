// The paper scenes in the pop-up book, one for each day in TRIP_DATA.
// Every layer stands on y=0 and runs from x -285 to 285, with 0 on the fold of the book.

export const n = v => +v.toFixed(2);
export const PAPER = '#fffaf0';
const shape = (d, fill, more = '') => `<path d="${d}" fill="${fill}"${more && ` ${more}`}/>`;
const line = (d, colour, width, more = '') => shape(d, 'none', `stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"${more && ` ${more}`}`);
const dot = (x, y, r, fill, more = '') => `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}"${more && ` ${more}`}/>`;
const oval = (x, y, rx, ry, fill, more = '') => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${rx}" ry="${ry}" fill="${fill}"${more && ` ${more}`}/>`;
const box = (x, y, w, h, fill, more = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}"${more && ` ${more}`}/>`;
const at = (x, y, what, more = '') => `<g transform="translate(${n(x)} ${n(y)})${more && ` ${more}`}">${what}</g>`;
export const draw = { shape, line, dot, oval, box, at };

// A piece of cut paper: a shadow, a white edge, and darker on the far side of the fold if it's a wide one
const cut = (d, fill, { edge = 3, fold = false } = {}) => shape(d, '#1a120a', 'opacity=".2" transform="translate(4 3)"')
  + shape(d, fill, `stroke="${PAPER}" stroke-width="${edge}" stroke-linejoin="round"`) + (fold ? shape(d, 'url(#fold)') : '');
export const paper = cut;
const FOLD = { fold: true };
const THIN = { edge: 2 };

export const ease = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const range = count => Array.from({ length: count }, (_, i) => i);
const wave = (from, to, depth, step = 42) => { let d = `M${from} 0v${-depth + 2}`; for (let x = from; x < to; x += step) d += `q${step / 2} ${-depth - 4} ${step} 0`; return `${d}V0z`; };

// ─── Things that turn up more than once ───────────────────────────────────────
const tree = (x, size) => at(x, 0, cut('M-5 0V-30H5V0z', '#7a4e2c') + cut('M0 -112q34 18 30 48t-30 38q-34 -8 -30 -38t30 -48z', '#2f7d4f') + line('M0 -96V-34M0 -70l12 -10M0 -56l-13 -11', '#3f9962', 3), `scale(${size})`);
const sun = (x, y, r, stick) => line(`M${x} ${stick}V${y}`, PAPER, 7) + at(x, y, dot(3, 3, r + 2, '#1a120a', 'opacity=".2"') + dot(0, 0, r, '#ff9e3d', `stroke="${PAPER}" stroke-width="3"`) + dot(0, 0, r * 0.72, '#ffc15e'));
const grass = x => cut(`M${x - 14} 0q2 -16 -4 -24q12 6 14 16q2 -20 10 -30q0 16 -2 28q6 -8 14 -10q-8 8 -8 20z`, '#4c8a45', THIN);
const person = (shirt, hair, y = 0) => at(0, y, cut('M-14 0q-2 -34 14 -36q16 2 14 36z', shirt, THIN) + dot(0, -46, 11.5, '#e0aa80') + shape('M-12 -47a12 12 0 0 1 24 0q-6 -5 -12 -5t-12 5z', hair));

// `moves(where, what)` animates a piece. `where` gets the seconds since the page opened and returns x, y, turn, wide, tall, see
export const scenes = moves => {
  const puffs = (x, y, count, drift, rise, size) => range(count).map(k => moves(t => {
    const u = (t * 0.45 + k / count) % 1;
    return { x: x + u * drift, y: y - u * rise, wide: 0.5 + u, tall: 0.5 + u, see: 0.95 * Math.sin(Math.PI * Math.min(1, u * 1.1 + 0.1)) };
  }, dot(0, 0, size, '#fff'))).join('');
  const sheep = (x, size, wait, flip = 1) => moves(t => ({ x, y: t > 1.1 + wait && t < 2.35 + wait ? -10 * Math.max(0, Math.sin((t - 1.1 - wait) * 5)) : 0 }),
    `<g transform="scale(${size * flip} ${size})">${box(-18, -14, 6, 14, '#2b2622')}${box(10, -14, 6, 14, '#2b2622')}${cut('M-30 -26q-8 -14 6 -18q4 -14 18 -10q12 -10 22 2q16 -2 14 12q8 12 -6 18q-8 10 -20 4q-12 8 -20 0q-12 2 -14 -8z', '#fff')}${cut('M26 -50q18 -2 18 12q0 12 -10 12q-12 -2 -12 -14z', '#2b2622', THIN)}${dot(36, -40, 2.4, '#fff')}</g>`);

  return [
    { // Day 1
      name: 'Marton', says: 'Night one: a yellow submarine, nowhere near the sea.', left: '#8dbb5a', right: '#9cc766', specks: '#7dab4b',
      sees: 'a yellow submarine in a paddock of sheep, with its periscope up',
      layers: [
        [0.12, sun(112, -190, 50, -100) + cut('M-262 0V-86Q-190 -150 -110 -104T60 -128T262 -92V0z', '#5f9a54', FOLD) + at(0, -84, tree(-206, 0.72) + tree(-168, 0.55) + tree(214, 0.66)) + line('M-240 -40Q-120 -84 20 -58T250 -46', '#fff6df', 3, 'stroke-dasharray="2 12"')],
        [0.45, moves(t => ({ x: 34, y: -168 - 34 * ease((t - 0.5) / 0.5) }), line('M0 50V0', '#d99a14', 9)
            + moves(t => ({ wide: t > 1 ? Math.cos(Math.sin((t - 1) * 3) * 1.3) || 0.1 : 1 }), cut('M-6 -10h34v18h-24v10h-10z', '#f2b41c') + dot(28, -1, 7, '#bfe6ee')))
          + cut('M-160 -128l-34 -26v98l34 -26z', '#d9481f') + cut('M-22 -150h84v-30h-84z', '#ffc93c')
          + cut('M-168 -92C-168 -140 -110 -160 -40 -160H60C130 -160 172 -130 172 -92S130 -26 60 -26H-40C-110 -26 -168 -44 -168 -92z', '#ffd23f', { edge: 4, fold: true }) + line('M-152 -62Q0 -44 158 -62', '#d9481f', 9)
          + [-86, -26, 94].map(x => dot(x, -104, 25, '#d9481f') + dot(x, -104, 18, '#bfe6ee') + shape(`M${x - 17} -110q17 -14 34 0l-6 -8q-11 -8 -22 0z`, '#fff')).join('')
          + cut('M18 -34v-66a19 19 0 0 1 38 0v66z', '#d9481f') + dot(48, -70, 3, '#ffd23f') + cut('M-110 -30l-14 30h24l12 -28zM110 -30l14 30h-24l-12 -28z', '#8a5a34')],
        [0.92, sheep(-196, 0.95, 0) + sheep(206, 0.82, 0.25, -1) + sheep(-128, 0.6, 0.1) + [-250, -60, 130, 256].map(grass).join('')],
      ],
    },
    { // Day 2
      name: 'New Plymouth', says: 'One mountain, hogging the view.', left: '#5fb4c4', right: '#8dbb5a', specks: '#4fa3b4',
      sees: 'Mt Taranaki behind the white ribs of Te Rewa Rewa Bridge, with two people walking across', leaveOut: [0],
      layers: [
        [0.1, cut('M-250 0Q-120 -60 -44 -206Q-10 -262 22 -210Q100 -66 262 0z', '#6d86a8', { edge: 4, fold: true }) + cut('M-70 -160Q-52 -190 -44 -206Q-10 -262 22 -210Q34 -188 50 -160l-20 12 -16 -14 -18 26 -18 -24 -18 18 -12 -18z', '#fff', { edge: 1 })
          + moves(t => ({ x: -60 + 70 * ease(t / 2.6), y: -96 }), cut('M-92 0q-8 -20 16 -22q8 -22 34 -14q18 -20 42 -2q28 -8 32 14q26 0 20 24z', '#fff'))],
        [0.42, cut('M-268 0v-44q40 -32 84 -12q50 -34 104 -6q60 -26 118 2q54 -32 110 0q60 -24 120 12v48z', '#3f8a55', FOLD) + tree(-226, 0.7) + tree(232, 0.8) + tree(188, 0.6)],
        [0.86, [['#d9481f', 0], ['#ffc93c', -28]].map(([shirt, behind]) => moves(t => ({ x: -150 + behind + 230 * ease((t - 0.5) / 2.2), y: -24, turn: Math.sin(t * 12) * 4 }), `<g transform="scale(.7)">${person(shirt, '#3b2a20')}</g>`)).join('')
          + range(11).map(i => { const x = -170 + i * 34; const h = 60 + 62 * Math.sin((i + 1) / 12 * Math.PI); const rib = `M${x} -22q-26 ${n(-h * 0.7)} 26 ${n(-h)}`; return line(rib, '#c9bfa8', 9) + line(rib, '#fff', 6); }).join('')
          + line('M-146 -76Q30 -176 206 -72', '#fff', 7) + cut('M-226 -24H236v14H-226z', '#f4efe2') + cut('M-226 -10h30v10h-30zM206 -10h30v10h-30z', '#b9ad92')],
      ],
    },
    { // Day 3
      name: 'Raglan', says: 'Waterfall, surf, flat white. In that order.', left: '#4fb0b8', right: '#f0d79a', specks: '#e3c480',
      sees: 'a surfer riding a wave in front of Bridal Veil Falls, and a big flat white',
      layers: [
        [0.08, cut('M-262 0V-170Q-220 -236 -150 -214Q-110 -250 -56 -226V0z', '#3f7f4c', FOLD) + cut('M262 0V-160Q214 -232 146 -206Q100 -240 40 -224V0z', '#3a7547') + cut('M-70 0V-222Q-10 -240 56 -222V0z', '#6b5442') + line('M-52 -190h30M-46 -150h18M24 -176h20M28 -120h16M-50 -96h20', '#594535', 5)
          + cut('M-22 0V-226q22 -10 44 0V0z', '#dff4f7') + range(4).map(i => moves(t => ({ x: -13 + i * 9, y: ((t * 120 + i * 53) % 190) - 214 }), line('M0 0V34', '#8fd0dc', 4))).join('') + tree(-206, 0.9) + tree(-160, 0.66) + tree(206, 0.86) + tree(160, 0.6)],
        [0.48, moves(t => ({ x: -96 + 150 * ease((t - 0.3) / 2.4), y: 10 * Math.sin(t * 2.6), turn: -8 + 7 * Math.sin(t * 3.1) }), at(0, -96, line('M-10 0L-22 -22L-4 -44M8 0L14 -24L-4 -44', '#e0aa80', 9) + line('M-4 -46L4 -78', '#1f4f7a', 19) + line('M4 -74L36 -64M2 -74L-28 -86', '#e0aa80', 7) + dot(8, -100, 12, '#e0aa80') + shape('M-5 -100a13 13 0 0 1 26 -3q-8 -2 -12 -4q-8 2 -14 7z', '#3b2a20') + cut('M-58 4Q0 18 62 -8Q8 -6 -58 4z', '#ffc93c')))
          + cut('M-256 0V-58Q-180 -124 -96 -86Q-10 -46 60 -84Q104 -120 168 -112Q232 -96 226 -48Q206 -76 178 -64Q160 -40 256 -26V0z', '#2f93a8', FOLD) + line('M-250 -56Q-180 -118 -96 -82Q-10 -42 60 -80Q104 -116 168 -108Q222 -94 222 -56', '#fff', 7) + line('M-220 -34q30 -22 62 -8M-90 -34q40 18 84 4M40 -40q24 -18 50 -18', '#7fd0dc', 4)],
        [0.94, puffs(152, -80, 3, 14, 52, 7) + cut('M104 -8h100l-10 8h-80z', '#fff') + cut('M116 -66h76q-2 46 -20 58h-36q-18 -12 -20 -58z', '#d9481f') + line('M192 -54q26 -2 20 18t-28 14', PAPER, 11) + line('M192 -54q26 -2 20 18t-28 14', '#d9481f', 6) + oval(154, -66, 36, 7, '#f7e9d2') + shape('M154 -61q-14 -6 -8 -9t8 2q2 -5 8 -2t-8 9z', '#a5672f')
          + [[-214, '#ffc93c', '#d9481f'], [-176, '#f4a6a0', '#fff'], [-140, '#bfe6ee', '#1f4f7a']].map(([x, board, stripe], i) => at(x, 0, cut('M0 -132q24 50 12 132h-24q-12 -82 12 -132z', board) + line('M0 -112V-6', stripe, 5), `rotate(${i * 5 - 6})`)).join('')],
      ],
    },
    { // Day 4
      name: 'Waitomo', says: 'Shh. Nobody turn on a light.', dark: true, left: '#18324f', right: '#1c3a5a', specks: '#25507a',
      sees: 'a boat drifting through a dark cave as the glowworms light up',
      layers: [
        [0.1, cut('M-266 0V-150Q-240 -262 0 -266Q240 -262 266 -150V0z', '#10243c', { edge: 4, fold: true }) + shape('M-240 -170Q-200 -244 0 -248Q200 -244 240 -170l-16 -10 -14 26 -20 -40 -22 24 -18 -44 -26 40 -24 -48 -22 30 -28 -40 -24 34 -26 -38 -24 44 -24 -30 -20 42 -24 -36 -20 40 -22 -26 -16 34z', '#1d3c60')
          + range(6).map(group => {
            const worms = range(26).filter(i => (i * 5) % 6 === group || (i % 6 === group && i % 2)).map(i => ({ x: -216 + i * 17.4, top: -222 + 44 * (Math.abs(-216 + i * 17.4) / 230) ** 2, long: 22 + ((i * 53) % 74) }));
            return worms.map(w => line(`M${n(w.x)} ${n(w.top)}v${w.long}`, '#8fe8ff', 1.4, 'opacity=".3"') + dot(w.x, w.top + w.long, 4, '#2a5c86')).join('')
              + moves(t => ({ see: ease((t - 0.6 - group * 0.22) / 0.3) * (0.82 + 0.18 * Math.sin(t * 4 + group)) }), worms.map(w => line(`M${n(w.x)} ${n(w.top)}v${w.long}`, '#8fe8ff', 1.6, 'opacity=".5"') + dot(w.x, w.top + w.long, 13, '#53e6ff', 'opacity=".24"') + dot(w.x, w.top + w.long, 4.6, '#d9fbff')).join(''));
          }).join('')],
        [0.52, moves(t => ({ x: -70 + 130 * ease(t / 2.7), y: Math.sin(t * 3) * 3 }), [[-54, '#d9481f'], [-6, '#ffc93c'], [44, '#5fb4c4']].map(([x, shirt]) => at(x, -34, cut('M-15 4q-2 -34 15 -36q17 2 15 36z', shirt, THIN) + dot(0, -44, 12, '#d8a27c') + cut('M-14 -46a14 13 0 0 1 28 0z', '#f4efe2', { edge: 1.5 }) + dot(0, -54, 3.4, '#fff4b0'))).join('')
            + cut('M-104 -40H104l-22 38H-78z', '#8a5a34') + line('M-92 -26H90', '#b47a48', 4)) + cut(wave(-250, 230, 14, 40), '#2b6c97')],
        [0.95, cut('M-276 0V-128q30 -10 40 30q30 -4 34 40q34 0 40 58zM276 0V-116q-30 -6 -36 30q-34 0 -36 40q-30 4 -36 46z', '#2a4768')],
      ],
    },
    { // Day 5
      name: 'Rotorua', says: 'Smells like eggs. Rolling down a hill anyway.', left: '#d9b777', right: '#b9c777', specks: '#c4a15f',
      sees: 'a geyser going off while someone rolls down a hill in a giant clear ball',
      layers: [
        [0.08, puffs(-128, -236, 4, 50, 34, 17) + moves(t => ({ x: -128, y: -70, tall: 0.12 + 0.88 * ease((t - 0.5) / 0.55) + 0.05 * Math.sin(t * 13) * (t > 1 ? 1 : 0) }), cut('M-13 0Q-8 -90 -30 -150Q-34 -176 -14 -172Q-4 -196 12 -176Q34 -180 30 -152Q10 -90 13 0z', '#eefafc') + line('M-3 -8Q-2 -90 -10 -146M5 -20Q6 -90 14 -140', '#a9dbe4', 4))
          + cut('M-262 0V-54Q-226 -72 -180 -74H-76Q-30 -70 -4 -40Q30 -30 40 0z', '#e6d3ae') + line('M-226 -40h140M-240 -20h200M-190 -58h100', '#d98a4a', 5) + tree(12, 0.7)],
        [0.46, cut('M-120 0Q-10 -14 70 -84T262 -176V0z', '#7fae4d', FOLD) + line('M-60 -12Q20 -28 84 -86T256 -164', '#a5cc6e', 5) + tree(238, 0.72)
          + moves(t => { const u = ease((t - 0.6) / 2); const x = 206 - 262 * u; const y = x > 70 ? -84 - 92 * ((x - 70) / 192) ** 0.86 : -84 * Math.max(0, (x + 120) / 190) ** 1.7; return { x: x - 8, y: y - 42, turn: -560 * u }; },
            dot(0, 0, 45, '#fff', 'opacity=".5"') + dot(0, 0, 45, 'none', `stroke="${PAPER}" stroke-width="5"`) + `<g transform="scale(.62)">${person('#d9481f', '#3b2a20', 26)}${line('M-12 4L-38 -16M12 4L38 -16', '#e0aa80', 7)}</g>` + dot(0, 0, 31, 'none', 'stroke="#7fc4d2" stroke-width="3" stroke-dasharray="14 9"') + line('M-26 -24q8 -10 18 -13', '#fff', 5))],
        [0.94, [[-196, 58], [-74, 40], [120, 46]].map(([x, w], i) => cut(`M${x - w} 0q${w * 0.1} -18 ${w * 0.5} -19h${w}q${w * 0.4} 1 ${w * 0.5} 19z`, '#8d7a68') + range(2).map(k => moves(t => { const u = (t * 0.9 + k * 0.5 + i * 0.3) % 1; return { x: x - w * 0.4 + k * w * 0.7, y: -15, wide: u, tall: u, see: u > 0.92 ? 0 : 1 }; }, shape('M-13 0a13 13 0 0 1 26 0z', '#a99582') + dot(-4, -7, 2.4, '#d8c8b8'))).join('')).join('')
          + at(224, 0, box(-3, -50, 6, 50, '#7a4e2c') + cut('M-34 -78h68v34h-68z', '#ffc93c', THIN) + line('M-16 -66q4 5 0 10M0 -66q4 5 0 10M16 -66q4 5 0 10', '#3b2a20', 3.5))],
      ],
    },
    { // Day 6
      name: 'Taupō and Napier', says: 'Very loud water, then a quiet night in Napier.', left: '#4fb0c0', right: '#f3c9a0', specks: '#7cc7d2',
      sees: 'Huka Falls roaring past, with the pastel art deco buildings and palm trees of Napier behind',
      layers: [
        [0.08, cut('M-264 0V-60L-206 -148L-176 -118L-130 -190L-62 -92L-20 -60V0z', '#7a8fae') + cut('M-152 -156L-130 -190L-106 -156l-12 8 -12 -10 -12 10zM-222 -124L-206 -148L-190 -132l-10 10z', '#fff', { edge: 1 })
          + [[-24, 84, 150, '#f4a6a0', '#fff'], [60, 96, 196, '#8fd0c8', '#fff6df'], [156, 92, 160, '#ffd98a', '#d9481f']].map(([x, w, h, wall, trim]) => cut(`M${x} 0v${-h + 26}h12v-13h12v-13h${w - 48}v13h12v13h12V0z`, wall) + line(`M${x + 6} ${-h + 40}h${w - 12}M${x + 6} ${-h + 50}h${w - 12}`, trim, 4)
            + range(3).map(k => line(`M${x + w / 2 + (k - 1) * 9} ${-h + 34}V${-h + (k === 1 ? 8 : 16)}`, trim, 4)).join('') + range(Math.floor((h - 60) / 34)).map(r => [0.2, 0.62].map(f => box(x + w * f - 4, -h + 60 + r * 34, 22, 20, '#3f6f8f', 'rx="2"')).join('')).join('')).join('')
          + moves(t => ({ x: 44, turn: 2.5 * Math.sin(t * 2.2) }), cut('M-5 0Q4 -90 -2 -186h8Q14 -90 7 0z', '#9a6b42') + [-150, -115, -78, -40, 0, 32].map(a => at(2, -186, cut('M0 0Q34 -22 66 10Q34 -4 0 6z', '#3f9962', THIN), `rotate(${a})`)).join(''))],
        [0.5, cut('M-268 0V-74q34 -34 70 -16q20 -26 52 -8V0z', '#4d5f4a') + cut('M86 0V-54q30 -28 62 -10q40 -20 70 6q30 -4 44 22V0z', '#5a6d55') + cut('M-160 0V-104Q-90 -128 -40 -96Q10 -66 96 -64V0z', '#38b6cc', FOLD) + range(6).map(i => moves(t => { const u = (t * 0.8 + i / 6) % 1; return { x: -146 + u * 196, y: -92 + u * u * 40 + (i % 3) * 18, see: Math.sin(Math.PI * u) }; }, line('M0 0q18 -4 38 4', '#fff', 6))).join('')],
        [0.88, moves(t => ({ x: 6 * Math.sin(t * 9), y: 2 * Math.sin(t * 14) }), cut('M-190 0q-16 -30 18 -36q6 -32 42 -22q20 -26 52 -8q26 -26 58 -2q36 -18 52 10q34 -6 38 22q30 6 24 36z', '#fff')) + moves(t => ({ x: -8 * Math.sin(t * 8), y: 3 * Math.cos(t * 12) }), cut('M-226 0q-6 -22 22 -24q12 -20 40 -8q22 -16 44 0q26 -14 46 4q28 -12 48 6q30 -12 50 6q34 -6 40 16z', '#c9eef4'))
          + tree(246, 0.62)],
      ],
    },
    { // Day 7
      name: 'Hobbiton', says: 'Mind your head.', left: '#8dbb5a', right: '#7fb050', specks: '#6d9c42',
      sees: 'a round green door opening in a grassy hill, and somebody bumping their head',
      layers: [
        [0.1, sun(176, -196, 34, -120) + cut('M-262 0V-104Q-200 -176 -120 -130Q-20 -200 90 -140Q180 -170 262 -96V0z', '#79ab55', FOLD) + at(-176, -132, cut('M-6 0V-34H6V0z', '#7a4e2c') + cut('M0 -110q52 4 50 40q-4 40 -50 38q-46 2 -50 -38q-2 -36 50 -40z', '#2f7d4f'))],
        [0.48, puffs(118, -196, 2, 26, 46, 9) + cut('M106 -140v-52h26v60z', '#b5563f') + cut('M-206 0Q-196 -116 -96 -152Q0 -190 104 -146Q200 -104 210 0z', '#5f9a3f', { edge: 4, fold: true })
          + [[-150, -60], [-120, -104], [-60, -140], [96, -120], [152, -66]].map(([x, y]) => line(`M${x} ${y}l-4 -10M${x} ${y}l4 -11`, '#8cc45f', 3)).join('') + dot(0, -68, 68, '#8a5a34', `stroke="${PAPER}" stroke-width="3"`) + dot(0, -68, 56, '#ffdf8a')
          + moves(t => ({ x: 6, y: t > 1.35 ? 3 * Math.exp(-(t - 1.35) * 4) * Math.cos((t - 1.35) * 22) : 0 }), box(-13, -66, 26, 54, '#d9481f', 'rx="8"') + dot(0, -78, 15, '#e8b48c') + shape('M-16 -80q0 -20 16 -20t16 20q-4 -8 -14 -9q-12 0 -18 9z', '#3b2a20') + dot(-5, -77, 1.8, '#2b2622') + dot(5, -77, 1.8, '#2b2622') + line('M-4 -69q4 -3 8 0', '#2b2622', 1.8))
          + moves(t => ({ see: t > 1.35 ? 1 : 0 }), line('M-14 -108l-9 -9M6 -114v-10M26 -108l10 -9', '#d9481f', 4))
          + moves(t => ({ x: -56, wide: 1 - 0.8 * ease((t - 0.8) / 0.55) }), dot(56, -68, 56, '#2f7d4f') + [[26, 44], [46, 52], [66, 52], [86, 44]].map(([x, h]) => line(`M${x} ${-68 - h}V${-68 + h}`, '#256640', 2.5)).join('') + dot(56, -68, 6, '#ffc93c'))
          + [-136, 136].map(x => dot(x, -50, 22, '#8a5a34', `stroke="${PAPER}" stroke-width="2.5"`) + dot(x, -50, 15, '#ffdf8a') + line(`M${x} -65v30M${x - 15} -50h30`, '#8a5a34', 3)).join('')],
        [0.92, [-250, -222, -194, -166, -138, 138, 166, 194, 222, 250].map(x => cut(`M${x - 7} 0v-38l7 -9 7 9V0z`, '#f4efe2', THIN)).join('') + box(-258, -26, 128, 6, '#e2d8c0') + box(130, -26, 128, 6, '#e2d8c0')
          + [[-236, '#ff8fa3'], [-180, '#ffc93c'], [152, '#fff'], [208, '#d9481f']].map(([x, petals], i) => line(`M${x} 0V-46`, '#2f7d4f', 4) + moves(t => ({ x, y: -52, turn: (i % 2 ? 20 : -20) * t }), range(5).map(k => dot(0, -8, 6, petals, `transform="rotate(${k * 72})"`)).join('') + dot(0, 0, 5, '#8a5a34'))).join('')],
      ],
    },
    { // Day 8
      name: 'Lake Rotoiti', says: 'Kayak. Sit. Look at the lake. Repeat.', left: '#e98f6b', right: '#e08262', specks: '#f3b08c',
      sees: 'two people paddling a kayak across a lake while the sun goes down',
      layers: [
        [0.08, moves(t => ({ x: 20, y: -176 + 60 * ease((t - 0.4) / 2.6) }), dot(3, 3, 62, '#1a120a', 'opacity=".2"') + dot(0, 0, 60, '#ffb347', `stroke="${PAPER}" stroke-width="3"`) + dot(0, 0, 44, '#ffd06b')) + cut('M-264 0V-96Q-206 -170 -130 -120Q-70 -84 -8 -96Q80 -100 130 -140Q206 -176 264 -104V0z', '#6b4a78', FOLD) + cut('M-264 0V-52Q-170 -96 -80 -58Q20 -30 110 -62Q190 -92 264 -54V0z', '#4f3a66')],
        [0.5, moves(t => ({ x: -100 + 150 * ease(t / 3), y: 3 * Math.sin(t * 2.6), turn: 1.4 * Math.sin(t * 2.6) }), at(-46, -22, person('#ffc93c', '#3b2a20')) + at(26, -22, person('#5fb4c4', '#7a4e2c')) + cut('M-132 -34Q0 -20 132 -34Q96 0 0 0T-132 -34z', '#d9481f')
            + [-46, 26].map(x => moves(t => ({ x, y: -46, turn: 24 * Math.sin(t * 3.4) }), line('M-46 0H46', '#f4efe2', 5) + oval(-52, 0, 13, 7, '#ffd06b') + oval(52, 0, 13, 7, '#ffd06b'))).join('')) + moves(t => ({ x: 8 * Math.sin(t * 1.8) }), cut(wave(-252, 252, 14), '#c8607a'))],
        [0.95, moves(t => ({ x: -8 * Math.sin(t * 1.8) }), cut(wave(-252, 252, 12), '#a34d74')) + cut('M96 -30H270v10H96z', '#8a5a34') + [112, 170, 228].map(x => cut(`M${x} -22h11V0h-11z`, '#6d4526', THIN)).join('') + at(196, -30, line('M-26 -58L-12 -22H24M-12 -22L-22 0M22 -22L28 0', PAPER, 11) + line('M-26 -58L-12 -22H24M-12 -22L-22 0M22 -22L28 0', '#2f8f86', 7))
          + [-256, -240, -226, -206].map((x, i) => line(`M${x} 0Q${x + 4} -40 ${x - 4 + i * 4} ${-74 - (i % 2) * 22}`, '#3f7f4c', 5) + oval(x - 4 + i * 4, -80 - (i % 2) * 22, 5, 14, '#7a4e2c')).join('')],
      ],
    },
    { // Day 9
      name: 'the ferry', says: 'Last page. The South Island starts here.', left: '#4a9cb8', right: '#3f8fac', specks: '#6fb6cc',
      sees: 'the ferry leaving Wellington, with houses and wind turbines on the hills', leaveOut: [3],
      layers: [
        [0.08, [[-128, -150, 1, 150], [148, -134, 0.72, -130]].map(([x, y, size, speed]) => at(x, y, cut('M-4 0L-2 -92H2L4 0z', '#fff', { edge: 1.5 }) + moves(t => ({ y: -92, turn: speed * t }), [0, 120, 240].map(a => `<g transform="rotate(${a})">${cut('M-4 0Q-6 -30 0 -58Q5 -30 4 0z', '#fff', { edge: 1.5 })}</g>`).join('') + dot(0, 0, 6, '#d9481f')), `scale(${size})`)).join('')
          + cut('M-266 0V-90Q-200 -160 -130 -150Q-60 -120 0 -152Q80 -176 150 -132Q220 -110 266 -70V0z', '#4c8a55', FOLD)
          + [[-196, -88], [-160, -108], [-118, -92], [-70, -112], [-30, -90], [20, -106], [64, -86], [112, -104], [158, -84], [204, -94], [-90, -66], [0, -62], [88, -60], [-180, -58], [180, -56]].map(([x, y], i) => cut(`M${x - 11} ${y + 18}v-14l11 -10 11 10v14z`, ['#fff', '#ffc93c', '#f4a6a0', '#bfe6ee', '#d9481f'][i % 5], { edge: 1.5 }) + box(x - 3, y + 8, 6, 10, '#3b2a20')).join('')],
        [0.42, moves(t => ({ x: -90 + 150 * ease(t / 3), y: 3 * Math.sin(t * 2.4), turn: 1.1 * Math.sin(t * 2.4) }), puffs(-52, -150, 3, -70, 26, 13) + cut('M-70 -104v-40h36v40z', '#d9481f') + box(-70, -134, 36, 9, '#fff') + cut('M-116 -72v-36H84l22 36z', '#fff') + cut('M40 -106v-24h34l12 24z', '#fff') + box(48, -124, 24, 9, '#3f6f8f')
          + [-104, -82, -60, -38, -16, 6, 28, 50].map(x => box(x, -96, 14, 12, '#3f6f8f', 'rx="2"')).join('') + cut('M-150 -74H166Q150 -16 118 -4H-138z', '#1f4f7a', { edge: 4, fold: true }) + line('M-144 -54H156', '#ffc93c', 6) + [-110, -80, -50, -20, 10, 40, 70].map(x => dot(x, -34, 6, '#bfe6ee')).join(''))],
        [0.68, moves(t => ({ x: 9 * Math.sin(t * 2) }), cut(wave(-252, 252, 18), '#5fb4c4'))],
        [0.95, moves(t => ({ x: -9 * Math.sin(t * 2) }), cut(wave(-252, 252, 16), '#2f7fa3')) + moves(t => ({ x: 190 - 24 * t, y: -170 + 8 * Math.sin(t * 3) }), moves(t => ({ tall: 1 + 0.9 * Math.sin(t * 9) }), line('M-22 -7Q-10 -10 0 0Q10 -10 22 -7', '#fff', 6)))],
      ],
    },
  ];
};

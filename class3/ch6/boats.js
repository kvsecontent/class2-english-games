/* Our own drawings for Chapter 6: people (P), paper boats, the stream, the ant story and the room. */
const LN = (pts, c, w) => `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
/* One person. (x, y) is the ground; hip: hip height; legs and arms are lists of points measured from there. t: b boy, g girl, w woman, m man */
function P({ x, y, t = 'b', s = 1.2, c = '#4d96ff', d = '#5a4632', hip = -44, legs = [[[-7, 0]], [[7, 0]]], arms = [[[-19, -38]], [[19, -38]]], hair = '#2b1b12', sk = '#c98d5f', skirt = 16, lean = 0, over = '', plait = 1 }) {
  const sh = hip - 34, hx = lean, hy = sh - 19, long = t === 'g' || t === 'w';
  return `<g class="p" data-t="${t}" transform="translate(${x} ${y}) scale(${s})"><rect x="-26" y="${hy - 20}" width="52" height="${-hy + 24}" fill="transparent"/>
    ${legs.map((l, i) => LN([[i ? 6 : -6, hip], ...l], long ? sk : d, long ? 6 : 9)).join('')}${legs.map((l) => `<ellipse cx="${l.at(-1)[0] + 2}" cy="${l.at(-1)[1] + 1}" rx="7" ry="4" fill="#4a3020"/>`).join('')}
    ${long ? `<path d="M-10 ${hip - 6}L10 ${hip - 6}L${skirt + 3} ${hip + (t === 'w' ? 36 : 26)}H${-skirt - 3}z" fill="${d}"/>` : ''}
    <path d="M${-11 + lean * 0.7} ${sh}Q${lean * 0.7} ${sh - 6} ${11 + lean * 0.7} ${sh}L11 ${hip}H-11z" fill="${c}"/>
    ${arms.map((a, i) => LN([[(i ? 10 : -10) + lean * 0.7, sh + 4], ...a], sk, 6)).join('')}
    ${long ? `<path d="M${hx - 15} ${hy - 2}q-2 -17 15 -17t15 17l1 ${t === 'w' ? 6 : 12}h-32z" fill="${hair}"/>` : ''}${t === 'g' && plait ? LN([[hx + 13, hy + 6], [hx + 19, hy + 24]], hair, 6) : ''}
    <circle cx="${hx}" cy="${hy}" r="14" fill="${sk}"/><path d="M${hx - 14.5} ${hy - 2}Q${hx - 13} ${hy - 17} ${hx} ${hy - 17}T${hx + 14.5} ${hy - 2}Q${hx + 4} ${hy - 10} ${hx - 14.5} ${hy - 2}z" fill="${hair}"/>
    <circle cx="${hx - 5}" cy="${hy + 1}" r="1.8" fill="#222"/><circle cx="${hx + 5}" cy="${hy + 1}" r="1.8" fill="#222"/><path d="M${hx - 5} ${hy + 6}q5 5 10 0" stroke="#7a2b1b" stroke-width="2" fill="none" stroke-linecap="round"/>${over}</g>`;
}

const mv = (s, type, vals, dur = 1.6, x = '') => `<g>${s}<animateTransform attributeName="transform" type="${type}" values="${vals}" dur="${dur}s" repeatCount="indefinite" ${x}/></g>`;

const BOAT = (x, y, s = 1, c = '#fff', r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})" stroke="#4a5a78" stroke-width="2.5" stroke-linejoin="round"><path d="M-24 2L0 -40 24 2z" fill="${c}"/><path d="M0 -40V2" /><path d="M-50 -14L-24 2H24L50 -14 30 22H-30z" fill="${c}"/><path d="M-50 -14L0 22 50 -14" fill="none" opacity=".45"/></g>`;
const SCENE = (s) => `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg">${s}</svg>`;
const WAVES = (y, n = 6) => Array.from({ length: n }, (_, i) => `<path d="M${40 + i * 130} ${y + (i % 2) * 40}q16 -12 32 0t32 0" stroke="#fff" stroke-width="4" fill="none" opacity=".8"/>`).join('');
const STREAM = '<rect width="800" height="500" fill="#d8f1ff"/><circle cx="90" cy="70" r="36" fill="#ffd93d"/><path d="M0 230Q160 140 330 220T800 190V360H0z" fill="#b9e6a4"/><path d="M0 290Q200 262 420 290T800 280V400H0z" fill="#93d07a"/><path d="M0 350Q200 326 400 350T800 344V500H0z" fill="#63b8ee"/><path d="M560 344Q670 240 800 300" stroke="#b5823a" stroke-width="16" fill="none"/><path d="M560 304Q670 196 800 258" stroke="#8a5f24" stroke-width="7" fill="none"/><path d="M590 324V276M640 292V236M695 278V222M750 284V238" stroke="#8a5f24" stroke-width="7"/>' + WAVES(400);
const MEENA = (o) => P({ t: 'g', c: '#ffb703', d: '#8a5cf6', s: 1.9, ...o }), BOY = (o) => P({ t: 'b', c: '#e63946', d: '#33415c', s: 1.9, ...o });
const ANGRY = '<path d="M-10 -106l7 4M10 -106l-7 4" stroke="#2b1b12" stroke-width="2.5" stroke-linecap="round"/><path d="M-6 -88h12" stroke="#c98d5f" stroke-width="9"/><path d="M-5 -88q5 -5 10 0" stroke="#7a2b1b" stroke-width="2" fill="none"/>';
const HEY = (x, y, t, w = 170) => `<g transform="translate(${x} ${y})"><rect x="${-w / 2}" y="-32" width="${w}" height="54" rx="24" fill="#fff" stroke="#8a5cf6" stroke-width="4"/><path d="M-10 21L0 44 14 21z" fill="#8a5cf6"/><text y="7" font-size="26" font-weight="800" text-anchor="middle" fill="#4b2fa0">${t}</text></g>`;
/* The ant faces right; (x, y) is under its middle. */
const ANT = (x, y, s = 1, sad = 0) => `<g transform="translate(${x} ${y}) scale(${s})"><g stroke="#6b2413" stroke-width="4" fill="none" stroke-linecap="round"><path d="M-8 -20L-18 -8 -22 4M2 -18L0 -6 2 4M12 -20L20 -8 26 4M34 -50Q36 -66 28 -72M42 -50Q50 -64 54 -68"/></g><circle cx="28" cy="-74" r="4" fill="#6b2413"/><circle cx="55" cy="-69" r="4" fill="#6b2413"/><ellipse cx="-30" cy="-24" rx="28" ry="17" fill="#b5442a"/><ellipse cx="4" cy="-26" rx="15" ry="12" fill="#c9573a"/><circle cx="34" cy="-40" r="19" fill="#b5442a"/><circle cx="40" cy="-44" r="7" fill="#fff"/><circle cx="42" cy="-43" r="3.5" fill="#222"/><path d="M36 ${sad ? -28 : -31}q6 ${sad ? -6 : 6} 12 0" stroke="#5a1408" stroke-width="2.5" fill="none"/></g>`;
const SK = (s) => `<svg viewBox="0 0 400 300" class="sc"><rect width="400" height="300" fill="#d8f1ff"/><path d="M0 130Q110 80 220 120T400 104V210H0z" fill="#b9e6a4"/>${s}</svg>`;
const LAND = '<path d="M0 160H400V300H0z" fill="#a5dc8b"/>', BANK = '<path d="M0 150H400V230H0z" fill="#a5dc8b"/><path d="M0 214Q100 200 200 214T400 210V300H0z" fill="#63b8ee"/>' + WAVES(248, 3);
const STRAP = '<path d="M-9 -76L13 -42" stroke="#7a4a1e" stroke-width="3"/><rect x="8" y="-48" width="20" height="17" rx="3" fill="#b5722c" stroke="#7a4a1e" stroke-width="2"/>';
const MAN = (o) => P({ c: '#fff', d: '#2f5d8a', s: 1.6, ...o });
const SQUAT = { hip: -20, legs: [[[-18, -16], [-12, 0]], [[18, -18], [14, 0]]] };
/* Manish saves the ant: [sentence, picture]. */
const KS = [
  ['One day, Manish was walking near a stream with his bag.', SK(LAND + '<path d="M250 160Q330 220 400 226V160z" fill="#63b8ee"/>' + MAN({ x: 150, y: 278, s: 1.9, over: STRAP, legs: [[[-16, 0]], [[16, 0]]] }))],
  ['He saw a little ant in the water. It could not get out!', SK(BANK + MAN({ x: 110, y: 210, s: 1.3, over: STRAP }) + mv(ANT(280, 282, 0.9, 1), 'translate', '0 0;0 8;0 0', 1.2) + '<ellipse cx="280" cy="286" rx="62" ry="9" fill="#63b8ee" opacity=".85"/>')],
  ['Manish put a paper boat in the water.', SK(BANK + '<rect x="50" y="178" width="34" height="28" rx="4" fill="#b5722c"/>' + MAN({ x: 140, y: 214, s: 1.6, ...SQUAT, lean: 10, arms: [[[24, -30], [40, -14]], [[32, -30], [46, -12]]] }) + BOAT(240, 226, 0.7) + ANT(330, 288, 0.7, 1) + '<ellipse cx="330" cy="290" rx="48" ry="7" fill="#63b8ee" opacity=".85"/>')],
  ['The ant climbed onto the boat.', SK('<path d="M0 150H400V300H0z" fill="#63b8ee"/>' + WAVES(190, 3) + mv(ANT(190, 214, 1.1) + BOAT(210, 236, 2), 'translate', '0 0;0 6;0 0', 2))],
  ['Manish pulled the boat to the bank.', SK(BANK + '<rect x="30" y="178" width="34" height="28" rx="4" fill="#b5722c"/>' + MAN({ x: 130, y: 216, s: 1.7, ...SQUAT, lean: 16, arms: [[[30, -34], [54, -8]], [[-22, -28]]] }) + ANT(262, 224, 0.7) + BOAT(266, 236, 0.95))],
  ['The ant was safe! It thanked Manish, and he went home happily.', SK(LAND + MAN({ x: 270, y: 262, s: 1.8, over: STRAP, arms: [[[-26, -78]], [[19, -38]]] }) + ANT(100, 280, 1.2) + '<text x="150" y="196" font-size="34">💛</text>')],
];
/* The room (book page 62). things: which movable things to draw. */
const THING = { bat: ['🏏', 610, 226, 74], cap: ['🧢', 718, 206, 54], bag: ['🎒', 136, 398, 78], ball: ['⚽', 296, 296, 58], car: ['🚗', 540, 468, 66] };
const put = (k) => `<text x="${THING[k][1]}" y="${THING[k][2]}" font-size="${THING[k][3]}" text-anchor="middle">${THING[k][0]}</text>`;
const ROOM = (things = Object.keys(THING), ring) => {
  const h = (k) => (things.includes(k) ? put(k) : ''), E = { bat: [610, 200, 56], cap: [718, 188, 40], bag: [136, 368, 56], ball: [296, 278, 44], car: [540, 446, 52], books: [120, 130, 82], fish: [716, 440, 60], bird: [420, 78, 44], pillow: [530, 186, 44] }[ring];
  return SCENE(`<rect width="800" height="500" fill="#ffe9cf"/><path d="M0 330H800V500H0z" fill="#d9b38c"/>
  <rect x="360" y="24" width="130" height="100" fill="#bfe8ff" stroke="#8b5a2b" stroke-width="7"/><path d="M425 24v100" stroke="#8b5a2b" stroke-width="4"/><text x="392" y="112" font-size="42">🐦</text>
  <rect x="26" y="56" width="190" height="310" fill="#b5722c" stroke="#7a4a1e" stroke-width="5"/><rect x="42" y="72" width="158" height="112" fill="#6b3d14"/><g stroke="#333" stroke-width="2"><path d="M110 92h16v92h-16z" fill="#e63946"/><path d="M128 84h18v100h-18z" fill="#2bb673"/><path d="M148 96h16v88h-16z" fill="#ffd93d"/><path d="M166 90h16v94h-16z" fill="#2f7de1"/><path d="M50 168h52v16H50z" fill="#8a5cf6"/><path d="M54 152h44v16H54z" fill="#ff9f43"/></g><path d="M121 200V360M42 200H200V350H42z" fill="none" stroke="#7a4a1e" stroke-width="4"/>
  <path d="M480 110V330M786 190V330" stroke="#8b5a2b" stroke-width="14"/><path d="M480 120H500V240H480z" fill="#a9713a"/><path d="M484 206H792V262H484z" fill="#fff" stroke="#8b5a2b" stroke-width="4"/><path d="M570 202H792V282H570z" fill="#4d96ff" stroke="#2a63b8" stroke-width="3"/><ellipse cx="530" cy="196" rx="34" ry="16" fill="#fff" stroke="#999" stroke-width="3"/>${h('bat')}${h('cap')}
  <path d="M244 262L352 262 340 346H256z" fill="#a87940"/>${h('ball')}<path d="M240 286H356L344 356H252z" fill="#d2a066" stroke="#8b5a2b" stroke-width="4"/><path d="M240 286L222 268 246 262zM356 286L374 268 350 262z" fill="#e0b57e" stroke="#8b5a2b" stroke-width="3"/>
  ${h('car')}<path d="M446 382L436 486M634 382L644 486" stroke="#8b5a2b" stroke-width="11"/><ellipse cx="540" cy="372" rx="124" ry="26" fill="#ff8fab" stroke="#c2185b" stroke-width="3"/><path d="M416 372V396Q540 436 664 396V372Q540 418 416 372z" fill="#ffb3c6" stroke="#c2185b" stroke-width="3"/>
  <path d="M86 290V492M186 290V492M86 304H186M86 330H186M86 408V492M186 408V492" stroke="#5d3a1a" stroke-width="10"/><path d="M78 396H198V412H78z" fill="#8b5a2b" stroke="#5d3a1a" stroke-width="3"/>${h('bag')}
  <g transform="translate(716 440)"><ellipse rx="42" ry="22" fill="#ff9f43" stroke="#b5651d" stroke-width="3"/><path d="M38 0L66 -20V20z" fill="#ff9f43" stroke="#b5651d" stroke-width="3"/><circle cx="-22" cy="-5" r="5"/></g>${E ? `<circle cx="${E[0]}" cy="${E[1]}" r="${E[2]}" fill="none" stroke="#e63946" stroke-width="7"><animate attributeName="stroke-opacity" values="1;.25;1" dur="1.2s" repeatCount="indefinite"/></circle>` : ''}`);
};

/* Our own drawings for Chapter 3: the shape friends (FR), things around us (OBJ) and helpers. */
const COL = { circle: '#ff9f43', square: '#4d96ff', triangle: '#2bb673', rectangle: '#b37feb', star: '#ffd93d' };
const NAMES = { circle: 'Circle', square: 'Square', triangle: 'Triangle', rectangle: 'Rectangle', star: 'Star' };
const starPts = (R, r) => Array.from({ length: 10 }, (_, i) => { const a = (i * Math.PI) / 5 - Math.PI / 2, d = i % 2 ? r : R; return `${(d * Math.cos(a)).toFixed(1)},${(d * Math.sin(a)).toFixed(1)}`; }).join(' ');
const BODY = {
  circle: '<circle r="70"/>', square: '<rect x="-62" y="-62" width="124" height="124" rx="3"/>', triangle: '<path d="M0 -84L84 64H-84z"/>',
  rectangle: '<rect x="-48" y="-90" width="96" height="180" rx="3"/>', star: `<polygon points="${starPts(104, 50)}"/>`,
};
/* k: which friend, mood: smile | sad | open */
function FR(k, x, y, s = 1, mood = 'smile') {
  const wd = { circle: 68, square: 62, triangle: 44, rectangle: 48, star: 60 }[k], bt = { circle: 68, square: 62, triangle: 64, rectangle: 90, star: 58 }[k], fy = { triangle: 22, rectangle: -30, star: 2 }[k] ?? -8;
  const up = mood === 'sad' ? 34 : -34, m = { smile: 'M-18 16Q0 36 18 16', sad: 'M-16 28Q0 12 16 28' }[mood];
  return `<g transform="translate(${x} ${y}) scale(${s})"><g fill="none" stroke="#2b2140" stroke-width="7" stroke-linecap="round"><path d="M${-wd} 8Q${-wd - 26} 14 ${-wd - 34} ${up}M${wd} 8Q${wd + 26} 14 ${wd + 34} ${up}"/>
    <path d="M-20 ${bt - 4}v46h-14M20 ${bt - 4}v46h14"/></g><g fill="${COL[k]}" stroke="#2b2140" stroke-width="5" stroke-linejoin="round">${BODY[k]}</g>
    <g transform="translate(0 ${fy})"><ellipse cx="-15" cy="-8" rx="11" ry="14" fill="#fff" stroke="#2b2140" stroke-width="2"/><ellipse cx="15" cy="-8" rx="11" ry="14" fill="#fff" stroke="#2b2140" stroke-width="2"/><circle cx="-13" cy="-5" r="5.5" fill="#2b2140"/><circle cx="17" cy="-5" r="5.5" fill="#2b2140"/>
    ${mood === 'open' ? '<path d="M-17 14H17Q14 38 0 38T-17 14z" fill="#c0392b" stroke="#2b2140" stroke-width="3"/>' : `<path d="${m}" fill="none" stroke="#2b2140" stroke-width="5" stroke-linecap="round"/>`}</g></g>`;
}
const friend = (k, mood) => `<svg viewBox="-115 -115 230 260" class="fr">${FR(k, 0, 0, 1, mood)}</svg>`;

const wrapO = (s) => `<svg viewBox="0 0 100 100" class="ob" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const K = 'stroke="#2b2140" stroke-width="3"';
const OBJ = {
  ball: ['circle', `<circle cx="50" cy="50" r="42" fill="#ff6b6b" ${K}/><path d="M12 34Q50 58 88 34M12 66Q50 42 88 66" fill="none" stroke="#fff" stroke-width="5"/>`],
  clock: ['circle', `<circle cx="50" cy="50" r="42" fill="#fff" ${K}/><path d="M50 50V22M50 50L68 60" stroke="#e63946" stroke-width="5"/><path d="M50 13v6M50 81v6M13 50h6M81 50h6" ${K}/>`],
  wheel: ['circle', `<circle cx="50" cy="50" r="40" fill="#fff" stroke="#333" stroke-width="9"/><path d="M50 12V88M12 50H88M23 23L77 77M77 23L23 77" stroke="#999" stroke-width="3"/><circle cx="50" cy="50" r="7" fill="#333"/>`],
  chapati: ['circle', `<circle cx="50" cy="50" r="42" fill="#f3d9a4" ${K}/><g fill="#c98d3f"><circle cx="36" cy="38" r="5"/><circle cx="60" cy="32" r="4"/><circle cx="66" cy="58" r="6"/><circle cx="40" cy="66" r="5"/></g>`],
  'carrom board': ['square', `<rect x="10" y="10" width="80" height="80" fill="#f3d9a4" stroke="#7a4a1e" stroke-width="7"/><rect x="24" y="24" width="52" height="52" fill="none" stroke="#c0392b" stroke-width="2"/><circle cx="50" cy="50" r="9" fill="none" stroke="#c0392b" stroke-width="3"/><g fill="#222"><circle cx="18" cy="18" r="4"/><circle cx="82" cy="18" r="4"/><circle cx="18" cy="82" r="4"/><circle cx="82" cy="82" r="4"/></g>`],
  window: ['square', `<rect x="12" y="12" width="76" height="76" fill="#bfe6ff" stroke="#7a4a1e" stroke-width="7"/><path d="M50 12V88M12 50H88" stroke="#7a4a1e" stroke-width="5"/>`],
  'chess board': ['square', `<rect x="10" y="10" width="80" height="80" fill="#fff" ${K}/>${[0, 1, 2, 3].flatMap((r) => [0, 1, 2, 3].filter((c) => (r + c) % 2).map((c) => `<rect x="${10 + c * 20}" y="${10 + r * 20}" width="20" height="20" fill="#333"/>`)).join('')}`],
  handkerchief: ['square', `<rect x="10" y="10" width="80" height="80" fill="#ffd6e7" ${K}/><rect x="19" y="19" width="62" height="62" fill="none" stroke="#e0559a" stroke-width="3" stroke-dasharray="6 6"/><text x="50" y="60" font-size="28" text-anchor="middle">🌸</text>`],
  samosa: ['triangle', `<path d="M50 12L90 84H10z" fill="#d9943a" ${K}/><path d="M24 78Q50 66 76 78" fill="none" stroke="#a5661b" stroke-width="3"/>`],
  mountain: ['triangle', `<path d="M50 10L94 88H6z" fill="#8a9a6b" ${K}/><path d="M50 10L65 38 56 34 50 42 43 34 35 38z" fill="#fff"/>`],
  'pizza slice': ['triangle', `<path d="M8 18H92L50 92z" fill="#ffd34d" ${K}/><path d="M8 18H92" stroke="#c98d3f" stroke-width="9"/><g fill="#e63946"><circle cx="38" cy="36" r="6"/><circle cx="62" cy="38" r="6"/><circle cx="50" cy="60" r="6"/></g>`],
  tent: ['triangle', `<path d="M50 12L94 86H6z" fill="#ff8a3d" ${K}/><path d="M50 40L64 86H36z" fill="#7a3b10"/>`],
  door: ['rectangle', `<rect x="26" y="6" width="48" height="88" fill="#a9713a" ${K}/><rect x="34" y="16" width="32" height="28" fill="#c68b4f"/><rect x="34" y="54" width="32" height="30" fill="#c68b4f"/><circle cx="67" cy="50" r="3.5" fill="#ffd34d"/>`],
  envelope: ['rectangle', `<rect x="5" y="24" width="90" height="54" fill="#fff" ${K}/><path d="M5 24L50 56 95 24" fill="none" ${K}/>`],
  book: ['rectangle', `<rect x="22" y="8" width="58" height="84" fill="#4d96ff" ${K}/><rect x="22" y="8" width="10" height="84" fill="#2f6fd0"/><rect x="40" y="24" width="32" height="14" fill="#fff"/>`],
  blackboard: ['rectangle', `<rect x="5" y="20" width="90" height="60" fill="#2f5d4a" stroke="#a9713a" stroke-width="6"/><text x="50" y="58" font-size="22" fill="#fff" text-anchor="middle" font-family="sans-serif">ABC</text>`],
};
const obj = (n) => wrapO(OBJ[n][1]);

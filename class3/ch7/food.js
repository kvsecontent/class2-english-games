/* Our own drawings and small games for Chapter 7: people (P), laddoos, the wheat pictures, sorting and matching. */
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


const SCENE = (s) => `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" class="scn">${s}</svg>`;
const LAD = (x, y, r = 40, face = 0) => { let d = ''; for (let i = 0; i < 46; i++) { const a = i * 2.4, q = Math.sqrt(i / 46) * 0.9; d += `<circle cx="${(Math.cos(a) * q * 100).toFixed(0)}" cy="${(Math.sin(a) * q * 100).toFixed(0)}" r="11" fill="${['#ffc542', '#ff9f1c', '#ffd97a', '#f58a07'][i % 4]}"/>`; } return `<g transform="translate(${x} ${y}) scale(${r / 100})"><circle r="100" fill="#ffab2e" stroke="#c46a00" stroke-width="6"/>${d}${face ? '<circle cx="-32" cy="-14" r="11" fill="#2b1b12"/><circle cx="32" cy="-14" r="11" fill="#2b1b12"/><path d="M-30 20Q0 54 30 20" stroke="#7a2b1b" stroke-width="8" fill="none" stroke-linecap="round"/>' : ''}</g>`; };
const SEAW = (y) => `<path d="M0 ${y}Q50 ${y - 22} 100 ${y}T200 ${y}T300 ${y}T400 ${y}T500 ${y}T600 ${y}T700 ${y}T800 ${y}V500H0z" fill="#3fa0e6"/><path d="M0 ${y + 50}Q50 ${y + 30} 100 ${y + 50}T200 ${y + 50}T300 ${y + 50}T400 ${y + 50}T500 ${y + 50}T600 ${y + 50}T700 ${y + 50}T800 ${y + 50}V500H0z" fill="#2f86cf"/>`;
const SK = (s, bg = '#fdf0d5') => `<svg viewBox="0 0 400 300" class="sc"><rect width="400" height="300" fill="${bg}"/>${s}</svg>`;
const SACK = (x, y, s = 1, c = '#c99a5b', top = '#f0c75e') => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-26 0Q-34 -34 -22 -56H22Q34 -34 26 0z" fill="${c}" stroke="#8a6230" stroke-width="2.5"/><ellipse cy="-56" rx="23" ry="9" fill="${top}" stroke="#8a6230" stroke-width="2"/></g>`;
const TRUCK = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M0 -70H46V0H0z" fill="#e4572e" stroke="#8b2d12" stroke-width="3"/><path d="M8 -60H36V-34H8z" fill="#bfe8ff"/><path d="M48 -38H150V0H48z" fill="#2f7de1" stroke="#1b4c8c" stroke-width="3"/>${[62, 86, 110, 134].map((a) => `<ellipse cx="${a}" cy="-46" rx="16" ry="10" fill="#c99a5b" stroke="#8a6230" stroke-width="2"/>`).join('')}${[74, 98, 122].map((a) => `<ellipse cx="${a}" cy="-60" rx="16" ry="10" fill="#d8ab6c" stroke="#8a6230" stroke-width="2"/>`).join('')}<circle cx="26" cy="4" r="14" fill="#333"/><circle cx="26" cy="4" r="6" fill="#aaa"/><circle cx="122" cy="4" r="14" fill="#333"/><circle cx="122" cy="4" r="6" fill="#aaa"/></g>`;
const ROTI = (x, y, r = 24) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * 0.4}" fill="#f1d3a0" stroke="#a8773a" stroke-width="2.5"/><g fill="#b98545"><circle cx="${x - r * 0.4}" cy="${y}" r="2"/><circle cx="${x + r * 0.2}" cy="${y - 3}" r="2.4"/><circle cx="${x + r * 0.45}" cy="${y + 2}" r="2"/></g>`;
/* From the field to the plate: [sentence, picture]. */
const KS = [
  ['Farmers grow wheat in the field and fill it in sacks.', SK('<path d="M0 120Q100 90 200 116T400 104V300H0z" fill="#e8c55a"/><path d="M0 200H400V300H0z" fill="#d9b06a"/>' + Array.from({ length: 22 }, (_, i) => `<path d="M${10 + i * 18} ${190 - (i % 3) * 8}v-34" stroke="#b8860b" stroke-width="3"/><ellipse cx="${10 + i * 18}" cy="${152 - (i % 3) * 8}" rx="5" ry="12" fill="#f5b82e"/>`).join('') + TRUCK(226, 262, 1.05) + P({ x: 120, y: 280, t: 'm', c: '#fff', d: '#8a5cf6', s: 1.15, arms: [[[-16, -36]], [[26, -44], [40, -34]]] }) + SACK(172, 284, 1) + SACK(50, 288, 1.1), '#d8f1ff')],
  ['At the flour mill, a machine grinds the wheat into flour.', SK('<path d="M0 220H400V300H0z" fill="#c9b79a"/><path d="M130 60H250L214 118H166z" fill="#9aa5b1" stroke="#56606b" stroke-width="4"/><ellipse cx="190" cy="60" rx="58" ry="10" fill="#f0c75e"/><path d="M150 118H230V240H150z" fill="#7b8794" stroke="#56606b" stroke-width="4"/><circle cx="168" cy="190" r="26" fill="#56606b"/><path d="M230 160H278V196H262V176H230z" fill="#9aa5b1" stroke="#56606b" stroke-width="3"/>' + mv('<path d="M264 196h12v36h-12z" fill="#fff"/>', 'translate', '0 0;0 5;0 0', 0.6) + SACK(270, 286, 1.05, '#c99a5b', '#fff') + P({ x: 86, y: 250, t: 'm', c: '#e63946', d: '#33415c', s: 1.55, arms: [[[-16, -36]], [[24, -72], [44, -90]]] }) + SACK(40, 290, 0.9) + SACK(350, 290, 1.2, '#c99a5b', '#fff'))],
  ['A man buys a bag of flour from the grocery store.', SK('<path d="M0 240H400V300H0z" fill="#b8c4cc"/><path d="M150 50H390V240H150z" fill="#a9713a"/><path d="M150 28H390V70H150z" fill="#2f7de1"/><text x="270" y="58" font-size="24" font-weight="800" text-anchor="middle" fill="#fff">GROCERY STORE</text>' + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${150 + i * 40} 70h40v16a20 16 0 0 1 -40 0z" fill="${i % 2 ? '#fff' : '#e63946'}"/>`).join('') + '<path d="M176 180H372V240H176z" fill="#7a4a1e"/>' + P({ x: 292, y: 262, t: 'm', c: '#2bb673', d: '#333', s: 1.15 }) + '<path d="M176 196H372V240H176z" fill="#8b5a2b"/><text x="196" y="194" font-size="28">🍅</text><text x="334" y="194" font-size="28">🥔</text>' + P({ x: 90, y: 286, t: 'm', c: '#ffb703', d: '#33415c', s: 1.75 }) + SACK(94, 224, 0.95, '#c99a5b', '#fff') + '<text x="94" y="200" font-size="17" font-weight="800" text-anchor="middle" fill="#5a3a10">ATTA</text>', '#d8f1ff')],
  ['Mother and father make chapattis in the kitchen.', SK('<path d="M0 0H400V200H0z" fill="#ffe3c2"/>' + P({ x: 130, y: 280, t: 'w', c: '#2bb673', d: '#e63946', s: 1.8, arms: [[[-26, -44], [-36, -34]], [[16, -40]]] }) + P({ x: 280, y: 280, t: 'm', c: '#4d96ff', d: '#33415c', s: 1.9, arms: [[[-24, -48], [-10, -34]], [[24, -48], [10, -34]]] }) + '<path d="M0 218H400V300H0z" fill="#8b9bb0"/><path d="M20 206H110V220H20z" fill="#444"/><ellipse cx="64" cy="206" rx="42" ry="11" fill="#333"/>' + ROTI(64, 201, 30) + '<text x="150" y="232" font-size="0">.</text><path d="M232 206H330L316 236H246z" fill="#cfd8e3" stroke="#7b8794" stroke-width="3"/><ellipse cx="281" cy="205" rx="44" ry="13" fill="#f5deb3" stroke="#b98545" stroke-width="2"/>' + ROTI(170, 232, 26) + ROTI(170, 225, 26))],
  ['A girl eats hot chapatti with vegetables and curd.', SK(P({ x: 200, y: 300, t: 'g', c: '#ff8fab', d: '#8a5cf6', s: 2.1, arms: [[[-26, -48], [-20, -36]], [[24, -56], [8, -80]]] }) + '<ellipse cx="206" cy="128" rx="0" ry="0"/><path d="M0 222H400V300H0z" fill="#b5722c"/><ellipse cx="200" cy="246" rx="110" ry="26" fill="#e5ebf2" stroke="#8b9bb0" stroke-width="3"/>' + ROTI(150, 246, 38) + ROTI(150, 239, 38) + '<ellipse cx="226" cy="246" rx="24" ry="11" fill="#7ac74f" stroke="#4a8a2a" stroke-width="2"/><circle cx="218" cy="244" r="4" fill="#ff8a3d"/><circle cx="232" cy="247" r="4" fill="#ff8a3d"/><ellipse cx="276" cy="240" rx="20" ry="9" fill="#fff" stroke="#8b9bb0" stroke-width="2"/><path d="M340 200H372L368 250H344z" fill="#dff1ff" stroke="#8bb0cc" stroke-width="3"/>', '#e9ddff')],
];
/* Four sweets that feel different. */
const SW = {
  laddoo: `<svg viewBox="0 0 120 90">${LAD(60, 45, 36)}</svg>`,
  barfi: '<svg viewBox="0 0 120 90"><path d="M60 14L106 40 60 66 14 40z" fill="#fff6dc" stroke="#b98545" stroke-width="3"/><path d="M14 40V54L60 80V66zM106 40V54L60 80V66z" fill="#ead9a8" stroke="#b98545" stroke-width="3"/><path d="M50 36l14 6M62 32l8 8" stroke="#2bb673" stroke-width="5"/></svg>',
  jalebi: '<svg viewBox="0 0 120 90"><path d="M60 45c6 -8 16 0 10 10c-8 12 -30 6 -30 -10c0 -22 34 -30 46 -10c14 24 -10 46 -36 40c-30 -6 -36 -44 -10 -58c14 -8 36 -8 46 0" fill="none" stroke="#e07000" stroke-width="10" stroke-linecap="round"/><path d="M60 45c6 -8 16 0 10 10c-8 12 -30 6 -30 -10c0 -22 34 -30 46 -10c14 24 -10 46 -36 40c-30 -6 -36 -44 -10 -58c14 -8 36 -8 46 0" fill="none" stroke="#ffb03a" stroke-width="4" stroke-linecap="round"/></svg>',
  'gulab jamun': '<svg viewBox="0 0 120 90"><path d="M12 42H108Q100 82 60 82T12 42z" fill="#cfe3f5" stroke="#7b98b5" stroke-width="3"/><ellipse cx="60" cy="42" rx="48" ry="14" fill="#f5c26b" stroke="#7b98b5" stroke-width="3"/><circle cx="42" cy="36" r="16" fill="#7a3412"/><circle cx="76" cy="36" r="16" fill="#7a3412"/><path d="M34 28q6 -6 12 -4M68 28q6 -6 12 -4" stroke="#d58a5a" stroke-width="3" fill="none"/></svg>',
};
/* Sorting into two boxes. items: [emoji, name, box number]. */
function sortGame({ boxes, items, hint, msg }) {
  let left = items.length; G.$('#hint').textContent = hint;
  G.$('#game').innerHTML = `<div class="zones">${boxes.map((b, i) => `<div class="z" data-g="${i}"><b>${b}</b><div class="in"></div></div>`).join('')}</div><div class="chips">${G.shuffle(items).map(([e, n, g]) => `<div class="chip" data-g="${g}" data-n="${n}">${e} ${n}</div>`).join('')}</div><div class="feedback" id="fb"></div>`;
  G.tapDrag(G.$$('.chip'), G.$$('.z'), (c, z) => {
    const ok = c.dataset.g === z.dataset.g; G.sfx(ok ? 'good' : 'bad'); if (!ok) { G.feedback(G.$('#fb'), false, '🙂 Think again! Try the other box.'); return; }
    G.star(); G.$('.in', z).insertAdjacentHTML('beforeend', `<span>${c.textContent}</span>`); c.remove(); G.feedback(G.$('#fb'), true, 'Correct!'); G.say(c.dataset.n);
    if (!--left) setTimeout(() => z.isConnected && G.end({ title: 'Well done!', msg, onReplay: () => sortGame({ boxes, items, hint, msg }) }), 1400);
  });
}
/* Matching two lists. pairs: [left, right, sentence]. */
function matchGame({ pairs, hint, msg }) {
  let a = null, b = null, left = pairs.length; const col = ['#ffd6d6', '#ffe2b8', '#fff3a8', '#cdf3d3', '#cfe6ff', '#e2d6ff', '#ffd3ec'];
  G.$('#hint').textContent = hint; const side = (s, l) => `<div>${l.map((i) => `<button data-s="${s}" data-i="${i}">${pairs[i][s]}</button>`).join('')}</div>`, id = pairs.map((_, i) => i);
  G.$('#game').innerHTML = `<div class="mt">${side(0, id)}${side(1, G.shuffle(id))}</div><div class="feedback" id="fb" style="margin:0.2rem 0 0"></div>`;
  G.$$('.mt button').forEach((x) => (x.onclick = () => {
    if (x.matches('.ok')) return; const s = +x.dataset.s; (s ? b : a)?.classList.remove('on'); x.classList.add('on'); if (s) b = x; else a = x; G.sfx('pop'); G.say(x.textContent.replace(/[^\w\s’-]/g, '')); if (!a || !b) return;
    const ok = a.dataset.i === b.dataset.i, i = +a.dataset.i; [a, b].forEach((y) => { y.classList.remove('on'); if (ok) { y.classList.add('ok'); y.style.background = col[i % 7]; } }); a = b = null; G.sfx(ok ? 'good' : 'bad');
    if (!ok) { G.feedback(G.$('#fb'), false, '🙂 Not a pair. Try again!'); return; } G.star(); G.feedback(G.$('#fb'), true, pairs[i][2]); G.say(pairs[i][2]);
    if (!--left) setTimeout(() => x.isConnected && G.end({ title: 'All matched!', msg, onReplay: () => matchGame({ pairs, hint, msg }) }), 2600);
  }));
}
/* Cards that speak. list: [emoji, text]. */
function cards(list, hint) {
  G.$('#hint').textContent = hint; G.$('#game').innerHTML = `<div class="gr">${list.map(([e, q]) => `<button class="c"><span>${e}</span>${q}</button>`).join('')}</div>`;
  G.$$('.c').forEach((b, i) => (b.onclick = () => { if (!b.classList.contains('on')) G.star(); b.classList.add('on'); G.sfx('pop'); G.say(list[i][1]); }));
}
function ask(items, question, options, answer, explain, endMsg, hint) {
  G.$('#hint').innerHTML = hint; G.$('#game').innerHTML = '<div class="card" id="qz"></div>';
  G.quiz({ el: G.$('#qz'), items, shuffleItems: false, question, options: (q) => options(q).map((x) => (Array.isArray(x) ? { label: x[0], value: x[1] } : { label: x, value: x })), answer, explain, endMsg, onShow: () => G.say(G.$('#qz .t').textContent.replace(/_+/g, 'blank')) });
}

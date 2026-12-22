/* Pictures for the jute or cardboard puppet. STEP[i] is step i + 1 of the book. */
const bag = (s) => `<svg viewBox="0 0 160 150" class="bg" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const J = '#d9b382', LINE = 'stroke="#5a4020" stroke-width="3"';
const HEAD = (c, r = 42, x = 80, y = 74, l = LINE) => `<g fill="${c}" ${l}><circle cx="${x - r}" cy="${y + 4}" r="${r * 0.22}"/><circle cx="${x + r}" cy="${y + 4}" r="${r * 0.22}"/><circle cx="${x}" cy="${y}" r="${r}"/></g>`;
const SHEET = `<path d="M24 34L136 18V116L24 134z" fill="${J}" ${LINE}/><path d="M36 60l24 -4M90 100l30 -4M50 118l20 -3" stroke="#a87c48" stroke-width="2"/>`;
const FEAT = (f) => `<g stroke="#2b1b12" stroke-width="3" fill="none"><circle cx="65" cy="68" r="4" fill="#2b1b12"/><circle cx="95" cy="68" r="4" fill="#2b1b12"/><path d="M58 56q7 -6 14 0M88 56q7 -6 14 0M80 72q-6 10 2 10"/><path d="M60 88Q80 96 100 88Q94 108 80 108T60 88z" fill="${f ? '#e63946' : 'none'}"/></g>${f ? '<circle cx="54" cy="84" r="6" fill="#ff8fab"/><circle cx="106" cy="84" r="6" fill="#ff8fab"/>' : ''}`;
const HAIR = '<path d="M36 74Q36 26 80 28T124 74Q112 48 80 52T36 74z" fill="#2b1b12"/><path d="M38 78q-10 22 -4 48M122 78q10 22 4 48" stroke="#2b1b12" stroke-width="10" stroke-dasharray="1 9" fill="none"/><path d="M30 122h10M120 122h10" stroke="#e63946" stroke-width="6"/>';
const FULL = HEAD('#e8b07c') + FEAT(1) + HAIR, STICK = '<path d="M70 108H90V150H70z" fill="#c69254" stroke="#5a4020" stroke-width="3"/>';
const STEP = [
  ['Take a jute sheet or a cardboard sheet.', bag(SHEET)],
  ['Draw or trace a human face.', bag(SHEET + HEAD('none', 34, 80, 74, 'stroke="#fff" stroke-width="4" stroke-dasharray="5 6"'))],
  ['Cut the outline of the face.', bag(HEAD(J) + '<text x="122" y="44" font-size="34">✂️</text>')],
  ['Draw the outlines of the eyes, nose and mouth.', bag(HEAD(J) + FEAT(0))],
  ['Colour the parts of the face.', bag(HEAD('#e8b07c') + FEAT(1))],
  ['Use woollen thread to attach the hair.', bag(FULL)],
  ['Attach a handle on the back.', bag(`<g transform="translate(4 6) scale(.94)">${STICK}${FULL}</g>`)],
  ['Your puppet is ready!', bag(`<g transform="translate(-14 -4) scale(.62)">${STICK}${FULL}</g><circle cx="112" cy="70" r="24" fill="#c98d5f" ${LINE}/><path d="M87 68Q88 40 112 42T137 68Q124 54 87 68z" fill="#2b1b12"/><circle cx="104" cy="70" r="2.5"/><circle cx="120" cy="70" r="2.5"/><path d="M104 80q8 7 16 0" stroke="#7a2b1b" stroke-width="3" fill="none"/><path d="M90 150Q92 100 112 98T136 150z" fill="#2f7de1" ${LINE}/><path d="M96 112Q70 122 38 96" stroke="#c98d5f" stroke-width="9" fill="none"/>`)],
];

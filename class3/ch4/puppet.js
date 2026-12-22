/* Paper bag drawings for the puppet games. STEP[i] is the picture for step i + 1. */
const bag = (s) => `<svg viewBox="0 0 160 150" class="bg" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const O = 'stroke="#5a4020" stroke-width="3"', BAGC = '#d9b382', HOLES = (y) => `<circle cx="66" cy="${y}" r="3" fill="#5a4020"/><circle cx="94" cy="${y}" r="3" fill="#5a4020"/>`;
const body = `<path d="M42 14H118V136H42z" fill="${BAGC}" ${O}/><path d="M118 14L128 22V130L118 136z" fill="#b98f5c" ${O}/>`;
const flap = `<path d="M42 58H118" ${O}/>`, HAND = (d) => `<path d="M70 150V96${d}V150" fill="#c98d5f" ${O}/>`;
const FACE = '<circle cx="66" cy="38" r="7" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="94" cy="38" r="7" fill="#fff" stroke="#222" stroke-width="2"/><circle cx="67" cy="39" r="3"/><circle cx="95" cy="39" r="3"/><path d="M42 16q-18 12 -10 34M118 16q18 12 10 34M46 14q34 -12 68 0" stroke="#222" stroke-width="8" fill="none"/>';
const LIPS = '<path d="M64 58q8 -10 16 -4q8 -6 16 4q-16 18 -32 0z" fill="#e63946" stroke="#8b1e2b" stroke-width="2"/>', DRESS = '<path d="M42 90H118V136H42z" fill="#8a5cf6" stroke="#5a4020" stroke-width="3"/><path d="M42 112H118" stroke="#ffd93d" stroke-width="6"/>';
const STEP = [
  ['Take a used paper bag with a base.', bag(body + HOLES(24))],
  ['Fold the base upward.', bag(body + HOLES(24) + `<path d="M36 96H124V136H36z" fill="#e8c89a" ${O}/><path d="M36 96L58 116 36 136M124 96L102 116 124 136M58 116H102" fill="none" stroke="#5a4020" stroke-width="2" stroke-dasharray="4 4"/><path d="M80 148v-16m-7 7l7 -8 7 8" stroke="#e63946" stroke-width="4" fill="none"/>`)],
  ['Hold it upside down with the handle downwards.', bag(body + `<path d="M42 14H118V58H42z" fill="#e8c89a" ${O}/><path d="M42 14L64 34 42 58M118 14L96 34 118 58M64 34H96" fill="none" stroke="#5a4020" stroke-width="2" stroke-dasharray="4 4"/>` + HOLES(126))],
  ['Draw the upper lip on the line of the flap.', bag(body + flap + '<path d="M62 58q9 -13 18 -5q9 -8 18 5z" fill="#e63946" stroke="#8b1e2b" stroke-width="2"/>' + HOLES(126))],
  ['Draw the lower lip right below the upper lip.', bag(body + flap + LIPS + HOLES(126))],
  ['Draw the face, colour it and decorate it.', bag(body + flap + FACE + LIPS + DRESS)],
  ['Slide your hand into the bag.', bag(`<path d="M42 14H118V136H42z" fill="#f4e6cf" ${O}/>` + flap + HAND('L62 70L66 40 72 40 73 66 76 32 82 32 83 66 87 36 93 38 91 72 96 78 90 96') + '<path d="M130 120V84m-7 8l7 -9 7 9" stroke="#e63946" stroke-width="4" fill="none"/>')],
  ['Bend your fingers inside the bag.', bag(`<path d="M42 14H118V136H42z" fill="#f4e6cf" ${O}/>` + flap + HAND('L62 74V54Q62 40 72 42Q78 34 84 41Q94 36 98 48V74L90 96') + '<path d="M72 44V58M80 42V58M89 43V58" stroke="#5a4020" stroke-width="2"/>')],
  ['Now make your puppet talk!', bag(body + flap + FACE + '<path d="M62 56q9 -10 18 -4q9 -6 18 4v8q-18 20 -36 0z" fill="#7a1020" stroke="#e63946" stroke-width="5"/>' + DRESS + '<path d="M128 46l14 -8M130 60h16M128 72l14 8" stroke="#ff8a3d" stroke-width="4"/>')],
];

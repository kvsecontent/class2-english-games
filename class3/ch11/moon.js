/* Our own Chanda Mama drawing, used by several Chapter 11 games.
   MOON(mood, x, y, scale) -> an SVG group. moods: happy, count, sleep, sad, wow
   SCENE(time, inner)      -> a full 800x500 picture. times: night, morning, evening */
const MOON = (mood = 'happy', x = 0, y = 0, s = 1) => {
  const eye = (cx) => mood === 'sleep'
    ? `<path d="M${cx - 9} -14 q9 9 18 0" fill="none" stroke="#2b2140" stroke-width="4" stroke-linecap="round"/>`
    : `<circle cx="${cx}" cy="-14" r="${mood === 'wow' ? 8 : 6}" fill="#2b2140"/><circle cx="${cx + 2}" cy="-17" r="2" fill="#fff"/>`;
  const mouth = { happy: '<path d="M-72 22 q18 20 36 0" fill="none" stroke="#2b2140" stroke-width="5" stroke-linecap="round"/>',
    count: '<ellipse cx="-54" cy="28" rx="8" ry="6" fill="#b3424a"/>', sleep: '<ellipse cx="-54" cy="28" rx="6" ry="7" fill="#b3424a"/>',
    sad: '<path d="M-70 34 q16 -16 32 0" fill="none" stroke="#2b2140" stroke-width="5" stroke-linecap="round"/>', wow: '<ellipse cx="-54" cy="30" rx="10" ry="13" fill="#b3424a"/>' }[mood];
  const more = { count: '<g transform="translate(20 34)"><rect width="52" height="62" rx="5" fill="#fff" stroke="#8a5cf6" stroke-width="4"/><path d="M10 14v14M17 14v14M24 14v14M31 14v14M7 25l28-9M10 38v14M17 38v14M24 38v14" stroke="#2b2140" stroke-width="3"/></g>',
    sleep: '<g fill="#fff" font-family="Baloo 2, sans-serif" font-weight="800"><text x="10" y="-40" font-size="30">z</text><text x="34" y="-68" font-size="42">Z</text></g>',
    sad: '<path d="M-78 0q-9 15 0 20q9 -5 0 -20M-30 2q-9 15 0 20q9 -5 0 -20" fill="#58b7ff"/>' }[mood] || '';
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M61.5 -78.9A100 100 0 1 0 61.5 78.9A80 80 0 0 1 61.5 -78.9Z" fill="#ffe27a" stroke="#e0a800" stroke-width="4" stroke-linejoin="round"/>
    <path d="M-88 -50Q-60 -130 40 -122Q8 -100 2 -76Q-40 -86 -88 -50Z" fill="#e8505b"/><path d="M-94 -46Q-48 -88 6 -72" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round"/><circle cx="42" cy="-122" r="13" fill="#fff"/>
    <circle cx="-84" cy="14" r="9" fill="#ff9e6d" opacity=".6"/><circle cx="-24" cy="16" r="9" fill="#ff9e6d" opacity=".6"/>
    ${eye(-72)}${eye(-38)}<path d="M-56 -6q-8 10 2 12" fill="none" stroke="#c98a00" stroke-width="4" stroke-linecap="round"/>${mouth}${more}</g>`;
};
const STAR = (x, y, r, fill = '#fff3b0', extra = '') => {
  const p = Array.from({ length: 10 }, (_, i) => { const a = -Math.PI / 2 + (i * Math.PI) / 5, q = i % 2 ? r * 0.45 : r; return `${(x + q * Math.cos(a)).toFixed(1)},${(y + q * Math.sin(a)).toFixed(1)}`; }).join(' ');
  return `<polygon points="${p}" fill="${fill}" stroke-linejoin="round" ${extra}/>`;
};
const SUN = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">${Array.from({ length: 12 }, (_, i) => `<path d="M-12 -72L0 -104L12 -72Z" fill="#ff9e1f" transform="rotate(${i * 30})"/>`).join('')}
  <circle r="70" fill="#ffd34d" stroke="#f59f00" stroke-width="4"/><circle cx="-24" cy="-12" r="7" fill="#2b2140"/><circle cx="24" cy="-12" r="7" fill="#2b2140"/><path d="M-28 16q28 30 56 0" fill="none" stroke="#2b2140" stroke-width="6" stroke-linecap="round"/></g>`;
const SCENE = (time, inner = '') => {
  const [a, b] = { night: ['#141c52', '#3b3f8f'], evening: ['#33307a', '#e07a5f'], morning: ['#7cc6ff', '#ffe3b3'] }[time];
  const spots = [[60, 60], [150, 130], [250, 50], [340, 150], [700, 70], [620, 150], [745, 200], [90, 250], [480, 60], [560, 40], [430, 210], [690, 290], [40, 340], [300, 260]];
  const stars = time === 'morning' ? '' : spots.map(([x, y], i) => STAR(x, y, 8 + (i % 4) * 4)).join('');
  const c = time === 'morning' ? '#fff' : '#5a5fb0';
  return `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="g-${time}" x2="0" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#g-${time})"/>${stars}${inner}
    <g fill="${c}" opacity=".95"><circle cx="60" cy="480" r="70"/><circle cx="170" cy="490" r="85"/><circle cx="300" cy="500" r="75"/><circle cx="430" cy="490" r="90"/><circle cx="570" cy="500" r="80"/><circle cx="690" cy="485" r="85"/><circle cx="790" cy="490" r="70"/></g></svg>`;
};

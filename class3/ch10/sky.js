/* A sky that changes with the time of day. Used by poem.html and sky-talk.html.
   const sky = SKY(el);  sky.set(18)  -> show 6 in the evening (0-24). */
function SKY(el) {
  const stars = Array.from({ length: 26 }, (_, i) => `<circle cx="${(i * 137) % 790 + 5}" cy="${(i * 71) % 250 + 12}" r="${2 + (i % 3)}" fill="#fff"/>`).join('');
  const rays = Array.from({ length: 12 }, (_, i) => `<rect x="-6" y="-92" width="12" height="28" rx="6" fill="#ffb703" transform="rotate(${i * 30})"/>`).join('');
  el.innerHTML = `<svg viewBox="0 0 800 500" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:100%;display:block">
    <style>.sk-a{transition:transform 1.2s ease-in-out,opacity 1.2s,fill 1.2s}.sk-s{transition:stop-color 1.2s}</style>
    <defs><linearGradient id="skg" x1="0" y1="0" x2="0" y2="1"><stop class="sk-s" id="sk1" offset="0"/><stop class="sk-s" id="sk2" offset=".8"/></linearGradient></defs>
    <rect width="800" height="500" fill="url(#skg)"/>
    <g id="skStars" class="sk-a">${stars}<text x="600" y="130" font-size="96">🌙</text></g>
    <g id="skSun" class="sk-a">${rays}<circle r="58" fill="#ffd60a"/><circle cx="-18" cy="-8" r="6" fill="#5b3b00"/><circle cx="18" cy="-8" r="6" fill="#5b3b00"/><path d="M-20 14 Q0 36 20 14" fill="none" stroke="#5b3b00" stroke-width="5" stroke-linecap="round"/></g>
    <g id="skCloud" class="sk-a"><text x="90" y="120" font-size="90">☁️</text><text x="560" y="90" font-size="70">☁️</text></g>
    <path class="sk-a" id="skH1" d="M0 390 Q190 250 400 380 T800 340 V500 H0Z"/>
    <path class="sk-a" id="skH2" d="M0 440 Q250 370 480 435 T800 420 V500 H0Z"/>
    <text x="110" y="462" font-size="74">🏡</text><text x="640" y="470" font-size="74">🌳</text></svg>`;
  const $ = (id) => el.querySelector('#' + id);
  // hour, top of sky, bottom of sky, how light it is (0 night - 1 day)
  const K = [[0, '0b1445', '27306e', 0], [4.5, '0b1445', '27306e', 0], [6, '6a5aa8', 'ff9e6d', 0.5], [8, '5fb4f3', 'ffe3b0', 1], [12, '4aa8f0', 'cfeeff', 1], [16, '5fb4f3', 'ffe3b0', 1], [18, '5a4a93', 'ff7e50', 0.45], [19.5, '0b1445', '27306e', 0], [24, '0b1445', '27306e', 0]];
  const mix = (a, b, t) => '#' + [0, 2, 4].map((i) => Math.round(parseInt(a.substr(i, 2), 16) * (1 - t) + parseInt(b.substr(i, 2), 16) * t).toString(16).padStart(2, '0')).join('');
  function set(h) {
    const i = Math.max(1, K.findIndex((k) => k[0] >= h)), a = K[i - 1], b = K[i], t = (h - a[0]) / (b[0] - a[0]);
    const light = a[3] * (1 - t) + b[3] * t, ang = ((h - 6) / 12) * Math.PI;
    $('sk1').style.stopColor = mix(a[1], b[1], t);
    $('sk2').style.stopColor = mix(a[2], b[2], t);
    $('skSun').style.transform = `translate(${400 - 310 * Math.cos(ang)}px, ${Math.min(560, 350 - 240 * Math.sin(ang))}px)`;
    $('skStars').style.opacity = Math.max(0, 1 - light * 2.2);
    $('skCloud').style.opacity = 0.15 + light * 0.85;
    $('skH1').style.fill = mix('1d3b3a', '7cc46a', light);
    $('skH2').style.fill = mix('163030', '5aa84a', light);
  }
  return { set };
}

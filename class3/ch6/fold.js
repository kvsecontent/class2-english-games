/* Folding a paper boat. STEP[i] is step i + 1. */
const bag = (s) => `<svg viewBox="0 0 160 150" class="bg" stroke-linejoin="round" stroke-linecap="round">${s}</svg>`;
const C1 = '#8ec5ff', C2 = '#5ea6ef', LINE = 'stroke="#24507f" stroke-width="3"', DS = 'stroke="#24507f" stroke-width="2" stroke-dasharray="4 5" fill="none"', AR = (d) => `<path d="${d}" stroke="#e63946" stroke-width="4" fill="none"/>`;
const STEP = [
  ['Take a sheet of paper.', bag(`<path d="M35 12H125V138H35z" fill="${C1}" ${LINE}/>`)],
  ['Fold it in half from top to bottom.', bag(`<path d="M35 70V12H125V70" ${DS}/><path d="M35 70H125V136H35z" fill="${C1}" ${LINE}/>` + AR('M80 24V54M72 46L80 55 88 46'))],
  ['Fold the two top corners to the middle.', bag(`<path d="M35 78V32H125V78" ${DS}/><path d="M80 32L125 78V108H35V78z" fill="${C1}" ${LINE}/><path d="M80 32V78H35L80 32M80 78H125" fill="${C2}" ${LINE}/>` + AR('M44 40l14 12M116 40l-14 12'))],
  ['Fold the bottom strip up on both sides. It is a hat!', bag(`<path d="M80 28L128 88H32z" fill="${C2}" ${LINE}/><path d="M80 28V88" ${LINE}/><path d="M26 82H134V108H26z" fill="${C1}" ${LINE}/>` + AR('M80 136V116M72 124L80 115 88 124'))],
  ['Open the hat and press it flat. It is a square now.', bag(`<path d="M80 18L136 75 80 132 24 75z" fill="${C1}" ${LINE}/><path d="M24 75L80 60 136 75" fill="none" ${LINE}/><path d="M80 18V60" ${LINE}/>`)],
  ['Fold the bottom corner up on both sides.', bag(`<path d="M28 96L80 146 132 96" ${DS}/><path d="M80 40L134 96H26z" fill="${C1}" ${LINE}/><path d="M80 52L122 96H38z" fill="${C2}" ${LINE}/>` + AR('M80 136V112M72 120L80 111 88 120'))],
  ['Open it and press it flat again.', bag(`<path d="M80 36L122 78 80 120 38 78z" fill="${C1}" ${LINE}/><path d="M80 36V120" ${LINE}/>`)],
  ['Pull the two top corners apart. Your boat is ready!', bag(`<path d="M48 84L80 28 112 84z" fill="${C2}" ${LINE}/><path d="M80 28V84" ${LINE}/><path d="M12 62L48 84H112L148 62 120 116H40z" fill="${C1}" ${LINE}/>` + AR('M34 40L14 50M14 38V50H26M126 40L146 50M146 38V50H134') + '<path d="M10 130q12 -9 24 0t24 0 24 0 24 0 24 0 20 0" stroke="#4aa3df" stroke-width="5" fill="none"/>')],
];

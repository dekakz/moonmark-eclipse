// art-suits.js — every illustration is hand-drawn inline SVG: 7 suit creatures
// (fox, serpent, stag, owl, moth, cat, bat) and 5 rival portraits. No image files.

const CREATURE_ART = {
  ember: (c, d) => `
    <polygon points="18,8 38,44 8,44" fill="${c}"/><polygon points="82,8 62,44 92,44" fill="${c}"/>
    <polygon points="24,18 34,38 16,38" fill="#fff3d6"/><polygon points="76,18 66,38 84,38" fill="#fff3d6"/>
    <path d="M14 40 Q50 18 86 40 Q82 82 50 96 Q18 82 14 40Z" fill="${c}"/>
    <path d="M28 66 Q50 58 72 66 Q66 92 50 96 Q34 92 28 66Z" fill="#fff3d6"/>
    <circle cx="34" cy="52" r="5" fill="#1a0d00"/><circle cx="66" cy="52" r="5" fill="#1a0d00"/>
    <polygon points="43,74 57,74 50,84" fill="#1a0d00"/>
    <path d="M8 96 Q26 70 14 50 Q34 72 30 96Z" fill="${d}"/><path d="M92 96 Q74 70 86 50 Q66 72 70 96Z" fill="${d}"/>`,
  tide: (c, d) => `
    <path d="M6 84 Q26 62 46 84 T86 84 L94 84 L94 98 L6 98Z" fill="${d}"/>
    <path d="M6 70 Q26 50 46 70 T86 70 L94 70 L94 84 L6 84Z" fill="${c}" opacity=".65"/>
    <path d="M24 78 Q20 34 52 26 Q84 18 80 44 Q77 62 58 58" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="round"/>
    <circle cx="80" cy="40" r="14" fill="${c}"/><polygon points="90,34 104,42 89,48" fill="${c}"/>
    <circle cx="83" cy="37" r="3.5" fill="#02182b"/>
    <polygon points="66,24 74,8 80,26" fill="#bff0ff"/><polygon points="50,28 54,12 62,28" fill="#bff0ff"/>
    <path d="M70 52 Q76 56 84 53" stroke="#02182b" stroke-width="3" fill="none"/>`,
  thorn: (c, d) => `
    <path d="M34 34 Q14 20 12 2 M34 34 Q22 30 14 34 M34 34 Q30 18 38 8" stroke="${d}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <path d="M66 34 Q86 20 88 2 M66 34 Q78 30 86 34 M66 34 Q70 18 62 8" stroke="${d}" stroke-width="6" fill="none" stroke-linecap="round"/>
    <ellipse cx="50" cy="62" rx="26" ry="34" fill="${c}"/>
    <polygon points="24,48 6,38 20,62" fill="${c}"/><polygon points="76,48 94,38 80,62" fill="${c}"/>
    <circle cx="39" cy="56" r="4.5" fill="#06280f"/><circle cx="61" cy="56" r="4.5" fill="#06280f"/>
    <ellipse cx="50" cy="84" rx="10" ry="7" fill="#eaffea"/><circle cx="50" cy="81" r="3.5" fill="#06280f"/>
    <path d="M50 30 q6-12 16-12 q-2 12-16 12Z" fill="#a7f3b8"/><path d="M50 30 q-6-12-16-12 q2 12 16 12Z" fill="#a7f3b8"/>`,
  star: (c, d) => `
    <polygon points="50,2 56,20 75,20 60,31 66,50 50,39 34,50 40,31 25,20 44,20" fill="#fff7c4"/>
    <ellipse cx="50" cy="66" rx="30" ry="32" fill="${c}"/>
    <path d="M20 58 Q8 78 24 94 Q16 72 26 60Z" fill="${d}"/><path d="M80 58 Q92 78 76 94 Q84 72 74 60Z" fill="${d}"/>
    <circle cx="37" cy="60" r="11" fill="#fff7c4"/><circle cx="63" cy="60" r="11" fill="#fff7c4"/>
    <circle cx="37" cy="60" r="5.5" fill="#2b1d00"/><circle cx="63" cy="60" r="5.5" fill="#2b1d00"/>
    <polygon points="44,72 56,72 50,82" fill="#ff7a1a"/>
    <path d="M34 88 q16 8 32 0" stroke="${d}" stroke-width="4" fill="none"/>`,
  bone: (c, d) => `
    <ellipse cx="28" cy="46" rx="26" ry="17" fill="${c}" transform="rotate(-28 28 46)"/>
    <ellipse cx="72" cy="46" rx="26" ry="17" fill="${c}" transform="rotate(28 72 46)"/>
    <ellipse cx="30" cy="74" rx="20" ry="12" fill="#d8cdb2" transform="rotate(24 30 74)"/>
    <ellipse cx="70" cy="74" rx="20" ry="12" fill="#d8cdb2" transform="rotate(-24 70 74)"/>
    <circle cx="28" cy="44" r="7" fill="${d}"/><circle cx="72" cy="44" r="7" fill="${d}"/>
    <ellipse cx="50" cy="60" rx="11" ry="34" fill="#3a332a"/>
    <circle cx="50" cy="30" r="11" fill="#3a332a"/>
    <path d="M44 22 Q34 6 22 8 M56 22 Q66 6 78 8" stroke="#3a332a" stroke-width="4" fill="none" stroke-linecap="round"/>
    <circle cx="22" cy="8" r="4" fill="${c}"/><circle cx="78" cy="8" r="4" fill="${c}"/>
    <circle cx="46" cy="29" r="3" fill="#ffe9a8"/><circle cx="54" cy="29" r="3" fill="#ffe9a8"/>`,
  bloom: (c, d) => `
    <g fill="#ffb3d4">
      <circle cx="50" cy="16" r="13"/><circle cx="76" cy="32" r="13"/><circle cx="76" cy="64" r="13"/>
      <circle cx="50" cy="82" r="13"/><circle cx="24" cy="64" r="13"/><circle cx="24" cy="32" r="13"/>
    </g>
    <polygon points="28,34 34,12 46,28" fill="${c}"/><polygon points="72,34 66,12 54,28" fill="${c}"/>
    <circle cx="50" cy="50" r="27" fill="${c}"/>
    <circle cx="40" cy="47" r="4.5" fill="#2b0518"/><circle cx="60" cy="47" r="4.5" fill="#2b0518"/>
    <polygon points="45,57 55,57 50,63" fill="#2b0518"/>
    <path d="M14 56 h16 M16 66 l15-3 M86 56 H70 M84 66 l-15-3" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
    <circle cx="50" cy="50" r="5" fill="#ffe14d"/>`,
  storm: (c, d) => `
    <path d="M44 44 Q18 18 2 30 Q14 42 8 56 Q22 52 28 66 Q36 54 46 62Z" fill="${d}"/>
    <path d="M56 44 Q82 18 98 30 Q86 42 92 56 Q78 52 72 66 Q64 54 54 62Z" fill="${d}"/>
    <polygon points="38,30 42,8 50,26" fill="${c}"/><polygon points="62,30 58,8 50,26" fill="${c}"/>
    <ellipse cx="50" cy="58" rx="20" ry="28" fill="${c}"/>
    <circle cx="42" cy="50" r="4.5" fill="#16042e"/><circle cx="58" cy="50" r="4.5" fill="#16042e"/>
    <polygon points="42,64 47,64 44,72" fill="#fff"/><polygon points="53,64 58,64 56,72" fill="#fff"/>
    <polygon points="54,74 44,92 52,92 46,104 64,84 55,84" fill="#ffe14d"/>`,
};

export function suitCreatureArt(suit, rank) {
  const crown = rank >= 10
    ? '<polygon points="30,10 40,-4 50,8 60,-4 70,10 66,18 34,18" fill="#ffe14d" stroke="#8a6100" stroke-width="2"/>'
    : '';
  const pips = '●'.repeat(Math.min(5, Math.ceil(rank / 3)));
  return `<svg viewBox="0 -8 100 116" class="creature" aria-hidden="true">
    ${CREATURE_ART[suit.id](suit.colour, suit.deep)}${crown}
    <text x="50" y="112" text-anchor="middle" font-size="11" fill="${suit.colour}" letter-spacing="3">${pips}</text>
  </svg>`;
}

const RIVAL_HATS = {
  lantern: (c) => `<rect x="66" y="6" width="20" height="26" rx="5" fill="#ffe14d" stroke="#8a6100" stroke-width="3"/><circle cx="76" cy="19" r="6" fill="#fff7c4"/>`,
  antlers: (c) => `<path d="M28 26 Q10 12 12 0 M72 26 Q90 12 88 0" stroke="#7a4a1f" stroke-width="6" fill="none" stroke-linecap="round"/>`,
  wave: (c) => `<path d="M18 28 Q34 8 50 28 T82 28 L82 16 Q66 2 50 16 T18 16Z" fill="#19b6ff"/>`,
  skull: (c) => `<ellipse cx="50" cy="16" rx="17" ry="14" fill="#f2ead8"/><circle cx="43" cy="16" r="4" fill="#222"/><circle cx="57" cy="16" r="4" fill="#222"/>`,
  eclipse: (c) => `<circle cx="50" cy="14" r="15" fill="#0a0618" stroke="#ffe14d" stroke-width="4"/>`,
};

export function rivalPortraitArt(rival, sizeClass = '') {
  return `<svg viewBox="0 0 100 100" class="portrait ${sizeClass}" aria-hidden="true">
    <circle cx="50" cy="52" r="46" fill="${rival.deep}"/>
    <circle cx="50" cy="52" r="46" fill="none" stroke="${rival.colour}" stroke-width="4"/>
    ${RIVAL_HATS[rival.hat](rival.colour)}
    <ellipse cx="50" cy="56" rx="24" ry="27" fill="${rival.colour}"/>
    <circle cx="41" cy="52" r="4" fill="#14081f"/><circle cx="59" cy="52" r="4" fill="#14081f"/>
    <path d="M40 70 Q50 76 60 70" stroke="#14081f" stroke-width="4" fill="none" stroke-linecap="round"/>
    <path d="M24 92 Q50 76 76 92 L76 100 L24 100Z" fill="${rival.deep}"/>
    <circle cx="50" cy="90" r="5" fill="#ffe14d"/>
  </svg>`;
}

export function moonDialArt(phase, stamps) {
  const dots = Array.from({ length: 8 }, (_, i) => {
    const angle = (i / 8) * Math.PI * 2 - Math.PI / 2;
    const x = 60 + Math.cos(angle) * 48;
    const y = 60 + Math.sin(angle) * 48;
    const active = i === phase;
    return `<circle cx="${x}" cy="${y}" r="${active ? 11 : 7}" fill="${active ? '#ffe14d' : '#3b4470'}" stroke="${active ? '#fff' : '#8fa0d8'}" stroke-width="2"/>`;
  }).join('');
  const shadowX = 60 + (phase / 7) * 44 - 22;
  return `<svg viewBox="0 0 120 120" class="moon-dial" aria-hidden="true">
    <circle cx="60" cy="60" r="56" fill="#101736" stroke="#ffe14d" stroke-width="3"/>
    ${dots}
    <circle cx="60" cy="60" r="30" fill="#fff3b0"/>
    <circle cx="${shadowX}" cy="54" r="27" fill="#101736" opacity="${phase === 4 ? 0.08 : 0.88}"/>
  </svg>`;
}

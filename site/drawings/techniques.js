// Small hand-drawn SVG icons for the « Techniques » tab, one per drawing key
// used in data/techniques.js.

export const TECHNIQUE_DRAWINGS = {
  't-sous-solage': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="40" width="160" height="70" class="soil"/>
    <rect x="0" y="40" width="160" height="8" class="soil-d"/>
    <rect x="0" y="76" width="160" height="7" class="soil-d" opacity=".7"/>
    <g class="s">
      <path d="M40 14 h76 v20 h-76 z" class="metal"/>
      <path d="M58 34 v44"/><path d="M80 34 v52"/><path d="M102 34 v44"/>
    </g>
    <g class="s2 metal">
      <path d="M54 74 l8 0 l-4 8 z"/><path d="M76 82 l8 0 l-4 8 z"/><path d="M98 74 l8 0 l-4 8 z"/>
    </g>
    <g class="s2" stroke-dasharray="2 4">
      <path d="M66 90 l-8 12"/><path d="M90 96 l8 10"/><path d="M120 50 l12 20"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">sans retourner</text>
  </svg>`,

  't-labour': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="62" width="160" height="48" class="soil"/>
    <rect x="0" y="62" width="160" height="6" class="soil-d"/>
    <g class="s">
      <path d="M28 28 h40 v18 h-40 z" class="metal"/>
      <path d="M68 36 h34 v22 h-34 z" class="metal"/>
      <path d="M102 58 q10 14 24 10 q10 -8 2 -22 q-10 6 -26 12z" class="soil-d"/>
    </g>
    <g class="s2">
      <path d="M36 46 l-8 26"/><path d="M48 46 l-2 30"/>
    </g>
    <path d="M118 56 q18 18 34 6" class="s2" stroke-dasharray="4 4"/>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">retourne la couche arable</text>
  </svg>`,

  't-travail-du-sol': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="70" width="160" height="40" class="soil"/>
    <rect x="0" y="70" width="160" height="5" class="soil-d"/>
    <g class="s">
      <path d="M22 34 v-14 h20 v14" class="s2"/>
      <path d="M22 34 v20"/><path d="M32 34 v20"/><path d="M42 34 v20"/>
    </g>
    <g class="s">
      <path d="M64 62 q16 -12 32 0 l-4 8 h-24 z" class="metal"/>
      <path d="M70 62 v-16 h8 v16" class="s2"/>
    </g>
    <g class="s">
      <path d="M112 30 l20 20 l-8 8 l-20 -20 z" class="wood"/>
      <path d="M104 58 v18 h14 v-18" class="s2"/>
    </g>
    <g class="leaf">
      <path d="M20 92 q10 -12 20 0"/><path d="M68 94 q10 -12 20 0"/><path d="M116 92 q10 -12 20 0"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">préparer et entretenir</text>
  </svg>`,

  't-compost': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <g class="s">
      <path d="M40 44 h80 l-6 60 h-68 z" class="metal"/>
      <path d="M36 44 h88" class="s2"/>
      <path d="M48 60 h64 M44 76 h72 M46 92 h68" class="s2"/>
    </g>
    <g class="soil">
      <path d="M46 60 h12 v14 h-12 z"/><path d="M66 60 h14 v14 h-14 z"/><path d="M88 60 h18 v14 h-18 z"/>
      <rect x="46" y="78" width="60" height="10" class="soil-d" opacity=".7"/>
    </g>
    <g class="s2">
      <path d="M64 30 q-6 -10 2 -18 q8 8 2 18"/>
      <path d="M84 30 q-6 -10 2 -18 q8 8 2 18"/>
      <path d="M74 26 q-4 -8 1 -14 q6 6 1 14"/>
    </g>
    <g class="s">
      <path d="M124 44 v26" class="metal"/><circle cx="124" cy="76" r="7" class="metal-d"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">40–45 °C puis 60–70 °C</text>
  </svg>`,

  't-faux-semis': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="74" width="160" height="36" class="soil"/>
    <rect x="0" y="74" width="160" height="5" class="soil-d"/>
    <g class="s2">
      <path d="M24 74 h112" stroke-dasharray="4 4"/>
    </g>
    <g class="leaf">
      <path d="M40 74 q-6 -14 4 -18 q6 8 -4 18"/>
      <path d="M66 76 q-6 -16 4 -20 q7 8 -4 20"/>
      <path d="M94 74 q-6 -14 4 -18 q6 8 -4 18"/>
      <path d="M120 76 q-6 -16 4 -20 q7 8 -4 20"/>
    </g>
    <g class="s2">
      <path d="M36 82 l20 -8"/><path d="M100 80 l20 -8"/>
    </g>
    <g class="s">
      <path d="M20 28 l14 14 M34 28 l-14 14" class="warn"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">laisser lever, puis détruire</text>
  </svg>`,

  't-engrais-verts': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="78" width="160" height="32" class="soil"/>
    <g class="s2">
      <path d="M48 78 v-34"/><path d="M80 78 v-44"/><path d="M112 78 v-34"/>
    </g>
    <g class="leaf">
      <path d="M48 52 q-16 -6 -18 12 q16 2 18 -12"/>
      <path d="M48 62 q16 -8 18 10 q-16 4 -18 -10"/>
      <path d="M80 42 q-16 -8 -18 10 q16 4 18 -10"/>
      <path d="M80 54 q16 -10 18 8 q-16 6 -18 -8"/>
      <path d="M112 52 q-16 -6 -18 12 q16 2 18 -12"/>
      <path d="M112 62 q16 -8 18 10 q-16 4 -18 -10"/>
    </g>
    <g class="s2">
      <path d="M48 78 q-8 12 -2 20"/><path d="M80 78 q8 12 2 20"/><path d="M112 78 q-8 12 -2 20"/>
    </g>
    <g class="metal-d">
      <circle cx="52" cy="92" r="2"/><circle cx="58" cy="88" r="2"/><circle cx="84" cy="92" r="2"/><circle cx="90" cy="88" r="2"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">racines · nodosités</text>
  </svg>`,

  't-broyat': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <g class="s">
      <path d="M80 14 v46"/><path d="M80 34 l-18 -12"/><path d="M80 30 l18 -12"/>
    </g>
    <g class="leaf">
      <path d="M62 22 q-18 -6 -20 12 q18 2 20 -12"/>
      <path d="M98 18 q18 -8 20 10 q-18 4 -20 -10"/>
      <path d="M60 40 q-18 -4 -20 14 q18 0 20 -14"/>
      <path d="M100 36 q18 -6 20 12 q-18 2 -20 -12"/>
    </g>
    <g class="soil">
      <path d="M20 92 q10 -16 22 -4 q8 -14 22 -2 q10 -12 24 0 q8 -10 22 2 q10 -8 18 4 l-4 12 h-104 z"/>
    </g>
    <g class="soil-d">
      <path d="M36 94 l8 -4 M64 92 l10 -4 M92 94 l8 -4 M118 92 l10 -4" class="s2"/>
    </g>
    <path d="M0 108 h160" class="s2"/>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">paillis au pied des arbres</text>
  </svg>`,

  't-goutte': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="82" width="160" height="28" class="soil"/>
    <g class="s2">
      <path d="M10 30 h140" class="water-s" stroke-width="4"/>
      <path d="M58 30 v-8 q20 0 20 8" class="s2"/>
    </g>
    <g class="water">
      <circle cx="52" cy="30" r="3"/><circle cx="84" cy="30" r="3"/><circle cx="116" cy="30" r="3"/>
      <path d="M84 36 q-4 10 0 16 q4 -6 0 -16"/>
    </g>
    <g class="s2">
      <path d="M84 82 v-30"/>
    </g>
    <g class="leaf">
      <path d="M84 54 q-16 -8 -18 10 q16 4 18 -10"/>
      <path d="M84 64 q16 -8 18 10 q-16 4 -18 -10"/>
    </g>
    <g class="s2">
      <path d="M84 82 q-10 14 -2 20"/><path d="M84 82 q10 14 2 20"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">1 bar suffit</text>
  </svg>`,

  't-dechaumage': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="74" width="160" height="38" class="soil"/>
    <rect x="0" y="74" width="160" height="6" class="soil-d"/>
    <g class="s2">
      <path d="M22 74 v-22"/><path d="M34 74 v-16"/><path d="M46 74 v-24"/><path d="M58 74 v-14"/>
      <path d="M110 74 v-20"/><path d="M122 74 v-26"/><path d="M134 74 v-16"/>
    </g>
    <g class="s">
      <path d="M64 36 h40 v9 h-40 z" class="metal"/>
      <path d="M72 45 v22"/><path d="M84 45 v26"/><path d="M96 45 v22"/>
    </g>
    <g class="s2 metal">
      <path d="M68 67 l8 0 l-4 8 z"/><path d="M80 71 l8 0 l-4 8 z"/><path d="M92 67 l8 0 l-4 8 z"/>
    </g>
    <g class="leaf">
      <path d="M76 92 q6 -8 12 -2"/><path d="M90 98 q6 -8 12 -2"/>
    </g>
    <path d="M0 82 h160" class="s2 dash" stroke-dasharray="3 3"/>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">après récolte · 5 à 7 cm</text>
  </svg>`,

  't-decompactage': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="50" width="160" height="60" class="soil"/>
    <rect x="0" y="50" width="160" height="6" class="soil-d"/>
    <rect x="0" y="78" width="160" height="8" class="soil-d" opacity=".75"/>
    <g class="s">
      <path d="M28 18 h96 v10 h-96 z" class="metal"/>
      <path d="M52 28 v58"/><path d="M78 28 v64"/><path d="M104 28 v58"/>
    </g>
    <g class="s2 metal">
      <path d="M48 86 l8 0 l-4 8 z"/><path d="M74 92 l8 0 l-4 8 z"/><path d="M100 86 l8 0 l-4 8 z"/>
    </g>
    <g class="s2" stroke-dasharray="2 4">
      <path d="M64 72 l-12 10"/><path d="M90 78 l12 8"/><path d="M116 64 l12 14"/>
    </g>
    <path d="M0 62 h160" class="s2 dash" stroke-dasharray="3 3"/>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">25–45 cm · sans retourner</text>
  </svg>`,

  't-travail-superficiel': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="76" width="160" height="34" class="soil"/>
    <rect x="0" y="76" width="160" height="5" class="soil-d"/>
    <g class="s2" stroke-dasharray="3 3">
      <path d="M8 88 h144"/>
    </g>
    <g class="s">
      <path d="M24 42 h112 v8 h-112 z" class="metal"/>
      <path d="M40 50 v18"/><path d="M64 50 v22"/><path d="M88 50 v22"/><path d="M112 50 v18"/>
    </g>
    <g class="s2 metal">
      <path d="M36 68 l8 0 l-4 7 z"/><path d="M60 72 l8 0 l-4 7 z"/><path d="M84 72 l8 0 l-4 7 z"/><path d="M108 68 l8 0 l-4 7 z"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">surface · une dizaine de cm</text>
  </svg>`,

  't-hersage': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="84" width="160" height="26" class="soil"/>
    <rect x="0" y="84" width="160" height="5" class="soil-d"/>
    <g class="s">
      <rect x="28" y="34" width="104" height="8" rx="2" class="wood"/>
      <path d="M40 42 v42" class="metal"/><path d="M56 42 v42" class="metal"/><path d="M72 42 v42" class="metal"/>
      <path d="M88 42 v42" class="metal"/><path d="M104 42 v42" class="metal"/><path d="M120 42 v42" class="metal"/>
    </g>
    <g class="s2 metal">
      <path d="M36 84 q-4 4 0 8"/><path d="M52 84 q-4 4 0 8"/><path d="M68 84 q-4 4 0 8"/>
      <path d="M84 84 q-4 4 0 8"/><path d="M100 84 q-4 4 0 8"/><path d="M116 84 q-4 4 0 8"/>
    </g>
    <g class="soil-d">
      <circle cx="62" cy="94" r="3"/><circle cx="86" cy="98" r="3"/><circle cx="108" cy="92" r="2"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">casse les mottes · nivelle</text>
  </svg>`,

  't-fraisage': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="82" width="160" height="28" class="soil"/>
    <rect x="0" y="82" width="160" height="5" class="soil-d"/>
    <g class="s">
      <path d="M24 54 h112 v12 h-112 z" class="metal"/>
      <path d="M52 54 v-10 h28 v10" class="s2"/>
      <path d="M108 60 v-10 h8" class="s2"/>
      <path d="M40 66 v16"/><path d="M64 66 v20"/><path d="M88 66 v20"/><path d="M112 66 v16"/>
    </g>
    <g class="s2 metal">
      <path d="M32 82 q8 10 16 0"/><path d="M56 84 q8 10 16 0"/>
      <path d="M80 84 q8 10 16 0"/><path d="M104 82 q8 10 16 0"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">lames rotatives · prise de force</text>
  </svg>`,

  't-billonnage': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="82" width="160" height="28" class="soil"/>
    <g class="soil">
      <path d="M4 82 q22 -30 44 0 z"/>
      <path d="M58 82 q22 -30 44 0 z"/>
      <path d="M112 82 q22 -30 44 0 z"/>
    </g>
    <g class="s2">
      <path d="M4 82 q22 -30 44 0"/><path d="M58 82 q22 -30 44 0"/><path d="M112 82 q22 -30 44 0"/>
    </g>
    <g class="leaf">
      <path d="M26 58 q-8 -10 0 -16 q8 6 0 16"/>
      <path d="M80 58 q-8 -10 0 -16 q8 6 0 16"/>
      <path d="M134 58 q-8 -10 0 -16 q8 6 0 16"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">billons · 15 à 20 cm</text>
  </svg>`,

  't-pseudo-labour': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="58" width="160" height="52" class="soil"/>
    <rect x="0" y="58" width="160" height="6" class="soil-d"/>
    <g class="leaf">
      <path d="M18 58 q6 -8 12 -2"/><path d="M42 58 q6 -8 12 -2"/>
      <path d="M116 58 q6 -8 12 -2"/><path d="M138 58 q6 -8 12 -2"/>
    </g>
    <g class="s">
      <path d="M40 20 h80 v9 h-80 z" class="metal"/>
      <path d="M66 29 v50"/><path d="M94 29 v56"/>
    </g>
    <g class="s2 metal">
      <path d="M62 79 l8 0 l-4 8 z"/><path d="M90 85 l8 0 l-4 8 z"/>
    </g>
    <g class="s2" stroke-dasharray="2 4">
      <path d="M52 70 l-10 8"/><path d="M82 76 l10 6"/><path d="M112 68 l10 8"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">mélange sans retournement</text>
  </svg>`,

  't-semis-direct': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="74" width="160" height="46" class="soil"/>
    <rect x="0" y="74" width="160" height="5" class="soil-d"/>
    <g class="leaf">
      <path d="M18 74 q6 -8 12 -2"/><path d="M40 74 q6 -8 12 -2"/>
      <path d="M112 74 q6 -8 12 -2"/><path d="M134 74 q6 -8 12 -2"/>
    </g>
    <g class="s">
      <path d="M52 26 h56 v10 h-56 z" class="metal"/>
      <path d="M80 36 v26"/>
      <circle cx="80" cy="70" r="10" class="metal"/><circle cx="80" cy="70" r="3" class="metal-d"/>
    </g>
    <path d="M80 74 v14" class="s2"/>
    <circle cx="80" cy="92" r="2.5" class="metal-d"/>
    <g class="leaf">
      <path d="M80 96 q-6 -10 0 -14 q6 4 0 14"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">graine · sol non travaillé</text>
  </svg>`,

  't-tcs': `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="70" width="160" height="50" class="soil"/>
    <rect x="0" y="70" width="160" height="6" class="soil-d"/>
    <g class="leaf">
      <path d="M16 70 q6 -8 12 -2"/><path d="M40 70 q6 -8 12 -2"/>
      <path d="M116 70 q6 -8 12 -2"/><path d="M138 70 q6 -8 12 -2"/>
    </g>
    <g class="s">
      <path d="M24 36 h112 v9 h-112 z" class="metal"/>
      <path d="M48 45 v30"/><path d="M80 45 v36"/><path d="M112 45 v30"/>
    </g>
    <g class="s2 metal">
      <path d="M44 75 l8 0 l-4 8 z"/><path d="M76 81 l8 0 l-4 8 z"/><path d="M108 75 l8 0 l-4 8 z"/>
    </g>
    <g class="s2" stroke-dasharray="2 4">
      <path d="M60 66 l-10 8"/><path d="M92 72 l10 6"/><path d="M124 64 l10 8"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">sans labour · résidus en surface</text>
  </svg>`,
};

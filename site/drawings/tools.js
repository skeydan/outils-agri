// Hand-drawn SVG fallback sketches for glossary entries without a validated
// photo. Plain strings: the page inserts them as trusted markup.
// Colours come from the CSS tokens (steel, wood, leaf, soil, water…), so the
// drawings follow the light and dark theme. Keys are referenced from
// data/glossary.js; no unused tool drawings are kept here.

export const TOOL_DRAWINGS = {
  fissurateur: `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="76" width="160" height="44" class="soil"/>
    <rect x="0" y="76" width="160" height="6" class="soil-d"/>
    <g class="s">
      <path d="M18 58 h124 v9 h-124 z" class="metal"/>
      <path d="M46 67 l-6 34"/><path d="M78 67 l-3 40"/><path d="M110 67 l6 34"/>
    </g>
    <g class="s2" stroke-dasharray="2 4">
      <path d="M40 92 l-10 8"/><path d="M75 100 l-8 9"/><path d="M116 92 l10 8"/>
      <path d="M59 84 l8 6"/><path d="M99 84 l-8 6"/>
    </g>
    <path d="M0 86 h160" class="s2 dash" stroke-dasharray="3 3"/>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">fend le sol sans le soulever</text>
  </svg>`,

  nappe: `<svg viewBox="0 0 160 120" role="img" aria-hidden="true">
    <rect x="0" y="34" width="160" height="20" class="soil"/>
    <rect x="0" y="54" width="160" height="18" class="soil-d"/>
    <rect x="0" y="72" width="160" height="22" class="water" opacity=".55"/>
    <rect x="0" y="94" width="160" height="26" class="soil-d"/>
    <g class="s">
      <path d="M34 20 l8 0 l-4 42" class="wood"/>
      <path d="M30 20 h16" class="wood"/>
      <path d="M60 14 v96 M88 14 v96" class="s2 metal"/>
      <path d="M52 14 h44" class="metal"/>
      <path d="M74 46 v18" class="s2"/>
    </g>
    <g class="water">
      <path d="M0 78 q20 -4 40 0 t40 0 t40 0 t40 0" fill="none" stroke="var(--water)" stroke-width="2.5"/>
    </g>
    <text x="80" y="116" class="lbl-s" text-anchor="middle">nappe libre peu profonde</text>
  </svg>`,
};

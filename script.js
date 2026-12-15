const projects = [
  // Column 1 (ratios sum = 4.60)
  {
    id: 1,
    name: 'RASK',
    client: 'Rask Cycles, Copenhagen',
    scope: 'Brand identity, packaging',
    year: 2024,
    ratio: 1.0,
    design: 'rask',
    desc: 'Custom geometric bicycle mark, vermilion box packaging, and bold stencil wordmark for an urban commuter brand.'
  },
  {
    id: 2,
    name: 'Jazz i Mørket',
    client: 'Nocturne Jazz Society',
    scope: 'Poster series, illustration',
    year: 2023,
    ratio: 1.25,
    design: 'jazz',
    desc: 'Late-night festival identity pairing deep midnight navy with a luminous solar disc and rhythmic staff rules.'
  },
  {
    id: 3,
    name: 'Forlaget Mørk',
    client: 'Mørk Publishing House',
    scope: 'Book series, spine system',
    year: 2022,
    ratio: 1.15,
    design: 'forlaget',
    desc: 'Color-coded spine architecture and tactile dust-jacket typography for an independent literary imprint.'
  },
  {
    id: 4,
    name: 'Kuro Botanicals',
    client: 'Kuro Apothecary',
    scope: 'Packaging, illustration',
    year: 2025,
    ratio: 1.2,
    design: 'kuro',
    desc: 'Botanical line illustration and dark-carton packaging system crafted with metallic foil accents.'
  },

  // Column 2 (ratios sum = 4.60)
  {
    id: 5,
    name: 'KAFFE KOLLEKTIV',
    client: 'Coffee Collective Roasters',
    scope: 'Packaging, visual system',
    year: 2024,
    ratio: 1.32,
    design: 'kaffe',
    desc: 'Optically vibrating wave pattern and stacked heavy sans packaging across single-origin coffee bags.'
  },
  {
    id: 6,
    name: 'Onda Ceramics',
    client: 'Onda Studio, Jaipur',
    scope: 'Identity, box packaging',
    year: 2023,
    ratio: 1.0,
    design: 'onda',
    desc: 'Minimalist vessel silhouettes and warm kraft-paper labels for hand-thrown stoneware collections.'
  },
  {
    id: 7,
    name: 'Verve Roasters',
    client: 'Verve Small-Batch Coffee',
    scope: 'Tin packaging, typography',
    year: 2025,
    ratio: 1.28,
    design: 'verve',
    desc: 'Cobalt-blue coffee tins anchored by diagonal batch-number ribbons and modular roast indicators.'
  },
  {
    id: 8,
    name: 'Solis Botanical',
    client: 'Solis Skincare',
    scope: 'Packaging, brand mark',
    year: 2021,
    ratio: 1.0,
    design: 'solis',
    desc: 'Warm terracotta carton system featuring geometric solar arcs and clean ingredient hierarchy.'
  },

  // Column 3 (ratios sum = 4.60)
  {
    id: 9,
    name: 'TÅGE Records',
    client: 'Independent label, Copenhagen',
    scope: 'Identity, sleeve system',
    year: 2023,
    ratio: 1.18,
    design: 'tage',
    desc: 'Tactile concentric vinyl sleeve system with die-cut center labels and understated Scandinavian typography.'
  },
  {
    id: 10,
    name: 'Brodhus',
    client: 'Brodhus Artisan Bakery',
    scope: 'Packaging, emblem set',
    year: 2022,
    ratio: 1.32,
    design: 'brodhus',
    desc: 'Sun-yellow flour bags and loaf wraps stamped with eight custom-drawn grain and oven marks.'
  },
  {
    id: 11,
    name: 'Nori Pantry',
    client: 'Nori Craft Foods',
    scope: 'Illustration, pouch design',
    year: 2024,
    ratio: 0.95,
    design: 'nori',
    desc: 'Illustrated pantry seals and bold display lettering across seaweed, miso, and condiment pouches.'
  },
  {
    id: 12,
    name: 'Monolith Audio',
    client: 'Monolith Acoustics',
    scope: 'Packaging, hardware marks',
    year: 2025,
    ratio: 1.15,
    design: 'monolith',
    desc: 'Precision-drilled speaker grille motif translated into matte black rigid-box packaging and manuals.'
  },

  // Column 4 (ratios sum = 4.60)
  {
    id: 13,
    name: 'Liv',
    client: 'Natural wine bar, Vesterbro',
    scope: 'Naming, identity',
    year: 2022,
    ratio: 0.96,
    design: 'liv',
    desc: 'Expressive calligraphic bottle labels, menus, and blush-pink coasters for an intimate natural wine bar.'
  },
  {
    id: 14,
    name: 'Lund & Ravn',
    client: 'Architects, Frederiksberg',
    scope: 'Identity, drawing standard',
    year: 2021,
    ratio: 1.18,
    design: 'lund',
    desc: 'Architectural title-block system, floorplan stationery, and technical specification standards.'
  },
  {
    id: 15,
    name: 'Strandlyst',
    client: 'Coastal Retreat, Tisvilde',
    scope: 'Identity, print collateral',
    year: 2020,
    ratio: 1.28,
    design: 'strandlyst',
    desc: 'Muted limestone paper stock and horizon-line emblem for a quiet seaside hospitality project.'
  },
  {
    id: 16,
    name: 'Aether Fragrance',
    client: 'Aether Parfums',
    scope: 'Bottle label, rigid box',
    year: 2024,
    ratio: 1.18,
    design: 'aether',
    desc: 'Framed apothecary silhouette and finely tracked typography embossed on textured cotton board.'
  },

  // Column 5 (ratios sum = 4.60)
  {
    id: 17,
    name: 'Fount Serif',
    client: 'Fount Type Co., Aarhus',
    scope: 'Typeface, specimen',
    year: 2025,
    ratio: 1.44,
    design: 'fount',
    desc: 'Editorial type specimen poster and character showcase celebrating high-contrast display serifs.'
  },
  {
    id: 18,
    name: 'Nordisk Kortfilm',
    client: 'Nordic Short Film Festival',
    scope: 'Festival identity, posters',
    year: 2026,
    ratio: 1.12,
    design: 'nordisk',
    desc: 'Monumental crimson numerals paired with a vertical 35mm film-sprocket motif across city posters.'
  },
  {
    id: 19,
    name: 'Kinetik Press',
    client: 'Kinetik Art Book Fair',
    scope: 'Visual identity, tote bags',
    year: 2023,
    ratio: 1.04,
    design: 'kinetik',
    desc: 'High-voltage violet typographic posters and screen-printed merchandise for an independent book fair.'
  },
  {
    id: 20,
    name: 'Vespera Gin',
    client: 'Vespera Spirits, Goa',
    scope: 'Label illustration, crest',
    year: 2025,
    ratio: 1.0,
    design: 'vespera',
    desc: 'Botanical crest illustration and gold-foil neck label for a small-batch coastal craft gin.'
  },

  // Column 6 (ratios sum = 4.60)
  {
    id: 21,
    name: 'Nordvind Energi',
    client: 'Nordvind Renewables',
    scope: 'Brand identity, motion',
    year: 2023,
    ratio: 1.18,
    design: 'nordvind',
    desc: 'Sweeping turbine geometry and deep sea-teal palette symbolizing clean offshore wind infrastructure.'
  },
  {
    id: 22,
    name: 'Salt Hud',
    client: 'Salt Botanical Care',
    scope: 'Packaging, visual identity',
    year: 2024,
    ratio: 1.14,
    design: 'salt',
    desc: 'Restrained apothecary white tubes and minimalist orbital mark celebrating pure marine minerals.'
  },
  {
    id: 23,
    name: 'Cacao Lab',
    client: 'Bean-to-Bar Confectionery',
    scope: 'Bar mold, foil wrapper',
    year: 2022,
    ratio: 1.24,
    design: 'cacao',
    desc: 'Custom geometric chocolate bar mold geometry mirrored on matte kraft and cacao-toned outer sleeves.'
  },
  {
    id: 24,
    name: 'Krutik Monograph',
    client: 'KRUTIK CHAVDA Archive',
    scope: 'Direction, illustration',
    year: 2026,
    ratio: 1.04,
    design: 'monograph',
    desc: 'Selected packaging, brand systems, and illustrative studies curated across independent studio commissions.'
  }
];

function artwork(p) {
  const h = Math.round(400 * p.ratio);
  const w = 400;
  let inner = '';

  switch (p.design) {
    case 'rask':
      inner = `
        <rect width="${w}" height="${h}" fill="#e65322"/>
        <text x="200" y="128" text-anchor="middle" fill="#151515" font-size="108" font-weight="800" letter-spacing="-6">RASK</text>
        <g stroke="#151515" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round" transform="translate(0,30)">
          <circle cx="105" cy="255" r="56"/>
          <circle cx="295" cy="255" r="56"/>
          <path d="M105 255 L175 255 L230 185 L155 185 Z"/>
          <path d="M230 185 L295 255 M215 162 L245 162 M155 185 L146 155 L130 155"/>
        </g>`;
      break;

    case 'jazz':
      inner = `
        <rect width="${w}" height="${h}" fill="#172b52"/>
        <circle cx="272" cy="198" r="76" fill="#f3c633"/>
        <g stroke="rgba(236,233,226,0.22)" stroke-width="1.5">
          <line x1="28" y1="312" x2="372" y2="312"/>
          <line x1="28" y1="326" x2="372" y2="326"/>
          <line x1="28" y1="340" x2="372" y2="340"/>
          <line x1="28" y1="354" x2="372" y2="354"/>
        </g>
        <text x="32" y="346" fill="#ece9e2" font-size="68" font-weight="600" letter-spacing="-3">Jazz i</text>
        <text x="32" y="410" fill="#ece9e2" font-size="68" font-weight="600" letter-spacing="-3">Mørket</text>
        <text x="32" y="460" fill="rgba(236,233,226,0.7)" font-size="12" letter-spacing="1.5">KRUTIK CHAVDA · SERIES 02</text>`;
      break;

    case 'forlaget':
      inner = `
        <rect width="${w}" height="${h}" fill="#181818"/>
        <text x="32" y="64" fill="#ece9e2" font-size="34" font-weight="600" letter-spacing="-1.5">Forlaget Mørk</text>
        <text x="32" y="88" fill="#8a8780" font-size="13">Collected Editions 01–06</text>
        <g transform="translate(32,126)">
          <rect x="0" y="20" width="46" height="290" fill="#e65322"/>
          <rect x="56" y="0" width="52" height="310" fill="#ece9e2"/>
          <rect x="118" y="35" width="44" height="275" fill="#f3c633"/>
          <rect x="172" y="10" width="56" height="300" fill="#2563eb"/>
          <rect x="238" y="28" width="46" height="282" fill="#8d8974"/>
          <rect x="294" y="14" width="42" height="296" fill="#d93829"/>
          <rect x="0" y="65" width="46" height="10" fill="#151515"/>
          <rect x="56" y="55" width="52" height="12" fill="#151515"/>
          <rect x="172" y="75" width="56" height="10" fill="#ece9e2"/>
        </g>`;
      break;

    case 'kuro':
      inner = `
        <rect width="${w}" height="${h}" fill="#1d1a3b"/>
        <rect x="26" y="26" width="348" height="${h - 52}" fill="none" stroke="rgba(236,233,226,0.28)" stroke-width="1.5"/>
        <g stroke="#ece9e2" stroke-width="3" fill="none" transform="translate(200,220)">
          <line x1="0" y1="-120" x2="0" y2="120"/>
          <path d="M0 -70 C55 -105 85 -50 0 -15 C-85 -50 -55 -105 0 -70 Z"/>
          <path d="M0 10 C65 -25 95 35 0 70 C-95 35 -65 -25 0 10 Z"/>
          <circle cx="0" cy="-128" r="7" fill="#7628f3" stroke="none"/>
        </g>
        <text x="200" y="${h - 54}" text-anchor="middle" fill="#ece9e2" font-size="22" font-weight="600" letter-spacing="4">KURO</text>`;
      break;

    case 'kaffe':
      inner = `
        <rect width="${w}" height="${h}" fill="#e9e6dd"/>
        <g stroke="#151515" stroke-width="5" fill="none">
          ${Array.from({ length: 14 }, (_, i) => {
            const y = 30 + i * 22;
            return `<path d="M24 ${y} Q112 ${y - 26} 200 ${y} T376 ${y}"/>`;
          }).join('')}
        </g>
        <rect x="0" y="340" width="${w}" height="${h - 340}" fill="#e9e6dd"/>
        <text x="26" y="420" fill="#151515" font-size="58" font-weight="800" letter-spacing="-3">KAFFE</text>
        <text x="26" y="476" fill="#151515" font-size="48" font-weight="800" letter-spacing="-2.5">KOLLEKTIV</text>`;
      break;

    case 'onda':
      inner = `
        <rect width="${w}" height="${h}" fill="#d6c8b4"/>
        <g fill="#2b2620">
          <path d="M120 310 C120 210 155 150 200 150 C245 150 280 210 280 310 Z"/>
          <rect x="168" y="108" width="64" height="48" rx="6"/>
          <circle cx="200" cy="84" r="14" fill="#c85a32"/>
        </g>
        <text x="28" y="48" fill="#2b2620" font-size="14" font-weight="600" letter-spacing="2">ONDA CERAMICS</text>
        <text x="200" y="362" text-anchor="middle" fill="#2b2620" font-size="13" letter-spacing="1">JAIPUR STONEWARE · 06</text>`;
      break;

    case 'verve':
      inner = `
        <rect width="${w}" height="${h}" fill="#2563eb"/>
        <rect x="28" y="28" width="344" height="86" fill="#ece9e2"/>
        <text x="44" y="88" fill="#151515" font-size="52" font-weight="800" letter-spacing="-2.5">VERVE</text>
        <g fill="#ece9e2" opacity="0.92">
          <rect x="28" y="150" width="164" height="164" rx="82"/>
          <rect x="208" y="150" width="164" height="164"/>
        </g>
        <text x="28" y="456" fill="#ece9e2" font-size="22" font-weight="600" letter-spacing="-0.5">SMALL BATCH · ROASTERY</text>`;
      break;

    case 'solis':
      inner = `
        <rect width="${w}" height="${h}" fill="#c85a32"/>
        <circle cx="200" cy="210" r="105" fill="#ece9e2"/>
        <rect x="95" y="210" width="210" height="110" fill="#c85a32"/>
        <line x1="65" y1="210" x2="335" y2="210" stroke="#151515" stroke-width="4"/>
        <text x="200" y="310" text-anchor="middle" fill="#ece9e2" font-size="40" font-weight="700" letter-spacing="4">SOLIS</text>`;
      break;

    case 'tage':
      inner = `
        <rect width="${w}" height="${h}" fill="#1f2321"/>
        <text x="30" y="84" fill="#ece9e2" font-size="66" font-weight="600" letter-spacing="-3">TÅGE</text>
        <text x="34" y="114" fill="#9a9890" font-size="20">Records</text>
        <g transform="translate(200,295)">
          <circle r="136" fill="none" stroke="rgba(236,233,226,0.22)" stroke-width="1.5"/>
          <circle r="112" fill="none" stroke="rgba(236,233,226,0.18)" stroke-width="1.5"/>
          <circle r="88" fill="none" stroke="rgba(236,233,226,0.18)" stroke-width="1.5"/>
          <circle r="64" fill="none" stroke="rgba(236,233,226,0.22)" stroke-width="1.5"/>
          <circle r="44" fill="#ece9e2"/>
          <circle r="8" fill="#1f2321"/>
        </g>`;
      break;

    case 'brodhus':
      inner = `
        <rect width="${w}" height="${h}" fill="#f0c429"/>
        <g fill="#151515" transform="translate(46,72)">
          ${Array.from({ length: 8 }, (_, idx) => {
            const cx = (idx % 4) * 82 + 31;
            const cy = Math.floor(idx / 4) * 105 + 31;
            return `<circle cx="${cx}" cy="${cy}" r="32"/><path d="M${cx - 14} ${cy} Q${cx} ${cy - 18} ${cx + 14} ${cy} Q${cx} ${cy + 18} ${cx - 14} ${cy} Z" fill="#f0c429"/>`;
          }).join('')}
        </g>
        <text x="200" y="452" text-anchor="middle" fill="#151515" font-size="76" font-weight="700" letter-spacing="-3">Brodhus</text>`;
      break;

    case 'nori':
      inner = `
        <rect width="${w}" height="${h}" fill="#4d6b57"/>
        <rect x="28" y="28" width="344" height="${h - 56}" rx="18" fill="none" stroke="#ece9e2" stroke-width="3"/>
        <circle cx="200" cy="175" r="72" fill="#ece9e2"/>
        <text x="200" y="192" text-anchor="middle" fill="#151515" font-size="48" font-weight="800" letter-spacing="-2">NORI</text>
        <text x="200" y="310" text-anchor="middle" fill="#ece9e2" font-size="16" font-weight="600" letter-spacing="3">CRAFT PANTRY</text>`;
      break;

    case 'monolith':
      inner = `
        <rect width="${w}" height="${h}" fill="#141414"/>
        <rect x="24" y="24" width="352" height="${h - 48}" fill="none" stroke="#333" stroke-width="1.5"/>
        <g fill="#ece9e2">
          ${Array.from({ length: 49 }, (_, i) => {
            const gx = 92 + (i % 7) * 36;
            const gy = 100 + Math.floor(i / 7) * 36;
            const r = (i % 7 === 3 && Math.floor(i / 7) === 3) ? 9 : 4;
            return `<circle cx="${gx}" cy="${gy}" r="${r}"/>`;
          }).join('')}
        </g>
        <text x="40" y="${h - 46}" fill="#ece9e2" font-size="22" font-weight="600" letter-spacing="2">MONOLITH 01</text>`;
      break;

    case 'liv':
      inner = `
        <rect width="${w}" height="${h}" fill="#ecc3ce"/>
        <text x="200" y="218" text-anchor="middle" fill="#211618" font-family="Georgia,serif" font-style="italic" font-size="136">Liv</text>
        <text x="200" y="328" text-anchor="middle" fill="#211618" font-size="13" letter-spacing="2">NATURAL WINE BAR</text>`;
      break;

    case 'lund':
      inner = `
        <rect width="${w}" height="${h}" fill="#e7e4dc"/>
        <text x="32" y="54" fill="#151515" font-size="22" font-weight="600">Lund &amp; Ravn</text>
        <text x="32" y="76" fill="#6d6a63" font-size="13">Architectural Studio · Plan 04</text>
        <g stroke="#151515" stroke-width="2" fill="none" transform="translate(52,118)">
          <rect x="0" y="0" width="296" height="280"/>
          <line x1="150" y1="0" x2="150" y2="170"/>
          <line x1="0" y1="170" x2="296" y2="170"/>
          <line x1="210" y1="170" x2="210" y2="280"/>
          <path d="M150 100 A45 45 0 0 1 195 145" stroke-dasharray="4 4"/>
          <rect x="20" y="20" width="70" height="44" stroke-width="1.2"/>
          <rect x="190" y="30" width="80" height="60" stroke-width="1.2"/>
        </g>`;
      break;

    case 'strandlyst':
      inner = `
        <rect width="${w}" height="${h}" fill="#b7b49e"/>
        <text x="200" y="256" text-anchor="middle" fill="#1f1e1a" font-family="Georgia,serif" font-size="52">Strandlyst</text>
        <line x1="80" y1="286" x2="320" y2="286" stroke="#1f1e1a" stroke-width="1.5"/>
        <text x="200" y="316" text-anchor="middle" fill="#1f1e1a" font-size="12" letter-spacing="2.5">TISVILDE · DENMARK</text>`;
      break;

    case 'aether':
      inner = `
        <rect width="${w}" height="${h}" fill="#ece7de"/>
        <rect x="34" y="34" width="332" height="${h - 68}" fill="none" stroke="#151515" stroke-width="1.5"/>
        <rect x="140" y="130" width="120" height="170" fill="none" stroke="#151515" stroke-width="3"/>
        <rect x="176" y="96" width="48" height="34" fill="#151515"/>
        <text x="200" y="220" text-anchor="middle" fill="#151515" font-size="22" font-weight="600" letter-spacing="3">AETHER</text>
        <text x="200" y="368" text-anchor="middle" fill="#555" font-size="12" letter-spacing="2">EXTRAIT DE PARFUM</text>`;
      break;

    case 'fount':
      inner = `
        <rect width="${w}" height="${h}" fill="#eae7de"/>
        <rect x="24" y="24" width="352" height="530" fill="none" stroke="#151515" stroke-width="1.5"/>
        <text x="200" y="290" text-anchor="middle" fill="#151515" font-family="Georgia,serif" font-size="210">Aa</text>
        <line x1="24" y1="365" x2="376" y2="365" stroke="#151515" stroke-width="1"/>
        <text x="42" y="420" fill="#151515" font-family="Georgia,serif" font-size="28">Rr Gg Ææ Øø Åå</text>
        <text x="42" y="468" fill="#555" font-size="13" letter-spacing="1">FOUNT SERIF · DISPLAY SPECIMEN</text>
        <text x="42" y="520" fill="#151515" font-size="12" font-weight="600">0123456789 · WEIGHTS 300–800</text>`;
      break;

    case 'nordisk':
      inner = `
        <rect width="${w}" height="${h}" fill="#df2b26"/>
        <text x="26" y="56" fill="#ece9e2" font-size="24" font-weight="600" letter-spacing="-0.5">Nordisk</text>
        <text x="26" y="84" fill="#ece9e2" font-size="24" font-weight="600" letter-spacing="-0.5">Kortfilm Festival</text>
        <text x="22" y="425" fill="#ece9e2" font-size="245" font-weight="800" letter-spacing="-14">26</text>
        <rect x="350" y="0" width="50" height="${h}" fill="#b31e1a"/>
        ${Array.from({ length: 12 }, (_, i) => `<rect x="364" y="${16 + i * 36}" width="22" height="20" rx="2" fill="#ece9e2"/>`).join('')}`;
      break;

    case 'kinetik':
      inner = `
        <rect width="${w}" height="${h}" fill="#7628f3"/>
        ${Array.from({ length: 5 }, (_, i) => `<text x="26" y="${84 + i * 74}" fill="#ece9e2" font-size="68" font-weight="800" letter-spacing="-3">FORM / 19</text>`).join('')}`;
      break;

    case 'vespera':
      inner = `
        <rect width="${w}" height="${h}" fill="#0c2a22"/>
        <rect x="28" y="28" width="344" height="344" fill="none" stroke="#d9a441" stroke-width="2"/>
        <polygon points="200,85 280,200 200,315 120,200" fill="none" stroke="#d9a441" stroke-width="3"/>
        <circle cx="200" cy="200" r="34" fill="#d9a441"/>
        <text x="200" y="346" text-anchor="middle" fill="#ece9e2" font-size="24" font-weight="600" letter-spacing="5">VESPERA</text>`;
      break;

    case 'nordvind':
      inner = `
        <rect width="${w}" height="${h}" fill="#0d3b38"/>
        <g fill="#73b8a2" transform="translate(260,150)">
          <path d="M0 0 L-18 -135 L16 -135 Z"/>
          <path d="M0 0 L120 75 L100 105 Z"/>
          <path d="M0 0 L-120 75 L-100 105 Z"/>
          <rect x="-5" y="0" width="10" height="310" fill="#52917e"/>
          <circle cx="0" cy="0" r="14" fill="#ece9e2"/>
        </g>
        <text x="30" y="280" fill="#ece9e2" font-size="38" font-weight="600" letter-spacing="-1">Nordvind</text>
        <text x="30" y="324" fill="#73b8a2" font-size="38" font-weight="500" letter-spacing="-1">Energi</text>`;
      break;

    case 'salt':
      inner = `
        <rect width="${w}" height="${h}" fill="#f4f3ef"/>
        <circle cx="200" cy="170" r="88" fill="none" stroke="#151515" stroke-width="2"/>
        <circle cx="200" cy="258" r="10" fill="#151515"/>
        <text x="34" y="370" fill="#151515" font-size="56" font-weight="600" letter-spacing="-2">salt</text>
        <text x="34" y="422" fill="#151515" font-size="56" font-weight="600" letter-spacing="-2">hud</text>`;
      break;

    case 'cacao':
      inner = `
        <rect width="${w}" height="${h}" fill="#352019"/>
        <g fill="#6d4736" transform="translate(36,36)">
          ${Array.from({ length: 12 }, (_, i) => {
            const x = (i % 3) * 112;
            const y = Math.floor(i / 3) * 112;
            return `<rect x="${x}" y="${y}" width="100" height="100" rx="6"/><rect x="${x + 12}" y="${y + 12}" width="76" height="76" fill="none" stroke="#352019" stroke-width="2"/>`;
          }).join('')}
        </g>`;
      break;

    default:
      inner = `
        <rect width="${w}" height="${h}" fill="#1c1c1c"/>
        <rect x="24" y="24" width="352" height="${h - 48}" fill="none" stroke="rgba(236,233,226,0.22)" stroke-width="1.5"/>
        <text x="200" y="236" text-anchor="middle" fill="#ece9e2" font-size="146" font-weight="800" letter-spacing="-10">KC</text>
        <circle cx="316" cy="224" r="16" fill="#2563eb"/>
        <text x="34" y="${h - 48}" fill="#8a8780" font-size="12" letter-spacing="1.5">KRUTIK CHAVDA · ARCHIVE 24</text>`;
  }

  return `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${inner}</svg>`;
}

const stage = document.getElementById('work');
const wall = document.getElementById('wall');
const metaIndex = document.getElementById('metaIndex');
const metaProject = document.getElementById('metaProject');
const metaClient = document.getElementById('metaClient');
const metaScope = document.getElementById('metaScope');
const metaYear = document.getElementById('metaYear');

const detailDialog = document.getElementById('detail');
const detailIndex = document.getElementById('detailIndex');
const detailArt = document.getElementById('detailArt');
const detailTitle = document.getElementById('detailTitle');
const detailMeta = document.getElementById('detailMeta');
const detailText = document.getElementById('detailText');
const aboutDialog = document.getElementById('aboutDialog');
const aboutForm = document.getElementById('aboutForm');
const aboutStatus = document.getElementById('aboutStatus');

const GAP = 10;
const STAGGER = [0.18, 0.0, 0.34, 0.12, 0.48, 0.24];
const columns = Array.from({ length: 6 }, (_, c) => projects.slice(c * 4, c * 4 + 4));

let colWidth = 250;
let setWidth = 0;
let colPeriodY = 0;

let panX = 0;
let panY = 0;
let targetX = 0;
let targetY = 0;
let velX = 0;
let velY = 0;

let isDragging = false;
let hasMoved = false;
let startPtrX = 0;
let startPtrY = 0;
let lastPtrX = 0;
let lastPtrY = 0;
let activeCard = null;
let lastTime = 0;
let pointerInStage = false;
let hoverX = 0;
let hoverY = 0;

const DRIFT_X = -32;
const DRIFT_Y = -8;

function setInspector(p) {
  const num = String(p.id).padStart(2, '0');
  metaIndex.textContent = `${num} / ${projects.length}`;
  metaProject.textContent = p.name;
  metaClient.textContent = p.client;
  metaScope.textContent = p.scope;
  metaYear.textContent = String(p.year);
}

function openDetail(p) {
  const num = String(p.id).padStart(2, '0');
  detailIndex.textContent = `${num} / ${projects.length} — ${p.year}`;
  detailArt.innerHTML = artwork(p);
  detailTitle.textContent = p.name;
  detailMeta.textContent = `${p.client} · ${p.scope}`;
  detailText.textContent = p.desc;
  detailDialog.showModal();
}

function buildWall() {
  const vw = stage.clientWidth || window.innerWidth;
  const vh = stage.clientHeight || window.innerHeight;

  colWidth = vw < 580 ? Math.max(155, Math.round(vw * 0.44)) : Math.min(265, Math.max(195, Math.round(vw * 0.175)));
  const stepX = colWidth + GAP;
  setWidth = columns.length * stepX;

  colPeriodY = columns[0].reduce((sum, p) => sum + Math.round(colWidth * p.ratio) + GAP, 0);
  const xCopies = Math.ceil((vw + setWidth) / setWidth) + 1;
  const yCopies = Math.ceil((vh + colPeriodY) / colPeriodY) + 1;

  wall.innerHTML = '';
  const frag = document.createDocumentFragment();

  for (let copyX = 0; copyX < xCopies; copyX++) {
    columns.forEach((colProjects, colIdx) => {
      const colEl = document.createElement('div');
      colEl.className = 'col';
      const xPos = (copyX * columns.length + colIdx) * stepX;
      const yStagger = -Math.round(STAGGER[colIdx] * colWidth);
      colEl.style.width = `${colWidth}px`;
      colEl.style.transform = `translate3d(${xPos}px, ${yStagger}px, 0)`;

      for (let copyY = 0; copyY < yCopies; copyY++) {
        colProjects.forEach((p) => {
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'card';
          btn.dataset.id = String(p.id);
          btn.style.height = `${Math.round(colWidth * p.ratio)}px`;
          btn.setAttribute('aria-label', `${p.name} — ${p.scope} (${p.year})`);
          btn.innerHTML = artwork(p);
          colEl.appendChild(btn);
        });
      }
      frag.appendChild(colEl);
    });
  }

  wall.appendChild(frag);
}

function resetHomePosition() {
  targetX = -Math.round(colWidth * 0.42);
  targetY = -Math.round(colWidth * 0.14);
}

function mod(n, m) {
  return ((n % m) + m) % m;
}

function tick(now) {
  const dt = lastTime ? Math.min((now - lastTime) / 1000, 0.05) : 0;
  lastTime = now;

  if (!isDragging) {
    targetX += DRIFT_X * dt + velX;
    targetY += DRIFT_Y * dt + velY;
    velX *= 0.92;
    velY *= 0.92;
    if (Math.abs(velX) < 0.05) velX = 0;
    if (Math.abs(velY) < 0.05) velY = 0;
  }

  panX += (targetX - panX) * 0.22;
  panY += (targetY - panY) * 0.22;

  if (setWidth > 0 && colPeriodY > 0) {
    const wx = mod(panX, setWidth) - setWidth;
    const wy = mod(panY, colPeriodY) - colPeriodY;
    wall.style.transform = `translate3d(${wx.toFixed(2)}px, ${wy.toFixed(2)}px, 0)`;
  }

  if (pointerInStage && !isDragging && !detailDialog.open && !aboutDialog.open) {
    const card = document.elementFromPoint(hoverX, hoverY)?.closest('.card');
    if (card && card !== activeCard) {
      activateCard(card);
    } else if (!card && activeCard) {
      clearHover();
    }
  }

  requestAnimationFrame(tick);
}

function clearHover() {
  wall.classList.remove('is-hovering');
  if (activeCard) {
    activeCard.classList.remove('is-active');
    activeCard = null;
  }
}

function activateCard(card) {
  if (!card || isDragging) return;
  if (activeCard && activeCard !== card) {
    activeCard.classList.remove('is-active');
  }
  activeCard = card;
  activeCard.classList.add('is-active');
  wall.classList.add('is-hovering');
  const p = projects.find((item) => item.id === Number(card.dataset.id));
  if (p) setInspector(p);
}

wall.addEventListener('pointerover', (e) => {
  const card = e.target.closest('.card');
  if (card) activateCard(card);
});

wall.addEventListener('pointerleave', clearHover);

wall.addEventListener('focusin', (e) => {
  const card = e.target.closest('.card');
  if (card) activateCard(card);
});

stage.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  isDragging = true;
  hasMoved = false;
  velX = 0;
  velY = 0;
  startPtrX = lastPtrX = e.clientX;
  startPtrY = lastPtrY = e.clientY;
  stage.classList.add('is-dragging');
  stage.setPointerCapture(e.pointerId);
});

stage.addEventListener('pointermove', (e) => {
  hoverX = e.clientX;
  hoverY = e.clientY;
  pointerInStage = e.pointerType === 'mouse';
  if (!isDragging) return;
  const dx = e.clientX - lastPtrX;
  const dy = e.clientY - lastPtrY;
  if (Math.hypot(e.clientX - startPtrX, e.clientY - startPtrY) > 6) {
    hasMoved = true;
    clearHover();
  }
  targetX += dx;
  targetY += dy;
  panX = targetX;
  panY = targetY;
  velX = dx * 0.7;
  velY = dy * 0.7;
  lastPtrX = e.clientX;
  lastPtrY = e.clientY;
});

stage.addEventListener('pointerleave', () => {
  pointerInStage = false;
  clearHover();
});

function endDrag(e) {
  if (!isDragging) return;
  isDragging = false;
  stage.classList.remove('is-dragging');
  if (stage.hasPointerCapture(e.pointerId)) {
    stage.releasePointerCapture(e.pointerId);
  }
  if (!hasMoved) {
    const card = document.elementFromPoint(e.clientX, e.clientY)?.closest('.card');
    if (card) {
      const p = projects.find((item) => item.id === Number(card.dataset.id));
      if (p) openDetail(p);
    }
  }
}

stage.addEventListener('pointerup', endDrag);
stage.addEventListener('pointercancel', endDrag);

stage.addEventListener('wheel', (e) => {
  e.preventDefault();
  const dx = e.shiftKey ? e.deltaY : e.deltaX;
  const dy = e.shiftKey ? 0 : e.deltaY;
  targetX -= dx * 0.85;
  targetY -= dy * 0.85;
}, { passive: false });

window.addEventListener('keydown', (e) => {
  if (detailDialog.open || aboutDialog.open) return;
  const step = 90;
  if (e.key === 'ArrowRight') targetX -= step;
  else if (e.key === 'ArrowLeft') targetX += step;
  else if (e.key === 'ArrowDown') targetY -= step;
  else if (e.key === 'ArrowUp') targetY += step;
});

document.getElementById('logoReset').addEventListener('click', (e) => {
  e.preventDefault();
  resetHomePosition();
});

document.getElementById('navWork').addEventListener('click', (e) => {
  e.preventDefault();
  resetHomePosition();
});

function openAbout(e) {
  if (e) e.preventDefault();
  aboutStatus.textContent = '';
  aboutDialog.showModal();
}

document.getElementById('navAbout').addEventListener('click', openAbout);
document.getElementById('startProject').addEventListener('click', openAbout);
document.getElementById('closeDetail').addEventListener('click', () => detailDialog.close());
document.getElementById('closeAbout').addEventListener('click', () => aboutDialog.close());

[detailDialog, aboutDialog].forEach((dlg) => {
  dlg.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
});

aboutForm.addEventListener('submit', (e) => {
  e.preventDefault();
  aboutStatus.textContent = 'Inquiry prepared — thank you.';
  aboutForm.reset();
});

window.addEventListener('resize', () => {
  buildWall();
});

buildWall();
resetHomePosition();
panX = targetX;
panY = targetY;
setInspector(projects[4]);
requestAnimationFrame(tick);

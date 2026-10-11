/**
 * Local artwork generator.
 *
 * Produces every image the site needs as self-contained SVG files inside
 * `public/images`. No external services, no placeholder services, no broken
 * images. Re-run with:  npm run generate:art
 *
 * To ship real work, replace the files in public/images with your own
 * exports (same filenames) — or edit the paths in src/data/*.js.
 */
import { mkdir, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const IMG = resolve(__dirname, '..', 'public', 'images')

const ORANGE = '#FF5A1F'
const PINK = '#FF3158'
const BLACK = '#080808'
const INK = '#0D0D0D'
const PAPER = '#F4F1EC'
const WHITE = '#FFFFFF'

const HEAVY = `font-family="Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif" font-weight="900"`
const MONO = `font-family="'JetBrains Mono', ui-monospace, Menlo, monospace" font-weight="500"`

const svg = (w, h, body, bg = INK) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" fill="none" role="img">` +
  `<rect width="${w}" height="${h}" fill="${bg}"/>` +
  body +
  `</svg>\n`

/* ---------------------------------------------------------------- gallery -- */

const gallery = [
  // 01 — vertical type poster
  {
    name: 'poster-form',
    w: 800,
    h: 1000,
    bg: PAPER,
    body: `
    <circle cx="400" cy="392" r="236" fill="${ORANGE}"/>
    <circle cx="400" cy="392" r="150" fill="${PAPER}"/>
    <g ${HEAVY} fill="${BLACK}" letter-spacing="-6">
      <text x="48" y="196" font-size="152">FORM</text>
      <text x="48" y="332" font-size="152">FOLLOWS</text>
    </g>
    <g ${HEAVY} fill="${BLACK}" letter-spacing="-6">
      <text x="48" y="792" font-size="152">FUNC-</text>
      <text x="48" y="928" font-size="152">TION</text>
    </g>
    <g ${MONO} fill="${BLACK}" font-size="20" letter-spacing="4">
      <text x="48" y="60">POSTER SERIES / 01</text>
      <text x="48" y="972">IMADOL — LALITPUR</text>
    </g>
    <rect x="600" y="24" width="152" height="1" fill="${BLACK}" opacity="0.3"/>`,
  },

  // 02 — noise stripes
  {
    name: 'noise-stripes',
    w: 900,
    h: 900,
    bg: BLACK,
    body: `
    <g>
      ${Array.from({ length: 22 }, (_, i) => {
        const y = 70 + i * 36
        const inset = 60 + Math.abs(i - 11) * 9
        return `<rect x="${inset}" y="${y}" width="${900 - inset * 2}" height="14" fill="${i % 5 === 3 ? ORANGE : WHITE}" opacity="${i % 5 === 3 ? 1 : 0.14 + (i % 3) * 0.06}"/>`
      }).join('')}
    </g>
    <g ${HEAVY} fill="${WHITE}" letter-spacing="-4" text-anchor="middle">
      <text x="450" y="470" font-size="130">NOISE</text>
      <text x="450" y="580" font-size="130" fill="${ORANGE}">ORDER</text>
    </g>
    <g ${MONO} fill="${WHITE}" font-size="18" letter-spacing="5" text-anchor="middle" opacity="0.65">
      <text x="450" y="830">GRAPHIC EXPERIMENT / 02</text>
    </g>`,
  },

  // 03 — halftone dot gradient
  {
    name: 'halftone',
    w: 825,
    h: 1100,
    bg: PAPER,
    body: `
    <g>
      ${Array.from({ length: 12 }, (_, r) =>
        Array.from({ length: 12 }, (_, c) => {
          const t = 1 - (r + c) / 22
          const rad = 2 + t * t * 15
          const cx = 82 + c * 59
          const cy = 96 + r * 59
          return `<circle cx="${cx}" cy="${cy}" r="${rad.toFixed(1)}" fill="${r + c > 14 ? ORANGE : BLACK}"/>`
        }).join(''),
      ).join('')}
    </g>
    <g ${HEAVY} fill="${BLACK}" letter-spacing="-3">
      <text x="56" y="900" font-size="96">GRADIENT</text>
      <text x="56" y="986" font-size="96">STUDY</text>
    </g>
    <g ${MONO} fill="${BLACK}" font-size="17" letter-spacing="4" opacity="0.6">
      <text x="56" y="1046">HALFTONE / 03</text>
    </g>`,
  },

  // 04 — menu / editorial rules
  {
    name: 'menu-editorial',
    w: 800,
    h: 1000,
    bg: INK,
    body: `
    <rect x="48" y="48" width="704" height="904" stroke="${WHITE}" stroke-opacity="0.18"/>
    <g ${MONO} fill="${ORANGE}" font-size="19" letter-spacing="6">
      <text x="88" y="128">MENU — VOL. 02</text>
    </g>
    <g ${HEAVY} fill="${WHITE}" letter-spacing="-4">
      <text x="88" y="240" font-size="104">KITCHEN</text>
      <text x="88" y="332" font-size="104">TABLE</text>
    </g>
    <g stroke="${WHITE}" stroke-opacity="0.16">
      ${Array.from({ length: 5 }, (_, i) => `<line x1="88" y1="${412 + i * 104}" x2="712" y2="${412 + i * 104}"/>`).join('')}
    </g>
    <g ${MONO} fill="${WHITE}" font-size="19" letter-spacing="2">
      ${['STARTERS', 'MAINS', 'SIDES', 'DRINKS', 'DESSERTS']
        .map((s, i) => `<text x="88" y="${392 + i * 104}">${s}</text>`)
        .join('')}
      ${['08', '12', '06', '09', '05'].map((n, i) => `<text x="712" y="${392 + i * 104}" text-anchor="end" fill="${ORANGE}">${n}</text>`).join('')}
    </g>
    <circle cx="676" cy="898" r="34" fill="${ORANGE}"/>`,
  },

  // 05 — numeral composition
  {
    name: 'numeral',
    w: 1000,
    h: 625,
    bg: PAPER,
    body: `
    <g ${HEAVY} fill="${BLACK}" letter-spacing="-14">
      <text x="40" y="560" font-size="620">4</text>
    </g>
    <circle cx="742" cy="212" r="150" fill="${ORANGE}"/>
    <g stroke="${BLACK}" stroke-width="3" fill="none">
      <circle cx="742" cy="212" r="196"/>
      <circle cx="742" cy="212" r="244"/>
    </g>
    <g ${MONO} fill="${BLACK}" font-size="18" letter-spacing="5">
      <text x="600" y="600" text-anchor="middle">SERIES / 05</text>
    </g>`,
  },

  // 06 — diagonal cut
  {
    name: 'diagonal-cut',
    w: 900,
    h: 900,
    bg: BLACK,
    body: `
    <defs>
      <clipPath id="dc"><rect width="900" height="900"/></clipPath>
    </defs>
    <g clip-path="url(#dc)">
      <rect x="-200" y="-200" width="1300" height="1300" fill="${ORANGE}" transform="rotate(28 450 450)"/>
      <rect x="-200" y="240" width="1300" height="230" fill="${BLACK}" transform="rotate(28 450 450)"/>
      <rect x="-200" y="600" width="1300" height="60" fill="${PAPER}" transform="rotate(28 450 450)"/>
    </g>
    <g ${HEAVY} fill="${WHITE}" letter-spacing="-5">
      <text x="60" y="128" font-size="86">CUT</text>
      <text x="60" y="212" font-size="86">THE NOISE</text>
    </g>
    <g ${MONO} fill="${WHITE}" font-size="17" letter-spacing="5" opacity="0.7">
      <text x="60" y="856">06 — DIAGONAL</text>
    </g>`,
  },

  // 07 — concentric arcs
  {
    name: 'concentric',
    w: 800,
    h: 1000,
    bg: INK,
    body: `
    <g fill="none" stroke-linecap="round">
      ${Array.from({ length: 11 }, (_, i) => {
        const r = 70 + i * 34
        const dash = i % 2 === 0 ? 'none' : `${r * 0.9} ${r * 2.4}`
        const col = i === 4 ? ORANGE : i % 3 === 0 ? WHITE : '#3A3A3A'
        return `<circle cx="400" cy="440" r="${r}" stroke="${col}" stroke-width="${i === 4 ? 12 : 3}" stroke-dasharray="${dash}" opacity="${i === 4 ? 1 : 0.85}"/>`
      }).join('')}
    </g>
    <circle cx="400" cy="440" r="26" fill="${ORANGE}"/>
    <g ${HEAVY} fill="${WHITE}" letter-spacing="-4" text-anchor="middle">
      <text x="400" y="900" font-size="76">RHYTHM</text>
    </g>
    <g ${MONO} fill="${WHITE}" font-size="17" letter-spacing="5" text-anchor="middle" opacity="0.6">
      <text x="400" y="950">07 — CONCENTRIC</text>
    </g>`,
  },

  // 08 — swiss grid
  {
    name: 'swiss-grid',
    w: 900,
    h: 900,
    bg: PAPER,
    body: `
    <g stroke="${BLACK}" stroke-opacity="0.22" stroke-width="1">
      ${Array.from({ length: 5 }, (_, i) => `<line x1="${180 * (i + 1)}" y1="0" x2="${180 * (i + 1)}" y2="900"/>`).join('')}
      ${Array.from({ length: 5 }, (_, i) => `<line x1="0" y1="${180 * (i + 1)}" x2="900" y2="${180 * (i + 1)}"/>`).join('')}
    </g>
    <rect x="180" y="360" width="360" height="180" fill="${ORANGE}"/>
    <g stroke="${BLACK}" stroke-width="14">
      <line x1="720" y1="180" x2="720" y2="360"/>
      <line x1="630" y1="270" x2="810" y2="270"/>
    </g>
    <g ${MONO} fill="${BLACK}" font-size="17" letter-spacing="4">
      <text x="20" y="42">GRID SYSTEM</text>
      <text x="700" y="878">08</text>
    </g>
    <g ${HEAVY} fill="${BLACK}" letter-spacing="-3">
      <text x="180" y="660" font-size="64">BALANCE</text>
    </g>`,
  },

  // 09 — mesh blur
  {
    name: 'mesh-blur',
    w: 825,
    h: 1100,
    bg: INK,
    body: `
    <defs>
      <filter id="mb" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="78"/>
      </filter>
      <linearGradient id="mg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${ORANGE}"/>
        <stop offset="1" stop-color="${PINK}"/>
      </linearGradient>
    </defs>
    <g filter="url(#mb)" opacity="0.92">
      <circle cx="248" cy="300" r="230" fill="${ORANGE}"/>
      <circle cx="596" cy="430" r="250" fill="${PINK}"/>
      <circle cx="380" cy="740" r="270" fill="#FFB03A"/>
      <circle cx="660" cy="880" r="180" fill="#7A2BFF"/>
    </g>
    <rect x="56" y="56" width="713" height="988" stroke="${WHITE}" stroke-opacity="0.22"/>
    <g ${HEAVY} fill="${WHITE}" letter-spacing="-4">
      <text x="88" y="960" font-size="80">COLOUR</text>
      <text x="88" y="1032" font-size="80">TEMPO</text>
    </g>
    <g ${MONO} fill="${WHITE}" font-size="17" letter-spacing="5">
      <text x="88" y="108">09 — MESH</text>
    </g>`,
  },

  // 10 — stacked bars
  {
    name: 'stacked-bars',
    w: 1000,
    h: 625,
    bg: PAPER,
    body: `
    <g>
      ${[
        [ORANGE, 300, 0.98],
        [BLACK, 200, 0.95],
        [PINK, 420, 0.9],
        [BLACK, 120, 0.55],
        [ORANGE, 260, 0.75],
        [BLACK, 340, 0.35],
      ]
        .map(
          ([c, hh, o], i) =>
            `<rect x="${80 + i * 148}" y="${520 - hh}" width="104" height="${hh}" fill="${c}" opacity="${o}"/>`,
        )
        .join('')}
    </g>
    <line x1="60" y1="520" x2="940" y2="520" stroke="${BLACK}" stroke-width="3"/>
    <g ${HEAVY} fill="${BLACK}" letter-spacing="-4">
      <text x="60" y="112" font-size="84">SYSTEM</text>
      <text x="60" y="188" font-size="84">IN MOTION</text>
    </g>
    <g ${MONO} fill="${BLACK}" font-size="17" letter-spacing="4">
      <text x="60" y="586">10 — DATA FORM</text>
    </g>`,
  },

  // 11 — outlined overlaps
  {
    name: 'outline-overlap',
    w: 800,
    h: 1000,
    bg: BLACK,
    body: `
    <g fill="none" stroke-width="4">
      <circle cx="330" cy="430" r="230" stroke="${ORANGE}"/>
      <circle cx="500" cy="430" r="230" stroke="${WHITE}"/>
      <circle cx="415" cy="600" r="230" stroke="${PINK}"/>
    </g>
    <g fill="${WHITE}" opacity="0.08">
      <circle cx="330" cy="430" r="230"/>
    </g>
    <g ${HEAVY} fill="${WHITE}" letter-spacing="-4" text-anchor="middle">
      <text x="400" y="920" font-size="70">OVERLAP</text>
    </g>
    <g ${MONO} fill="${WHITE}" font-size="17" letter-spacing="5" text-anchor="middle" opacity="0.6">
      <text x="400" y="962">11 — LAYER STUDY</text>
    </g>`,
  },

  // 12 — wave lines
  {
    name: 'wave-lines',
    w: 900,
    h: 900,
    bg: INK,
    body: `
    <g stroke-width="2.5" fill="none">
      ${Array.from({ length: 26 }, (_, i) => {
        const y = 90 + i * 28
        const amp = 30 + Math.sin(i / 2.2) * 34
        const path = []
        for (let x = 0; x <= 900; x += 10) {
          path.push(`${x === 0 ? 'M' : 'L'}${x} ${(y + Math.sin((x / 900) * Math.PI * 3 + i / 3) * amp).toFixed(1)}`)
        }
        const col = i === 13 ? ORANGE : i % 4 === 0 ? WHITE : '#4A4A4A'
        const w = i === 13 ? 5 : 2.5
        return `<path d="${path.join(' ')}" stroke="${col}" stroke-width="${w}" opacity="${i === 13 ? 1 : 0.8}"/>`
      }).join('')}
    </g>
    <g ${HEAVY} fill="${WHITE}" letter-spacing="-4">
      <text x="56" y="836" font-size="72">WAVE</text>
    </g>
    <g ${MONO} fill="${WHITE}" font-size="17" letter-spacing="5" opacity="0.6">
      <text x="58" y="872">12 — FREQUENCY</text>
    </g>`,
  },
]

/* --------------------------------------------------- website preview mockups */

const siteChrome = (w, h, inner, dark = true) => `
  <rect width="${w}" height="${h}" fill="${dark ? '#0C0C0C' : PAPER}"/>
  <g>
    <circle cx="${w / 2}" cy="16" r="5" fill="${dark ? '#2E2E2E' : '#D8D3CB'}"/>
    <circle cx="${w / 2 + 22}" cy="16" r="5" fill="${dark ? '#2E2E2E' : '#D8D3CB'}"/>
    <circle cx="${w / 2 + 44}" cy="16" r="5" fill="${dark ? '#2E2E2E' : '#D8D3CB'}"/>
    <rect x="${w / 2 - 130}" y="6" width="260" height="20" rx="10" fill="${dark ? '#171717' : '#FFFFFF'}"/>
  </g>
  <g transform="translate(0,32)">${inner}</g>`

const projects = [
  {
    name: 'site-restaurant',
    w: 1440,
    h: 900,
    bg: '#0C0C0C',
    body: siteChrome(
      1440,
      900,
      `<rect width="1440" height="868" fill="#100E0C"/>
       <g>
         <rect x="72" y="56" width="150" height="16" rx="8" fill="${ORANGE}"/>
         ${[0, 1, 2, 3].map((i) => `<rect x="${980 + i * 100}" y="56" width="70" height="12" rx="6" fill="#6E6459"/>`).join('')}
         <rect x="1290" y="46" width="90" height="32" rx="8" fill="${ORANGE}"/>
       </g>
       <g ${HEAVY} fill="${PAPER}" letter-spacing="-6">
         <text x="72" y="316" font-size="132">WILD</text>
         <text x="72" y="440" font-size="132">FLAVOUR</text>
       </g>
       <rect x="76" y="480" width="120" height="4" fill="${ORANGE}"/>
       <g ${MONO} fill="#9C9186" font-size="19" letter-spacing="3">
         <text x="72" y="546">SEASONAL KITCHEN — NEPAL</text>
       </g>
       <rect x="72" y="600" width="230" height="56" rx="10" fill="${PAPER}"/>
       <rect x="322" y="600" width="200" height="56" rx="10" fill="none" stroke="#4A423A"/>
       ${[0, 1, 2]
         .map(
           (i) => `<rect x="${72 + i * 300}" y="700" width="268" height="120" rx="12" fill="#191512"/>
             <rect x="${92 + i * 300}" y="722" width="90" height="8" rx="4" fill="${ORANGE}" opacity="${0.9 - i * 0.25}"/>
             <rect x="${92 + i * 300}" y="748" width="200" height="8" rx="4" fill="#3A332C"/>
             <rect x="${92 + i * 300}" y="770" width="160" height="8" rx="4" fill="#2C2620"/>`,
         )
         .join('')}`,
    ),
  },
  {
    name: 'site-agriculture',
    w: 1440,
    h: 900,
    bg: '#0C0C0C',
    body: siteChrome(
      1440,
      900,
      `<rect width="1440" height="868" fill="#0A120C"/>
       <rect width="1440" height="868" fill="url(#none)"/>
       <g>
         <circle cx="70" cy="70" r="22" fill="#2E7D32"/>
         <rect x="106" y="60" width="120" height="18" rx="9" fill="#9FD8A4"/>
         ${[0, 1, 2, 3].map((i) => `<rect x="${990 + i * 92}" y="62" width="66" height="14" rx="7" fill="#4C6B50"/>`).join('')}
         <rect x="1284" y="50" width="98" height="38" rx="8" fill="${ORANGE}"/>
       </g>
       <g ${HEAVY} fill="#EDFBEE" letter-spacing="-6">
         <text x="72" y="300" font-size="120">ROOTED</text>
         <text x="72" y="416" font-size="120">IN SOIL</text>
       </g>
       <rect x="72" y="456" width="120" height="4" fill="${ORANGE}"/>
       <g ${MONO} fill="#8FB795" font-size="19" letter-spacing="3">
         <text x="72" y="518">ORGANIC PRODUCE — DIRECT FROM FARM</text>
       </g>
       <g>
         ${[
           ['ORGANIC', '100% certified'],
           ['FRESH', 'Harvested weekly'],
           ['LOCAL', 'Grown nearby'],
         ]
           .map(
             ([t, s], i) =>
               `<rect x="${72 + i * 320}" y="600" width="288" height="200" rx="16" fill="#101A12" stroke="#22301F"/>
                <circle cx="${140 + i * 320}" cy="668" r="26" fill="#2E7D32"/>
                <rect x="${200 + i * 320}" y="652" width="140" height="16" rx="8" fill="#EDFBEE" opacity="0.9"/>
                <rect x="${104 + i * 320}" y="726" width="220" height="10" rx="5" fill="#31452F"/>
                <rect x="${104 + i * 320}" y="752" width="160" height="10" rx="5" fill="#26361F"/>`,
           )
           .join('')}
       </g>`,
    ),
  },
  {
    name: 'site-portfolio',
    w: 1440,
    h: 900,
    bg: '#0C0C0C',
    body: siteChrome(
      1440,
      900,
      `<rect width="1440" height="868" fill="${BLACK}"/>
       <g>
         <rect x="72" y="60" width="130" height="20" rx="10" fill="${WHITE}"/>
         ${[0, 1, 2, 3, 4].map((i) => `<rect x="${960 + i * 80}" y="64" width="54" height="12" rx="6" fill="#4A4A4A"/>`).join('')}
         <rect x="1290" y="52" width="92" height="36" rx="8" fill="${ORANGE}"/>
       </g>
       <g ${HEAVY} fill="${WHITE}" letter-spacing="-7">
         <text x="72" y="280" font-size="128">CREATIVE</text>
         <text x="72" y="396" font-size="128">PORTFOLIO</text>
       </g>
       <g ${MONO} fill="${ORANGE}" font-size="18" letter-spacing="4">
         <text x="72" y="452">UI/UX — WEB DESIGN — DEVELOPMENT</text>
       </g>
       <rect x="72" y="500" width="220" height="54" rx="10" fill="${ORANGE}"/>
       <rect x="312" y="500" width="190" height="54" rx="10" fill="none" stroke="#333333"/>
       <g>
         ${Array.from({ length: 3 }, (_, i) =>
           i === 1
             ? `<rect x="72" y="596" width="620" height="212" rx="16" fill="#141414" stroke="#2A2A2A"/>
                <rect x="96" y="620" width="140" height="10" rx="5" fill="${ORANGE}"/>
                <rect x="96" y="648" width="380" height="18" rx="9" fill="#E6E6E6"/>
                <rect x="96" y="682" width="500" height="10" rx="5" fill="#333333"/>
                <rect x="96" y="706" width="420" height="10" rx="5" fill="#2A2A2A"/>
                <rect x="96" y="742" width="150" height="38" rx="8" fill="${ORANGE}" opacity="0.9"/>`
             : `<rect x="${72 + i * 648}" y="596" width="620" height="212" rx="16" fill="#101010" stroke="#222222"/>
                <rect x="${96 + i * 648}" y="620" width="120" height="10" rx="5" fill="#3A3A3A"/>
                <rect x="${96 + i * 648}" y="648" width="300" height="18" rx="9" fill="#BFBFBF"/>
                <rect x="${96 + i * 648}" y="682" width="480" height="10" rx="5" fill="#2A2A2A"/>
                <rect x="${96 + i * 648}" y="706" width="380" height="10" rx="5" fill="#222222"/>`,
         ).join('')}
       </g>`,
    ),
  },
  {
    name: 'site-brand',
    w: 1440,
    h: 900,
    bg: '#0C0C0C',
    body: siteChrome(
      1440,
      900,
      `<rect width="1440" height="868" fill="#120D0A"/>
       <g>
         <rect x="72" y="58" width="120" height="18" rx="9" fill="${ORANGE}"/>
         ${[0, 1, 2, 3].map((i) => `<rect x="${990 + i * 88}" y="60" width="60" height="12" rx="6" fill="#6B5B4E"/>`).join('')}
       </g>
       <g ${HEAVY} fill="${PAPER}" letter-spacing="-6">
         <text x="72" y="286" font-size="126">BRAND</text>
         <text x="72" y="402" font-size="126">SYSTEMS</text>
       </g>
       <g ${MONO} fill="#A08D7C" font-size="18" letter-spacing="4">
         <text x="72" y="456">IDENTITY — TYPE — COLOUR — GUIDELINES</text>
       </g>
       <g>
         <rect x="72" y="540" width="300" height="268" rx="16" fill="#1C1512" stroke="#3A2C24"/>
         <circle cx="222" cy="668" r="82" fill="${ORANGE}"/>
         <text x="222" y="690" ${HEAVY} font-size="58" fill="${PAPER}" text-anchor="middle" letter-spacing="-3">M</text>
         <rect x="398" y="540" width="290" height="126" rx="16" fill="#1C1512" stroke="#3A2C24"/>
         <rect x="712" y="540" width="290" height="126" rx="16" fill="#1C1512" stroke="#3A2C24"/>
         ${['#FF5A1F', '#FF3158', '#0D0D0D', '#F4F1EC']
           .map((c, i) => `<circle cx="${762 + i * 64}" cy="758" r="24" fill="${c}" stroke="#3A2C24"/>`)
           .join('')}
         <rect x="1030" y="540" width="338" height="268" rx="16" fill="#1C1512" stroke="#3A2C24"/>
         <rect x="1058" y="576" width="150" height="14" rx="7" fill="${PAPER}"/>
         <rect x="1058" y="612" width="230" height="10" rx="5" fill="#5C4A3E"/>
         <rect x="1058" y="638" width="200" height="10" rx="5" fill="#4A3B32"/>
         <rect x="1058" y="690" width="120" height="12" rx="6" fill="${ORANGE}"/>
         <rect x="1058" y="718" width="260" height="10" rx="5" fill="#3E322B"/>
         <rect x="1058" y="742" width="210" height="10" rx="5" fill="#332822"/>
       </g>`,
    ),
  },
]

/* ------------------------------------------------------------ profile mark */

const profile = {
  name: 'profile',
  w: 900,
  h: 1120,
  bg: '#0D0D0D',
  body: `
  <defs>
    <linearGradient id="pg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${ORANGE}"/>
      <stop offset="1" stop-color="${PINK}"/>
    </linearGradient>
    <clipPath id="pclip"><rect width="900" height="1120" rx="0"/></clipPath>
  </defs>
  <g clip-path="url(#pclip)">
    <rect width="900" height="1120" fill="#0D0D0D"/>
    <g opacity="0.5">
      ${Array.from({ length: 30 }, (_, i) => `<line x1="0" y1="${i * 40}" x2="900" y2="${i * 40}" stroke="#1E1E1E" stroke-width="1"/>`).join('')}
    </g>
    <circle cx="450" cy="470" r="286" fill="url(#pg)"/>
    <circle cx="450" cy="470" r="286" fill="none" stroke="${WHITE}" stroke-opacity="0.18" stroke-width="2"/>
    <path d="M450 196c98 0 178 78 178 176 0 66-36 122-90 154v130H362V526c-54-32-90-88-90-154 0-98 80-176 178-176z" fill="#0D0D0D" opacity="0.92"/>
    <g ${HEAVY} fill="${PAPER}" letter-spacing="-6" text-anchor="middle">
      <text x="450" y="512" font-size="188">LC</text>
    </g>
    <rect x="150" y="812" width="600" height="1" fill="${WHITE}" fill-opacity="0.18"/>
    <g ${MONO} fill="${WHITE}" font-size="20" letter-spacing="5" text-anchor="middle" opacity="0.75">
      <text x="450" y="866">GRAPHIC — WEB — UI/UX</text>
      <text x="450" y="920" fill="${ORANGE}">IMADOL, LALITPUR — NEPAL</text>
    </g>
  </g>`,
}

/* --------------------------------------------------------------- favicon */

const favicon = `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect width="64" height="64" rx="14" fill="#080808"/>
  <path d="M18 16v32h20" stroke="#FFFFFF" stroke-width="7" stroke-linecap="square" fill="none"/>
  <circle cx="45" cy="21" r="6" fill="#FF5A1F"/>
</svg>
`

/* ------------------------------------------------------------- og image */

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#080808"/>
  <g opacity="0.5">
    ${Array.from({ length: 24 }, (_, i) => `<line x1="0" y1="${i * 27}" x2="1200" y2="${i * 27}" stroke="#161616"/>`).join('')}
  </g>
  <circle cx="1010" cy="200" r="150" fill="#FF5A1F" opacity="0.9"/>
  <circle cx="1010" cy="200" r="210" fill="none" stroke="#FFFFFF" stroke-opacity="0.2"/>
  <g font-family="Archivo, 'Helvetica Neue', Helvetica, Arial, sans-serif" font-weight="900" fill="#FFFFFF" letter-spacing="-6">
    <text x="80" y="270" font-size="112">LAXMI</text>
    <text x="80" y="378" font-size="112">CHAUDHARY</text>
  </g>
  <g font-family="'JetBrains Mono', monospace" font-size="24" letter-spacing="6" fill="#A5A5A5">
    <text x="80" y="450">GRAPHIC DESIGNER · WEB DESIGNER · UI/UX</text>
  </g>
  <rect x="80" y="500" width="120" height="4" fill="#FF5A1F"/>
  <g font-family="'JetBrains Mono', monospace" font-size="22" letter-spacing="4" fill="#FF5A1F">
    <text x="80" y="560">DESIGNING IDEAS. BUILDING EXPERIENCES.</text>
  </g>
</svg>
`

/* --------------------------------------------------------- project artwork */

/**
 * Artwork for the case studies. Every filename here is referenced from
 * src/data/projects.js (`cover` + `gallery`), so keep the two in sync.
 */
const WORK_W = 1440
const WORK_H = 960

const bar = (w, x, y, ww, hh, fill, o = 1) =>
  `<rect x="${x}" y="${y}" width="${ww}" height="${hh}" rx="${Math.min(hh / 2, 6)}" fill="${fill}" opacity="${o}"/>`

const lines = (x, y, widths, hh, fill, gap = 16, o = 1) =>
  widths
    .map((ww, i) => bar(ww, x, y + i * (hh + gap), ww, hh, fill, o))
    .join('')

const label = (x, y, text, size = 17, fill = WHITE, o = 0.62, anchor = 'start') =>
  `<text x="${x}" y="${y}" ${MONO} font-size="${size}" letter-spacing="4" fill="${fill}" opacity="${o}" text-anchor="${anchor}">${text}</text>`

const heading = (x, y, lines_, size = 108, fill = WHITE) =>
  lines_
    .map(
      (t, i) =>
        `<text x="${x}" y="${y + i * size * 0.94}" ${HEAVY} font-size="${size}" letter-spacing="-6" fill="${fill}">${t}</text>`,
    )
    .join('')

/** Dark app/browser screenshot with a sidebar and content cards. */
const sceneBrowser = ({ tint, title, kicker, url, cards = 3 }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="#0B0B0B"/>
  ${siteChrome(
    WORK_W,
    WORK_H,
    `<rect width="${WORK_W}" height="${WORK_H - 32}" fill="#101010"/>
     <rect x="0" y="0" width="330" height="${WORK_H - 32}" fill="#0C0C0C"/>
     ${bar(140, 40, 40, 140, 16, tint)}
     ${lines(40, 96, [200, 160, 180, 120], 12, '#3C3C3C', 26, 0.9)}
     <rect x="24" y="286" width="282" height="42" rx="8" fill="#1A1A1A"/>
     ${bar(150, 44, 299, 150, 14, tint)}
     ${label(330 + 48, 92, kicker, 18, tint, 0.95)}
     ${heading(330 + 48, 208, title, 96, WHITE)}
     ${bar(120, 330 + 48, 300, 120, 5, tint)}
     ${lines(330 + 48, 348, [560, 470, 520], 11, '#3A3A3A', 18, 0.85)}
     <g>
       ${Array.from({ length: cards }, (_, i) => {
         const x = 330 + 48 + i * 320
         return `<rect x="${x}" y="470" width="288" height="${WORK_H - 470 - 60}" rx="14" fill="#141414" stroke="#232323"/>
           ${bar(70, x + 28, 502, 70, 10, tint, 0.95 - i * 0.22)}
           ${lines(x + 28, 536, [220, 180], 10, '#333333', 14, 0.9)}
           <rect x="${x + 28}" y="600" width="232" height="${WORK_H - 600 - 110}" rx="10" fill="#0E0E0E"/>`
       }).join('')}
     </g>`,
  ).replace(/<rect width="1440" height="868"/, `<rect width="${WORK_W}" height="${WORK_H - 32}"`)}
  ${label(48, 60, url, 16, WHITE, 0.35)}`

/** Dense editorial grid of tiles — used for social / feed style work. */
const sceneGrid = ({ tint, title, tiles = 12, bg = '#0A0A0A' }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="${bg}"/>
  ${label(64, 68, 'ART DIRECTION / SYSTEM', 18, tint, 0.9)}
  ${heading(64, 190, title, 104, WHITE)}
  <g>
    ${Array.from({ length: tiles }, (_, i) => {
      const col = i % 4
      const row = Math.floor(i / 4)
      const x = 64 + col * 336
      const y = 280 + row * 218
      const h = row % 2 === 0 ? 190 : 190
      const accent = i % 5 === 0
      return `<rect x="${x}" y="${y}" width="304" height="${h}" rx="10" fill="${accent ? tint : '#141414'}" opacity="${accent ? 0.92 : 1}"/>
        ${accent ? '' : `<rect x="${x + 24}" y="${y + 30}" width="256" height="${h - 84}" rx="6" fill="#1E1E1E"/>`}
        ${bar(90, x + 24, y + h - 44, 90, 10, accent ? '#0A0A0A' : '#3A3A3A')}`
    }).join('')}
  </g>`

/** Oversized type poster composition. */
const scenePoster = ({ tint, title, bg = PAPER, ink = BLACK, sub }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="${bg}"/>
  <circle cx="${WORK_W - 300}" cy="250" r="180" fill="${tint}"/>
  ${heading(72, 380, title, 168, ink)}
  ${label(76, 480, sub, 20, ink, 0.7)}
  <rect x="72" y="540" width="${WORK_W - 144}" height="2" fill="${ink}" opacity="0.25"/>
  ${lines(72, 600, [300, 240, 280, 200], 14, ink, 22, 0.35)}
  ${label(72, WORK_H - 64, 'SERIES STUDY', 18, ink, 0.55)}`

/** Three device frames — app / social work. */
const sceneMobile = ({ tint, title, screens = ['feed', 'detail', 'profile'] }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="#0A0A0A"/>
  ${label(72, 80, 'MOBILE / UI', 18, tint, 0.9)}
  ${heading(72, 200, title, 92, WHITE)}
  <g>
    ${screens
      .map((kind, i) => {
        const x = 72 + i * 440
        const y = 300
        const h = 540
        const inner = (() => {
          if (kind === 'feed')
            return `${bar(80, x + 24, y + 30, 80, 10, tint)}
              ${lines(x + 24, y + 76, [220, 180], 12, '#3A3A3A', 16, 0.9)}
              <rect x="${x + 24}" y="${y + 140}" width="272" height="240" rx="10" fill="#171717"/>
              ${bar(60, x + 48, y + 408, 60, 10, tint)}`
          if (kind === 'detail')
            return `<rect x="${x + 24}" y="${y + 24}" width="272" height="200" rx="10" fill="${tint}" opacity="0.85"/>
              ${heading(x + 40, y + 300, ['TITLE'], 44, WHITE)}
              ${lines(x + 24, y + 330, [250, 200, 230], 11, '#3A3A3A', 16, 0.9)}
              ${bar(120, x + 24, y + 420, 120, 34, tint)}`
          return `<circle cx="${x + 160}" cy="${y + 96}" r="52" fill="#1C1C1C"/>
            ${heading(x + 68, y + 216, ['NAME'], 40, WHITE)}
            ${lines(x + 24, y + 260, [230, 190], 12, '#3A3A3A', 16, 0.9)}
            ${Array.from({ length: 3 }, (_, r) =>
              [0, 1]
                .map((c) => `<rect x="${x + 24 + c * 140}" y="${y + 330 + r * 84}" width="126" height="70" rx="8" fill="#151515"/>`)
                .join(''),
            ).join('')}`
        })()
        return `<rect x="${x}" y="${y}" width="320" height="${h}" rx="34" fill="#111111" stroke="#2A2A2A"/>
          <rect x="${x + 10}" y="${y + 10}" width="300" height="${h - 20}" rx="26" fill="#0D0D0D"/>
          ${bar(90, x + 130, y + 22, 90, 8, '#2E2E2E')}
          ${inner}
          <rect x="${x + 118}" y="${y + h - 14}" width="84" height="6" rx="3" fill="#2E2E2E"/>`
      })
      .join('')}
  </g>`

/** Greyscale wireframe sheet with connector lines. */
const sceneWireframe = ({ tint, title }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="#0C0C0C"/>
  ${label(64, 64, 'WIREFRAME / STRUCTURE', 18, tint, 0.9)}
  ${heading(64, 170, title, 84, WHITE)}
  <g stroke="${tint}" stroke-opacity="0.5" stroke-width="2" fill="none">
    <path d="M300 320h120v90h180"/>
    <path d="M300 620h160v-120h140"/>
    <path d="M980 300v180h-160"/>
  </g>
  <g fill="#141414" stroke="#2C2C2C">
    ${[
      [64, 300, 236, 200],
      [420, 410, 300, 220],
      [820, 300, 556, 180],
      [64, 600, 396, 240],
      [580, 560, 300, 190],
      [980, 480, 396, 260],
    ]
      .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10"/>`)
      .join('')}
  </g>
  <g fill="#2A2A2A">
    ${[
      [88, 330, 120, 12],
      [88, 366, 170, 10],
      [444, 440, 200, 12],
      [444, 476, 150, 10],
      [844, 330, 300, 12],
      [844, 366, 220, 10],
      [88, 634, 200, 12],
      [604, 590, 180, 12],
      [1004, 512, 240, 12],
    ]
      .map(([x, y, w, h]) => bar(w, x, y, w, h, '#2E2E2E'))
      .join('')}
  </g>`

/** Design-system sheet: palette, type scale, spacing rules. */
const sceneSystem = ({ tint, title, palette }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="#0B0B0B"/>
  ${label(64, 64, 'DESIGN SYSTEM', 18, tint, 0.9)}
  ${heading(64, 176, title, 88, WHITE)}
  <g>
    ${palette
      .map((c, i) => {
        const x = 64 + i * 216
        return `<rect x="${x}" y="280" width="184" height="184" rx="12" fill="${c}" stroke="#242424"/>
          ${label(x, 500, c, 16, WHITE, 0.55)}`
      })
      .join('')}
  </g>
  <rect x="64" y="560" width="${WORK_W - 128}" height="1" fill="#262626"/>
  ${[112, 84, 62, 46, 34, 26]
    .map((size, i) => {
      const y = 640 + i * 56
      return `<text x="64" y="${y}" ${HEAVY} font-size="${size}" letter-spacing="-3" fill="${i === 0 ? tint : '#D8D8D8'}">Aa</text>
        ${label(220, y, `${size} / ${Math.round(size * 1.1)}`, 16, WHITE, 0.45)}`
    })
    .join('')}
  <g>
    ${[8, 16, 24, 32, 48, 64].map((s, i) => `<rect x="480" y="${636 + i * 48}" width="${s * 6}" height="18" rx="3" fill="${tint}" opacity="${0.35 + i * 0.11}"/>`).join('')}
  </g>
  ${label(1180, 640, 'SPACING', 16, WHITE, 0.45)}
  ${label(1180, 676, '8PT GRID', 16, WHITE, 0.45)}
  ${label(1180, 712, 'AA CONTRAST', 16, WHITE, 0.45)}`

/** Identity guidelines sheet — clearspace, lockups, do/don't. */
const sceneGuidelines = ({ tint, title, mark }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="#0A0A0A"/>
  ${label(64, 64, 'BRAND GUIDELINES', 18, tint, 0.9)}
  ${heading(64, 176, title, 88, WHITE)}
  <g>
    ${[
      [64, 280, 620, 300],
      [716, 280, 660, 300],
    ]
      .map(([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#101010" stroke="#242424"/>`)
      .join('')}
  </g>
  <g>
    ${Array.from({ length: 5 }, (_, i) => {
      const d = 26 + i * 26
      return `<rect x="${64 + d}" y="${280 + d}" width="${620 - d * 2}" height="${300 - d * 2}" rx="6" fill="none" stroke="${tint}" stroke-opacity="${0.7 - i * 0.12}" stroke-dasharray="6 6"/>`
    }).join('')}
  </g>
  <circle cx="374" cy="404" r="74" fill="${tint}"/>
  <text x="374" y="428" ${HEAVY} font-size="64" fill="#0A0A0A" text-anchor="middle" letter-spacing="-3">${mark}</text>
  ${label(64, 626, 'CLEARSPACE = HEIGHT OF MARK / 2', 16, WHITE, 0.5)}
  <g>
    ${[0, 1, 2, 3]
      .map((i) => {
        const x = 716 + i * 165
        const ok = i !== 1
        return `<rect x="${x}" y="620" width="140" height="140" rx="10" fill="${ok ? '#141414' : '#241214'}"/>
          <circle cx="${x + 70}" cy="${680}" r="34" fill="${ok ? tint : '#7A2B33'}"/>
          ${ok ? '' : `<path d="M${x + 46} ${656}l48 48M${x + 94} ${656}l-48 48" stroke="#0A0A0A" stroke-width="6"/>`}
          ${label(x + 70, 744, ok ? 'DO' : "DON'T", 16, ok ? '#8FD68F' : '#FF6B7A', 0.9, 'middle')}`
      })
      .join('')}
  </g>
  ${label(716, 800, 'MIN SIZE 16PX / 8MM', 16, WHITE, 0.45)}`

/** Storefront grid — commerce UI. */
const sceneStorefront = ({ tint, title }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="#0A0A0A"/>
  ${label(64, 64, 'STOREFRONT / UI', 18, tint, 0.9)}
  ${heading(64, 176, title, 88, WHITE)}
  ${lines(64, 220, [420, 320], 12, '#3A3A3A', 16, 0.85)}
  <g>
    ${Array.from({ length: 8 }, (_, i) => {
      const col = i % 4
      const row = Math.floor(i / 4)
      const x = 64 + col * 336
      const y = 320 + row * 300
      const hot = i === 1 || i === 6
      return `<rect x="${x}" y="${y}" width="304" height="272" rx="12" fill="#121212" stroke="${hot ? tint : '#232323'}"/>
        <rect x="${x + 16}" y="${y + 16}" width="272" height="170" rx="8" fill="${hot ? tint : '#1B1B1B'}" opacity="${hot ? 0.85 : 1}"/>
        ${bar(120, x + 24, y + 206, 120, 11, '#3A3A3A')}
        ${bar(70, x + 24, y + 232, 70, 11, hot ? tint : '#2C2C2C')}
        ${hot ? bar(56, x + 200, y + 228, 56, 22, tint, 0.9) : ''}`
    }).join('')}
  </g>`

/** Close-up component detail — typography specimen / hero crop. */
const sceneDetail = ({ tint, title, sub }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="#0B0B0B"/>
  <rect x="0" y="0" width="${WORK_W}" height="180" fill="#0E0E0E"/>
  ${bar(140, 64, 60, 140, 16, tint)}
  ${[0, 1, 2, 3].map((i) => bar(70, 900 + i * 96, 68, 70, 12, '#3C3C3C', 0.9)).join('')}
  ${label(64, 250, sub, 18, tint, 0.9)}
  ${heading(64, 420, title, 150, WHITE)}
  ${bar(160, 64, 470, 160, 6, tint)}
  ${lines(64, 520, [720, 600, 660], 13, '#3A3A3A', 20, 0.85)}
  <g>
    ${[0, 1, 2]
      .map((i) => {
        const x = 64 + i * 452
        return `<rect x="${x}" y="680" width="420" height="200" rx="12" fill="#131313" stroke="#242424"/>
          ${bar(96, x + 28, 712, 96, 11, tint, 0.95 - i * 0.2)}
          ${lines(x + 28, 748, [300, 240], 10, '#333333', 16, 0.9)}`
      })
      .join('')}
  </g>`

/** Identity overview — mark, palette blocks, application strip. */
const sceneIdentity = ({ tint, title, mark, palette }) => `
  <rect width="${WORK_W}" height="${WORK_H}" fill="#0A0A0A"/>
  ${label(64, 64, 'IDENTITY / OVERVIEW', 18, tint, 0.9)}
  ${heading(64, 196, title, 104, WHITE)}
  <g>
    <rect x="64" y="270" width="440" height="440" rx="16" fill="#101010" stroke="#242424"/>
    <circle cx="284" cy="452" r="118" fill="${tint}"/>
    <text x="284" y="486" ${HEAVY} font-size="96" fill="#0A0A0A" text-anchor="middle" letter-spacing="-4">${mark}</text>
    ${[0, 1, 2]
      .map((i) => `<rect x="${560 + i * 232}" y="270" width="200" height="200" rx="12" fill="${palette[i % palette.length]}" stroke="#242424"/>`)
      .join('')}
    ${[3, 4]
      .map((i) => `<rect x="${560 + (i - 3) * 232}" y="490" width="200" height="220" rx="12" fill="#131313" stroke="#242424"/>`)
      .join('')}
    ${lines(592, 540, [130, 100], 10, '#3A3A3A', 16, 0.9)}
    ${lines(824, 540, [130, 100], 10, '#3A3A3A', 16, 0.9)}
  </g>
  ${label(64, 772, 'MARK / PALETTE / TYPE / APPLICATION', 16, WHITE, 0.45)}
  ${Array.from({ length: 5 }, (_, i) => {
    const x = 64 + i * 288
    return `<rect x="${x}" y="800" width="256" height="104" rx="10" fill="#121212" stroke="#242424"/>
      ${bar(60, x + 22, 826, 60, 10, tint, 0.95 - i * 0.16)}
      ${bar(150, x + 22, 856, 150, 10, '#2E2E2E')}`
  }).join('')}`

/** Per-project artwork manifests. Order matches src/data/projects.js. */
const work = [
  {
    slug: 'brand-identity',
    tint: ORANGE,
    title: ['HIMALAYAN', 'KITCHEN'],
    mark: 'H',
    palette: [ORANGE, '#8C2F12', PAPER, '#2B1A12', '#E8C9A0'],
    files: {
      'brand-identity-cover': (p) => sceneIdentity(p),
      'brand-identity-system': (p) => sceneSystem(p),
      'brand-identity-guidelines': (p) => sceneGuidelines(p),
      'brand-identity-social': (p) => sceneGrid(p),
    },
  },
  {
    slug: 'social-media',
    tint: PINK,
    title: ['SEASONAL', 'SOCIAL KIT'],
    mark: 'S',
    palette: [PINK, '#7A1030', PAPER, '#2A1220', '#FFC7D2'],
    files: {
      'social-media-cover': (p) => sceneGrid(p),
      'social-media-grid': (p) => sceneGrid({ ...p, tiles: 16, bg: '#0C0A0C' }),
      'social-media-poster': (p) => scenePoster({ ...p, bg: '#0C0A0C', ink: PAPER }),
      'social-media-brand': (p) => sceneSystem(p),
    },
  },
  {
    slug: 'ui-design',
    tint: '#3B82F6',
    title: ['WALLET', 'APP UI'],
    mark: 'W',
    palette: ['#3B82F6', '#1E3A8A', PAPER, '#0F172A', '#93C5FD'],
    files: {
      'ui-design-cover': (p) => sceneMobile(p),
      'ui-design-screens': (p) => sceneMobile({ ...p, screens: ['feed', 'detail', 'feed'] }),
      'ui-design-wireframes': (p) => sceneWireframe(p),
      'ui-design-system': (p) => sceneSystem(p),
    },
  },
  {
    slug: 'web-design',
    tint: '#22C55E',
    title: ['KITCHEN', 'WEBSITE'],
    mark: 'K',
    palette: ['#22C55E', '#14532D', PAPER, '#0A120C', '#BBF7D0'],
    files: {
      'web-design-cover': (p) =>
        sceneBrowser({ ...p, kicker: 'RESTAURANT / WEB DESIGN', url: 'himalayankitchen/preview' }),
      'web-design-landing': (p) =>
        sceneBrowser({ ...p, kicker: 'LANDING / HERO STUDY', url: 'himalayankitchen/#hero', cards: 2 }),
      'web-design-storefront': (p) => sceneStorefront(p),
      'web-design-alt': (p) => sceneDetail(p),
    },
  },
  {
    slug: 'landing-page',
    tint: '#A855F7',
    title: ['PRODUCT', 'LANDING'],
    mark: 'P',
    palette: ['#A855F7', '#4C1D95', PAPER, '#14091F', '#E9D5FF'],
    files: {
      'landing-page-cover': (p) =>
        sceneBrowser({ ...p, kicker: 'SAAS / LANDING PAGE', url: 'product/preview' }),
      'landing-page-system': (p) => sceneSystem(p),
      'landing-page-detail': (p) => sceneDetail(p),
      'landing-page-alt': (p) => sceneBrowser({ ...p, kicker: 'SECTION / FEATURES', url: 'product/#features', cards: 4 }),
    },
  },
  {
    slug: 'poster-series',
    tint: '#F59E0B',
    title: ['FESTIVAL', 'POSTERS'],
    mark: 'F',
    palette: ['#F59E0B', '#7C2D12', PAPER, '#1C1408', '#FDE68A'],
    files: {
      'poster-series-cover': (p) => scenePoster({ ...p, sub: 'CONCEPT POSTER SERIES' }),
      'poster-series-brand': (p) => sceneIdentity(p),
      'poster-series-social': (p) => sceneGrid({ ...p, bg: '#100C08' }),
      'poster-series-alt': (p) => scenePoster({ ...p, bg: '#100C08', ink: PAPER, sub: 'VARIATION STUDY' }),
    },
  },
  {
    slug: 'ecommerce-ui',
    tint: '#06B6D4',
    title: ['STOREFRONT', 'UI SYSTEM'],
    mark: 'S',
    palette: ['#06B6D4', '#0E4A57', PAPER, '#08181C', '#A5F3FC'],
    files: {
      'ecommerce-ui-cover': (p) => sceneStorefront(p),
      'ecommerce-ui-alt': (p) => sceneBrowser({ ...p, kicker: 'CHECKOUT / FLOW', url: 'shop/checkout', cards: 2 }),
      'ecommerce-ui-mobile': (p) => sceneMobile({ ...p, screens: ['feed', 'feed', 'detail'] }),
      'ecommerce-ui-wireframes': (p) => sceneWireframe(p),
    },
  },
  {
    slug: 'editorial-web',
    tint: '#84CC16',
    title: ['TERRA', 'AGRICULTURE'],
    mark: 'T',
    palette: ['#84CC16', '#365314', PAPER, '#0C1206', '#D9F99D'],
    files: {
      'editorial-web-cover': (p) =>
        sceneBrowser({ ...p, kicker: 'EDITORIAL / WEB DESIGN', url: 'terraagriculture/preview' }),
      'editorial-web-system': (p) => sceneSystem(p),
      'editorial-web-detail': (p) => sceneDetail(p),
      'editorial-web-alt': (p) => sceneGrid({ ...p, bg: '#0A0F08', tiles: 8 }),
    },
  },
]

async function writeWork() {
  let count = 0
  for (const project of work) {
    const base = {
      tint: project.tint,
      title: project.title,
      mark: project.mark,
      palette: project.palette,
      kicker: 'CASE STUDY',
      url: 'localhost/preview',
      sub: 'CONCEPT STUDY',
    }
    for (const [name, render] of Object.entries(project.files)) {
      await writeFile(resolve(IMG, 'work', `${name}.svg`), svg(WORK_W, WORK_H, render(base), '#0A0A0A'), 'utf8')
      count++
    }
  }
  return count
}

/* -------------------------------------------------------------------- run */


async function main() {
  await mkdir(resolve(IMG, 'gallery'), { recursive: true })
  await mkdir(resolve(IMG, 'projects'), { recursive: true })
  await mkdir(resolve(IMG, 'work'), { recursive: true })

  let count = 0
  for (const item of gallery) {
    await writeFile(
      resolve(IMG, 'gallery', `${item.name}.svg`),
      svg(item.w, item.h, item.body, item.bg),
      'utf8',
    )
    count++
  }
  for (const item of projects) {
    await writeFile(
      resolve(IMG, 'projects', `${item.name}.svg`),
      svg(item.w, item.h, item.body, item.bg),
      'utf8',
    )
    count++
  }
  await writeFile(resolve(IMG, 'profile.svg'), svg(profile.w, profile.h, profile.body, profile.bg), 'utf8')
  await writeFile(resolve(IMG, 'og-image.svg'), og, 'utf8')
  await writeFile(resolve(__dirname, '..', 'public', 'favicon.svg'), favicon, 'utf8')
  count += 2
  count += await writeWork()

  console.log(`✔ Generated ${count} artwork files in public/images`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})

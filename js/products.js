/* ============================================================
   BetterGrow — Product catalogue
   Hand-drawn SVG art per product (no external images needed)
   Prices in AED per kg
   ============================================================ */

const ART = {
  almond: (c1 = '#C98A4B', c2 = '#A96B33') => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-18 100 80)">
        <path d="M100 22 C128 42 132 92 100 122 C68 92 72 42 100 22 Z" fill="${c1}"/>
        <path d="M100 22 C128 42 132 92 100 122 C90 100 88 50 100 22 Z" fill="${c2}" opacity=".55"/>
        <path d="M100 38 C112 52 114 84 100 104" stroke="#8A5424" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
      </g>
      <g transform="translate(48 88) scale(.5) rotate(24)">
        <path d="M100 22 C128 42 132 92 100 122 C68 92 72 42 100 22 Z" fill="${c2}"/>
      </g>
      <g transform="translate(112 -8) scale(.42) rotate(40)">
        <path d="M100 22 C128 42 132 92 100 122 C68 92 72 42 100 22 Z" fill="${c2}" opacity=".85"/>
      </g>
    </svg>`,

  cashew: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M130 30 C160 44 162 92 132 112 C112 126 84 122 76 108 C70 96 80 90 90 94 C104 100 122 94 126 76 C130 58 118 46 106 44 C96 42 92 30 104 26 C112 24 122 26 130 30 Z" fill="#E8C892"/>
      <path d="M130 30 C160 44 162 92 132 112 C124 117 114 120 106 120 C124 108 138 88 136 64 C134 46 122 34 108 30 C114 25 124 27 130 30 Z" fill="#D4A968" opacity=".8"/>
      <g transform="translate(28 46) scale(.55) rotate(-24)">
        <path d="M130 30 C160 44 162 92 132 112 C112 126 84 122 76 108 C70 96 80 90 90 94 C104 100 122 94 126 76 C130 58 118 46 106 44 C96 42 92 30 104 26 C112 24 122 26 130 30 Z" fill="#D4A968"/>
      </g>
    </svg>`,

  pistachio: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-12 100 80)">
        <path d="M100 26 C126 40 132 84 106 112 C102 116 96 116 92 111 C70 84 74 40 100 26 Z" fill="#E7D6B8"/>
        <path d="M100 34 C80 48 78 82 94 104 C80 84 82 52 100 34 Z" fill="#C9B492"/>
        <ellipse cx="101" cy="80" rx="13" ry="26" fill="#8FBF5A" transform="rotate(8 101 80)"/>
        <ellipse cx="101" cy="80" rx="6" ry="20" fill="#6EA33E" transform="rotate(8 101 80)"/>
      </g>
      <g transform="translate(120 84) scale(.5) rotate(30)">
        <path d="M100 26 C126 40 132 84 106 112 C102 116 96 116 92 111 C70 84 74 40 100 26 Z" fill="#DBC8A6"/>
      </g>
    </svg>`,

  walnut: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="100" cy="78" r="46" fill="#B98A5A"/>
      <path d="M100 34 C100 60 100 96 100 122" stroke="#8F6236" stroke-width="4" fill="none"/>
      <path d="M78 44 C70 66 72 96 84 116 M122 44 C130 66 128 96 116 116" stroke="#8F6236" stroke-width="3.4" fill="none" opacity=".8"/>
      <path d="M64 66 C80 72 120 72 136 66 M62 92 C82 86 118 86 138 92" stroke="#8F6236" stroke-width="3" fill="none" opacity=".55"/>
      <circle cx="100" cy="78" r="46" fill="none" stroke="#7C5027" stroke-width="3" opacity=".6"/>
    </svg>`,

  hazelnut: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M100 40 C126 40 140 62 138 86 C136 110 120 124 100 124 C80 124 64 110 62 86 C60 62 74 40 100 40 Z" fill="#A96B33"/>
      <path d="M100 40 C122 40 136 58 136 76 C120 66 80 66 64 76 C64 58 78 40 100 40 Z" fill="#8A5424"/>
      <ellipse cx="100" cy="46" rx="10" ry="6" fill="#6E401B"/>
      <path d="M84 92 C90 104 110 104 118 94" stroke="#8A5424" stroke-width="3" fill="none" opacity=".5" stroke-linecap="round"/>
      <circle cx="52" cy="112" r="16" fill="#8A5424" opacity=".75"/>
      <circle cx="152" cy="106" r="12" fill="#8A5424" opacity=".55"/>
    </svg>`,

  macadamia: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="100" cy="80" r="46" fill="#7C5027"/>
      <circle cx="100" cy="80" r="33" fill="#F2E5C9"/>
      <path d="M84 70 C92 62 110 62 118 72" stroke="#DECBA0" stroke-width="5" fill="none" stroke-linecap="round"/>
      <circle cx="150" cy="118" r="14" fill="#F2E5C9" stroke="#7C5027" stroke-width="4"/>
      <circle cx="50" cy="116" r="11" fill="#F2E5C9" stroke="#7C5027" stroke-width="4"/>
    </svg>`,

  pecan: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-20 100 80)">
        <ellipse cx="100" cy="80" rx="30" ry="52" fill="#9E6B3A"/>
        <path d="M100 30 L100 130" stroke="#7C4E22" stroke-width="4"/>
        <path d="M84 38 C78 66 78 96 86 122 M116 38 C122 66 122 96 114 122" stroke="#7C4E22" stroke-width="3" fill="none" opacity=".7"/>
        <ellipse cx="100" cy="80" rx="30" ry="52" fill="none" stroke="#6E421B" stroke-width="3" opacity=".5"/>
      </g>
      <g transform="translate(118 92) scale(.42) rotate(28)">
        <ellipse cx="100" cy="80" rx="30" ry="52" fill="#8A5A2C"/>
      </g>
    </svg>`,

  pinenut: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${[[70, 60, -14, 1], [104, 46, 10, .92], [132, 70, 26, .85], [86, 96, -30, .9], [118, 102, 14, 1], [60, 116, 8, .8], [146, 116, -18, .75]]
        .map(([x, y, r, s]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><path d="M0 -16 C10 -8 10 10 0 18 C-10 10 -10 -8 0 -16 Z" fill="#EFE1BC"/><path d="M0 -16 C10 -8 10 10 0 18 C-3 8 -3 -8 0 -16 Z" fill="#D9C79B"/></g>`).join('')}
    </svg>`,

  peanut: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-24 100 80)">
        <path d="M100 26 C120 26 128 42 124 56 C121 66 121 72 126 82 C132 94 128 118 100 120 C72 118 68 94 74 82 C79 72 79 66 76 56 C72 42 80 26 100 26 Z" fill="#D9A566"/>
        <path d="M86 40 C82 60 82 92 88 108 M100 34 C97 60 97 96 100 114 M114 40 C118 60 118 92 112 108" stroke="#B27C3E" stroke-width="3" fill="none" opacity=".65"/>
      </g>
      <g transform="translate(124 88) scale(.44) rotate(30)">
        <path d="M100 26 C120 26 128 42 124 56 C121 66 121 72 126 82 C132 94 128 118 100 120 C72 118 68 94 74 82 C79 72 79 66 76 56 C72 42 80 26 100 26 Z" fill="#C8944F"/>
      </g>
    </svg>`,

  brazil: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-14 100 80)">
        <path d="M72 110 C60 84 74 46 108 34 C126 28 138 36 134 50 C131 60 122 64 116 72 C106 84 104 98 92 108 C84 115 76 116 72 110 Z" fill="#8A5A2C"/>
        <path d="M108 34 C126 28 138 36 134 50 C131 60 122 64 116 72 C120 56 118 42 108 34 Z" fill="#6E421B" opacity=".8"/>
        <path d="M80 100 C76 82 86 56 106 44" stroke="#B98A5A" stroke-width="3.4" fill="none" opacity=".6" stroke-linecap="round"/>
      </g>
      <g transform="translate(112 96) scale(.5) rotate(22)">
        <path d="M72 110 C60 84 74 46 108 34 C126 28 138 36 134 50 C131 60 122 64 116 72 C106 84 104 98 92 108 C84 115 76 116 72 110 Z" fill="#7C4E22"/>
      </g>
    </svg>`,

  dates: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-16 84 78)"><ellipse cx="84" cy="78" rx="24" ry="44" fill="#5B341C"/><ellipse cx="76" cy="66" rx="7" ry="20" fill="#7C4E2C" opacity=".8"/></g>
      <g transform="rotate(14 124 88)"><ellipse cx="124" cy="88" rx="22" ry="40" fill="#6E401F"/><ellipse cx="118" cy="76" rx="6" ry="17" fill="#8A5A32" opacity=".8"/></g>
      <path d="M96 26 C104 18 116 16 124 22" stroke="#2E8B57" stroke-width="5" fill="none" stroke-linecap="round"/>
    </svg>`,

  apricot: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="96" cy="86" r="44" fill="#F0A93E"/>
      <path d="M96 42 C88 58 88 114 96 130" stroke="#D88C1E" stroke-width="4" fill="none" opacity=".7"/>
      <circle cx="82" cy="72" r="12" fill="#F6C56E" opacity=".85"/>
      <circle cx="146" cy="112" r="22" fill="#E89A2B"/>
      <path d="M96 42 C100 30 112 24 122 26 C120 38 110 46 98 44 Z" fill="#2E8B57"/>
    </svg>`,

  raisin: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${[[74, 62, -16, 1, '#C89B3C'], [110, 52, 12, .9, '#B98A2E'], [138, 78, 30, .95, '#C89B3C'], [88, 96, -28, 1.05, '#B98A2E'], [122, 108, 10, .9, '#A87A24'], [58, 108, 20, .85, '#C89B3C']]
        .map(([x, y, r, s, f]) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})"><ellipse rx="16" ry="11" fill="${f}"/><path d="M-10 -3 C-4 -7 6 -7 11 -2 M-9 3 C-2 6 5 6 10 3" stroke="#8A6215" stroke-width="2" fill="none" opacity=".6"/></g>`).join('')}
    </svg>`,

  fig: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M100 34 C104 52 130 58 136 84 C142 112 122 130 100 130 C78 130 58 112 64 84 C70 58 96 52 100 34 Z" fill="#7B4A6B"/>
      <path d="M100 44 C103 58 122 64 127 84 C132 106 118 120 100 120" stroke="#5C3350" stroke-width="3" fill="none" opacity=".6"/>
      <circle cx="100" cy="92" r="20" fill="#C96E7E"/>
      <circle cx="100" cy="92" r="11" fill="#E8A0AC"/>
      <path d="M100 34 L100 22" stroke="#4E6B3A" stroke-width="5" stroke-linecap="round"/>
    </svg>`,

  prune: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-12 96 82)">
        <ellipse cx="96" cy="82" rx="40" ry="32" fill="#4A2B4E"/>
        <path d="M64 74 C76 62 116 62 128 74" stroke="#6B4270" stroke-width="4" fill="none" opacity=".7"/>
        <path d="M66 92 C80 100 112 100 126 92" stroke="#331936" stroke-width="4" fill="none" opacity=".7"/>
        <ellipse cx="80" cy="70" rx="9" ry="6" fill="#8A5E90" opacity=".8"/>
      </g>
      <ellipse cx="150" cy="114" rx="20" ry="16" fill="#3B2140" transform="rotate(16 150 114)"/>
    </svg>`,

  cranberry: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${[[76, 62, 22, '#B33A3F'], [116, 52, 17, '#C4494E'], [142, 84, 19, '#A92F34'], [92, 98, 20, '#C4494E'], [126, 114, 15, '#B33A3F'], [58, 104, 14, '#A92F34']]
        .map(([x, y, r, f]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/><ellipse cx="${x - r * .3}" cy="${y - r * .35}" rx="${r * .3}" ry="${r * .2}" fill="#E07F84" opacity=".8"/>`).join('')}
    </svg>`,

  mango: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${[[-26, 0], [0, 1], [26, 0]].map(([dx, mid]) => `
        <g transform="translate(${100 + dx} ${mid ? 74 : 84}) rotate(${dx * .6})">
          <path d="M-12 -44 C6 -44 12 -28 12 0 C12 28 6 44 -6 44 C-18 44 -22 28 -22 0 C-22 -28 -22 -44 -12 -44 Z" fill="${mid ? '#F2B33D' : '#E89A2B'}"/>
          <path d="M-12 -36 C-2 -36 2 -22 2 0 C2 22 -2 36 -8 36" stroke="#D88C1E" stroke-width="2.6" fill="none" opacity=".6"/>
        </g>`).join('')}
    </svg>`,

  coconut: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      ${[[70, 62, -20], [108, 50, 8], [136, 76, 30], [86, 96, -34], [120, 108, 12], [58, 112, 18]]
        .map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><path d="M-20 4 C-10 -8 12 -10 22 0 C14 8 -8 10 -20 4 Z" fill="#F7F1E1"/><path d="M-20 4 C-10 -8 12 -10 22 0" stroke="#C9B492" stroke-width="2.4" fill="none"/></g>`).join('')}
    </svg>`,

  berries: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="78" cy="70" r="24" fill="#4A3B72"/>
      <circle cx="70" cy="62" r="6" fill="#7A6BA8" opacity=".9"/>
      <circle cx="126" cy="60" r="18" fill="#B33A3F"/>
      <ellipse cx="120" cy="54" rx="5" ry="3.6" fill="#E07F84"/>
      <circle cx="108" cy="100" r="21" fill="#6B3A5B"/>
      <circle cx="101" cy="93" r="5.5" fill="#A06A90"/>
      <circle cx="146" cy="104" r="15" fill="#C89B3C"/>
      <circle cx="60" cy="110" r="13" fill="#B33A3F"/>
    </svg>`,

  mixednuts: () => `
    <svg viewBox="0 0 200 160" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="translate(58 56) scale(.5) rotate(-18)"><path d="M100 22 C128 42 132 92 100 122 C68 92 72 42 100 22 Z" fill="#C98A4B"/></g>
      <g transform="translate(96 34) scale(.5)"><circle cx="50" cy="50" r="40" fill="#B98A5A"/><path d="M50 12 L50 88 M28 22 C20 46 22 68 32 84 M72 22 C80 46 78 68 68 84" stroke="#8F6236" stroke-width="5" fill="none"/></g>
      <g transform="translate(126 78) scale(.46) rotate(20)"><path d="M60 10 C90 24 92 72 62 92 C42 106 14 102 6 88 C0 76 10 70 20 74 C34 80 52 74 56 56 C60 38 48 26 36 24 C26 22 22 10 34 6 C42 4 52 6 60 10 Z" fill="#E8C892"/></g>
      <g transform="translate(52 96) scale(.5) rotate(14)"><path d="M50 6 C76 20 82 64 56 92 C52 96 46 96 42 91 C20 64 24 20 50 6 Z" fill="#E7D6B8"/><ellipse cx="50" cy="56" rx="12" ry="24" fill="#8FBF5A"/></g>
      <g transform="translate(118 112) scale(.42) rotate(-10)"><path d="M50 6 C74 6 84 26 82 48 C80 72 66 86 50 86 C34 86 20 72 18 48 C16 26 26 6 50 6 Z" fill="#A96B33"/><ellipse cx="50" cy="12" rx="12" ry="7" fill="#6E401B"/></g>
    </svg>`,
};

const PRODUCTS = [
  // ------------------------------ NUTS ------------------------------
  { id: 'almond-usa', name: 'California Almonds', category: 'nuts', price: 38, unit: 'per kg', origin: 'USA', badge: 'Bestseller', rating: 4.9, desc: 'Plump, crunchy premium-grade almonds — perfect raw, roasted or for garnishing.', art: 'almond', tint: ['#F6E7D3', '#EDD3B2'] },
  { id: 'cashew-w320', name: 'Cashews W320', category: 'nuts', price: 42, unit: 'per kg', origin: 'Vietnam', badge: 'Bestseller', rating: 4.8, desc: 'Creamy whole white cashew kernels, wholesale grade W320 — the trader\'s favourite.', art: 'cashew', tint: ['#FBF3DF', '#F1E0B8'] },
  { id: 'pistachio-roasted', name: 'Roasted Pistachios', category: 'nuts', price: 55, unit: 'per kg', origin: 'Iran', badge: 'Premium', rating: 4.9, desc: 'Salted and slow-roasted in shell — vivid green kernels with rich flavour.', art: 'pistachio', tint: ['#EDF3DC', '#DCE8C0'] },
  { id: 'walnut-kernels', name: 'Walnut Kernels', category: 'nuts', price: 48, unit: 'per kg', origin: 'Chile', badge: null, rating: 4.7, desc: 'Light halves and pieces, cold-stored for freshness — a brain-food classic.', art: 'walnut', tint: ['#F4E9DB', '#E7D4BC'] },
  { id: 'hazelnut', name: 'Turkish Hazelnuts', category: 'nuts', price: 52, unit: 'per kg', origin: 'Turkey', badge: null, rating: 4.7, desc: 'Sweet, aromatic hazelnuts from the Black Sea coast — ideal for confectionery.', art: 'hazelnut', tint: ['#F3E5D4', '#E6CFB2'] },
  { id: 'macadamia', name: 'Macadamia Nuts', category: 'nuts', price: 95, unit: 'per kg', origin: 'Kenya', badge: 'Premium', rating: 4.8, desc: 'Buttery, delicate macadamias — the most indulgent nut in our range.', art: 'macadamia', tint: ['#F7EFDD', '#EADCBD'] },
  { id: 'pecan', name: 'Pecan Halves', category: 'nuts', price: 68, unit: 'per kg', origin: 'USA', badge: null, rating: 4.6, desc: 'Mammoth pecan halves with a sweet, toasty bite — bakery essential.', art: 'pecan', tint: ['#F4E6D2', '#E8D0AE'] },
  { id: 'pine-nuts', name: 'Pine Nuts', category: 'nuts', price: 180, unit: 'per kg', origin: 'Pakistan', badge: 'Premium', rating: 4.9, desc: 'Hand-shelled chilgoza pine nuts — rare, resinous and luxurious.', art: 'pinenut', tint: ['#F6EEDA', '#EBDEBB'] },
  { id: 'peanut-roasted', name: 'Roasted Peanuts', category: 'nuts', price: 14, unit: 'per kg', origin: 'India', badge: 'Value', rating: 4.5, desc: 'Crunchy salted peanuts, roasted daily — everyday snacking at trade prices.', art: 'peanut', tint: ['#F7ECD8', '#EDD9B4'] },
  { id: 'brazil-nut', name: 'Brazil Nuts', category: 'nuts', price: 60, unit: 'per kg', origin: 'Bolivia', badge: null, rating: 4.6, desc: 'Large selenium-rich kernels from the Amazon basin — earthy and satisfying.', art: 'brazil', tint: ['#F2E4D0', '#E4CDA9'] },
  { id: 'mixed-nuts', name: 'Royal Mixed Nuts', category: 'nuts', price: 58, unit: 'per kg', origin: 'Blend', badge: 'Bestseller', rating: 4.8, desc: 'Almonds, cashews, pistachios, hazelnuts and walnuts in one royal blend.', art: 'mixednuts', tint: ['#F6EBD6', '#EBD6AE'] },
  // -------------------------- DRIED FRUITS --------------------------
  { id: 'medjool-dates', name: 'Medjool Dates', category: 'fruits', price: 45, unit: 'per kg', origin: 'Jordan', badge: 'Bestseller', rating: 4.9, desc: 'The king of dates — soft, caramel-rich jumbo Medjool, hand-packed.', art: 'dates', tint: ['#F1E2CE', '#E3CBA6'] },
  { id: 'khudri-dates', name: 'Khudri Dates', category: 'fruits', price: 22, unit: 'per kg', origin: 'Saudi Arabia', badge: 'Value', rating: 4.6, desc: 'Everyday Saudi classic — chewy, moderately sweet, great with coffee.', art: 'dates', tint: ['#F3E7D2', '#E6D2AC'] },
  { id: 'dried-apricots', name: 'Dried Apricots', category: 'fruits', price: 32, unit: 'per kg', origin: 'Turkey', badge: null, rating: 4.7, desc: 'Sun-dried Malatya apricots — plump, tangy-sweet and sulphur-light.', art: 'apricot', tint: ['#FCEEDA', '#F5DDB4'] },
  { id: 'golden-raisins', name: 'Sun-Dried Raisins', category: 'fruits', price: 18, unit: 'per kg', origin: 'Iran', badge: 'Value', rating: 4.5, desc: 'Sweet seedless sun-dried raisins — plump, juicy and ready for the pantry.', art: 'raisin', tint: ['#FAF0D6', '#F0E0AE'] },
  { id: 'dried-figs', name: 'Dried Figs', category: 'fruits', price: 40, unit: 'per kg', origin: 'Turkey', badge: 'Premium', rating: 4.8, desc: 'Aegean jumbo figs — honeyed flesh packed with crunchy seeds.', art: 'fig', tint: ['#F3E4E4', '#E7CBCE'] },
  { id: 'prunes', name: 'Pitted Prunes', category: 'fruits', price: 28, unit: 'per kg', origin: 'Chile', badge: null, rating: 4.6, desc: 'Soft, glossy pitted prunes — deep plum sweetness, fibre-rich.', art: 'prune', tint: ['#EEE3EF', '#DEC9E0'] },
  { id: 'dried-cranberries', name: 'Dried Cranberries', category: 'fruits', price: 30, unit: 'per kg', origin: 'USA', badge: null, rating: 4.7, desc: 'Ruby-red sweetened cranberries — a tart pop for salads and baking.', art: 'cranberry', tint: ['#F9E4E0', '#F0CBC5'] },
  { id: 'dried-mango', name: 'Dried Mango Slices', category: 'fruits', price: 36, unit: 'per kg', origin: 'Philippines', badge: 'New', rating: 4.8, desc: 'Chewy tropical mango strips — sunshine in every naturally sweet bite.', art: 'mango', tint: ['#FCEFD3', '#F6DFA8'] },
  { id: 'coconut-chips', name: 'Toasted Coconut Chips', category: 'fruits', price: 26, unit: 'per kg', origin: 'Sri Lanka', badge: 'New', rating: 4.6, desc: 'Crisp toasted coconut slivers — lightly caramelised island crunch.', art: 'coconut', tint: ['#F8F2E2', '#EDE3C6'] },
  { id: 'berry-mix', name: 'Luxury Berry Mix', category: 'fruits', price: 52, unit: 'per kg', origin: 'Blend', badge: 'Premium', rating: 4.8, desc: 'Blueberries, cranberries, cherries and golden berries — an antioxidant treasure.', art: 'berries', tint: ['#F0E6F0', '#E1CFE3'] },
];

function productArt(p) { return ART[p.art] ? ART[p.art]() : ''; }

/* Real product photography (licensed via Adobe Stock); the SVG art above
   stays underneath as an automatic fallback if a photo fails to load. */
function productImg(p) { return `images/products/${p.id}.jpg`; }

const AED = (n) => `AED ${n.toFixed(n % 1 ? 2 : 0)}`;

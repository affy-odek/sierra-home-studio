/* =====================================================================
   SIERRA HOME STUDIO – curtain builder
   Runs fully in the visitor's browser: free, no AI service, no limits.
   Uses CONFIG (colours, locations, WhatsApp, Web3Forms) from app.js.
   ---------------------------------------------------------------------
   BUILDER SETTINGS: change only the words inside quotes and the numbers.
   ===================================================================== */
const BUILDER = {
  // false = customers see "Exact quotation after free measurement".
  // true  = customers see an estimated price range from the prices below.
  // !! The prices below are SAMPLE NUMBERS. Put in your real prices
  //    before you change this to true.
  showPrices: false,

  rooms: ['Living room', 'Master bedroom', 'Bedroom', 'Dining', 'Kitchen', 'Other'],

  // Window or sliding door, with the starting size shown to the customer
  openings: [
    { id: 'window', name: 'Window',       defaultW: 180, defaultH: 150 },
    { id: 'door',   name: 'Sliding door', defaultW: 240, defaultH: 230 }
  ],

  // Price per metre of width (SAMPLE NUMBERS)
  styles: [
    { id: 'eyelet',    name: 'Eyelet',          ratePerMetre: 110, img: 'images/style-eyelet.jpg',
      hint: 'Metal rings slide along a pole. Soft, deep folds with a clean, modern look. Easy to open and close.' },
    { id: 'singapore', name: 'Singapore Pleat', ratePerMetre: 130, img: 'images/style-singapore.jpg',
      hint: 'Double pinch pleat: two folds stitched together at the top. Neat and tailored, and easy to take down for washing.' },
    { id: 'french',    name: 'French Pleat',    ratePerMetre: 150, img: 'images/style-french.jpg',
      hint: 'Triple pinch pleat: three folds fanned at the top. Full, formal and elegant. Uses the most fabric.' },
    { id: 'sfold',     name: 'S-Fold',          ratePerMetre: 160, img: 'images/style-sfold.jpg',
      hint: 'Even, continuous S-shaped waves on a special track. Very modern and stacks neatly when open.' }
  ],

  // Single or dual layer. multiplier = price multiplier on the style's rate.
  layerTypes: [
    { id: 'single', name: 'Single layer', options: [
      { id: 'standard', name: 'Standard',   multiplier: 1.0, hint: 'Normal curtain fabric. Gives privacy and softens the light.' },
      { id: 'blackout', name: 'Blackout',   multiplier: 1.2, hint: 'Blocks most light and heat. Best for bedrooms.' },
      { id: 'sheer',    name: 'Sheer only', multiplier: 0.7, hint: 'Light, see-through fabric. Daylight with some privacy.' }
    ] },
    { id: 'dual', name: 'Dual layer', options: [
      { id: 'standard-sheer', name: 'Standard + Sheer', multiplier: 1.7, hint: 'Sheer for the day, standard curtain in front for the night.' },
      { id: 'blackout-sheer', name: 'Blackout + Sheer', multiplier: 1.9, hint: 'Sheer for the day, blackout in front for full darkness at night.' }
    ] }
  ],

  // Room colours for the preview only (not part of the price)
  walls: [
    { name: 'White',      hex: '#f7f6f2' },
    { name: 'Off-white',  hex: '#efe8da' },
    { name: 'Light grey', hex: '#d8d9d6' },
    { name: 'Warm beige', hex: '#e3d4bb' },
    { name: 'Soft sage',  hex: '#d2dbc9' },
    { name: 'Pale blue',  hex: '#d5e0e7' }
  ],
  floors: [
    { name: 'White',     hex: '#eeece7', kind: 'tile' },
    { name: 'Off-white', hex: '#e3dac8', kind: 'tile' },
    { name: 'Wooden',    hex: '#cfae86', kind: 'wood' }
  ],

  // Full-height curtains: rail about 1 ft below the ceiling, hem about 1 inch above the floor
  ceilingCm: 290,          // typical ceiling height used for the preview
  railBelowCeilingCm: 30,  // 1 ft
  hemAboveFloorCm: 2.5,    // 1 inch
  windowTopCm: 210,        // usual height of the top of a window

  trackPerMetre: 35,          // curtain track or pole, per metre of width
  tallDropCm: 260,            // curtains taller than this cost more…
  tallDropMultiplier: 1.25,   // …by this much

  // The estimate is shown as a range: low = price × rangeLow, high = price × rangeHigh
  rangeLow: 0.9,
  rangeHigh: 1.15
};
/* ===================== END OF BUILDER SETTINGS ===================== */


(function () {
  const root = document.getElementById('builder');
  if (!root) return;

  const firstOpening = BUILDER.openings[0];
  const state = {
    room: BUILDER.rooms[0], opening: firstOpening.id, style: 'singapore',
    layerType: 'dual', layer: 'blackout-sheer',
    colour: (CONFIG.colours[2] || CONFIG.colours[0]).name,
    wall: 'Off-white', floor: 'Wooden', unit: 'cm',
    w: firstOpening.defaultW, h: firstOpening.defaultH, qty: 1, open: 35
  };
  const list = [];
  const el = (id) => document.getElementById(id);
  const openingOf = (id) => BUILDER.openings.find(o => o.id === id);
  const styleOf = (id) => BUILDER.styles.find(s => s.id === id);
  const layerTypeOf = (id) => BUILDER.layerTypes.find(t => t.id === id);
  const layerOf = (typeId, id) => layerTypeOf(typeId).options.find(o => o.id === id);
  const colourOf = (name) => {
    const preset = CONFIG.colours.find(c => c.name === name);
    if (preset) return preset;
    const hex = /#[0-9a-f]{6}/i.exec(name || ''); // custom colours carry their hex code
    return hex ? { name, hex: hex[0] } : CONFIG.colours[0];
  };
  const wallOf = (name) => BUILDER.walls.find(c => c.name === name) || BUILDER.walls[0];
  const floorOf = (name) => BUILDER.floors.find(c => c.name === name) || BUILDER.floors[0];
  const rm = (n) => 'RM' + Math.round(n).toLocaleString('en-MY');

  /* ---------- Options ---------- */
  function radios(container, name, items, current) {
    el(container).innerHTML = items.map(it => {
      const id = typeof it === 'string' ? it : it.id;
      const label = typeof it === 'string' ? it : it.name;
      return `<label class="opt"><input type="radio" name="${name}" value="${esc(id)}"${id === current ? ' checked' : ''}><span>${esc(label)}</span></label>`;
    }).join('');
  }
  function renderLayerOptions() {
    const t = layerTypeOf(state.layerType);
    if (!t.options.some(o => o.id === state.layer)) state.layer = t.options[0].id;
    el('b-layer-label').textContent = t.id === 'dual' ? 'Which combination?' : 'Which fabric?';
    el('b-layer').className = 'opts ' + (t.options.length === 3 ? 'cols-3' : 'cols-2');
    radios('b-layer', 'bLayer', t.options, state.layer);
  }
  radios('b-room', 'bRoom', BUILDER.rooms, state.room);
  radios('b-opening', 'bOpening', BUILDER.openings, state.opening);
  radios('b-style', 'bStyle', BUILDER.styles, state.style);
  radios('b-layer-type', 'bLayerType', BUILDER.layerTypes, state.layerType);
  renderLayerOptions();
  function swatches(container, name, items, current) {
    el(container).innerHTML = items.map(c => {
      const chk = isDarkColour(c.hex) ? '#ffffff' : '#222222';
      return `<label class="opt swatch"><input type="radio" name="${name}" value="${esc(c.name)}"${c.name === current ? ' checked' : ''}>` +
             `<span><i style="--c:${esc(c.hex)};--chk:${chk}"></i>${esc(c.name)}</span></label>`;
    }).join('');
  }
  swatches('b-colour', 'bColour', CONFIG.colours, state.colour);

  /* ---------- Custom colour: last tile opens a 64-colour palette ---------- */
  el('b-colour').insertAdjacentHTML('beforeend',
    '<label class="opt swatch swatch-custom"><input type="radio" name="bColour" value="" id="b-custom">' +
    '<span><i id="b-custom-dot"></i>Custom</span></label>');
  document.body.insertAdjacentHTML('beforeend', `
    <dialog class="palette" id="b-palette" aria-labelledby="b-palette-title">
      <div class="palette-head">
        <h3 id="b-palette-title">Choose a custom colour</h3>
        <button type="button" class="palette-close" data-close aria-label="Close">×</button>
      </div>
      <p class="help">Tap a colour. We'll match it to the closest fabric at your site visit.</p>
      <div class="palette-grid">${(CONFIG.customPalette || []).map(row => row.shades.map((hex, i) =>
        `<button type="button" data-hex="${esc(hex)}" data-label="${esc(row.family)} ${i + 1}" style="--c:${esc(hex)}" aria-label="${esc(row.family)} ${i + 1}" title="${esc(row.family)} ${i + 1}"></button>`
      ).join('')).join('')}</div>    </dialog>`);
  const customRadio = el('b-custom'), customDot = el('b-custom-dot'), palette = el('b-palette');
  function openPalette() {
    palette.querySelectorAll('[data-hex]').forEach(b => b.classList.toggle('is-picked', b.dataset.hex === colourOf(state.colour).hex && customRadio.checked));
    if (palette.showModal) palette.showModal(); else palette.setAttribute('open', '');
  }
  function closePalette() { if (palette.close) palette.close(); else palette.removeAttribute('open'); }
  el('b-colour').addEventListener('click', (e) => {
    if (!e.target.closest('.swatch-custom')) return;
    e.preventDefault(); // only select "Custom" once a colour is picked
    openPalette();
  });
  palette.addEventListener('click', (e) => {
    if (e.target === palette || e.target.closest('[data-close]')) return closePalette();
    const b = e.target.closest('[data-hex]');
    if (!b) return;
    const value = `Custom: ${b.dataset.label} (${b.dataset.hex})`;
    customRadio.value = value;
    customRadio.checked = true;
    customDot.style.setProperty('--c', b.dataset.hex);
    customDot.style.setProperty('--chk', isDarkColour(b.dataset.hex) ? '#ffffff' : '#222222');
    customDot.classList.add('is-set');
    state.colour = value;
    closePalette();
    update();
  });

  swatches('b-wall', 'bWall', BUILDER.walls, state.wall);
  swatches('b-floor', 'bFloor', BUILDER.floors, state.floor);
  BUILDER.styles.forEach(st => { new Image().src = st.img; }); // preload style photos
  el('b-loc').innerHTML = '<option value="">Choose your area</option>' +
    CONFIG.locations.map(l => `<option>${esc(l)}</option>`).join('');

  /* ---------- Units (state is always kept in cm) ---------- */
  const CM_PER_FT = 30.48;
  const LIMITS = { w: [40, 800], h: [40, 400] };
  const ft1 = (cm) => (cm / CM_PER_FT).toFixed(1);
  const shown = (cm) => state.unit === 'ft' ? ft1(cm) : String(cm);
  const toCm = (v) => Math.round(state.unit === 'ft' ? v * CM_PER_FT : v);
  function sizeText(d) {
    return d.unit === 'ft' ? `${ft1(d.w)} × ${ft1(d.h)} ft (${d.w} × ${d.h} cm)` : `${d.w} × ${d.h} cm`;
  }
  function showSize() {
    const ft = state.unit === 'ft';
    [['b-w', 'w'], ['b-h', 'h']].forEach(([id, k]) => {
      const inp = el(id), [lo, hi] = LIMITS[k];
      inp.min = ft ? ft1(lo) : lo; inp.max = ft ? ft1(hi) : hi; inp.step = ft ? '0.1' : '1';
      inp.value = shown(state[k]);
    });
    root.querySelectorAll('.b-unit-txt').forEach(n => { n.textContent = state.unit; });
  }
  showSize();

  /* ---------- Pricing ---------- */
  function priceOf(d) {
    const m = d.w / 100;
    let p = m * styleOf(d.style).ratePerMetre * layerOf(d.layerType, d.layer).multiplier;
    if (d.h > BUILDER.tallDropCm) p *= BUILDER.tallDropMultiplier;
    p += m * BUILDER.trackPerMetre;
    return p * d.qty;
  }
  const range = (p) => [Math.round(p * BUILDER.rangeLow / 10) * 10, Math.round(p * BUILDER.rangeHigh / 10) * 10];
  const rangeText = (p) => { const [a, b] = range(p); return `${rm(a)} – ${rm(b)}`; };

  function layerText(d) {
    return `${layerTypeOf(d.layerType).name}: ${layerOf(d.layerType, d.layer).name}`;
  }
  function describe(d) {
    const parts = [d.room, openingOf(d.opening).name, styleOf(d.style).name, layerText(d), d.colour, sizeText(d)];
    if (d.qty > 1) parts.push(`× ${d.qty}`);
    return parts.join(' · ');
  }

  /* ---------- Colour helpers ---------- */
  function rgb(hex) { const n = parseInt(hex.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
  function toHex(a) { return '#' + a.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join(''); }
  const darken = (hex, t) => toHex(rgb(hex).map(c => c * (1 - t)));
  const lighten = (hex, t) => toHex(rgb(hex).map(c => c + (255 - c) * t));

  /* ---------- Realistic preview ---------- */
  let gid = 0;
  const uid = (p) => p + (++gid);

  // One curtain panel: folds, heading for the style, hem, shading
  function panel(x, w, top, bottom, hex, kind, style, side) {
    if (w < 2) return '';
    const sheer = kind === 'sheer';
    const blackout = kind === 'blackout';
    const fw = sheer ? 9 : ({ eyelet: 19, singapore: 15, french: 17, sfold: 14 })[style];
    const n = Math.max(2, Math.round(w / fw));
    const step = w / n;
    const base = blackout ? darken(hex, 0.04) : hex;
    const sh = darken(base, sheer ? 0.1 : (blackout ? 0.34 : 0.28));
    const mid = darken(base, 0.08);
    const hi = lighten(base, sheer ? 0.25 : 0.14);
    const g = uid('fold'), v = uid('vs'), clip = uid('clip');

    // Top edge (S-fold and eyelet ripple a little), hem waves
    const amp = style === 'sfold' && !sheer ? 2.4 : sheer ? 1 : 1.6;
    let topEdge = `M ${x} ${top}`;
    if ((style === 'sfold' || style === 'eyelet') && !sheer) {
      for (let i = 0; i < n; i++) {
        const x0 = x + i * step;
        topEdge += ` Q ${x0 + step / 2} ${top + (style === 'sfold' ? (i % 2 ? 3.5 : -1.5) : 2.5)} ${x0 + step} ${top}`;
      }
    } else topEdge += ` H ${x + w}`;
    let hem = '';
    for (let i = n - 1; i >= 0; i--) {
      const x0 = x + i * step;
      hem += ` Q ${x0 + step / 2} ${bottom + (i % 2 ? amp : -amp * 0.6)} ${x0} ${bottom}`;
    }
    const d = `${topEdge} V ${bottom}${hem} Z`;

    let out = `<defs>
      <linearGradient id="${g}" gradientUnits="userSpaceOnUse" x1="${x}" x2="${x + step}" y1="0" y2="0" spreadMethod="repeat">
        <stop offset="0" stop-color="${sh}"/><stop offset=".22" stop-color="${mid}"/><stop offset=".5" stop-color="${hi}"/>
        <stop offset=".78" stop-color="${mid}"/><stop offset="1" stop-color="${sh}"/>
      </linearGradient>
      <linearGradient id="${v}" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#000" stop-opacity=".18"/><stop offset=".12" stop-color="#000" stop-opacity="0"/>
        <stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".14"/>
      </linearGradient>
      <clipPath id="${clip}"><path d="${d}"/></clipPath>
    </defs>`;

    if (!sheer) out += `<path d="${d}" fill="#000" opacity=".16" filter="url(#b-soft)" transform="translate(${side === 'l' ? 3 : -3} 4)"/>`;
    out += `<g opacity="${sheer ? 0.5 : (kind === 'standard' ? 0.97 : 1)}">
      <path d="${d}" fill="url(#${g})"/>
      <g clip-path="url(#${clip})">
        <rect x="${x}" y="${top - 6}" width="${w}" height="${bottom - top + 12}" fill="url(#${sheer ? 'b-weave-sheer' : 'b-weave'})"/>
        <rect x="${x}" y="${top - 6}" width="${w}" height="${bottom - top + 12}" fill="url(#${v})"/>
        ${blackout ? `<rect x="${side === 'l' ? x + w - 2.5 : x}" y="${top}" width="2.5" height="${bottom - top}" fill="#f4f1ea" opacity=".75"/>` : ''}
      </g>
    </g>`;

    // Headings
    let head = '';
    const hd = darken(base, 0.42);
    if (sheer) {
      head = `<rect x="${x}" y="${top}" width="${w}" height="5" fill="${lighten(base, .3)}" opacity=".7"/>`;
    } else if (style === 'eyelet') {
      for (let i = 0; i < n; i++) {
        const cx = x + i * step + step / 2;
        head += `<ellipse cx="${cx}" cy="${top + 1}" rx="4.2" ry="3.2" fill="none" stroke="#b9bcbf" stroke-width="2.2"/>
                 <ellipse cx="${cx}" cy="${top + 1}" rx="4.2" ry="3.2" fill="none" stroke="#6e7276" stroke-width=".6"/>`;
      }
    } else if (style === 'singapore') {
      head = `<rect x="${x}" y="${top}" width="${w}" height="13" fill="${lighten(base, .06)}" opacity=".55"/>`;
      for (let i = 0; i < n; i++) {
        const cx = x + i * step + step / 2;
        head += `<path d="M ${cx - 2.6} ${top} V ${top + 13} M ${cx + 2.6} ${top} V ${top + 13}" stroke="${hd}" stroke-width="2.2" stroke-linecap="round"/>
                 <path d="M ${cx - 4} ${top + 13.5} H ${cx + 4}" stroke="${hd}" stroke-width="1.1"/>`;
      }
    } else if (style === 'french') {
      head = `<rect x="${x}" y="${top}" width="${w}" height="15" fill="${lighten(base, .06)}" opacity=".55"/>`;
      for (let i = 0; i < n; i++) {
        const cx = x + i * step + step / 2;
        head += `<path d="M ${cx - 3.4} ${top} L ${cx - 2.2} ${top + 15} M ${cx} ${top} V ${top + 15} M ${cx + 3.4} ${top} L ${cx + 2.2} ${top + 15}" stroke="${hd}" stroke-width="1.9" stroke-linecap="round"/>
                 <path d="M ${cx - 3.6} ${top + 15.5} H ${cx + 3.6}" stroke="${hd}" stroke-width="1.2"/>
                 <path d="M ${cx - 1.6} ${top + 16} L ${cx - 4.5} ${top + 30} M ${cx + 1.6} ${top + 16} L ${cx + 4.5} ${top + 30}" stroke="${sh}" stroke-width="1.4" opacity=".55"/>`;
      }
    } else if (style === 'sfold') {
      for (let i = 0; i <= n; i += 2) {
        const cx = x + i * step;
        head += `<rect x="${cx - 1.6}" y="${top - 4}" width="3.2" height="5" rx="1" fill="#9a9ea2"/>`;
      }
    }
    return out + head;
  }

  function draw() {
    gid = 0;
    const W = 400, H = 320, FLOOR = 282;
    const hex = colourOf(state.colour).hex;
    const isDoor = state.opening === 'door';
    const style = state.style;
    const layer = state.layer;
    const closed = state.open / 100;
    const wall = wallOf(state.wall).hex;
    const floor = floorOf(state.floor);

    // Real heights in cm, then one scale for the whole room
    const topCm = isDoor ? state.h : Math.max(BUILDER.windowTopCm, state.h + 30);
    const ceilCm = Math.max(BUILDER.ceilingCm, topCm + BUILDER.railBelowCeilingCm + 8);
    const overCm = 20; // rail runs past the opening on each side
    const sc = Math.min((FLOOR - 10) / ceilCm, (W - 40) / (state.w + overCm * 2));
    const ceilY = FLOOR - ceilCm * sc;
    const ow = state.w * sc, oh = state.h * sc;
    const ox = (W - ow) / 2;
    const oy = FLOOR - topCm * sc;
    const ob = oy + oh;

    // Full height: rail 1 ft below the ceiling, hem 1 inch above the floor
    const railY = ceilY + BUILDER.railBelowCeilingCm * sc;
    const over = Math.max(8, overCm * sc);
    const railL = ox - over, railR = ox + ow + over;
    const top = railY + (style === 'eyelet' ? 0 : 3);
    const bottom = FLOOR - Math.max(1.5, BUILDER.hemAboveFloorCm * sc);
    const half = (railR - railL) / 2;
    const minPanel = Math.max(14, half * 0.2);
    const panelW = minPanel + (half - minPanel) * closed;

    // How much daylight reaches the room
    const front = { standard: 'standard', blackout: 'blackout', sheer: 'sheer', 'standard-sheer': 'standard', 'blackout-sheer': 'blackout' }[layer];
    const hasSheerBehind = layer.endsWith('-sheer');
    const blockFront = front === 'blackout' ? 1 : front === 'standard' ? 0.8 : 0.35;
    let light = 1 - closed * blockFront;
    if (hasSheerBehind) light *= 0.8;
    light = Math.max(0.08, light);

    const wood = floor.kind === 'wood';
    let s = `<defs>
      <linearGradient id="b-g-wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${lighten(wall, .35)}"/><stop offset="1" stop-color="${darken(wall, .04)}"/></linearGradient>
      <linearGradient id="b-ceil" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${darken(wall, .06)}"/><stop offset="1" stop-color="${lighten(wall, .5)}"/></linearGradient>
      <radialGradient id="b-glow" cx="${(ox + ow / 2) / W}" cy="${(oy + oh / 2) / H}" r=".55">
        <stop offset="0" stop-color="#fff6df" stop-opacity="${0.55 * light}"/><stop offset="1" stop-color="#fff6df" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="b-g-floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${darken(floor.hex, wood ? .1 : .07)}"/><stop offset="1" stop-color="${lighten(floor.hex, wood ? .08 : .25)}"/></linearGradient>
      <linearGradient id="b-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky-a)"/><stop offset="1" stop-color="var(--sky-b)"/></linearGradient>
      <radialGradient id="b-spill" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff3d6" stop-opacity="${0.5 * light}"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>
      <pattern id="b-weave" width="3" height="4" patternUnits="userSpaceOnUse"><rect width="1" height="4" fill="#fff" opacity=".05"/><rect y="2" width="3" height=".6" fill="#000" opacity=".035"/></pattern>
      <pattern id="b-weave-sheer" width="2" height="2" patternUnits="userSpaceOnUse"><rect width=".6" height="2" fill="#fff" opacity=".25"/></pattern>
      <filter id="b-soft" x="-20%" y="-10%" width="140%" height="130%"><feGaussianBlur stdDeviation="3.5"/></filter>
      <filter id="b-blur1"><feGaussianBlur stdDeviation="1.2"/></filter>
    </defs>`;

    // Ceiling, wall, cornice
    s += `<rect width="${W}" height="${ceilY}" fill="url(#b-ceil)"/>
      <rect y="${ceilY}" width="${W}" height="${FLOOR - ceilY}" fill="url(#b-g-wall)"/>
      <rect y="${ceilY}" width="${W}" height="${FLOOR - ceilY}" fill="url(#b-glow)"/>
      <rect y="${ceilY}" width="${W}" height="3" fill="${lighten(wall, .6)}"/>
      <rect y="${ceilY + 3}" width="${W}" height="1" fill="${darken(wall, .14)}" opacity=".7"/>`;

    // Floor: wooden boards or tiles
    s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="url(#b-g-floor)"/>`;
    const lineCol = darken(floor.hex, wood ? .35 : .25);
    for (let i = -8; i <= 8; i++) {
      s += `<path d="M ${W / 2 + i * (wood ? 18 : 34)} ${FLOOR} L ${W / 2 + i * (wood ? 52 : 98)} ${H}" stroke="${lineCol}" stroke-opacity="${wood ? .22 : .28}" stroke-width="${wood ? .8 : .7}"/>`;
    }
    if (wood) {
      for (let i = 0; i < 26; i++) {
        const y = FLOOR + ((i * 7) % (H - FLOOR - 3)) + 2, x = (i * 53) % W;
        s += `<path d="M ${x} ${y} h ${10 + (i % 3) * 6}" stroke="${lineCol}" stroke-opacity=".12" stroke-width=".6"/>`;
      }
    } else {
      [0.16, 0.42, 0.8].forEach(f => { s += `<path d="M 0 ${FLOOR + (H - FLOOR) * f} H ${W}" stroke="${lineCol}" stroke-opacity=".28" stroke-width=".7"/>`; });
      s += `<rect y="${FLOOR}" width="${W}" height="${H - FLOOR}" fill="#fff" opacity=".12"/>`;
    }
    s += `<rect y="${FLOOR - 6}" width="${W}" height="7" fill="${lighten(wall, .7)}"/>
      <rect y="${FLOOR}" width="${W}" height="1" fill="#000" opacity=".1"/>
      <ellipse cx="${W / 2}" cy="${FLOOR + 2}" rx="${ow * 0.75}" ry="${(H - FLOOR) * 1.1}" fill="url(#b-spill)"/>`;

    // Opening (outside view, frame, glass)
    s += `<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" fill="url(#b-sky)"/>
      <circle cx="${ox + ow * 0.72}" cy="${oy + oh * 0.28}" r="${Math.min(ow, oh) * 0.12}" fill="#fff8e0" opacity=".8" filter="url(#b-blur1)"/>
      <path d="M ${ox} ${oy + oh * 0.74} Q ${ox + ow * 0.3} ${oy + oh * 0.6} ${ox + ow * 0.55} ${oy + oh * 0.7} T ${ox + ow} ${oy + oh * 0.64} V ${ob} H ${ox} Z" fill="var(--hill)" opacity=".7"/>
      <path d="M ${ox} ${oy + oh * 0.84} Q ${ox + ow * 0.4} ${oy + oh * 0.74} ${ox + ow * 0.7} ${oy + oh * 0.82} T ${ox + ow} ${oy + oh * 0.8} V ${ob} H ${ox} Z" fill="var(--hill)"/>
      <path d="M ${ox + ow * 0.08} ${oy} L ${ox + ow * 0.32} ${oy} L ${ox + ow * 0.12} ${ob} L ${ox} ${ob} Z" fill="#fff" opacity=".12"/>`;
    if (isDoor) {
      s += `<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" fill="none" stroke="var(--frame)" stroke-width="5"/>
        <path d="M ${ox + ow / 2} ${oy} V ${ob}" stroke="var(--frame)" stroke-width="5"/>
        <rect x="${ox + ow / 2 - 9}" y="${oy + oh * 0.48}" width="3" height="${Math.max(10, oh * 0.08)}" rx="1.5" fill="#8c9094"/>
        <rect x="${ox - 4}" y="${ob - 3}" width="${ow + 8}" height="4" fill="#8c9094"/>`;
    } else {
      s += `<rect x="${ox}" y="${oy}" width="${ow}" height="${oh}" fill="none" stroke="var(--frame)" stroke-width="6"/>
        <path d="M ${ox + ow / 2} ${oy} V ${ob}" stroke="var(--frame)" stroke-width="4"/>
        <rect x="${ox - 9}" y="${ob}" width="${ow + 18}" height="7" rx="2" fill="var(--frame)"/>
        <rect x="${ox - 9}" y="${ob + 7}" width="${ow + 18}" height="3" fill="#000" opacity=".08"/>`;
    }

    // Pole (eyelet) or track (others)
    if (style === 'eyelet') {
      s += `<rect x="${railL - 4}" y="${railY - 3}" width="${railR - railL + 8}" height="6" rx="3" fill="var(--rail)"/>
        <rect x="${railL - 4}" y="${railY - 2.4}" width="${railR - railL + 8}" height="1.6" rx=".8" fill="#fff" opacity=".25"/>
        <circle cx="${railL - 8}" cy="${railY}" r="6" fill="var(--rail)"/><circle cx="${railR + 8}" cy="${railY}" r="6" fill="var(--rail)"/>
        <circle cx="${railL - 9.5}" cy="${railY - 1.5}" r="2" fill="#fff" opacity=".25"/><circle cx="${railR + 6.5}" cy="${railY - 1.5}" r="2" fill="#fff" opacity=".25"/>`;
    } else {
      s += `<rect x="${railL - 2}" y="${railY - 4}" width="${railR - railL + 4}" height="5" rx="1.5" fill="#d7d9db" stroke="#9a9ea2" stroke-width=".8"/>`;
    }

    // Curtains: sheer behind (always drawn across), main curtain in front
    if (hasSheerBehind) {
      s += panel(railL + 2, half - 2, top, bottom, '#ffffff', 'sheer', style, 'l');
      s += panel(railR - half, half - 2, top, bottom, '#ffffff', 'sheer', style, 'r');
    }
    s += panel(railL + 2, panelW - 2, top, bottom, hex, front, style, 'l');
    s += panel(railR - panelW, panelW - 2, top, bottom, hex, front, style, 'r');

    // Room dims a little as curtains close
    s += `<rect width="${W}" height="${H}" fill="#0b1520" opacity="${(1 - light) * 0.22}" pointer-events="none"/>`;
    el('b-svg').innerHTML = s;
  }

  /* ---------- Price box, list ---------- */
  function renderPrice() {
    const box = el('b-price');
    if (BUILDER.showPrices) {
      box.innerHTML = `<span class="b-price-label">Estimated price</span><strong>${rangeText(priceOf(state))}</strong>
        <span class="muted">Final price after free measurement.</span>`;
    } else {
      box.innerHTML = `<span class="b-price-label">Price</span><strong>Exact quotation after free measurement</strong>
        <span class="muted">Add your windows and doors, then send the design. We'll come to measure for free.</span>`;
    }
  }

  function renderList() {
    el('b-list').innerHTML = list.map((d, i) => `<li>
        <span class="b-dot" style="--c:${esc(colourOf(d.colour).hex)}"></span>
        <span class="b-desc">${esc(describe(d))}${BUILDER.showPrices ? `<br><span class="muted">${rangeText(priceOf(d))}</span>` : ''}</span>
        <button type="button" class="b-remove" data-remove="${i}" aria-label="Remove ${esc(d.room)}">Remove</button>
      </li>`).join('');
    el('b-empty').hidden = list.length > 0;
    el('b-count').textContent = list.length ? `(${list.length})` : '';
    const total = list.reduce((t, d) => t + priceOf(d), 0);
    el('b-total').innerHTML = BUILDER.showPrices && list.length
      ? `Estimated total: <strong>${rangeText(total)}</strong>` : '';
  }

  function update() {
    const o = openingOf(state.opening).name;
    el('b-size-label').textContent = `${o} size`;
    el('b-qty-lbl').textContent = state.opening === 'door' ? 'Sliding doors of this size' : 'Windows of this size';
    el('b-size-ft').textContent = state.unit === 'ft'
      ? `About ${state.w} cm wide × ${state.h} cm high`
      : `About ${ft1(state.w)} ft wide × ${ft1(state.h)} ft high`;
    const st = styleOf(state.style);
    el('b-style-hint').textContent = st.hint;
    const img = el('b-style-img');
    if (!img.src.endsWith(st.img)) img.src = st.img;
    img.alt = `${st.name} curtain example`;
    el('b-style-cap').textContent = st.name;
    el('b-layer-hint').textContent = layerOf(state.layerType, state.layer).hint;
    draw(); renderPrice();
  }

  /* ---------- Events ---------- */
  const clampNum = (input, min, max, fallback) => {
    let v = parseInt(input.value, 10);
    if (isNaN(v)) v = fallback;
    return Math.min(max, Math.max(min, v));
  };

  el('b-form').addEventListener('change', (e) => {
    const t = e.target;
    if (t.name === 'bRoom') state.room = t.value;
    if (t.name === 'bOpening') {
      const prev = openingOf(state.opening), next = openingOf(t.value);
      // Swap to typical sizes unless the customer already typed their own
      if (state.w === prev.defaultW && state.h === prev.defaultH) {
        state.w = next.defaultW; state.h = next.defaultH;
        showSize();
      }
      state.opening = t.value;
    }
    if (t.name === 'bStyle') state.style = t.value;
    if (t.name === 'bLayerType') { state.layerType = t.value; renderLayerOptions(); }
    if (t.name === 'bLayer') state.layer = t.value;
    if (t.name === 'bColour') {
      if (t === customRadio && !t.value) {
        // reached "Custom" by keyboard before picking: keep the old colour, open the palette
        const prev = el('b-colour').querySelector(`input[value="${CSS.escape(state.colour)}"]`);
        if (prev) prev.checked = true;
        openPalette();
        return;
      }
      state.colour = t.value;
    }
    if (t.name === 'bWall') state.wall = t.value;
    if (t.name === 'bFloor') state.floor = t.value;
    if (t.name === 'bUnit') { state.unit = t.value; showSize(); }
    if (t.id === 'b-w' || t.id === 'b-h') {
      const k = t.id === 'b-w' ? 'w' : 'h', [lo, hi] = LIMITS[k];
      const v = parseFloat(t.value);
      state[k] = isNaN(v) ? state[k] : Math.min(hi, Math.max(lo, toCm(v)));
      t.value = shown(state[k]);
    }
    if (t.id === 'b-qty') { state.qty = clampNum(t, 1, 20, 1); t.value = state.qty; }
    update();
  });
  el('b-form').addEventListener('input', (e) => {
    const t = e.target;
    if (t.id !== 'b-w' && t.id !== 'b-h') return;
    const k = t.id === 'b-w' ? 'w' : 'h', [lo, hi] = LIMITS[k];
    const cm = toCm(parseFloat(t.value));
    if (cm >= lo && cm <= hi) { state[k] = cm; update(); }
  });
  el('b-form').addEventListener('click', (e) => {
    const b = e.target.closest('[data-bstep]');
    if (!b) return;
    const q = el('b-qty');
    state.qty = Math.min(20, Math.max(1, (parseInt(q.value, 10) || 1) + Number(b.dataset.bstep)));
    q.value = state.qty;
    update();
  });
  el('b-open').addEventListener('input', (e) => { state.open = Number(e.target.value); draw(); });

  el('b-add').addEventListener('click', () => {
    list.push({ ...state });
    renderList();
    const btn = el('b-add');
    btn.textContent = '✓ Added. Change the options for your next window or door';
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.textContent = '+ Add this to my list'; }, 2500);
  });
  el('b-list').addEventListener('click', (e) => {
    const r = e.target.closest('[data-remove]');
    if (!r) return;
    list.splice(Number(r.dataset.remove), 1);
    renderList();
  });

  // Keep the builder name in step with the quote form name
  const qName = document.getElementById('visitor-name');
  el('b-name').addEventListener('input', () => { if (qName) qName.value = el('b-name').value; });

  /* ---------- Send ---------- */
  el('b-send').addEventListener('submit', async (e) => {
    e.preventDefault();
    const err = el('b-err');
    const name = trim(el('b-name').value);
    const phone = trim(el('b-phone').value);
    const loc = el('b-loc').value;
    if (!phone) { err.textContent = 'Please enter your phone number.'; el('b-phone').focus(); return; }
    if (!isValidPhone(phone)) { err.textContent = 'Please enter a valid Malaysian phone number, e.g. 012-345 6789.'; el('b-phone').focus(); return; }
    if (!loc) { err.textContent = 'Please choose your area.'; el('b-loc').focus(); return; }
    err.textContent = '';

    const items = list.length ? list : [{ ...state }];
    const rows = [['Service', 'Curtain builder'], ['Name', name], ['Phone', phone], ['Location', loc]];
    items.forEach((d, i) => rows.push([`Item ${i + 1}`, describe(d)]));
    if (BUILDER.showPrices) rows.push(['Estimated total', rangeText(items.reduce((t, d) => t + priceOf(d), 0))]);

    const waText = `Hi ${CONFIG.businessName}, here is my curtain design. I'd like a free measurement and quotation.\n` +
      rows.filter(([, v]) => v).map(([k, v]) => `• ${k}: ${v}`).join('\n');
    const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;

    const btn = el('b-send').querySelector('[type=submit]');
    btn.disabled = true;
    btn.textContent = 'Sending…';
    await sendEmail({ name: 'Curtain builder' }, name, rows, phone);
    btn.disabled = false;
    btn.textContent = 'Send my design & book a free measurement';
    showThanks(name, waUrl, '');
  });

  update();
  renderList();
})();

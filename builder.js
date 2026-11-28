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

  // kind 'curtain': priced per metre of window width
  // kind 'blind':   priced per square foot (minimum size applies)
  styles: [
    { id: 'eyelet', name: 'Eyelet',       kind: 'curtain', ratePerMetre: 120 },
    { id: 'ripple', name: 'Ripple fold',  kind: 'curtain', ratePerMetre: 160 },
    { id: 'pinch',  name: 'Pinch pleat',  kind: 'curtain', ratePerMetre: 150 },
    { id: 'roller', name: 'Roller blind', kind: 'blind',   ratePerSqft: 9 },
    { id: 'zebra',  name: 'Zebra blind',  kind: 'blind',   ratePerSqft: 12 }
  ],

  // Curtain layers: price multiplier on the style's rate per metre
  layers: [
    { id: 'night', name: 'Night (blackout)', multiplier: 1.0 },
    { id: 'day',   name: 'Day (sheer)',      multiplier: 0.7 },
    { id: 'both',  name: 'Day + Night',      multiplier: 1.7 }
  ],

  trackPerMetre: 35,          // curtain track, per metre of width
  tallDropCm: 260,            // curtains taller than this cost more…
  tallDropMultiplier: 1.25,   // …by this much
  blindMinSqft: 10,           // smallest blind charged

  // The estimate is shown as a range: low = price × rangeLow, high = price × rangeHigh
  rangeLow: 0.9,
  rangeHigh: 1.15
};
/* ===================== END OF BUILDER SETTINGS ===================== */


(function () {
  const root = document.getElementById('builder');
  if (!root) return;

  const state = {
    room: BUILDER.rooms[0], style: 'ripple', layer: 'both',
    colour: (CONFIG.colours[2] || CONFIG.colours[0]).name,
    w: 180, h: 240, qty: 1, open: 35
  };
  const list = [];
  const el = (id) => document.getElementById(id);
  const styleOf = (id) => BUILDER.styles.find(s => s.id === id);
  const layerOf = (id) => BUILDER.layers.find(l => l.id === id);
  const colourOf = (name) => CONFIG.colours.find(c => c.name === name) || CONFIG.colours[0];
  const rm = (n) => 'RM' + Math.round(n).toLocaleString('en-MY');

  /* ---------- Options ---------- */
  function radios(container, name, items, current) {
    el(container).innerHTML = items.map(it => {
      const id = typeof it === 'string' ? it : it.id;
      const label = typeof it === 'string' ? it : it.name;
      return `<label class="opt"><input type="radio" name="${name}" value="${esc(id)}"${id === current ? ' checked' : ''}><span>${esc(label)}</span></label>`;
    }).join('');
  }
  radios('b-room', 'bRoom', BUILDER.rooms, state.room);
  radios('b-style', 'bStyle', BUILDER.styles, state.style);
  radios('b-layer', 'bLayer', BUILDER.layers, state.layer);
  el('b-colour').innerHTML = CONFIG.colours.map(c => {
    const chk = isDarkColour(c.hex) ? '#ffffff' : '#222222';
    return `<label class="opt swatch"><input type="radio" name="bColour" value="${esc(c.name)}"${c.name === state.colour ? ' checked' : ''}>` +
           `<span><i style="--c:${esc(c.hex)};--chk:${chk}"></i>${esc(c.name)}</span></label>`;
  }).join('');
  el('b-loc').innerHTML = '<option value="">Choose your area</option>' +
    CONFIG.locations.map(l => `<option>${esc(l)}</option>`).join('');

  /* ---------- Pricing ---------- */
  function priceOf(d) {
    const s = styleOf(d.style);
    let p;
    if (s.kind === 'blind') {
      const sqft = Math.max(BUILDER.blindMinSqft, (d.w * d.h) / 929.03);
      p = sqft * s.ratePerSqft;
    } else {
      const m = d.w / 100;
      p = m * s.ratePerMetre * layerOf(d.layer).multiplier;
      if (d.h > BUILDER.tallDropCm) p *= BUILDER.tallDropMultiplier;
      p += m * BUILDER.trackPerMetre;
    }
    return p * d.qty;
  }
  const range = (p) => [Math.round(p * BUILDER.rangeLow / 10) * 10, Math.round(p * BUILDER.rangeHigh / 10) * 10];
  const rangeText = (p) => { const [a, b] = range(p); return `${rm(a)} – ${rm(b)}`; };

  function describe(d) {
    const s = styleOf(d.style);
    const parts = [d.room, s.name];
    if (s.kind === 'curtain') parts.push(layerOf(d.layer).name);
    parts.push(d.colour, `${d.w} × ${d.h} cm`);
    if (d.qty > 1) parts.push(`× ${d.qty} windows`);
    return parts.join(' · ');
  }

  /* ---------- Preview drawing ---------- */
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const f = (c) => Math.max(0, Math.min(255, Math.round(c * (1 - amt))));
    return '#' + [f(n >> 16 & 255), f(n >> 8 & 255), f(n & 255)].map(v => v.toString(16).padStart(2, '0')).join('');
  }

  let gid = 0;
  function foldPanel(x, w, top, bottom, hex, opts) {
    if (w < 1) return '';
    const id = 'bf' + (++gid);
    const fw = opts.foldW;
    const dark = shade(hex, opts.sheer ? 0.08 : 0.2);
    const amp = opts.wave;
    // Wavy hem
    let hem = '';
    const n = Math.max(1, Math.round(w / fw));
    const step = w / n;
    for (let i = n - 1; i >= 0; i--) {
      const x0 = x + i * step;
      hem += ` Q ${x0 + step / 2} ${bottom + (i % 2 ? amp : -amp)} ${x0} ${bottom}`;
    }
    const path = `M ${x} ${top} H ${x + w} V ${bottom}${hem} Z`;
    let head = '';
    if (opts.style === 'eyelet') {
      for (let i = 0; i < n; i++) head += `<circle cx="${x + i * step + step / 2}" cy="${top + 7}" r="3.4" fill="none" stroke="#8b8f93" stroke-width="2"/>`;
    } else if (opts.style === 'pinch') {
      for (let i = 0; i < n; i++) head += `<rect x="${x + i * step + step / 2 - 2.5}" y="${top}" width="5" height="16" rx="2" fill="${shade(hex, 0.3)}"/>`;
    }
    return `<defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${x}" x2="${x + fw}" y1="0" y2="0" spreadMethod="repeat">
        <stop offset="0" stop-color="${dark}"/><stop offset=".5" stop-color="${hex}"/><stop offset="1" stop-color="${dark}"/>
      </linearGradient></defs>
      <path d="${path}" fill="url(#${id})" ${opts.sheer ? 'opacity=".55"' : ''} stroke="${shade(hex, 0.25)}" stroke-width=".8" stroke-opacity=".5"/>${head}`;
  }

  function draw() {
    gid = 0;
    const s = styleOf(state.style);
    const hex = colourOf(state.colour).hex;
    const W = 400, H = 320;
    const sc = Math.min(260 / state.w, 220 / state.h);
    const ww = state.w * sc, wh = state.h * sc;
    const wx = (W - ww) / 2, wy = 52 + (220 - wh) / 2;
    const open = state.open / 100; // 0 = open, 1 = closed

    let out = `<rect x="0" y="0" width="${W}" height="${H}" fill="var(--b-wall)"/>
      <rect x="0" y="${H - 28}" width="${W}" height="28" fill="var(--b-floor)"/>
      <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="url(#b-sky)"/>
      <defs><linearGradient id="b-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sky-a)"/><stop offset="1" stop-color="var(--sky-b)"/></linearGradient></defs>
      <path d="M${wx} ${wy + wh * .72} Q ${wx + ww * .35} ${wy + wh * .58} ${wx + ww * .6} ${wy + wh * .7} T ${wx + ww} ${wy + wh * .66} V ${wy + wh} H ${wx}Z" fill="var(--hill)"/>
      <rect x="${wx}" y="${wy}" width="${ww}" height="${wh}" fill="none" stroke="var(--frame)" stroke-width="6"/>
      <path d="M${wx + ww / 2} ${wy} V ${wy + wh}" stroke="var(--frame)" stroke-width="4"/>
      <rect x="${wx - 8}" y="${wy + wh}" width="${ww + 16}" height="7" rx="2" fill="var(--frame)"/>`;

    const foldW = state.style === 'ripple' ? 16 : state.style === 'pinch' ? 13 : 18;
    const wave = state.style === 'ripple' ? 5 : 2.5;

    if (s.kind === 'blind') {
      const top = wy - 4, full = wh + 6;
      const drop = Math.max(10, full * open);
      out += `<rect x="${wx - 6}" y="${top - 8}" width="${ww + 12}" height="10" rx="4" fill="${shade(hex, 0.25)}"/>`;
      if (state.style === 'zebra') {
        const band = 12;
        let stripes = '';
        for (let y = 0; y < drop; y += band * 2) {
          stripes += `<rect x="${wx - 4}" y="${top + y}" width="${ww + 8}" height="${Math.min(band, drop - y)}" fill="${hex}"/>`;
          if (y + band < drop) stripes += `<rect x="${wx - 4}" y="${top + y + band}" width="${ww + 8}" height="${Math.min(band, drop - y - band)}" fill="${hex}" opacity=".35"/>`;
        }
        out += stripes;
      } else {
        out += `<rect x="${wx - 4}" y="${top}" width="${ww + 8}" height="${drop}" fill="${hex}" stroke="${shade(hex, 0.2)}" stroke-width=".8"/>`;
      }
      out += `<rect x="${wx - 5}" y="${top + drop - 3}" width="${ww + 10}" height="5" rx="2" fill="${shade(hex, 0.35)}"/>`;
    } else {
      const railY = wy - 22, railL = wx - 34, railR = wx + ww + 34;
      const bottom = Math.min(H - 30, wy + wh + 26);
      const top = railY + 3;
      out += `<rect x="${railL}" y="${railY - 3}" width="${railR - railL}" height="6" rx="3" fill="var(--rail)"/>
        <circle cx="${railL}" cy="${railY}" r="6" fill="var(--rail)"/><circle cx="${railR}" cy="${railY}" r="6" fill="var(--rail)"/>`;
      const half = (railR - railL) / 2;
      const minPanel = Math.max(22, half * 0.22);
      const panelW = minPanel + (half - minPanel) * open;
      const layer = state.layer;
      // Sheer layer (day) sits behind and covers the window when chosen
      if (layer === 'day' || layer === 'both') {
        const sheerHex = layer === 'both' ? '#ffffff' : hex;
        const sw = layer === 'day' ? panelW : half;
        out += foldPanel(railL, sw, top, bottom, sheerHex, { foldW: 10, wave: 2, sheer: true, style: 'ripple' });
        out += foldPanel(railR - sw, sw, top, bottom, sheerHex, { foldW: 10, wave: 2, sheer: true, style: 'ripple' });
      }
      if (layer === 'night' || layer === 'both') {
        out += foldPanel(railL, panelW, top, bottom, hex, { foldW, wave, style: state.style });
        out += foldPanel(railR - panelW, panelW, top, bottom, hex, { foldW, wave, style: state.style });
      }
    }
    el('b-svg').innerHTML = out;
  }

  /* ---------- Price box, list ---------- */
  function renderPrice() {
    const box = el('b-price');
    if (BUILDER.showPrices) {
      box.innerHTML = `<span class="b-price-label">Estimated price</span><strong>${rangeText(priceOf(state))}</strong>
        <span class="muted">Final price after free measurement.</span>`;
    } else {
      box.innerHTML = `<span class="b-price-label">Price</span><strong>Exact quotation after free measurement</strong>
        <span class="muted">Add your windows and send the design. We'll come to measure for free.</span>`;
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

  function sizeNote() {
    const ft = (cm) => (cm / 30.48).toFixed(1);
    el('b-size-ft').textContent = `About ${ft(state.w)} ft wide × ${ft(state.h)} ft high`;
  }

  function update() {
    const s = styleOf(state.style);
    el('b-layer-field').hidden = s.kind !== 'curtain';
    draw(); renderPrice(); sizeNote();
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
    if (t.name === 'bStyle') state.style = t.value;
    if (t.name === 'bLayer') state.layer = t.value;
    if (t.name === 'bColour') state.colour = t.value;
    if (t.id === 'b-w') { state.w = clampNum(t, 40, 800, 180); t.value = state.w; }
    if (t.id === 'b-h') { state.h = clampNum(t, 40, 400, 240); t.value = state.h; }
    if (t.id === 'b-qty') { state.qty = clampNum(t, 1, 20, 1); t.value = state.qty; }
    update();
  });
  el('b-form').addEventListener('input', (e) => {
    const t = e.target;
    const v = parseInt(t.value, 10);
    if (t.id === 'b-w' && v >= 40 && v <= 800) { state.w = v; update(); }
    if (t.id === 'b-h' && v >= 40 && v <= 400) { state.h = v; update(); }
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
    btn.textContent = '✓ Added. Change the options for your next window';
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.textContent = '+ Add this window to my list'; }, 2500);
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

    const windows = list.length ? list : [{ ...state }];
    const rows = [['Service', 'Curtain builder'], ['Name', name], ['Phone', phone], ['Location', loc]];
    windows.forEach((d, i) => rows.push([`Window ${i + 1}`, describe(d)]));
    if (BUILDER.showPrices) rows.push(['Estimated total', rangeText(windows.reduce((t, d) => t + priceOf(d), 0))]);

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

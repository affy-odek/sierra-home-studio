/* =====================================================================
   SIERRA HOME STUDIO – lead form
   ---------------------------------------------------------------------
   CONFIG: every value you may want to change lives in this block.
   Change only the words inside quotes and the numbers. Keep the commas,
   quotes and brackets exactly as they are.
   ===================================================================== */
const CONFIG = {
  businessName: 'Sierra Home Studio',

  // WhatsApp number: country code + number, digits only (no +, spaces or dashes)
  whatsappNumber: '60185817515',

  // Web3Forms access key (free plan). Paste your key between the quotes.
  // Leads are emailed to the inbox you used when you created the key.
  web3formsAccessKey: '6461608e-9a6c-440d-bbb9-800e0dd9dcb5',

  // For your reference: the inbox your Web3Forms key should be linked to.
  leadEmail: 'sierracurtain.sales@gmail.com',

  // How long the thank-you screen shows before WhatsApp opens (2000 = 2 seconds)
  redirectDelayMs: 2000,

  // Theme colour swatches: name shown to the customer + the colour (hex code)
  colours: [
    { name: 'White',     hex: '#ffffff' },
    { name: 'Off-white', hex: '#f2ede3' },
    { name: 'Beige',     hex: '#d8c4a2' },
    { name: 'Grey',      hex: '#a6a9ad' },
    { name: 'Charcoal',  hex: '#3a3d41' },
    { name: 'Sage',      hex: '#9cae8a' },
    { name: 'Navy',      hex: '#23344f' },
    { name: 'Walnut',    hex: '#6a4931' },
    { name: 'Blush',     hex: '#e6c3bd' }
  ],

  homeTypes: ['Condo / Apartment', 'Townhouse', 'Landed'],
  landedStoreys: ['1 storey', '2 storey', 'More than 2 storey'],

  moveInOptions: ['Already moved in', 'Within 1 month', '1 – 3 months', '3 – 6 months', 'Still deciding'],

  // Keep 'Other' last: choosing it shows a box to type the area
  locations: ['Putrajaya', 'Cyberjaya', 'Bangi', 'Puchong', 'Other'],

  budgets: {
    // Curtain budgets change with the home type. The names on the left
    // must match the homeTypes list above exactly.
    curtain: {
      'Condo / Apartment': ['Up to RM1,000', 'RM1,001–1,800', 'RM1,801–2,200', 'Above RM2,200'],
      'Townhouse':         ['Up to RM2,000', 'RM2,001–5,000', 'RM5,001–8,000', 'Above RM8,000'],
      'Landed':            ['Up to RM4,000', 'RM4,001–8,000', 'RM8,001–12,000', 'Above RM12,000']
    },
    cabinet:    ['Below RM5,000', 'RM5,000–13,000', 'RM13,001–20,000', 'Above RM20,000'],
    wholeHouse: ['Below RM15,000', 'RM15,000–30,000', 'RM30,001–50,000', 'Above RM50,000']
  },

  cabinetTypes: ['Kitchen', 'Wardrobe', 'Display', 'Shoe cabinet'],

  houseSizes: ['Below 1,000 sq ft', '1,000–1,500 sq ft', '1,501–2,500 sq ft', 'Above 2,500 sq ft', 'Not sure'],

  airconNeeds: ['New installation', 'Servicing', 'Both'],
  airconNote: "Our full air-cond range with brands and prices is coming soon. Tell us what you need and we'll quote you directly.",

  // Site-visit booking: time slots the customer can pick
  visitSlots: ['Morning (9am – 12pm)', 'Afternoon (12pm – 4pm)', 'Evening (4pm – 7pm)'],
  // Earliest visit: how many days from today (1 = tomorrow)
  visitMinDaysAhead: 1,

  // Greeting used by every "WhatsApp us" button on the site
  whatsappGreeting: "Hi Sierra Home Studio, I'd like to ask about your curtains / cabinets / air-cond.",

  // FUTURE AIR-COND SHOP: add products here and they appear on the Air-cond
  // page as options the customer can pick. Leave empty [] to hide.
  // Example: { brand: 'Daikin', model: 'FTKF25', hp: '1.0 HP', price: 'RM1,899' },
  airconProducts: [],

  // CUSTOM COLOUR PALETTE (curtain builder): 8 colour families x 8 shades,
  // light to dark. Change a family name or any hex code to match your fabric book.
  customPalette: [
    { family: 'Sand',  shades: ['#fbf8f1', '#f3ecdd', '#e8dcc4', '#d9c6a5', '#c4aa82', '#a88b62', '#866a47', '#5e4a33'] },
    { family: 'Grey',  shades: ['#f4f4f2', '#e2e2df', '#cbcbc7', '#afafab', '#8f908c', '#6e6f6c', '#4d4e4c', '#2e2f2e'] },
    { family: 'Sage',  shades: ['#eef1e6', '#dbe3cc', '#c2cfac', '#a3b58a', '#84996a', '#66794f', '#4b5a3a', '#323d28'] },
    { family: 'Teal',  shades: ['#e6f0ef', '#c9dfdd', '#a5c8c5', '#7eaca8', '#58908c', '#3e7470', '#2c5755', '#1d3b3a'] },
    { family: 'Blue',  shades: ['#e9eff6', '#cfdcec', '#aec3de', '#89a6cb', '#6587b5', '#4a6a96', '#344f73', '#22354f'] },
    { family: 'Mauve', shades: ['#f1ebf2', '#e0d3e3', '#cab5ce', '#b096b6', '#94789b', '#77607e', '#5a4860', '#3d3042'] },
    { family: 'Rose',  shades: ['#f8ebe8', '#f0d5cf', '#e5b9b0', '#d69a8e', '#c27b6d', '#a35f52', '#7e473d', '#57322b'] },
    { family: 'Ochre', shades: ['#fbf4dc', '#f5e7b5', '#edd68a', '#e0c060', '#c9a33f', '#a8842d', '#826522', '#5a4618'] }
  ]
};
/* ========================= END OF CONFIG ========================= */


/* ---------- Line-drawn icons (inline SVG, no downloads) ---------- */
const SVG = (inner) =>
  `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${inner}</svg>`;

const ICONS = {
  curtain: SVG(
    '<path d="M6 9h52"/><circle cx="4.5" cy="9" r="2"/><circle cx="59.5" cy="9" r="2"/>' +
    '<path d="M10 9v47h14c0-8-3-12-3-18 0-9 7-15 7-29"/><path d="M54 9v47H40c0-8 3-12 3-18 0-9-7-15-7-29"/>' +
    '<path d="M15 12v41M19.5 12v22M49 12v41M44.5 12v22"/><path d="M10 37.5q5.5 2.5 11 0M43 37.5q5.5 2.5 11 0"/>'
  ),
  cabinet: SVG(
    '<rect x="10" y="7" width="44" height="47" rx="2"/><path d="M32 7v47"/><path d="M10 22.5h22M10 38h22"/>' +
    '<path d="M19 15h4M19 30.5h4M19 46h4"/><path d="M36.5 26v9"/><path d="M14 54v3.5M50 54v3.5"/>'
  ),
  aircon: SVG(
    '<rect x="5" y="12" width="54" height="19" rx="5"/><path d="M10 25.5h44"/><circle cx="51" cy="18" r="1.3" fill="currentColor" stroke="none"/>' +
    '<path d="M18 37c-3 4 3 7 0 11s3 7 0 9M32 37c-3 4 3 7 0 11s3 7 0 9M46 37c-3 4 3 7 0 11s3 7 0 9"/>'
  ),
  house: SVG(
    '<path d="M5 31 32 9l27 22"/><path d="M12 25.5V55h40V25.5"/><path d="M27 55V41h10v14"/>' +
    '<rect x="17" y="31" width="7" height="7"/><rect x="40" y="31" width="7" height="7"/><path d="M44 18.5V11h5v11.5"/>'
  ),
  check: SVG('<path d="M15 33l11 11 23-24" stroke-width="5"/>'),
  tick: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><path d="M7.5 12.5l3 3 6-6.5"/></svg>',
  ruler: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 17 17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>',
  palette: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a9 9 0 1 0 0 18c1.2 0 1.8-.9 1.4-1.9-.5-1.2.3-2.1 1.5-2.1H17a4 4 0 0 0 4-4c0-5.5-4-10-9-10z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15" cy="7.5" r="1.2"/></svg>',
  calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="M8 15l2.5 2.5L16 13"/></svg>',
  chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2c-1.5 0-3-.4-4.3-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7c.1.2 1.9 2.9 4.6 4 1.7.7 2.4.8 3.2.7.5-.1 1.5-.6 1.8-1.2.2-.6.2-1.1.1-1.2l-.5-.3z"/></svg>'
};


/* ---------- Questions (built from CONFIG) ---------- */
const Q = {
  homeType: () => ({
    id: 'homeType', type: 'choice', required: true, cols: 3,
    label: 'What type is your home?', summary: 'Home type',
    options: CONFIG.homeTypes,
    sub: { when: 'Landed', id: 'storeys', label: 'How many storeys?', options: CONFIG.landedStoreys }
  }),
  colours: (help) => ({
    id: 'colours', type: 'swatches',
    label: 'What is your theme colour?', summary: 'Theme colour',
    help: help + ' Pick as many as you like.', options: CONFIG.colours
  }),
  stepper: (id, label, summary, start) => ({ id, type: 'stepper', label, summary, start, min: 0, max: 50 }),
  budget: (label, options, byHomeType) => ({
    id: 'budget', type: 'choice', required: true, cols: 2,
    label, summary: 'Budget', options, byHomeType: !!byHomeType
  }),
  moveIn: () => ({
    id: 'moveIn', type: 'choice', cols: 2,
    label: 'When are you expecting to move in?', summary: 'Move-in',
    help: "You set the timeline. We'll plan around it.", options: CONFIG.moveInOptions
  }),
  location: () => ({
    id: 'location', type: 'choice', required: true, cols: 2,
    label: 'Where is your home?', summary: 'Location',
    options: CONFIG.locations, other: 'Other'
  }),
  visit: () => ({
    id: 'visit', type: 'visit',
    label: 'Book your free site visit', summary: 'Site visit',
    help: "Pick a day that suits you. We'll WhatsApp you to confirm the exact time."
  }),
  phone: () => ({
    id: 'phone', type: 'phone', required: true,
    label: 'Your phone number', summary: 'Phone',
    help: 'So our representative can reach you. We only use it to contact you about this request.'
  })
};

const COLOUR_HELP = 'Think of your wall paint or sofa colour.';

const SERVICES = {
  curtain: {
    name: 'Curtains', noun: 'curtains', icon: 'curtain',
    fields: [
      Q.homeType(),
      Q.colours(COLOUR_HELP),
      Q.stepper('windows', 'Number of windows', 'Windows', 0),
      Q.stepper('slidingDoors', 'Number of sliding doors', 'Sliding doors', 0),
      Q.budget('How much budget have you allocated for the curtains?', CONFIG.budgets.curtain, true),
      Q.moveIn(), Q.location(), Q.visit(), Q.phone()
    ]
  },
  cabinet: {
    name: 'Cabinets', noun: 'cabinets', icon: 'cabinet',
    fields: [
      Q.homeType(),
      Q.colours('Think of your room paint or preferred cabinet colour.'),
      { id: 'cabinets', type: 'multi', required: true, cols: 2,
        label: 'Which cabinets are you planning to build?', summary: 'Cabinets',
        help: 'Choose all that apply.', options: CONFIG.cabinetTypes },
      Q.budget('How much budget have you allocated for this project?', CONFIG.budgets.cabinet),
      Q.moveIn(), Q.location(), Q.visit(), Q.phone()
    ]
  },
  aircond: {
    name: 'Air-cond', noun: 'air-cond', icon: 'aircon', note: CONFIG.airconNote,
    fields: [
      Q.homeType(),
      // Future shop: products from CONFIG.airconProducts show up here
      ...(CONFIG.airconProducts.length ? [{
        id: 'models', type: 'multi', cols: 1,
        label: 'Which models interest you?', summary: 'Models', help: 'Choose all that apply.',
        options: CONFIG.airconProducts.map(p => [p.brand, p.model, p.hp, p.price].filter(Boolean).join(' · '))
      }] : []),
      Q.stepper('units', 'Number of units', 'Units', 1),
      { id: 'need', type: 'choice', required: true, cols: 3,
        label: 'What do you need?', summary: 'Need', options: CONFIG.airconNeeds },
      Q.moveIn(), Q.location(), Q.visit(), Q.phone()
    ]
  },
  wholeHouse: {
    name: 'Whole House Package', noun: 'whole home', icon: 'house',
    fields: [
      Q.homeType(),
      Q.colours(COLOUR_HELP),
      { id: 'houseSize', type: 'choice', cols: 2,
        label: 'How big is your house?', summary: 'House size', options: CONFIG.houseSizes },
      Q.stepper('rooms', 'Number of rooms', 'Rooms', 3),
      Q.budget('How much budget have you allocated for the whole house?', CONFIG.budgets.wholeHouse),
      Q.moveIn(), Q.location(), Q.visit(), Q.phone()
    ]
  }
};

// Web address (after #/) → service
const ROUTES = { 'curtain': 'curtain', 'cabinet': 'cabinet', 'air-cond': 'aircond', 'whole-house': 'wholeHouse' };


/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const esc = (s) => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const trim = (v) => String(v == null ? '' : v).trim();

function isDarkColour(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
  return (r * 299 + g * 587 + b * 114) / 1000 < 140;
}

function getName() { return trim($('#visitor-name').value); }

function phoneDigits(raw) { return String(raw).replace(/\D/g, ''); }
function isValidPhone(raw) {
  if (/[^\d\s+\-().]/.test(raw)) return false;
  const d = phoneDigits(raw);
  return d.length >= 9 && d.length <= 12 && /^(60|0|1)/.test(d);
}
function toWhatsAppNumber(raw) {
  const d = phoneDigits(raw);
  if (d.startsWith('60')) return d;
  if (d.startsWith('0')) return '6' + d;
  return '60' + d;
}

function fillIcons(root = document) {
  root.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = ICONS[el.dataset.icon] || ''; });
}

// Dates for the site-visit picker (local time, YYYY-MM-DD)
function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function earliestVisit() {
  const d = new Date();
  d.setDate(d.getDate() + CONFIG.visitMinDaysAhead);
  return isoDate(d);
}
function prettyDate(iso) {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d).toLocaleDateString('en-MY', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
}


/* ---------- Rendering ---------- */
function optionHtml(name, value, type) {
  return `<label class="opt"><input type="${type}" name="${esc(name)}" value="${esc(value)}"><span>${esc(value)}</span></label>`;
}

function swatchHtml(name, c) {
  const chk = isDarkColour(c.hex) ? '#ffffff' : '#222222';
  return `<label class="opt swatch"><input type="checkbox" name="${esc(name)}" value="${esc(c.name)}">` +
         `<span><i style="--c:${esc(c.hex)};--chk:${chk}"></i>${esc(c.name)}</span></label>`;
}

function budgetOptionsHtml(f, homeType) {
  if (f.byHomeType) {
    const list = f.options[homeType];
    if (!list) return '<p class="placeholder-msg">Choose your home type above to see the budget ranges.</p>';
    return list.map(v => optionHtml(f.id, v, 'radio')).join('');
  }
  return f.options.map(v => optionHtml(f.id, v, 'radio')).join('');
}

function fieldHtml(f) {
  const tag = f.required || f.type === 'stepper' ? '' : '<span class="optional">Optional</span>';
  const help = f.help ? `<p class="help">${esc(f.help)}</p>` : '';
  const err = `<p class="err" id="err-${f.id}"></p>`;

  if (f.type === 'stepper') {
    return `<div class="field field-stepper" data-field="${f.id}">
      <span class="label" id="lbl-${f.id}">${esc(f.label)}</span>
      <div class="stepper" role="group" aria-labelledby="lbl-${f.id}">
        <button type="button" data-step="-1" aria-label="Fewer">−</button>
        <input type="number" name="${f.id}" value="${f.start}" min="${f.min}" max="${f.max}" inputmode="numeric" pattern="[0-9]*" aria-labelledby="lbl-${f.id}">
        <button type="button" data-step="1" aria-label="More">+</button>
      </div>
    </div>`;
  }

  if (f.type === 'visit') {
    return `<fieldset class="field" data-field="visit">
      <legend class="label">${esc(f.label)}${tag}</legend>${help}
      <label class="sub-label" for="f-visit-date">Preferred date</label>
      <input class="input" id="f-visit-date" name="visitDate" type="date" min="${earliestVisit()}" aria-describedby="err-visit">
      <div class="sub">
        <p class="sub-label">Preferred time</p>
        <div class="opts cols-3">${CONFIG.visitSlots.map(v => optionHtml('visitTime', v, 'radio')).join('')}</div>
      </div>
      ${err}
    </fieldset>`;
  }

  if (f.type === 'phone') {
    return `<div class="field" data-field="phone">
      <label class="label" for="f-phone">${esc(f.label)}</label>${help}
      <input class="input" id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" placeholder="e.g. 012-345 6789" aria-describedby="err-phone">
      ${err}
    </div>`;
  }

  // choice (pick one), multi (pick many), swatches (colours, pick many)
  let opts, cls;
  if (f.type === 'swatches') {
    opts = f.options.map(c => swatchHtml(f.id, c)).join('');
    cls = 'swatches';
  } else if (f.id === 'budget') {
    opts = budgetOptionsHtml(f, '');
    cls = 'cols-' + (f.cols || 2);
  } else {
    opts = f.options.map(v => optionHtml(f.id, v, f.type === 'choice' ? 'radio' : 'checkbox')).join('');
    cls = 'cols-' + (f.cols || 2) + (f.type === 'multi' ? ' is-multi' : '');
  }

  const sub = f.sub ? `<div class="sub" data-sub hidden>
      <p class="sub-label">${esc(f.sub.label)}</p>
      <div class="opts cols-3">${f.sub.options.map(v => optionHtml(f.sub.id, v, 'radio')).join('')}</div>
    </div>` : '';

  const other = f.other ? `<div class="sub" data-other hidden>
      <label class="sub-label" for="f-${f.id}-other">Which area?</label>
      <input class="input" id="f-${f.id}-other" name="${f.id}Other" type="text" maxlength="60" placeholder="e.g. Kajang, Semenyih">
    </div>` : '';

  return `<fieldset class="field" data-field="${f.id}">
    <legend class="label">${esc(f.label)}${tag}</legend>${help}
    <div class="opts ${cls}" data-opts>${opts}</div>${sub}${other}${err}
  </fieldset>`;
}

function renderService(key) {
  const svc = SERVICES[key];
  const name = getName();
  const heading = name ? `Hi ${esc(name)}, let's plan your ${svc.noun}.` : `Let's plan your ${svc.noun}.`;

  const view = $('#view-service');
  view.innerHTML = `<div>
    <button type="button" class="back" data-back>${ICONS.back}Back</button>
    <div class="svc-head">
      <span class="svc-icon">${ICONS[svc.icon]}</span>
      <div><p class="eyebrow">${esc(svc.name)}</p><h2 class="section-title title" tabindex="-1">${heading}</h2></div>
    </div>
    <p class="lead svc-intro">A few quick questions so we can prepare the right quotation for you.</p>
    ${svc.note ? `<p class="note">${esc(svc.note)}</p>` : ''}
    <form id="lead-form" novalidate>
      ${svc.fields.map(fieldHtml).join('')}
      <input type="checkbox" name="botcheck" class="hp" tabindex="-1" autocomplete="off" aria-hidden="true">
      <div class="submit-wrap">
        <button type="submit" class="btn btn-primary">Get my quotation</button>
        <p class="form-msg" role="alert" hidden></p>
        <p class="privacy">Your details are only used to prepare your quotation.</p>
      </div>
    </form>
  </div>`;

  wireForm(svc, $('#lead-form', view));
}


/* ---------- Form behaviour ---------- */
function clearError(fieldEl) {
  fieldEl.classList.remove('has-error');
  const e = fieldEl.querySelector('.err');
  if (e) e.textContent = '';
}
function setError(fieldEl, msg) {
  fieldEl.classList.add('has-error');
  fieldEl.querySelector('.err').textContent = msg;
}

function wireForm(svc, form) {
  const budgetField = svc.fields.find(f => f.id === 'budget' && f.byHomeType);

  form.addEventListener('change', (e) => {
    const t = e.target;
    const fieldEl = t.closest('[data-field]');

    if (t.name === 'homeType') {
      const sub = fieldEl.querySelector('[data-sub]');
      if (sub) {
        const show = t.value === 'Landed';
        sub.hidden = !show;
        if (!show) sub.querySelectorAll('input').forEach(i => { i.checked = false; });
      }
      if (budgetField) {
        // New home type → new budget ranges, previous budget choice is cleared
        const bEl = form.querySelector('[data-field="budget"]');
        bEl.querySelector('[data-opts]').innerHTML = budgetOptionsHtml(budgetField, t.value);
        clearError(bEl);
      }
    }

    if (t.name === 'location') {
      const other = fieldEl.querySelector('[data-other]');
      other.hidden = t.value !== 'Other';
      if (!other.hidden) other.querySelector('input').focus();
    }

    if (t.type === 'number') clampStepper(t);
    if (fieldEl && fieldEl.classList.contains('has-error') && !checkField(fieldFor(svc, fieldEl), new FormData(form))) clearError(fieldEl);
  });

  form.addEventListener('input', (e) => {
    const fieldEl = e.target.closest('[data-field]');
    if (fieldEl && fieldEl.classList.contains('has-error') && e.target.type !== 'number') {
      if (!checkField(fieldFor(svc, fieldEl), new FormData(form))) clearError(fieldEl);
    }
  });

  form.addEventListener('click', (e) => {
    const b = e.target.closest('[data-step]');
    if (!b) return;
    const input = b.parentElement.querySelector('input');
    input.value = (parseInt(input.value, 10) || 0) + Number(b.dataset.step);
    clampStepper(input);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    submitLead(svc, form);
  });
}

function fieldFor(svc, fieldEl) { return svc.fields.find(f => f.id === fieldEl.dataset.field); }

function clampStepper(input) {
  const min = Number(input.min), max = Number(input.max);
  let v = parseInt(input.value, 10);
  if (isNaN(v)) v = min;
  input.value = Math.min(max, Math.max(min, v));
}

// Returns an error message, or '' if the answer is fine
function checkField(f, fd) {
  if (!f) return '';
  switch (f.type) {
    case 'choice': {
      const v = fd.get(f.id);
      if (f.byHomeType && !fd.get('homeType')) return 'Choose your home type first, then pick a budget.';
      if (f.required && !v) return f.id === 'budget' ? 'Please choose a budget range.' : 'Please choose one option.';
      if (f.sub && v === f.sub.when && !fd.get(f.sub.id)) return 'Please choose how many storeys.';
      if (f.other && v === f.other && !trim(fd.get(f.id + 'Other'))) return 'Please type your area.';
      return '';
    }
    case 'multi':
    case 'swatches':
      return f.required && !fd.getAll(f.id).length ? 'Please choose at least one.' : '';
    case 'phone': {
      const raw = trim(fd.get('phone'));
      if (!raw) return 'Please enter your phone number.';
      if (!isValidPhone(raw)) return 'Please enter a valid Malaysian phone number, e.g. 012-345 6789.';
      return '';
    }
    case 'visit': {
      const d = trim(fd.get('visitDate'));
      if (d && d < earliestVisit()) return 'Please choose a date from tomorrow onwards.';
      if (!d && fd.get('visitTime')) return 'Please choose a date for your preferred time.';
      return '';
    }
    default:
      return '';
  }
}

function answerOf(f, fd) {
  switch (f.type) {
    case 'choice': {
      let v = trim(fd.get(f.id));
      if (f.sub && v === f.sub.when && fd.get(f.sub.id)) v += ` (${fd.get(f.sub.id)})`;
      if (f.other && v === f.other) v = `Other: ${trim(fd.get(f.id + 'Other'))}`;
      return v;
    }
    case 'multi':
    case 'swatches': return fd.getAll(f.id).join(', ');
    case 'visit': {
      const d = trim(fd.get('visitDate'));
      if (!d) return '';
      const t = trim(fd.get('visitTime'));
      return prettyDate(d) + (t ? `, ${t}` : '');
    }
    default: return trim(fd.get(f.id));
  }
}


/* ---------- Submit: email + WhatsApp ---------- */
let redirectTimer = null;

async function submitLead(svc, form) {
  const fd = new FormData(form);
  const msgEl = form.querySelector('.form-msg');

  // 1. Validate
  let firstBad = null;
  for (const f of svc.fields) {
    const fieldEl = form.querySelector(`[data-field="${f.id}"]`);
    const msg = checkField(f, fd);
    if (msg) { setError(fieldEl, msg); if (!firstBad) firstBad = fieldEl; }
    else clearError(fieldEl);
  }
  if (firstBad) {
    msgEl.textContent = 'Please check the highlighted questions.';
    msgEl.hidden = false;
    firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
    const focusable = firstBad.querySelector('input:not([type=hidden])');
    if (focusable) setTimeout(() => focusable.focus({ preventScroll: true }), 350);
    return;
  }
  msgEl.hidden = true;

  // 2. Collect answers (order matches the WhatsApp message)
  const name = getName();
  const rows = [['Service', svc.name], ['Name', name], ['Phone', trim(fd.get('phone'))]];
  svc.fields.forEach(f => { if (f.id !== 'phone') rows.push([f.summary, answerOf(f, fd)]); });

  const waText = `Hi ${CONFIG.businessName}, I'd like a quotation.\n` +
    rows.filter(([, v]) => v).map(([k, v]) => `• ${k}: ${v}`).join('\n');
  const waUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(waText)}`;

  // 3. Email via Web3Forms (skipped for bots; never blocks the thank-you screen)
  const btn = form.querySelector('[type=submit]');
  btn.disabled = true;
  btn.textContent = 'Sending…';
  if (!fd.get('botcheck')) await sendEmail(svc, name, rows, trim(fd.get('phone')));

  // 4. Thank you + WhatsApp
  showThanks(name, waUrl, answerOf(Q.visit(), fd));
}

async function sendEmail(svc, name, rows, phone) {
  if (!CONFIG.web3formsAccessKey) {
    console.warn('Web3Forms key is empty in CONFIG, so no email was sent. WhatsApp still works.');
    return false;
  }
  const payload = {
    access_key: CONFIG.web3formsAccessKey,
    subject: `New lead: ${svc.name} - ${name || 'No name given'}`,
    from_name: `${CONFIG.businessName} website`
  };
  rows.forEach(([k, v]) => { payload[k] = v || 'Not answered'; });
  payload['WhatsApp the customer'] = `https://wa.me/${toWhatsAppNumber(phone)}`;
  payload['Sent at'] = new Date().toLocaleString('en-MY', { timeZone: 'Asia/Kuala_Lumpur' });

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const data = await res.json().catch(() => ({}));
    if (!data.success) console.warn('Web3Forms did not accept the lead:', data.message || res.status);
    return !!data.success;
  } catch (err) {
    console.warn('Email could not be sent:', err);
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

function showThanks(name, waUrl, visit) {
  $('#thanks-title').textContent = name
    ? `Thank you for your interest, ${name}.`
    : 'Thank you for your interest.';
  $('#thanks-lead').textContent = visit
    ? `We've noted your site-visit request for ${visit}. Our representative will WhatsApp you shortly to confirm.`
    : 'Our representative will contact you shortly.';
  const btn = $('#wa-btn');
  btn.href = waUrl;
  btn.onclick = () => clearTimeout(redirectTimer);
  $('#redirect-note').textContent = 'Opening WhatsApp in a moment… If it doesn’t open, tap the green button.';

  showView('thanks');
  clearTimeout(redirectTimer);
  redirectTimer = setTimeout(() => { window.location.href = waUrl; }, CONFIG.redirectDelayMs);
}


/* ---------- Quote section views ---------- */
function showView(id, focus = true) {
  ['welcome', 'service', 'thanks'].forEach(v => { $('#view-' + v).hidden = v !== id; });
  $('#quote').scrollIntoView({ behavior: 'smooth', block: 'start' });
  const h = $('#view-' + id + ' .section-title');
  if (h && focus) h.focus({ preventScroll: true });
}

function openService(key) {
  if (!SERVICES[key]) return;
  clearTimeout(redirectTimer);
  renderService(key);
  showView('service');
}

function backToWelcome() {
  clearTimeout(redirectTimer);
  showView('welcome');
}

document.addEventListener('click', (e) => {
  const pick = e.target.closest('[data-pick]');
  if (pick) { e.preventDefault(); openService(pick.dataset.pick); return; }
  if (e.target.closest('[data-back]') || e.target.closest('[data-restart]')) backToWelcome();
});

// Old landing-page links (e.g. ads pointing to …/#/curtain) still open the right form
const ROUTE_KEY = ROUTES[location.hash.replace(/^#\/?/, '')];


/* ---------- Site-wide bits ---------- */
function wireSite() {
  const waGeneral = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(CONFIG.whatsappGreeting)}`;
  document.querySelectorAll('[data-wa]').forEach(a => { a.href = waGeneral; a.target = '_blank'; a.rel = 'noopener'; });
  const n = CONFIG.whatsappNumber;
  const pretty = n.startsWith('60') ? `+60 ${n.slice(2, 4)}-${n.slice(4, 7)} ${n.slice(7)}` : '+' + n;
  document.querySelectorAll('[data-phone]').forEach(el => { el.textContent = pretty; });
  document.querySelectorAll('[data-email]').forEach(a => { a.textContent = CONFIG.leadEmail; a.href = 'mailto:' + CONFIG.leadEmail; });
  document.querySelectorAll('[data-year]').forEach(el => { el.textContent = new Date().getFullYear(); });
}

fillIcons();
wireSite();
if (ROUTE_KEY) {
  renderService(ROUTE_KEY);
  ['welcome', 'thanks'].forEach(v => { $('#view-' + v).hidden = true; });
  $('#view-service').hidden = false;
  const jump = () => window.scrollTo({ top: $('#quote').getBoundingClientRect().top + window.scrollY - 96, behavior: 'instant' });
  if (document.readyState === 'complete') jump();
  else window.addEventListener('load', () => setTimeout(jump, 50));
}

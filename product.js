/* ═══════════════════════════════════════════════
   CHRONOS — product.js
   Handles: product page · basket · payment flow
   ═══════════════════════════════════════════════ */

'use strict';

/* ── WATCH DATA ─────────────────────────────────
   Single source of truth — same data drives
   both the product page and basket.
   ──────────────────────────────────────────────── */
const WATCHES = [
  {
    id: 1,
    name:  'Submariner Elite',
    cat:   'Submariner Series',
    price: 42500,
    badge: 'New Arrival',
    desc:  'The ultimate tool watch, reimagined for the modern connoisseur. Oystersteel case 41mm, unidirectional bezel with Cerachrom insert, waterproof to 300 metres. Powered by the in-house Calibre 3235 with 70-hour power reserve.',
    img:   'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Midnight Black', hex: '#1a1a1a' },
      { name: 'Oystersteel Blue', hex: '#1a3a5e' },
      { name: 'Deep Green', hex: '#1a3a2e' },
      { name: 'Graphite', hex: '#4a4a4a' },
    ],
    specs: { 'Case': '41mm Oystersteel', 'Movement': 'Calibre 3235', 'Power Reserve': '70 hours', 'Water Resistance': '300m / 1000ft', 'Crystal': 'Sapphire' },
  },
  {
    id: 2,
    name:  'Perpetual Monarch',
    cat:   'Day-Date Prestige',
    price: 89000,
    badge: 'Signature',
    desc:  'The ultimate expression of prestige. 18ct gold case, diamond-set bezel, President bracelet. Worn by presidents, chosen by legends. Powered by Calibre 3255 with a 70-hour power reserve and COSC certified precision.',
    img:   'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Yellow Gold', hex: '#c9a84c' },
      { name: 'White Gold', hex: '#d8d8d8' },
      { name: 'Rose Everose', hex: '#c97050' },
      { name: 'Platinum', hex: '#a0a8b0' },
    ],
    specs: { 'Case': '40mm 18ct Gold', 'Movement': 'Calibre 3255', 'Power Reserve': '70 hours', 'Bracelet': 'President', 'Crystal': 'Sapphire' },
  },
  {
    id: 3,
    name:  'Explorer Noir',
    cat:   'Explorer Series',
    price: 31200,
    badge: 'Limited',
    desc:  'Black ceramic bezel, matte black dial, luminescent hands. Born from decades of conquest — Everest, the poles, the deepest jungles. The watch that never fails. Powered by Calibre 3132 with 48-hour power reserve.',
    img:   'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Matte Black', hex: '#111111' },
      { name: 'Anthracite', hex: '#2e2e2e' },
      { name: 'Slate Grey', hex: '#5a5a5a' },
    ],
    specs: { 'Case': '39mm Oystersteel', 'Movement': 'Calibre 3132', 'Power Reserve': '48 hours', 'Water Resistance': '100m', 'Crystal': 'Sapphire' },
  },
  {
    id: 4,
    name:  'Datejust Ivory',
    cat:   'Datejust Series',
    price: 28750,
    badge: 'Classic',
    desc:  'Mother-of-pearl dial with diamond hour markers, Jubilee bracelet, fluted bezel. Timeless elegance, always flawless. The Datejust — the first self-winding waterproof chronometer wristwatch with a date window.',
    img:   'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Ivory Pearl', hex: '#f5f0e8' },
      { name: 'Champagne', hex: '#d4aa70' },
      { name: 'Pale Rose', hex: '#e8c4c4' },
      { name: 'Sky Blue', hex: '#b0c8e0' },
    ],
    specs: { 'Case': '36mm Oystersteel', 'Movement': 'Calibre 3235', 'Power Reserve': '70 hours', 'Bracelet': 'Jubilee', 'Crystal': 'Sapphire' },
  },
  {
    id: 5,
    name:  'Yacht-Master Gold',
    cat:   'Yacht-Master Series',
    price: 67900,
    badge: 'Exclusive',
    desc:  '18ct yellow gold case and bracelet, bidirectional rotating bezel with platinum insert and raised numerals and graduations. Luxury on the open water. Crafted for those who navigate by their own compass.',
    img:   'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1614164185128-e4ec99c436d7?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Yellow Gold', hex: '#c9a84c' },
      { name: 'Rose Gold', hex: '#c97050' },
      { name: 'White Gold', hex: '#d8d8d8' },
    ],
    specs: { 'Case': '40mm 18ct Gold', 'Movement': 'Calibre 3235', 'Power Reserve': '70 hours', 'Bracelet': 'Oyster Gold', 'Crystal': 'Sapphire' },
  },
  {
    id: 6,
    name:  'GMT Master Jade',
    cat:   'GMT-Master Series',
    price: 55300,
    badge: 'Rare',
    desc:  'Emerald green Cerachrom ceramic bezel, dual-timezone capability, brushed and polished Jubilee bracelet. The watch of world-class travelers. Track two time zones simultaneously with surgical precision.',
    img:   'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1617043786394-f977fa12eddf?w=200&q=80&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Jade Green', hex: '#1a5a3a' },
      { name: 'Forest', hex: '#1a3a2e' },
      { name: 'Black', hex: '#111111' },
      { name: 'Pepsi (Blue/Red)', hex: '#1a2a5e' },
    ],
    specs: { 'Case': '40mm Oystersteel', 'Movement': 'Calibre 3285', 'Power Reserve': '70 hours', 'Bracelet': 'Jubilee', 'Crystal': 'Sapphire' },
  },
  {
    id: 7,
    name:  'Sky-Dweller Rose',
    cat:   'Sky-Dweller Series',
    price: 73200,
    badge: 'Prestige',
    desc:  '18ct Everose gold with a sophisticated annual calendar and dual timezone ring command bezel. For those who travel first class. The Sky-Dweller combines a suite of complications in an elegantly intuitive design.',
    img:   'https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1585123334904-845d60e97b29?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Everose Gold', hex: '#c97050' },
      { name: 'Champagne', hex: '#d4aa70' },
      { name: 'White Gold', hex: '#d8d8d8' },
    ],
    specs: { 'Case': '42mm 18ct Everose', 'Movement': 'Calibre 9001', 'Power Reserve': '72 hours', 'Bracelet': 'Oyster', 'Crystal': 'Sapphire' },
  },
  {
    id: 8,
    name:  'Milgauss Phantom',
    cat:   'Milgauss Series',
    price: 38900,
    badge: 'Heritage',
    desc:  'Engineered to resist magnetic fields up to 1,000 gauss. Black Z-Blue dial with orange lightning bolt second hand — an icon of scientific precision. The choice of physicists, engineers, and discerning collectors.',
    img:   'https://images.unsplash.com/photo-1627123424574-724758594785?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1627123424574-724758594785?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Z-Blue', hex: '#1a3a6e' },
      { name: 'Phantom Black', hex: '#111111' },
      { name: 'White', hex: '#f0f0f0' },
    ],
    specs: { 'Case': '40mm Oystersteel', 'Movement': 'Calibre 3131', 'Power Reserve': '48 hours', 'Magnetic Resistance': '1,000 gauss', 'Crystal': 'Sapphire' },
  },
  {
    id: 9,
    name:  'Cosmograph Daytona',
    cat:   'Cosmograph Series',
    price: 92000,
    badge: 'Limited',
    desc:  'Platinum case, black ceramic bezel, panda-style dial. The watch of motorsport legends. Features a tachymetric scale for measuring average speeds — a chronograph of breathtaking beauty and engineering.',
    img:   'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1612817288484-6f916006741a?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Panda White', hex: '#f0f0f0' },
      { name: 'Black', hex: '#111111' },
      { name: 'Meteorite', hex: '#6a6a7a' },
    ],
    specs: { 'Case': '40mm Platinum', 'Movement': 'Calibre 4130', 'Power Reserve': '72 hours', 'Functions': 'Chronograph', 'Crystal': 'Sapphire' },
  },
  {
    id: 10,
    name:  'Pearlmaster Ivory',
    cat:   'Pearlmaster Series',
    price: 64500,
    badge: 'Bespoke',
    desc:  'Diamond-set bezel with graduated diamonds, mother-of-pearl dial with diamond hour markers, 18ct white gold Pearlmaster bracelet. Feminine power expressed through the finest jewellery watchmaking.',
    img:   'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1548171915-e79a380a2a4b?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Ivory Pearl', hex: '#f5f0e8' },
      { name: 'Pink Pearl', hex: '#e8c4c4' },
      { name: 'Champagne', hex: '#d4aa70' },
    ],
    specs: { 'Case': '34mm 18ct White Gold', 'Movement': 'Calibre 2236', 'Power Reserve': '55 hours', 'Setting': '96 Diamonds', 'Crystal': 'Sapphire' },
  },
  {
    id: 11,
    name:  'Explorer Midnight',
    cat:   'Explorer II Series',
    price: 33750,
    badge: 'New',
    desc:  'Orange anodised aluminium 24-hour bezel, white lacquer dial, fixed 24-hour hand. Engineered for polar explorers and cave divers where daylight is absent. The definitive watch for pushing human limits.',
    img:   'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1434056886845-dac89ffe9b56?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'White Lacquer', hex: '#f0f0f0' },
      { name: 'Black Dial', hex: '#111111' },
    ],
    specs: { 'Case': '42mm Oystersteel', 'Movement': 'Calibre 3187', 'Power Reserve': '48 hours', 'Water Resistance': '100m', 'Crystal': 'Sapphire' },
  },
  {
    id: 12,
    name:  'Deepsea Challenger',
    cat:   'Sea-Dweller Series',
    price: 49800,
    badge: 'Rare',
    desc:  'Waterproof to an extraordinary 3,900 metres. Triple-lock crown, helium escape valve, Ringlock system case architecture. The deepest dive watch ever made — born from the same mission that reached the Mariana Trench.',
    img:   'https://images.unsplash.com/photo-1606744824163-985d376605aa?w=800&q=90&auto=format&fit=crop',
    thumbs: [
      'https://images.unsplash.com/photo-1606744824163-985d376605aa?w=200&q=80&auto=format&fit=crop',
    ],
    colours: [
      { name: 'Deep Blue', hex: '#0a1a3a' },
      { name: 'Ocean Black', hex: '#111111' },
      { name: 'D-Blue', hex: '#1a2a4a' },
    ],
    specs: { 'Case': '44mm Oystersteel', 'Movement': 'Calibre 3135', 'Power Reserve': '48 hours', 'Water Resistance': '3,900m', 'Crystal': 'Sapphire' },
  },
];

/* ── BASKET STATE ─────────────────────────────── */
function getBasket() {
  try { return JSON.parse(localStorage.getItem('chronosBasket') || '[]'); }
  catch { return []; }
}
function saveBasket(b) {
  localStorage.setItem('chronosBasket', JSON.stringify(b));
}
function basketCount() {
  return getBasket().reduce((s, i) => s + i.qty, 0);
}
function fmtPrice(n) {
  return '$' + n.toLocaleString('en-US');
}

/* ── UPDATE BASKET ICON ───────────────────────── */
function updateBasketIcon() {
  const cnt = basketCount();
  document.querySelectorAll('#basketCount').forEach(el => {
    el.textContent = cnt;
    el.style.display = cnt > 0 ? 'flex' : 'none';
  });
}

/* ── CURSOR (shared) ──────────────────────────── */
function initCursor() {
  if (!window.matchMedia('(pointer:fine)').matches) {
    ['cursorDot','cursorRing'].forEach(id => {
      const el = document.getElementById(id);
      if (el) el.style.display = 'none';
    });
    return;
  }
  const dot  = document.getElementById('cursorDot');
  const ring = document.getElementById('cursorRing');
  if (!dot || !ring) return;
  let mx=0,my=0,rx=0,ry=0;
  window.addEventListener('mousemove', e => {
    mx=e.clientX; my=e.clientY;
    dot.style.transform = `translate(calc(${mx}px - 50%), calc(${my}px - 50%))`;
  }, { passive:true });
  (function loop() {
    rx += (mx-rx)*0.1; ry += (my-ry)*0.1;
    ring.style.transform = `translate(calc(${rx}px - 50%), calc(${ry}px - 50%))`;
    requestAnimationFrame(loop);
  })();
}

/* ── HAMBURGER (shared) ───────────────────────── */
function initHamburger() {
  const ham = document.getElementById('hamburger');
  const mob = document.getElementById('mobileMenu');
  if (!ham || !mob) return;
  ham.addEventListener('click', () => {
    const o = ham.classList.toggle('open');
    mob.classList.toggle('open', o);
    document.body.style.overflow = o ? 'hidden' : '';
  });
  document.querySelectorAll('.mob-link').forEach(l => {
    l.addEventListener('click', () => {
      ham.classList.remove('open');
      mob.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ═══════════════════════════════════════
   PRODUCT PAGE LOGIC
   ═══════════════════════════════════════ */
function initProductPage() {
  const params = new URLSearchParams(window.location.search);
  const id     = parseInt(params.get('id')) || 1;
  const watch  = WATCHES.find(w => w.id === id) || WATCHES[0];

  // Update page title
  document.title = `CHRONOS | ${watch.name}`;

  // Breadcrumb
  document.getElementById('bcName').textContent = watch.name;

  // Main image
  document.getElementById('pdMainImg').src = watch.img;
  document.getElementById('pdMainImg').alt = watch.name;

  // Thumbnails
  const thumbsEl = document.getElementById('pdThumbs');
  watch.thumbs.forEach((src, i) => {
    const img = document.createElement('img');
    img.src = src; img.alt = watch.name;
    img.className = i === 0 ? 'active' : '';
    img.addEventListener('click', () => {
      document.getElementById('pdMainImg').src = src;
      thumbsEl.querySelectorAll('img').forEach(t => t.classList.remove('active'));
      img.classList.add('active');
      gsap.from('#pdMainImg', { opacity: 0.3, scale: 1.04, duration: 0.4, ease: 'power2.out' });
    });
    thumbsEl.appendChild(img);
  });

  // Info
  document.getElementById('pdCat').textContent   = watch.cat;
  document.getElementById('pdName').textContent  = watch.name;
  document.getElementById('pdPrice').textContent = fmtPrice(watch.price);
  document.getElementById('pdDesc').textContent  = watch.desc;
  document.getElementById('pdBadge').textContent = watch.badge;

  // Specs
  const specsEl = document.getElementById('pdSpecs');
  Object.entries(watch.specs).forEach(([k, v]) => {
    const row = document.createElement('div');
    row.className = 'spec-row';
    row.innerHTML = `<span>${k}</span><strong>${v}</strong>`;
    specsEl.appendChild(row);
  });

  // Colours
  let selectedColour = watch.colours[0];
  document.getElementById('colourName').textContent = selectedColour.name;
  const coloursEl = document.getElementById('pdColours');
  watch.colours.forEach((col, i) => {
    const btn = document.createElement('button');
    btn.className = 'colour-swatch' + (i === 0 ? ' active' : '');
    btn.style.background = col.hex;
    btn.title = col.name;
    btn.addEventListener('click', () => {
      selectedColour = col;
      document.getElementById('colourName').textContent = col.name;
      coloursEl.querySelectorAll('.colour-swatch').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      gsap.from('#colourName', { opacity: 0, y: 6, duration: 0.3, ease: 'power2.out' });
    });
    coloursEl.appendChild(btn);
  });

  // Quantity
  let qty = 1;
  document.getElementById('qtyMinus').addEventListener('click', () => {
    if (qty > 1) { qty--; document.getElementById('qtyVal').textContent = qty; }
  });
  document.getElementById('qtyPlus').addEventListener('click', () => {
    qty++; document.getElementById('qtyVal').textContent = qty;
  });

  // Wishlist
  document.getElementById('pdWish').addEventListener('click', function() {
    this.classList.toggle('on');
    gsap.fromTo(this, { scale:1 }, { scale:1.35, duration:0.18, yoyo:true, repeat:1 });
  });

  // Add to basket — requires auth
  document.getElementById('addToBasket').addEventListener('click', () => {
    if (window.Auth && !window.Auth.gate(window.location.href)) return;
    const basket = getBasket();
    const key = `${watch.id}-${selectedColour.name}`;
    const existing = basket.find(i => i.key === key);

    if (existing) {
      existing.qty += qty;
    } else {
      basket.push({
        key,
        id:      watch.id,
        name:    watch.name,
        cat:     watch.cat,
        price:   watch.price,
        img:     watch.img,
        colour:  selectedColour.name,
        colourHex: selectedColour.hex,
        qty,
      });
    }
    saveBasket(basket);
    updateBasketIcon();

    // Confirm animation
    const confirm = document.getElementById('pdConfirm');
    confirm.classList.add('show');
    gsap.from(confirm, { y: 10, opacity: 0, duration: 0.4, ease: 'back.out(1.4)' });
    setTimeout(() => confirm.classList.remove('show'), 3500);
  });

  // Entrance animation
  gsap.from('.pd-gallery', { x: -40, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.1 });
  gsap.from('.pd-info > *', { y: 24, opacity: 0, duration: 0.7, stagger: 0.08, ease: 'power3.out', delay: 0.2 });
}

/* ═══════════════════════════════════════
   BASKET PAGE LOGIC
   ═══════════════════════════════════════ */
function initBasketPage() {
  let currentStep = 1;

  function renderSummary(containerId, totalId) {
    const basket = getBasket();
    const el     = document.getElementById(containerId);
    const totEl  = document.getElementById(totalId);
    if (!el) return;
    el.innerHTML = '';
    let total = 0;
    basket.forEach(item => {
      const sub = item.price * item.qty;
      total += sub;
      const row = document.createElement('div');
      row.className = 'summary-row';
      row.innerHTML = `
        <span>${item.name} <small>(${item.colour})</small> × ${item.qty}</span>
        <span>${fmtPrice(sub)}</span>
      `;
      el.appendChild(row);
    });
    if (totEl) totEl.textContent = fmtPrice(total);
    return total;
  }

  function renderBasketItems() {
    const basket = getBasket();
    const el     = document.getElementById('basketItems');
    const empty  = document.getElementById('basketEmpty');

    if (!basket.length) {
      el.style.display   = 'none';
      empty.style.display = 'flex';
      document.getElementById('toDetailsBtn').style.display = 'none';
      return;
    }

    el.style.display   = 'block';
    empty.style.display = 'none';
    document.getElementById('toDetailsBtn').style.display = 'flex';
    el.innerHTML = '';

    basket.forEach(item => {
      const card = document.createElement('div');
      card.className = 'basket-item';
      card.innerHTML = `
        <div class="bi-img">
          <img src="${item.img}" alt="${item.name}" loading="lazy"/>
        </div>
        <div class="bi-info">
          <p class="bi-cat">${item.cat}</p>
          <h3 class="bi-name">${item.name}</h3>
          <div class="bi-colour">
            <span class="bi-colour-dot" style="background:${item.colourHex}"></span>
            ${item.colour}
          </div>
          <div class="bi-row">
            <div class="bi-qty">
              <button class="qty-btn bqty-m" data-key="${item.key}"><i class="fas fa-minus"></i></button>
              <span>${item.qty}</span>
              <button class="qty-btn bqty-p" data-key="${item.key}"><i class="fas fa-plus"></i></button>
            </div>
            <span class="bi-price">${fmtPrice(item.price * item.qty)}</span>
          </div>
        </div>
        <button class="bi-remove" data-key="${item.key}"><i class="fas fa-times"></i></button>
      `;
      el.appendChild(card);

      // Animate in
      gsap.from(card, { x: -30, opacity: 0, duration: 0.5, ease: 'power2.out' });
    });

    // Qty events
    el.querySelectorAll('.bqty-m').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = getBasket();
        const item = b.find(i => i.key === btn.dataset.key);
        if (item && item.qty > 1) { item.qty--; saveBasket(b); }
        else if (item) { saveBasket(b.filter(i => i.key !== btn.dataset.key)); }
        refresh();
      });
    });
    el.querySelectorAll('.bqty-p').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = getBasket();
        const item = b.find(i => i.key === btn.dataset.key);
        if (item) { item.qty++; saveBasket(b); }
        refresh();
      });
    });
    el.querySelectorAll('.bi-remove').forEach(btn => {
      btn.addEventListener('click', () => {
        const b = getBasket().filter(i => i.key !== btn.dataset.key);
        saveBasket(b);
        refresh();
      });
    });
  }

  function refresh() {
    renderBasketItems();
    renderSummary('summaryRows',  'summaryTotal');
    renderSummary('summaryRows2', 'summaryTotal2');
    renderSummary('summaryRows3', 'summaryTotal3');
    updateBasketIcon();
  }

  function setStep(n) {
    currentStep = n;
    [1,2,3,4].forEach(s => {
      const ind   = document.getElementById(`step${s}Ind`);
      const panel = document.getElementById(['panelBasket','panelDetails','panelPayment','panelConfirm'][s-1]);
      if (ind) ind.classList.toggle('active', s <= n);
      if (panel) {
        panel.classList.toggle('hidden', s !== n);
        if (s === n) gsap.from(panel, { y: 20, opacity: 0, duration: 0.45, ease: 'power2.out' });
      }
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Step nav
  document.getElementById('toDetailsBtn').addEventListener('click', () => {
    if (window.Auth && !window.Auth.gate(window.location.href)) return;
    if (!getBasket().length) return;
    setStep(2);
  });
  document.getElementById('backToBasket').addEventListener('click', () => setStep(1));
  document.getElementById('toPaymentBtn').addEventListener('click', () => {
    const first = document.getElementById('detFirst').value.trim();
    const email = document.getElementById('detEmail').value.trim();
    if (!first || !email) {
      alert('Please fill in at least your name and email.');
      return;
    }
    setStep(3);
    // Bank reference
    document.getElementById('bankRef').textContent = 'CHR-' + Date.now().toString().slice(-6);
  });
  document.getElementById('backToDetails').addEventListener('click', () => setStep(2));

  // Payment method tabs
  document.querySelectorAll('.pay-method').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.pay-method').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      ['card','bank','crypto'].forEach(m => {
        const el = document.getElementById('method' + m.charAt(0).toUpperCase() + m.slice(1));
        if (el) el.classList.toggle('hidden', m !== btn.dataset.method);
      });
    });
  });

  // Live card preview
  const cardNum    = document.getElementById('cardNum');
  const cardHolder = document.getElementById('cardHolder');
  const cardExpiry = document.getElementById('cardExpiry');

  if (cardNum) {
    cardNum.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g,'').slice(0,16);
      v = v.match(/.{1,4}/g)?.join(' ') || v;
      e.target.value = v;
      document.getElementById('cardDisp').textContent = v || '•••• •••• •••• ••••';
    });
  }
  if (cardHolder) {
    cardHolder.addEventListener('input', e => {
      document.getElementById('holderDisp').textContent = e.target.value.toUpperCase() || 'YOUR NAME';
    });
  }
  if (cardExpiry) {
    cardExpiry.addEventListener('input', e => {
      let v = e.target.value.replace(/\D/g,'');
      if (v.length >= 2) v = v.slice(0,2) + '/' + v.slice(2);
      e.target.value = v.slice(0,5);
      document.getElementById('expiryDisp').textContent = e.target.value || 'MM/YY';
    });
  }

  // Place order
  document.getElementById('placeOrderBtn').addEventListener('click', () => {
    const method = document.querySelector('.pay-method.active')?.dataset.method;
    if (method === 'card') {
      const num = document.getElementById('cardNum').value.replace(/\s/g,'');
      const cvv = document.getElementById('cardCvv').value;
      if (num.length < 16 || !document.getElementById('cardHolder').value || !document.getElementById('cardExpiry').value || cvv.length < 3) {
        alert('Please complete all card details.');
        return;
      }
    }

    // Clear basket
    localStorage.removeItem('chronosBasket');

    // Confirmation
    const ref = 'CHR-' + Date.now().toString().slice(-6);
    document.getElementById('confirmRef').textContent = ref;
    setStep(4);
    updateBasketIcon();

    // Celebrate
    gsap.from('.confirm-icon', { scale: 0, rotation: -180, duration: 0.8, ease: 'back.out(1.8)' });
    gsap.from('.confirm-wrap > *', { y: 30, opacity: 0, duration: 0.7, stagger: 0.12, ease: 'power3.out', delay: 0.3 });
  });

  refresh();
  setStep(1);
}

/* ═══════════════════════════════════════
   MAIN — detect which page we're on
   ═══════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initHamburger();
  updateBasketIcon();

  if (document.getElementById('productPage'))  initProductPage();
  if (document.querySelector('.basket-page'))  initBasketPage();

  /* ── INDEX PAGE: make watch cards navigate to product page ── */
  if (document.querySelector('.grid-watches')) {
    document.querySelectorAll('.wcard[data-id]').forEach(card => {
      const id = card.getAttribute('data-id');

      /* clicking the photo or name navigates to product page */
      card.querySelector('.wphoto img')?.addEventListener('click', () => {
        window.location.href = `product.html?id=${id}`;
      });
      card.querySelector('.wname')?.addEventListener('click', () => {
        window.location.href = `product.html?id=${id}`;
      });
      card.querySelector('.wcat')?.addEventListener('click', () => {
        window.location.href = `product.html?id=${id}`;
      });

      /* make photo and name show pointer cursor */
      ['.wphoto img', '.wname', '.wcat'].forEach(sel => {
        const el = card.querySelector(sel);
        if (el) el.style.cursor = 'pointer';
      });
    });
  }
});
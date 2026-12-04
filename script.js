/* ===== Lahore Meat – script.js ===== */
const WA = '923280446790';          // WhatsApp number (international format)
const PHONE = '0328 0446790';
const DELIVERY = 350;               // Mutton / Beef / Frozen Chicken delivery charges
const INSTA = 'https://www.instagram.com/lahoremeat/';
const FB = 'https://www.facebook.com/lahoremeat1/';
const LINKEDIN = 'https://www.linkedin.com/company/lahore-meat/home/';
const TIKTOK = 'https://www.tiktok.com/@lahoremeat?lang=en';
const PINTEREST = 'https://www.pinterest.com/meatlahoree/';
const YOUTUBE = 'https://www.youtube.com/@meatlahore';
/* Bank details shown to customer after placing an order */
const BANK = { title: 'Lahore Meat', number: '55745003169171', iban: 'PK78ALFH5574005003169171', bank: 'Bank Alfalah' };
/* Cut options (mutton & beef) */
const CUTS = [
  ['', 'Regular (koi special cut nahi)'],
  ['Karahi Cut', 'Karahi Cut'],
  ['Curry / Salan Cut', 'Curry / Salan Cut'],
  ['Biryani / Pulao Cut', 'Biryani / Pulao Cut'],
  ['Choti Boti (Small Pieces)', 'Choti Boti (Small Pieces)'],
  ['Bari Boti (Large Pieces)', 'Bari Boti (Large Pieces)'],
  ['Chops / Steaks', 'Chops / Steaks'],
  ['Sabut (Whole Piece)', 'Sabut (Whole Piece)']
];
const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const cutOptions = sel => CUTS.map(([v, l]) => `<option value="${esc(v)}"${v === sel ? ' selected' : ''}>${esc(l)}</option>`).join('');
const SHOPS = [
  'Shop 1: Al Latif Center, 40 Main Boulevard Gulberg, Block D1, Gulberg III',
  'Shop 2: DHA Phase 3',
  'Shop 3: Shadbagh'
];

/* ---------- Products ---------- */
const PRODUCTS = [
  // Mutton – Rs. 3200 / kg
  { id: 'm1', cat: 'mutton', name: 'Regular Mutton', price: 3200, img: 'mutton-regular.jpg' },
  { id: 'm2', cat: 'mutton', name: 'Mutton Mince (Qeema)', price: 3200, img: 'mutton-minceqeema.jpg' },
  { id: 'm3', cat: 'mutton', name: 'Mutton Raan (Leg)', price: 3200, img: 'mutton-raan-leg.jpg' },
  { id: 'm4', cat: 'mutton', name: 'Mutton Seena (Chest)', price: 3200, img: 'mutton-seena-chest.jpg' },
  { id: 'm5', cat: 'mutton', name: 'Mutton Neck', price: 3200, img: 'mutton-neck.jpg' },
  { id: 'm6', cat: 'mutton', name: 'Mutton Chaamp (Ribs)', price: 3200, img: 'mutton-chaamp-ribs.jpg' },
  { id: 'm7', cat: 'mutton', name: 'Mutton Back Chop (Puth)', price: 3200, img: 'mutton-backchopputh.jpg' },
  { id: 'm8', cat: 'mutton', name: 'Mutton Dasti (Shoulder)', price: 3200, img: 'mutton-dastishoulder.jpg' },
  // Beef
  { id: 'b1', cat: 'beef', name: 'Beef With Bone', price: 1700, img: 'beef-withbone.jpg' },
  { id: 'b2', cat: 'beef', name: 'Beef Boneless', price: 1900, img: 'beef-boneless.jpg' },
  { id: 'b3', cat: 'beef', name: 'Beef Raan (Leg)', price: 1500, img: 'beef-raanleg.jpg' },
  { id: 'b4', cat: 'beef', name: 'Beef Seena (Chest)', price: 1500, img: 'beef-seenachest.jpg' },
  { id: 'b5', cat: 'beef', name: 'Beef Neck', price: 1500, img: 'beef-neck.jpeg' },
  { id: 'b6', cat: 'beef', name: 'Beef Chaamp (Ribs)', price: 1500, img: 'beef-chaampribs.jpg' },
  { id: 'b7', cat: 'beef', name: 'Beef Back Chop (Puth)', price: 1500, img: 'beef-backchopputh.jpg' },
  { id: 'b8', cat: 'beef', name: 'Beef Dasti (Shoulder)', price: 1500, img: 'beef-dastishoulder.jpg' },
  // Frozen chicken
  { id: 'c1', cat: 'chicken', name: 'Chicken Burger Patty', price: 650, img: 'chicken-bargar-petty.jpg', unit: 'pack', note: '6 pieces (1 patty = 80–100 g)' },
  { id: 'c2', cat: 'chicken', name: 'Chicken Nuggets', price: 650, img: 'chicken-nuggets.jpg', unit: 'pack', note: 'Half kg pack' },
  // Aqiqah
  { id: 'a1', cat: 'aqiqah', name: 'Aqiqah Bakra 12–14 kg', price: 55000, img: 'aqiqah-bakra12-14kg.jpg', unit: 'bakra', note: 'Weight: 12–14 kg' },
  { id: 'a2', cat: 'aqiqah', name: 'Aqiqah Bakra 14–15 kg', price: 60000, img: 'aqiqah-bakra14-15kg.jpg', unit: 'bakra', note: 'Weight: 14–15 kg' },
  { id: 'a3', cat: 'aqiqah', name: 'Aqiqah Bakra 15–16 kg', price: 65000, img: 'aqiqah-bakra15-16kg.jpg', unit: 'bakra', note: 'Weight: 15–16 kg' }
];
const byId = id => PRODUCTS.find(p => p.id === id);
const isKg = p => !p.unit;
const hasCuts = p => (p.cat === 'mutton' || p.cat === 'beef') && !/Mince/i.test(p.name);
const step = p => (isKg(p) ? 0.5 : 1);
const fmt = n => 'Rs. ' + Number(n).toLocaleString('en-PK');
const qtyLabel = (p, q) => (isKg(p) ? q + ' kg' : q + ' ' + p.unit + (q > 1 ? 's' : ''));

/* ---------- Cart (saved in browser) ---------- */
/* cart = { 'm1|Karahi Cut': { id:'m1', cut:'Karahi Cut', qty:1.5 } } – same item with different cuts = separate lines */
let cart = {};
try { cart = JSON.parse(localStorage.getItem('lm_cart2')) || {}; } catch (e) { cart = {}; }
const saveCart = () => { try { localStorage.setItem('lm_cart2', JSON.stringify(cart)); } catch (e) {} updateCart(); };
const lineKey = (id, cut) => id + '|' + (cut || '');
const lines = () => Object.entries(cart).filter(([, l]) => byId(l.id));

function addToCart(id, qty, cut) {
  const k = lineKey(id, cut);
  if (cart[k]) cart[k].qty = +(cart[k].qty + qty).toFixed(1);
  else cart[k] = { id, cut: cut || '', qty };
  saveCart();
  showAddPopup(byId(id), cut);
}

function showAddPopup(p, cut) {
  const pop = document.getElementById('addPopup'); if (!pop) return;
  document.getElementById('apText').innerHTML = `<b>${esc(p.name)}</b> cart mein add ho gaya${cut ? ` <small>(${esc(cut)})</small>` : ''}`;
  pop.classList.add('open');
}
const hideAddPopup = () => { const pop = document.getElementById('addPopup'); if (pop) pop.classList.remove('open'); };

function cartTotals() {
  let sub = 0, needDelivery = false;
  lines().forEach(([, l]) => {
    const p = byId(l.id);
    sub += p.price * l.qty;
    if (p.cat !== 'aqiqah') needDelivery = true;
  });
  const delivery = needDelivery ? DELIVERY : 0;
  return { sub, delivery, total: sub + delivery };
}

function updateCart() {
  const count = document.getElementById('cartCount');
  const box = document.getElementById('cartItems');
  const ls = lines();
  if (count) count.textContent = ls.length;
  if (!box) return;
  box.innerHTML = ls.length ? ls.map(([k, l]) => {
    const p = byId(l.id);
    return `<div class="ci"><div class="ci-main">
        <strong>${p.name}</strong>
        <small>${qtyLabel(p, l.qty)} × ${fmt(p.price)}</small>
        ${hasCuts(p) ? `<label class="cut-lbl">Cut (kata): <select class="cut-sel" data-k="${esc(k)}">${cutOptions(l.cut)}</select></label>` : ''}
        <div class="ci-qty"><button type="button" data-q="-1" data-k="${esc(k)}" aria-label="Kam">−</button><span>${qtyLabel(p, l.qty)}</span><button type="button" data-q="1" data-k="${esc(k)}" aria-label="Zyada">+</button></div>
      </div>
      <div class="ci-side">${fmt(p.price * l.qty)}<br><button type="button" data-rm="${esc(k)}">Remove</button></div></div>`;
  }).join('') : '<p class="empty">Aap ka cart khali hai.</p>';
  box.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => removeItem(b.dataset.rm));
  box.querySelectorAll('.cut-sel').forEach(sel => sel.onchange = () => changeCut(sel.dataset.k, sel.value));
  box.querySelectorAll('[data-q]').forEach(b => b.onclick = () => changeQty(b.dataset.k, +b.dataset.q));
  const t = cartTotals();
  document.getElementById('cSub').textContent = fmt(t.sub);
  document.getElementById('cDel').textContent = t.delivery ? fmt(t.delivery) : 'Free';
  document.getElementById('cTotal').textContent = fmt(t.total);
}
function removeItem(k) { delete cart[k]; saveCart(); }
function changeQty(k, d) {
  const l = cart[k]; if (!l) return;
  const p = byId(l.id);
  l.qty = +(l.qty + step(p) * d).toFixed(1);
  if (l.qty < step(p)) delete cart[k];
  saveCart();
}
function changeCut(k, newCut) {
  const l = cart[k]; if (!l) return;
  const nk = lineKey(l.id, newCut);
  if (nk === k) return;
  if (cart[nk]) cart[nk].qty = +(cart[nk].qty + l.qty).toFixed(1);
  else cart[nk] = { id: l.id, cut: newCut, qty: l.qty };
  delete cart[k];
  saveCart();
}
const toggleCart = open => {
  document.getElementById('drawer').classList.toggle('open', open);
  document.getElementById('overlay').classList.toggle('open', open);
};

/* ---------- Checkout: confirm screen (bank details) + WhatsApp ---------- */
let pending = null;   // order waiting for confirmation

function buildOrder() {
  const ls = lines();
  if (!ls.length) { alert('Pehle koi product cart mein add karein.'); return null; }
  const name = document.getElementById('cName').value.trim();
  const addr = document.getElementById('cAddr').value.trim();
  const note = document.getElementById('cNote').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  if (!name || !addr) { alert('Barah-e-karam apna naam aur address likhein.'); return null; }
  return { name, addr, phone, note, items: ls.map(([, l]) => ({ ...l })), totals: cartTotals() };
}

function orderMessage(o) {
  let msg = '*NEW ORDER – LAHORE MEAT*\n\n';
  msg += `*Name:* ${o.name}\n*Address:* ${o.addr}\n`;
  if (o.phone) msg += `*Phone:* ${o.phone}\n`;
  if (o.note) msg += `*Requirements / Cuts:* ${o.note}\n`;
  msg += '\n*Order Details:*\n';
  o.items.forEach((l, i) => {
    const p = byId(l.id);
    msg += `${i + 1}. ${p.name} – ${qtyLabel(p, l.qty)} × ${fmt(p.price)} = ${fmt(p.price * l.qty)}\n`;
    if (l.cut) msg += `    Cut: ${l.cut}\n`;
  });
  const t = o.totals;
  msg += `\nSubtotal: ${fmt(t.sub)}\nDelivery: ${t.delivery ? fmt(t.delivery) : 'Free'}\n*Total: ${fmt(t.total)}*\n`;
  msg += `\n*Payment (Bank Transfer):*\n${BANK.bank}\nAccount Title: ${BANK.title}\nAccount No: ${BANK.number}\nIBAN: ${BANK.iban}\n`;
  msg += '\nPayment karne ke baad transaction receipt isi chat mein bhej dunga/dungi.\n\nShukriya!';
  return msg;
}

function sendOrder() {
  const o = buildOrder(); if (!o) return;
  pending = o;
  const t = o.totals;
  document.getElementById('cmSummary').innerHTML =
    `<p><b>${esc(o.name)}</b><br>${esc(o.addr)}${o.phone ? `<br>📞 ${esc(o.phone)}` : ''}</p>` +
    o.items.map(l => { const p = byId(l.id); return `<div class="cm-line"><span>${p.name} – ${qtyLabel(p, l.qty)}${l.cut ? `<small>Cut: ${esc(l.cut)}</small>` : ''}</span><span>${fmt(p.price * l.qty)}</span></div>`; }).join('') +
    (o.note ? `<p class="cm-note">📝 ${esc(o.note)}</p>` : '') +
    `<div class="cm-line"><span>Delivery</span><span>${t.delivery ? fmt(t.delivery) : 'Free'}</span></div>` +
    `<div class="cm-line cm-total"><span>Total Payable</span><span>${fmt(t.total)}</span></div>`;
  document.getElementById('cmStatus').textContent = '';
  document.getElementById('cmSend').style.display = '';
  document.getElementById('confirmModal').classList.add('open');
  toggleCart(false);
}

function confirmSend() {
  if (!pending) return;
  window.open(`https://wa.me/${WA}?text=${encodeURIComponent(orderMessage(pending))}`, '_blank');
  document.getElementById('cmStatus').textContent = '✅ Order WhatsApp par bhej diya gaya hai. Ab upar diye gaye account mein payment karein aur transaction receipt WhatsApp par share karein.';
  document.getElementById('cmSend').style.display = 'none';
  cart = {}; saveCart();
  ['cName', 'cAddr', 'cPhone', 'cNote'].forEach(id => { document.getElementById(id).value = ''; });
  pending = null;
}

function copyText(text, btn) {
  const done = () => { const o = btn.textContent; btn.textContent = '✓ Copied'; setTimeout(() => (btn.textContent = o), 1400); };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
  else fallbackCopy(text, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select();
  try { document.execCommand('copy'); done(); } catch (e) {}
  ta.remove();
}

/* ---------- Product cards ---------- */
function renderProducts() {
  document.querySelectorAll('[data-cat]').forEach(box => {
    const list = PRODUCTS.filter(p => p.cat === box.dataset.cat);
    box.innerHTML = list.map(p => `
      <article class="prod" data-id="${p.id}">
        <img src="${p.img}" alt="${p.name} in Lahore – Fresh ${p.cat === 'aqiqah' ? 'Aqiqah Bakra' : p.cat === 'chicken' ? 'Frozen Chicken' : p.cat === 'beef' ? 'Beef' : 'Mutton'} Lahore Meat" loading="lazy">
        <div class="prod-body">
          <h3>${p.name}</h3>
          ${p.note ? `<small>${p.note}</small>` : ''}
          <div class="price">${fmt(p.price)} <span>/ ${isKg(p) ? '1 kg (1000 g)' : p.unit}</span></div>
          ${hasCuts(p) ? `<label class="cut-lbl">Cut (kata):<select class="cut-sel" data-cut>${cutOptions('')}</select></label>` : ''}
          <div class="qty">
            <button type="button" data-d="-1" aria-label="Kam karein">−</button>
            <output>${isKg(p) ? '1 kg' : '1 ' + p.unit}</output>
            <button type="button" data-d="1" aria-label="Zyada karein">+</button>
          </div>
          <button class="btn btn-gold" type="button" data-add>Add to Cart</button>
        </div>
      </article>`).join('');
    box.querySelectorAll('.prod').forEach(card => {
      const p = byId(card.dataset.id); let q = 1;
      const out = card.querySelector('output');
      card.querySelectorAll('[data-d]').forEach(b => b.onclick = () => {
        q = Math.max(step(p), +(q + step(p) * b.dataset.d).toFixed(1));
        out.textContent = qtyLabel(p, q).replace(/s$/, q > 1 ? 's' : '');
      });
      card.querySelector('[data-add]').onclick = e => {
        const cs = card.querySelector('[data-cut]');
        addToCart(p.id, q, cs ? cs.value : '');
        e.target.textContent = '✓ Added';
        setTimeout(() => (e.target.textContent = 'Add to Cart'), 1200);
      };
    });
  });
}

/* ---------- Header & Footer ---------- */
const icons = {
  li: '<svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0z"/></svg>',
  tt: '<svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/></svg>',
  pi: '<svg viewBox="0 0 24 24"><path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.162-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.099.12.112.225.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.401.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.354-.629-2.758-1.379l-.749 2.848c-.269 1.045-1.004 2.352-1.498 3.146 1.123.345 2.306.535 3.55.535 6.607 0 11.985-5.365 11.985-11.987C23.97 5.39 18.592.026 11.985.026z"/></svg>',
  yt: '<svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>',
  wa: '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2zm5.8 14.2c-.2.7-1.4 1.3-2 1.4-.5.1-1.2.1-1.9-.1-.4-.1-1-.3-1.7-.6-3-1.3-4.9-4.3-5-4.5-.2-.2-1.2-1.6-1.2-3s.8-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .600l-.4.6-.4.5c-.1.2-.3.4-.1.7.2.3.8 1.3 1.7 2.1 1.2 1 2.2 1.4 2.5 1.5.3.1.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.1.5.2.5.3.1.2.1.8-.1 1.5z"/></svg>',
  ig: '<svg viewBox="0 0 24 24"><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5A4.5 4.5 0 1 1 7.5 12 4.5 4.5 0 0 1 12 7.5zm0 2A2.5 2.5 0 1 0 14.5 12 2.5 2.5 0 0 0 12 9.5zM17.5 5.5a1 1 0 1 1-1 1 1 1 0 0 1 1-1z"/></svg>',
  fb: '<svg viewBox="0 0 24 24"><path d="M14 8V6.5c0-.7.2-1 1.2-1H17V2h-2.7C11.2 2 10 3.8 10 6v2H7.5v3.5H10V22h4v-10.5h2.7L17 8h-3z"/></svg>'
};
const pages = [['index.html', 'Home'], ['mutton.html', 'Mutton'], ['beef.html', 'Beef'], ['frozen-chicken.html', 'Frozen Chicken'],
  ['aqiqah.html', 'Aqiqah'], ['blog.html', 'Blog'], ['contact.html', 'Contact Us']];

function renderLayout() {
  const cur = location.pathname.split('/').pop() || 'index.html';
  document.getElementById('site-header').innerHTML = `
    <div class="topbar"><span>📞 Call karein: Lahore Meat ${PHONE} &nbsp;•&nbsp; Fresh Mutton, Beef, Frozen Chicken &amp; Aqiqah Services in Lahore &nbsp;•&nbsp; WhatsApp par order karein: +92 328 0446790 &nbsp;•&nbsp; 📞 Call karein: Lahore Meat ${PHONE}</span></div>
    <header class="header"><div class="container">
      <a class="brand" href="index.html"><img src="logo.png" alt="Lahore Meat logo"><span>Lahore Meat</span></a>
      <nav class="nav" id="nav">${pages.map(([h, n]) => `<a href="${h}" class="${h === cur ? 'active' : ''}">${n}</a>`).join('')}
        <button class="cart-btn" id="cartOpen" type="button">🛒 Cart <b id="cartCount">0</b></button></nav>
      <button class="burger" id="burger" aria-label="Menu">☰</button>
    </div></header>`;
  document.getElementById('site-footer').innerHTML = `
    <footer class="footer"><div class="container"><div class="cols">
      <div><h4>Lahore Meat</h4><p>Premium quality mutton, beef, frozen chicken aur aqiqah services – Lahore mein ghar tak delivery.</p>
        <div class="social"><a href="${FB}" target="_blank" rel="noopener" aria-label="Facebook">${icons.fb}</a>
        <a href="${INSTA}" target="_blank" rel="noopener" aria-label="Instagram">${icons.ig}</a>
        <a href="${LINKEDIN}" target="_blank" rel="noopener" aria-label="LinkedIn">${icons.li}</a>
        <a href="${TIKTOK}" target="_blank" rel="noopener" aria-label="TikTok">${icons.tt}</a>
        <a href="${PINTEREST}" target="_blank" rel="noopener" aria-label="Pinterest">${icons.pi}</a>
        <a href="${YOUTUBE}" target="_blank" rel="noopener" aria-label="YouTube">${icons.yt}</a></div></div>
      <div><h4>Quick Links</h4><ul>${pages.map(([h, n]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></div>
      <div><h4>Categories</h4><ul><li><a href="mutton.html">Fresh Mutton Lahore</a></li><li><a href="beef.html">Beef Lahore</a></li>
        <li><a href="frozen-chicken.html">Frozen Chicken</a></li><li><a href="aqiqah.html">Aqiqah Bakra Lahore</a></li></ul></div>
      <div><h4>Contact</h4><ul><li>📞 <a href="tel:+923280446790">+92 328 0446790</a></li><li>💬 <a href="https://wa.me/${WA}" target="_blank" rel="noopener">WhatsApp Order</a></li></ul></div>
      <div><h4>Our Shops</h4><ul>${SHOPS.map(a => `<li>📍 ${a}</li>`).join('')}</ul></div>
    </div></div><div class="copy">© ${new Date().getFullYear()} Lahore Meat. All rights reserved.</div></footer>
    <a class="wa-float" href="https://wa.me/${WA}" target="_blank" rel="noopener" aria-label="WhatsApp">${icons.wa}</a>
    <div class="add-popup" id="addPopup" role="status">
      <div class="ap-text" id="apText"></div>
      <div class="ap-btns"><button type="button" class="btn btn-line" id="apContinue">Continue Order</button><button type="button" class="btn btn-gold" id="apView">View Cart</button></div>
    </div>
    <div class="overlay" id="overlay"></div>
    <aside class="drawer" id="drawer"><header><h3>Aap ka Order</h3><button id="cartClose" aria-label="Close">×</button></header>
      <div class="cart-items" id="cartItems"></div>
      <div class="cart-foot">
        <input id="cName" placeholder="Enter Full Name">
        <textarea id="cAddr" rows="2" placeholder="Enter Your Address"></textarea>
        <input id="cPhone" type="tel" inputmode="tel" placeholder="Phone Number (optional)">
        <textarea id="cNote" rows="3" placeholder="Optional: Aap ko kaisa cut chahiye ya koi aur requirement ho to yahan likhein"></textarea>
        <div class="row"><span>Subtotal</span><span id="cSub"></span></div>
        <div class="row"><span>Delivery Charges</span><span id="cDel"></span></div>
        <div class="row total"><span>Total</span><span id="cTotal"></span></div>
        <button class="btn btn-wa" id="sendOrder" type="button">Place Order</button>
      </div></aside>
    <div class="modal" id="confirmModal"><div class="modal-box">
      <button class="modal-x" id="cmClose" type="button" aria-label="Close">×</button>
      <h3>Order Confirm Karein</h3>
      <div id="cmSummary"></div>
      <div class="bank">
        <h4>🏦 Payment Account Details</h4>
        <div class="bank-row"><span>Account Title</span><b>${BANK.title}</b><button type="button" data-copy="${BANK.title}">Copy</button></div>
        <div class="bank-row"><span>Account Number</span><b class="acc">${BANK.number}</b><button type="button" data-copy="${BANK.number}">Copy</button></div>
        <div class="bank-row"><span>IBAN</span><b>${BANK.iban}</b><button type="button" data-copy="${BANK.iban}">Copy</button></div>
        <div class="bank-row"><span>Bank</span><b>${BANK.bank}</b><button type="button" data-copy="${BANK.bank}">Copy</button></div>
        <p class="bank-hint">Payment karne ke baad transaction receipt WhatsApp par share karein.</p>
      </div>
      <p id="cmStatus" class="cm-status"></p>
      <button class="btn btn-wa" id="cmSend" type="button">Confirm &amp; Send Order on WhatsApp</button>
    </div></div>`;
  document.getElementById('burger').onclick = () => document.getElementById('nav').classList.toggle('open');
  document.getElementById('cartOpen').onclick = () => { hideAddPopup(); toggleCart(true); };
  document.getElementById('cartClose').onclick = () => toggleCart(false);
  document.getElementById('overlay').onclick = () => toggleCart(false);
  document.getElementById('sendOrder').onclick = sendOrder;
  document.getElementById('cmSend').onclick = confirmSend;
  document.getElementById('apContinue').onclick = hideAddPopup;
  document.getElementById('apView').onclick = () => { hideAddPopup(); toggleCart(true); };
  document.addEventListener('click', e => { if (!e.target.closest('#addPopup, [data-add]')) hideAddPopup(); });
  document.getElementById('cmClose').onclick = () => document.getElementById('confirmModal').classList.remove('open');
  document.getElementById('confirmModal').onclick = e => { if (e.target.id === 'confirmModal') e.currentTarget.classList.remove('open'); };
  document.querySelectorAll('[data-copy]').forEach(b => b.onclick = () => copyText(b.dataset.copy, b));
}

document.addEventListener('DOMContentLoaded', () => { renderLayout(); renderProducts(); updateCart(); });

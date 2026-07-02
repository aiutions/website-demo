/* ============================================================
   BetterGrow — shared behaviour: nav, animations, cart
   ============================================================ */

// ------------------------------------------------------------ preloader
window.addEventListener('load', () => {
  const pre = document.getElementById('preloader');
  if (pre) setTimeout(() => pre.classList.add('done'), 350);
});

// ------------------------------------------------------------ nav
const nav = document.getElementById('nav');
const onScrollNav = () => nav.classList.toggle('scrolled', window.scrollY > 40);
window.addEventListener('scroll', onScrollNav, { passive: true });
onScrollNav();

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.setAttribute('aria-expanded', open);
  });
  navLinks.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => navLinks.classList.remove('open')));
}

// ------------------------------------------------------------ scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); revealObserver.unobserve(e.target); }
  });
}, { threshold: 0.14 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ------------------------------------------------------------ counters
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    counterObserver.unobserve(e.target);
    const el = e.target;
    const target = +el.dataset.target;
    const dur = 1600;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / dur, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}, { threshold: 0.6 });
document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// ------------------------------------------------------------ hero parallax
const heroVisual = document.getElementById('heroVisual');
if (heroVisual && matchMedia('(pointer:fine)').matches) {
  const hero = document.querySelector('.hero');
  hero.addEventListener('mousemove', (e) => {
    const r = hero.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - .5;
    const y = (e.clientY - r.top) / r.height - .5;
    heroVisual.style.transform = `translate(${x * 18}px, ${y * 14}px)`;
  });
  hero.addEventListener('mouseleave', () => { heroVisual.style.transform = ''; });
}

// ------------------------------------------------------------ ticker duplicate
const tickerTrack = document.getElementById('tickerTrack');
if (tickerTrack) tickerTrack.innerHTML += tickerTrack.innerHTML;

// ------------------------------------------------------------ testimonials
const quoteStage = document.getElementById('quoteStage');
if (quoteStage) {
  const quotes = [...quoteStage.querySelectorAll('.quote')];
  const dots = [...document.querySelectorAll('#quoteDots button')];
  let qi = 0, timer;
  const show = (i) => {
    qi = i;
    quotes.forEach((q, j) => q.classList.toggle('active', j === i));
    dots.forEach((d, j) => d.classList.toggle('active', j === i));
  };
  const auto = () => { timer = setInterval(() => show((qi + 1) % quotes.length), 5200); };
  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); show(i); auto(); }));
  auto();
}

/* ============================================================
   CART — persisted in localStorage, shared across pages
   ============================================================ */
const CART_KEY = 'bettergrow-cart-v1';

const Cart = {
  read() { try { return JSON.parse(localStorage.getItem(CART_KEY)) || {}; } catch { return {}; } },
  write(c) { localStorage.setItem(CART_KEY, JSON.stringify(c)); renderCart(); },
  add(id, delta = 1) {
    const c = this.read();
    c[id] = (c[id] || 0) + delta;
    if (c[id] <= 0) delete c[id];
    this.write(c);
  },
  remove(id) { const c = this.read(); delete c[id]; this.write(c); },
  clear() { this.write({}); },
  count() { return Object.values(this.read()).reduce((a, b) => a + b, 0); },
  total() {
    return Object.entries(this.read()).reduce((sum, [id, qty]) => {
      const p = PRODUCTS.find(p => p.id === id);
      return p ? sum + p.price * qty : sum;
    }, 0);
  },
};

// drawer elements
const cartBtn = document.getElementById('cartBtn');
const cartDrawer = document.getElementById('cartDrawer');
const drawerOverlay = document.getElementById('drawerOverlay');
const cartClose = document.getElementById('cartClose');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const cartFoot = document.getElementById('cartFoot');
const toast = document.getElementById('toast');
const modalOverlay = document.getElementById('modalOverlay');

function openCart() { cartDrawer.classList.add('open'); drawerOverlay.classList.add('open'); document.body.style.overflow = 'hidden'; }
function closeCart() { cartDrawer.classList.remove('open'); drawerOverlay.classList.remove('open'); document.body.style.overflow = ''; }

cartBtn?.addEventListener('click', openCart);
cartClose?.addEventListener('click', closeCart);
drawerOverlay?.addEventListener('click', closeCart);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeCart(); modalOverlay?.classList.remove('open'); } });

let toastTimer;
function showToast(msg) {
  if (!toast) return;
  toast.innerHTML = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2400);
}

function renderCart() {
  const cart = Cart.read();
  const entries = Object.entries(cart);

  // badge
  const n = Cart.count();
  if (cartCountEl) {
    cartCountEl.textContent = n;
    cartCountEl.classList.toggle('show', n > 0);
  }

  if (!cartItemsEl) return;

  if (!entries.length) {
    cartItemsEl.innerHTML = `
      <div class="cart-empty">
        <div class="big">🧺</div>
        <p>Your basket is empty.<br/>Fill it with nature's finest!</p>
      </div>`;
    cartFoot.style.display = 'none';
    return;
  }

  cartFoot.style.display = '';
  cartItemsEl.innerHTML = entries.map(([id, qty]) => {
    const p = PRODUCTS.find(p => p.id === id);
    if (!p) return '';
    return `
      <div class="cart-item">
        <div class="thumb" style="background:linear-gradient(145deg,${p.tint[0]},${p.tint[1]})">${productArt(p)}<img src="${productImg(p)}" alt="" loading="lazy" onerror="this.remove()" /></div>
        <div>
          <h4>${p.name}</h4>
          <div class="ci-price">${AED(p.price)} ${p.unit} · ${AED(p.price * qty)}</div>
        </div>
        <div class="ci-right">
          <div class="ci-qty">
            <button data-dec="${id}" aria-label="Decrease quantity">−</button>
            <span class="q">${qty}</span>
            <button data-inc="${id}" aria-label="Increase quantity">+</button>
          </div>
          <button class="ci-remove" data-remove="${id}">Remove</button>
        </div>
      </div>`;
  }).join('');

  const subtotal = Cart.total();
  document.getElementById('cartSubtotal').textContent = AED(subtotal);
  document.getElementById('cartDelivery').textContent = subtotal >= 100 ? 'Free' : 'AED 12';
  document.getElementById('cartTotal').textContent = AED(subtotal >= 100 ? subtotal : subtotal + 12);
}

cartItemsEl?.addEventListener('click', (e) => {
  const inc = e.target.closest('[data-inc]');
  const dec = e.target.closest('[data-dec]');
  const rem = e.target.closest('[data-remove]');
  if (inc) Cart.add(inc.dataset.inc, 1);
  if (dec) Cart.add(dec.dataset.dec, -1);
  if (rem) Cart.remove(rem.dataset.remove);
  // let shop grid update its steppers too
  window.dispatchEvent(new CustomEvent('cart:changed'));
});

function addToCart(id) {
  Cart.add(id, 1);
  const p = PRODUCTS.find(p => p.id === id);
  cartCountEl?.classList.add('pop');
  setTimeout(() => cartCountEl?.classList.remove('pop'), 500);
  showToast(`<span class="gold">✓</span>&nbsp; ${p ? p.name : 'Item'} added to basket`);
  window.dispatchEvent(new CustomEvent('cart:changed'));
}

// checkout
document.getElementById('checkoutBtn')?.addEventListener('click', () => {
  if (!Cart.count()) return;
  closeCart();
  modalOverlay.classList.add('open');
  Cart.clear();
  window.dispatchEvent(new CustomEvent('cart:changed'));
});
document.getElementById('modalClose')?.addEventListener('click', () => modalOverlay.classList.remove('open'));
modalOverlay?.addEventListener('click', (e) => { if (e.target === modalOverlay) modalOverlay.classList.remove('open'); });

/* ------------------------------------------------------------
   Product card factory (used by landing featured grid & shop)
   ------------------------------------------------------------ */
function productCardHTML(p, i = 0) {
  return `
    <article class="product-card card-enter" style="animation-delay:${Math.min(i * 60, 500)}ms" data-id="${p.id}">
      <div class="product-visual" style="background:linear-gradient(145deg,${p.tint[0]},${p.tint[1]})">
        ${p.badge ? `<span class="badge ${p.badge}">${p.badge}</span>` : ''}
        ${productArt(p)}
        <img class="photo" src="${productImg(p)}" alt="${p.name}" loading="lazy" onerror="this.remove()" />
      </div>
      <div class="product-body">
        <div class="product-meta">
          <span>${p.category === 'nuts' ? 'Nuts' : 'Dried Fruits'} · ${p.origin}</span>
          <span class="stars">★ ${p.rating}</span>
        </div>
        <h3>${p.name}</h3>
        <p class="product-desc">${p.desc}</p>
        <div class="product-foot">
          <div class="price"><strong>${AED(p.price)}</strong><span>${p.unit}</span></div>
          <span class="card-action" data-action="${p.id}">${cardActionHTML(p.id)}</span>
        </div>
      </div>
    </article>`;
}

function cardActionHTML(id) {
  const qty = Cart.read()[id] || 0;
  if (qty > 0) {
    return `
      <span class="qty-stepper">
        <button data-sdec="${id}" aria-label="Decrease">−</button>
        <span class="q">${qty}</span>
        <button data-sinc="${id}" aria-label="Increase">+</button>
      </span>`;
  }
  return `
    <button class="add-btn" data-add="${id}">
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none"><path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
      Add
    </button>`;
}

function refreshCardActions(scope = document) {
  scope.querySelectorAll('.card-action').forEach(el => {
    el.innerHTML = cardActionHTML(el.dataset.action);
  });
}

// delegated add / stepper clicks for any product grid
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add]');
  const sinc = e.target.closest('[data-sinc]');
  const sdec = e.target.closest('[data-sdec]');
  if (add) addToCart(add.dataset.add);
  if (sinc) { Cart.add(sinc.dataset.sinc, 1); window.dispatchEvent(new CustomEvent('cart:changed')); }
  if (sdec) { Cart.add(sdec.dataset.sdec, -1); window.dispatchEvent(new CustomEvent('cart:changed')); }
});

window.addEventListener('cart:changed', () => refreshCardActions());

/* ------------------------------------------------------------
   Landing page: featured products
   ------------------------------------------------------------ */
const featuredGrid = document.getElementById('featuredGrid');
if (featuredGrid) {
  const picks = ['medjool-dates', 'pistachio-roasted', 'cashew-w320', 'dried-mango']
    .map(id => PRODUCTS.find(p => p.id === id)).filter(Boolean);
  featuredGrid.innerHTML = picks.map((p, i) => productCardHTML(p, i)).join('');
}

// initial paint
renderCart();

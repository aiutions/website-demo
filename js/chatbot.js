/* ============================================================
   BGH — BetterGrow Assistant
   A fully client-side chat assistant. No backend, no API keys.
   It understands questions about products, prices, delivery,
   the promo, brand facts — and can add items to the cart.
   Relies on globals from products.js / main.js:
     PRODUCTS, AED, productImg, addToCart
   ============================================================ */
(function () {
  'use strict';
  if (typeof PRODUCTS === 'undefined') return; // safety

  /* ---------------------------------------------- knowledge base */
  const FREE_DELIVERY = 100;
  const FACTS = {
    delivery: `We deliver <b>next-day across every emirate in the UAE</b> 🚚. Delivery is <b>free on orders over ${AED(FREE_DELIVERY)}</b> — otherwise it's a flat ${AED(12)}.`,
    hours: `We're open <b>Saturday–Thursday, 8am–8pm</b> (closed Fridays). Orders placed by 4pm ship the same day for next-morning delivery.`,
    location: `We're rooted in Dubai 📍<br>• <b>Al Ras, Deira</b> — the Middle East's largest wholesale market<br>• <b>Dubai Investment Park 2, Jebel Ali</b>`,
    contact: `You can reach our team at <a href="mailto:hello@bettergrow.ae">hello@bettergrow.ae</a>, or just ask me here!`,
    promo: `🎉 Our promo is live — <b>20% OFF for everyone</b>, no minimum, running until <b>July 31st</b>. The best nuts in the GCC at their best price. Want me to show you the bestsellers?`,
    payment: `This is a demo store, so checkout is for show — but in the real shop we accept card, cash on delivery and bank transfer for trade accounts.`,
    about: `<b>BGH — BetterGrow Holding</b> has a decade-long legacy in premium nuts, dried fruits & spices. Since 2013 we've grown from the souks of Al Ras into a trusted partner for <b>500+ retail partners</b> across the UAE.`,
    quality: `Quality is everything here 🌟 We source directly from origin farms in <b>15+ countries</b>, run <b>daily freshness checks</b>, and keep everything in cold-chain storage. Wholesale margins, retail-level care.`,
    returns: `If anything isn't perfect, email <a href="mailto:hello@bettergrow.ae">hello@bettergrow.ae</a> within 48h and we'll make it right — freshness guaranteed.`,
    minorder: `There's <b>no minimum order</b> for the online shop. Orders over ${AED(FREE_DELIVERY)} ship free; under that it's a flat ${AED(12)} delivery.`,
    categories: `We trade three families of flavour:<br>• <b>Premium Nuts</b> — almonds, cashews, pistachios & more<br>• <b>Dried Fruits</b> — dates, apricots, figs, mango…<br>• <b>Exotic Spices</b> — coming soon!<br>What are you in the mood for?`,
  };

  /* per-product search synonyms */
  const SYN = {
    'almond-usa': ['almond', 'almonds', 'badam'],
    'cashew-w320': ['cashew', 'cashews', 'kaju', 'w320'],
    'pistachio-roasted': ['pistachio', 'pistachios', 'pista'],
    'walnut-kernels': ['walnut', 'walnuts', 'akhrot'],
    'hazelnut': ['hazelnut', 'hazelnuts'],
    'macadamia': ['macadamia', 'macadamias'],
    'pecan': ['pecan', 'pecans'],
    'pine-nuts': ['pine', 'pinenut', 'chilgoza'],
    'peanut-roasted': ['peanut', 'peanuts', 'groundnut'],
    'brazil-nut': ['brazil'],
    'mixed-nuts': ['mixed', 'assorted', 'trail', 'variety'],
    'medjool-dates': ['medjool', 'dates', 'date', 'khajoor', 'khajur'],
    'khudri-dates': ['khudri', 'dates', 'date'],
    'dried-apricots': ['apricot', 'apricots', 'khubani'],
    'golden-raisins': ['raisin', 'raisins', 'kishmish', 'sultana'],
    'dried-figs': ['fig', 'figs', 'anjeer'],
    'prunes': ['prune', 'prunes'],
    'dried-cranberries': ['cranberry', 'cranberries'],
    'dried-mango': ['mango', 'mangoes', 'mangos'],
    'coconut-chips': ['coconut'],
    'berry-mix': ['berry', 'berries', 'goji', 'blueberry'],
  };
  const badgeRank = { Bestseller: 0, Premium: 1, New: 2, Value: 3 };

  /* ---------------------------------------------- product matching */
  function findProducts(q) {
    // specific product hits by synonym score
    let scored = PRODUCTS.map(p => {
      const terms = SYN[p.id] || [];
      let score = 0;
      terms.forEach(t => { if (q.includes(t)) score += 1; });
      return { p, score };
    }).filter(x => x.score > 0);

    let list;
    if (scored.length) {
      scored.sort((a, b) => b.score - a.score || b.p.rating - a.p.rating);
      list = scored.map(x => x.p);
    } else {
      // category-level
      const wantsNuts = /\bnuts?\b/.test(q);
      const wantsFruit = /dried fruit|dry fruit|\bfruits?\b/.test(q);
      if (wantsNuts && !wantsFruit) list = PRODUCTS.filter(p => p.category === 'nuts');
      else if (wantsFruit && !wantsNuts) list = PRODUCTS.filter(p => p.category === 'fruits');
      else list = PRODUCTS.slice();
    }

    // price constraints
    const under = (q.match(/(?:under|below|less than|cheaper than|within|max|up ?to)\s*(?:aed\s*)?(\d+)/) || [])[1];
    const over = (q.match(/(?:over|above|more than|at least)\s*(?:aed\s*)?(\d+)/) || [])[1];
    if (under) list = list.filter(p => p.price <= +under);
    if (over) list = list.filter(p => p.price >= +over);

    // sort intent
    if (/cheap|cheapest|budget|affordable|lowest|value/.test(q)) list = list.slice().sort((a, b) => a.price - b.price);
    else if (/premium|expensive|luxur|finest|top|priciest|highest/.test(q)) list = list.slice().sort((a, b) => b.price - a.price);
    else if (/best|popular|recommend|suggest|favourite|favorite|seller/.test(q)) list = list.slice().sort((a, b) => (badgeRank[a.badge] ?? 9) - (badgeRank[b.badge] ?? 9) || b.rating - a.rating);

    return { list, under, over };
  }

  function prodCard(p) {
    return `<div class="chat-prod">
      <div class="thumb"><img src="${productImg(p)}" alt="" loading="lazy" onerror="this.style.display='none'"/></div>
      <div class="info">
        <h5>${p.name}</h5>
        <div class="meta">${p.category === 'nuts' ? 'Nuts' : 'Dried Fruits'} · ${p.origin} · ★ ${p.rating}</div>
        <div class="pr">${AED(p.price)} <span style="font-weight:400;color:var(--muted);font-size:.72rem">${p.unit}</span></div>
      </div>
      <button class="cadd" data-add="${p.id}" title="Add to basket">＋ Add</button>
    </div>`;
  }

  /* ---------------------------------------------- intent engine */
  function respond(raw) {
    const q = ' ' + raw.toLowerCase().trim() + ' ';
    const has = (...ws) => ws.some(w => q.includes(w));

    if (has('hi ', 'hello', 'hey', 'salam', 'assalam', 'good morning', 'good evening', 'yo '))
      return { text: `Hello! 👋 I'm the <b>BetterGrow Assistant</b>. I can help you find products, check prices, explain delivery, or tell you about our <b>20% off</b> sale. What can I get you?` };

    if (has('thank', 'shukran', 'cheers', 'appreciate'))
      return { text: `You're most welcome! 😊 Anything else — maybe a nut recommendation or a look at the deals?` };

    if (has('bye', 'goodbye', 'see you', 'that\'s all', 'thats all'))
      return { text: `Take care! 🌰 Come back for the freshest nuts in the GCC. Don't forget — <b>20% off till July 31st</b>!` };

    if (/who are you|what are you\b|your name|are you a bot|are you human|are you real/.test(q))
      return { text: `I'm the BetterGrow Assistant — a little helper on the BGH site. I know our whole catalogue and can add items to your basket for you. Ask away!` };

    if (has('discount', '20%', '20 %', 'promo', 'offer', 'sale', 'deal', 'coupon', 'voucher'))
      return { text: FACTS.promo, chips: ['Show bestsellers', 'Cheapest nuts'] };

    if (/\bcod\b|cash on delivery|pay on delivery|payment method|how (can|do) i pay|accept (cash|card)/.test(q))
      return { text: FACTS.payment };

    if (has('deliver', 'shipping', 'ship ', 'courier', 'how long', 'next day', 'arrive'))
      return { text: FACTS.delivery };

    if (has('free delivery', 'free shipping', 'minimum order', 'min order', 'minimum'))
      return { text: FACTS.minorder };

    if (has('open', 'hours', 'timing', 'what time', 'closed', 'working days'))
      return { text: FACTS.hours };

    if (has('where', 'location', 'address', 'located', 'branch', 'store ', 'visit', 'shop address'))
      return { text: FACTS.location };

    if (has('contact', 'email', 'phone', 'call', 'reach', 'whatsapp', 'number'))
      return { text: FACTS.contact };

    if (/\b(pay|payment|card|cash|cod|checkout|transfer)\b/.test(q) && !/\b(cart|basket|add|buy|order|want)\b/.test(q))
      return { text: FACTS.payment };

    if (has('quality', 'fresh', 'organic', 'grade', 'source', 'origin', 'where from', 'authentic'))
      return { text: FACTS.quality };

    if (has('return', 'refund', 'guarantee', 'complain', 'wrong', 'damaged'))
      return { text: FACTS.returns };

    if (has('about', 'who is bgh', 'story', 'history', 'company', 'bettergrow', 'founded', 'years'))
      return { text: FACTS.about, chips: ['Where are you?', 'Best sellers'] };

    if (has('categor', 'what do you sell', 'what do you have', 'products', 'range', 'catalogue', 'catalog', 'spice'))
      return { text: FACTS.categories, chips: ['Show nuts', 'Show dried fruits'] };

    if (has('help', 'what can you do', 'options', 'menu'))
      return { text: `Sure! I can help you:<br>• 🔍 Find products — <i>"show me cashews"</i>, <i>"nuts under 40"</i><br>• 💸 Check prices — <i>"how much are dates?"</i><br>• 🛒 Add to basket — <i>"add pistachios"</i><br>• 🚚 Explain delivery, hours & our 20% sale<br>What would you like?`, chips: ['Best sellers', '20% off?', 'Cheapest nuts'] };

    // add-to-cart intent
    if (has('add ', 'buy ', 'order ', 'want ', 'put ', 'basket', 'cart', 'get me')) {
      const { list } = findProducts(q);
      if (list.length) {
        const p = list[0];
        if (typeof addToCart === 'function') addToCart(p.id);
        return { text: `Done! ✅ I've added <b>${p.name}</b> (${AED(p.price)} ${p.unit}) to your basket. Want to keep shopping or check out?`, chips: ['View basket', 'Show bestsellers'] };
      }
      return { text: `Happy to add that — which product did you mean? You can say things like <i>"add cashews"</i> or <i>"add medjool dates"</i>.` };
    }

    if (has('view basket', 'my cart', 'my basket', 'open cart', 'checkout', 'my order')) {
      const btn = document.getElementById('cartBtn');
      if (btn) btn.click();
      return { text: `Opening your basket now 🛒 — you'll see it slide in from the right.` };
    }

    // price question
    if (has('price', 'cost', 'how much', 'rate', 'aed')) {
      const { list } = findProducts(q);
      if (list.length) {
        const top = list.slice(0, 3);
        return {
          text: (top.length === 1
            ? `<b>${top[0].name}</b> is <b>${AED(top[0].price)}</b> ${top[0].unit}.`
            : `Here's the pricing 👇`) + top.map(prodCard).join(''),
        };
      }
      return { text: `Which product's price would you like? Try <i>"how much are almonds?"</i>` };
    }

    // general product search / recommend
    if (has('nut', 'fruit', 'date', 'show', 'recommend', 'suggest', 'looking for', 'do you have',
      'cheap', 'best', 'premium', 'popular', 'under', 'below',
      ...Object.values(SYN).flat())) {
      const { list, under } = findProducts(q);
      if (list.length) {
        const top = list.slice(0, 4);
        let intro = 'Here are some great picks 👇';
        if (under) intro = `Here's what we have under ${AED(+under)} 👇`;
        else if (/cheap|budget|affordable|value/.test(q)) intro = 'Our best value options 👇';
        else if (/premium|luxur|finest|best|top/.test(q)) intro = 'Our finest, top-shelf picks 👇';
        else if (/nut/.test(q)) intro = 'Our premium nuts 🌰';
        else if (/fruit|date/.test(q)) intro = 'Our dried fruits 🍑';
        return { text: intro + top.map(prodCard).join('') + (list.length > top.length ? `<p style="margin-top:8px;font-size:.82rem;color:var(--muted)">…and ${list.length - top.length} more in the <a href="shop.html">full shop</a>.</p>` : '') };
      }
      return { text: `I couldn't find that one — but browse everything in our <a href="shop.html">shop</a>. Want me to show the bestsellers instead?`, chips: ['Show bestsellers'] };
    }

    // fallback
    return {
      text: `I'm not totally sure on that one 🤔 — but I can help with products, prices, delivery, hours, or our <b>20% off</b> sale. Try one of these:`,
      chips: ['Best sellers', '20% off?', 'Delivery?', 'Cheapest nuts'],
    };
  }

  /* ---------------------------------------------- UI */
  const CORNER = `<svg viewBox="0 0 100 100" style="width:11px;height:11px;margin:-3px 0 0 1px"><path d="M14 26 L64 26 Q74 26 74 36 L74 86" fill="none" stroke="#EB5E28" stroke-width="26" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

  const root = document.createElement('div');
  root.innerHTML = `
    <button class="chat-launcher" id="chatLauncher" aria-label="Open chat assistant">
      <span class="bubble-hint">Need a hand? 🌰</span>
      <span class="fab">
        <svg class="ico-open" viewBox="0 0 24 24" fill="none"><path d="M4 5h16v11H8l-4 4V5Z" stroke="#FAF6ED" stroke-width="1.8" stroke-linejoin="round"/><circle cx="9" cy="10.5" r="1" fill="#EB5E28"/><circle cx="12.5" cy="10.5" r="1" fill="#EB5E28"/><circle cx="16" cy="10.5" r="1" fill="#EB5E28"/></svg>
        <svg class="ico-close" viewBox="0 0 24 24" fill="none"><path d="M6 6l12 12M18 6L6 18" stroke="#FAF6ED" stroke-width="2.2" stroke-linecap="round"/></svg>
      </span>
    </button>
    <section class="chat-panel" id="chatPanel" aria-label="BetterGrow Assistant" role="dialog">
      <div class="chat-header">
        <div class="avatar"><span class="bgh">BGH${CORNER}</span></div>
        <div class="who"><strong>BetterGrow Assistant</strong><span class="status"><span class="dot"></span> Online · replies instantly</span></div>
        <button class="h-close" id="chatHeaderClose" aria-label="Close chat">✕</button>
      </div>
      <div class="chat-body" id="chatBody"></div>
      <div class="chat-chips" id="chatChips"></div>
      <form class="chat-input" id="chatForm">
        <input type="text" id="chatInput" placeholder="Ask about products, prices, delivery…" autocomplete="off" aria-label="Type your message" />
        <button class="send" type="submit" id="chatSend" aria-label="Send">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M4 12l16-8-6 16-2.5-6L4 12Z" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" fill="currentColor" fill-opacity=".15"/></svg>
        </button>
      </form>
    </section>`;
  document.body.appendChild(root);

  const launcher = document.getElementById('chatLauncher');
  const panel = document.getElementById('chatPanel');
  const body = document.getElementById('chatBody');
  const chipsWrap = document.getElementById('chatChips');
  const form = document.getElementById('chatForm');
  const input = document.getElementById('chatInput');

  const STORE = 'bgh-chat-log';
  let log = [];
  try { log = JSON.parse(sessionStorage.getItem(STORE)) || []; } catch (e) { log = []; }

  function save() { try { sessionStorage.setItem(STORE, JSON.stringify(log.slice(-40))); } catch (e) {} }

  function bubble(role, html) {
    const el = document.createElement('div');
    el.className = `msg ${role}`;
    el.innerHTML = (role === 'bot' ? `<span class="b-av">BG</span>` : '') + `<div class="bubble">${html}</div>`;
    body.appendChild(el);
    body.scrollTop = body.scrollHeight;
    return el;
  }

  function setChips(list) {
    chipsWrap.innerHTML = '';
    (list || []).forEach(txt => {
      const b = document.createElement('button');
      b.textContent = txt;
      b.addEventListener('click', () => send(txt));
      chipsWrap.appendChild(b);
    });
  }

  function botReply(text, chips) {
    const typing = document.createElement('div');
    typing.className = 'msg bot typing';
    typing.innerHTML = `<span class="b-av">BG</span><div class="bubble"><i></i><i></i><i></i></div>`;
    body.appendChild(typing);
    body.scrollTop = body.scrollHeight;
    const delay = 420 + Math.min(text.length * 4, 700);
    setTimeout(() => {
      typing.remove();
      bubble('bot', text);
      log.push({ r: 'bot', t: text }); save();
      setChips(chips);
    }, delay);
  }

  function send(text) {
    text = (text || '').trim();
    if (!text) return;
    bubble('user', text.replace(/</g, '&lt;'));
    log.push({ r: 'user', t: text.replace(/</g, '&lt;') }); save();
    setChips([]);
    input.value = '';
    const { text: reply, chips } = respond(text);
    botReply(reply, chips);
  }

  const WELCOME_CHIPS = ['Best sellers', '20% off?', 'Delivery info', 'Cheapest nuts'];

  function boot() {
    body.innerHTML = '';
    if (log.length) {
      log.forEach(m => bubble(m.r, m.t));
    } else {
      const hi = `👋 Hi! I'm the <b>BetterGrow Assistant</b>. Ask me anything about our nuts & dried fruits, prices, delivery — or our <b>20% off</b> sale. I can even add items to your basket!`;
      bubble('bot', hi);
      log.push({ r: 'bot', t: hi }); save();
    }
    setChips(WELCOME_CHIPS);
  }

  let booted = false;
  function openChat() {
    launcher.classList.add('open', 'seen');
    panel.classList.add('open');
    if (!booted) { boot(); booted = true; }
    setTimeout(() => input.focus(), 300);
  }
  function closeChat() { launcher.classList.remove('open'); panel.classList.remove('open'); }

  launcher.addEventListener('click', () => panel.classList.contains('open') ? closeChat() : openChat());
  document.getElementById('chatHeaderClose').addEventListener('click', closeChat);
  form.addEventListener('submit', (e) => { e.preventDefault(); send(input.value); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && panel.classList.contains('open')) closeChat(); });

  // reflect "added" state on chat add buttons (cart system fires its own toast/badge)
  body.addEventListener('click', (e) => {
    const add = e.target.closest('.cadd[data-add]');
    if (add) { add.classList.add('added'); add.textContent = '✓ Added'; }
  });

  // stop the attention pulse after a while even if unopened
  setTimeout(() => launcher.classList.add('seen'), 9000);
})();

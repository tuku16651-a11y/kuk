/* =============================================
   KUKAH — APP.JS
   ============================================= */

'use strict';

// ─── Constants ───────────────────────────────
const WA_NUMBER = '994559406018';
const PAGE_SCROLL_MAP = {};
let currentPage = 'home';
let currentModalProduct = null;
let currentVacancy = null;
let cart = [];

const PRODUCT_IMG = 'images/product.jpg';

// ─── DATA ─────────────────────────────────────

const menuData = {
  coffee: [
    { id: 'c1',  name: 'Espresso',           desc: 'Klassik İtalyan stili güclü espresso.',                            price: 3.5, weight: 'S', img: PRODUCT_IMG },
    { id: 'c2',  name: 'Espresso Macchiato', desc: 'Espresso üzərinə kiçik miqdarda süd köpüyü.',                     price: 4,   weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c3',  name: 'Turkish Coffee',     desc: 'Ənənəvi türk qəhvəsi, zərif şəkildə hazırlanmış.',               price: 4.5, weight: 'S', img: PRODUCT_IMG },
    { id: 'c4',  name: 'Americano',          desc: 'Espresso və isti su ilə hazırlanmış geniş qəhvə.',               price: 5,   weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c5',  name: 'Cortado',            desc: 'Espresso ilə bərabər hissədə isti süd.',                         price: 4.5, weight: 'S', img: PRODUCT_IMG },
    { id: 'c6',  name: 'Flat White',         desc: 'Güclü espresso üzərinə nazik süd köpüyü.',                      price: 6,   weight: 'S', img: PRODUCT_IMG },
    { id: 'c7',  name: 'Cappuccino',         desc: 'Espresso, buxarlanmış süd və qalın süd köpüyü.',                 price: 6,   weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c8',  name: 'Latte',              desc: 'Espresso ilə bol buxarlanmış süd, yüngül köpük.',               price: 6,   weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c9',  name: 'Cherry Latte',       desc: 'Gilas siropu əlavəli xüsusi latte.',                             price: 6.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c10', name: 'Coconut Latte',      desc: 'Hintqozu südü ilə hazırlanmış tropik latte.',                   price: 6.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c11', name: 'Matcha Latte',       desc: 'Premium yaşıl çay tozu ilə hazırlanmış sağlam latte.',          price: 6.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c12', name: 'Caramel Macchiato',  desc: 'Espresso, buxarlanmış süd və karamel siropu.',                  price: 6.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c13', name: 'Mocha',              desc: 'Espresso, şokolad siropu və buxarlanmış süd.',                  price: 6.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c14', name: 'White Mocha',        desc: 'Ağ şokolad siropu ilə hazırlanmış yumşaq mocha.',               price: 6.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c15', name: 'Raf',                desc: 'Espresso, krem və vanilin şəkəri ilə xüsusi içki.',             price: 6.9, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c16', name: 'Lavender Raf',       desc: 'Lavanda aromalı kremlə hazırlanmış xüsusi raf.',                price: 7.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c17', name: 'Borgia Coffee',      desc: 'Portağal qabığı ilə zənginləşdirilmiş xüsusi qəhvə.',           price: 6.9, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c18', name: 'Chai Tea',           desc: 'Ədviyyatlı çay qarışığı və buxarlanmış süd.',                   price: 5.9, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c19', name: 'Hot Chocolate',      desc: 'Kremlə bol şokolad içki.',                                       price: 6.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c20', name: 'Hot White Chocolate',desc: 'Ağ şokolad kremlə yumşaq isti içki.',                           price: 6.5, weight: 'S/M', img: PRODUCT_IMG },
    { id: 'c21', name: 'Hot Cocoa',          desc: 'Klassik kakao, isti süd ilə hazırlanmış.',                       price: 5.5, weight: 'S/M', img: PRODUCT_IMG }
  ],
  iced: [
    { id: 'i1',  name: 'Iced Americano',           desc: 'Soyuq buzlu Americano, serinləyici klassik qəhvə.',             price: 6,   weight: 'M', img: PRODUCT_IMG },
    { id: 'i2',  name: 'Iced Latte',               desc: 'Espresso, süd və buz ilə hazırlanmış soyuq latte.',             price: 7,   weight: 'M', img: PRODUCT_IMG },
    { id: 'i3',  name: 'Iced Cappuccino',           desc: 'Soyuq espresso, süd köpüyü və buz.',                           price: 7,   weight: 'M', img: PRODUCT_IMG },
    { id: 'i4',  name: 'Iced Raf',                  desc: 'Soyuq krem, espresso və vanilin siropu ilə.',                  price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'i5',  name: 'Iced Mocha',               desc: 'Soyuq espresso, şokolad siropu və süd.',                       price: 7.5, weight: 'M', img: PRODUCT_IMG },
    { id: 'i6',  name: 'Iced White Mocha',         desc: 'Ağ şokolad siropu ilə soyuq mocha.',                           price: 7.5, weight: 'M', img: PRODUCT_IMG },
    { id: 'i7',  name: 'Iced Caramel Macchiato',   desc: 'Buzlu karamel macchiato, şirin və dadlı.',                     price: 7.5, weight: 'M', img: PRODUCT_IMG },
    { id: 'i8',  name: 'Iced Matcha',              desc: 'Premium matcha tozu, süd və buz ilə hazırlanmış.',             price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'i9',  name: 'Glissé',                   desc: 'Xüsusi soyuq qəhvə — incə dadlı buzlu içki.',                  price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'i10', name: 'Affogato',                  desc: 'Dondurma üzərinə tökülmüş isti espresso.',                     price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'i11', name: 'Iced BumbleBee Coffee',    desc: 'Bal və narıncı lemon siropu ilə xüsusi soyuq qəhvə.',          price: 9.5, weight: 'M', img: PRODUCT_IMG, badge: 'Xüsusi' }
  ],
  frappe: [
    { id: 'f1', name: 'Caramel Frappe',   desc: 'Karamel siropu, buz, süd və espresso ilə blendlənmiş frappe.',   price: 8.2, weight: 'M', img: PRODUCT_IMG },
    { id: 'f2', name: 'Chocolate Frappe', desc: 'Şokolad siropu, buz və kremlə hazırlanmış soyuq frappe.',        price: 8.2, weight: 'M', img: PRODUCT_IMG },
    { id: 'f3', name: 'Vanilla Frappe',   desc: 'Vanilin siropu, buz, süd ilə yumşaq blendlənmiş frappe.',        price: 8.2, weight: 'M', img: PRODUCT_IMG }
  ],
  milkshake: [
    { id: 'ms1', name: 'Kukah Specials Milkshake', desc: 'Kukah-ın özəl resepti ilə hazırlanmış xüsusi milkshake.',   price: 8.5, weight: 'M', img: PRODUCT_IMG, badge: 'Xüsusi' },
    { id: 'ms2', name: 'Caramel Milkshake',         desc: 'Karamel siropu ilə hazırlanmış şirin milkshake.',           price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'ms3', name: 'Chocolate Milkshake',       desc: 'Şokolad ilə hazırlanmış klassik milkshake.',                price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'ms4', name: 'Vanilla Milkshake',         desc: 'Vanilin aromalı yumşaq milkshake.',                         price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'ms5', name: 'Banana Milkshake',          desc: 'Təzə banan ilə hazırlanmış kremlü milkshake.',              price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'ms6', name: 'Strawberry Milkshake',      desc: 'Çiyələk siropu ilə hazırlanmış dadlı milkshake.',           price: 8,   weight: 'M', img: PRODUCT_IMG },
    { id: 'ms7', name: 'Oreo Milkshake',            desc: 'Oreo peçenye ilə hazırlanmış populyar milkshake.',          price: 8.5, weight: 'M', img: PRODUCT_IMG, badge: 'Populyar' }
  ],
  tea: [
    { id: 't1', name: 'Earl Grey Tea',      desc: 'Bergamot aromalı klassik qara çay, 350ml.',       price: 3.7, weight: '350ml', img: PRODUCT_IMG },
    { id: 't2', name: 'Flavored Black Tea', desc: 'Müxtəlif meyvə əlavəli qara çay, 350ml.',         price: 3.8, weight: '350ml', img: PRODUCT_IMG },
    { id: 't3', name: 'Green Tea',          desc: 'Klassik yaşıl çay, yüngül və sağlam, 350ml.',     price: 3.9, weight: '350ml', img: PRODUCT_IMG },
    { id: 't4', name: 'Jasmine Tea',        desc: 'Yasəmən çiçəyi ilə hazırlanmış ətirli çay.',      price: 3.9, weight: '350ml', img: PRODUCT_IMG },
    { id: 't5', name: 'Fruit Tea',          desc: 'Təzə meyvələrlə hazırlanmış müxtəlif meyvə çayı.',price: 3.9, weight: '350ml', img: PRODUCT_IMG },
    { id: 't6', name: 'Herbal Temptation',  desc: 'Müxtəlif otlar ilə hazırlanmış xüsusi bitki çayı.',price: 4.5,weight: '350ml', img: PRODUCT_IMG },
    { id: 't7', name: 'Pu-Erh Tea',         desc: 'Fermentasiya olunmuş premium Pu-Erh çayı.',       price: 4.9, weight: '350ml', img: PRODUCT_IMG }
  ],
  lemonade: [
    { id: 'l1', name: 'Kukah Specials',        desc: 'Kukah-ın özəl limonad resepti — gizli formula!',          price: 7.7, weight: 'M', img: PRODUCT_IMG, badge: 'Xüsusi' },
    { id: 'l2', name: 'Tropical Vibes',        desc: 'Tropik meyvələr ilə hazırlanmış serinləyici limonad.',    price: 7.7, weight: 'M', img: PRODUCT_IMG },
    { id: 'l3', name: 'Sweet Berries',         desc: 'Gilas və meyvə qarışığı ilə şirin limonad.',              price: 7.7, weight: 'M', img: PRODUCT_IMG },
    { id: 'l4', name: 'Fresh & Cool',          desc: 'Nane və limonla serinləyici klassik limonad.',            price: 7.7, weight: 'M', img: PRODUCT_IMG },
    { id: 'l5', name: 'Sweet Mood',            desc: 'Şirin əhval-ruhiyyəsi üçün xüsusi limonad.',              price: 7.7, weight: 'M', img: PRODUCT_IMG },
    { id: 'l6', name: 'Your Mood, Your Lemonade', desc: 'Özünüzə uyğun limonadı seçin — yaradıcı qarışıq.',    price: 7.7, weight: 'M', img: PRODUCT_IMG },
    { id: 'l7', name: 'Iced Tea',              desc: 'Soyuq buzlu çay — yüngül və serinləyici.',                price: 6.5, weight: 'M', img: PRODUCT_IMG }
  ],
  extra: [
    { id: 'e1', name: 'Milk',              desc: 'Əlavə süd porsiyası.',                    price: 1,   weight: 'porsiya', img: PRODUCT_IMG },
    { id: 'e2', name: 'Alternative Milk',  desc: 'Badam, soya və ya yulaf südü alternativ.',price: 2.5, weight: 'porsiya', img: PRODUCT_IMG },
    { id: 'e3', name: 'Syrup',             desc: 'Müxtəlif dadlı siroplar.',                price: 1.5, weight: 'porsiya', img: PRODUCT_IMG },
    { id: 'e4', name: 'Espresso Shot',     desc: 'Əlavə espresso şotu.',                    price: 2,   weight: '1 şot',  img: PRODUCT_IMG },
    { id: 'e5', name: 'Whipped Cream',     desc: 'Çalınmış xam qaymaq əlavəsi.',            price: 1.5, weight: 'porsiya', img: PRODUCT_IMG }
  ]
};

const faqData = [
  {
    q: 'Çatdırılma müddəti nə qədərdir?',
    a: 'Bakı daxilindəki sifarişlər üçün ortalama çatdırılma müddəti 30-60 dəqiqədir. Sifariş verildikdən sonra kuryerimiz sizinlə əlaqə saxlayır.'
  },
  {
    q: 'Minimum sifariş məbləği nədir?',
    a: 'Minimum sifariş məbləği 10 AZN-dir. Çatdırılma xidmətimiz pulsuzdur (müəyyən rayonlar üçün şərtlər tətbiq oluna bilər).'
  },
  {
    q: 'Rezervasiya üçün depozit tələb olunurmu?',
    a: 'Xeyr, rezervasiya tamamilə pulsuzdur. Masa saxlamaq üçün heç bir ödəniş tələb edilmir. Sadəcə gəlmədiyiniz halda xəbər verməyinizi rica edirik.'
  },
  {
    q: 'Allergenləri nəzərə alırsınızmı?',
    a: 'Bəli, biz allergen məlumatlarını çox ciddi qəbul edirik. Sifarişinizi verərkən xüsusi diet tələblərinizi qeyd etdikdə barista uyğun hazırlayacaq.'
  },
  {
    q: 'Ödəniş üsulları hansılardır?',
    a: 'Nağd pul, bank kartı (Kapital Bank, ABB, PASHA Bank), ANSAN və onlayn ödəniş sistemləri qəbul edilir.'
  },
  {
    q: 'Korporativ sifarişlər mümkündürmü?',
    a: 'Bəli! Şirkətlər, tədbirlər və böyük qruplar üçün xüsusi korporativ menyu və endirim proqramlarımız mövcuddur. WhatsApp vasitəsilə bizimlə əlaqə saxlayın.'
  },
  {
    q: 'Qablaşdırma necədir? Eco-friendlydir?',
    a: 'Biz ekoloji cəhətdən təmiz, geri dönüşümlü qablaşdırma materiallarından istifadə edirik. Kukimlər ən təzə vəziyyətdə çatdırılır.'
  },
  {
    q: 'Kafenin iş saatları necədir?',
    a: 'B.E – Cümə: 10:00–23:00 | Şənbə: 10:00–24:00 | Bazar: 11:00–23:00. Çatdırılma xidməti iş saatları daxilindədir.'
  }
];

const vacanciesData = [
  {
    id: 'v1',
    icon: '☕',
    title: 'Barista',
    type: 'Tam Ştat',
    salary: '700 – 1100 AZN',
    schedule: 'Dəyişən növbə (2/2)',
    requirements: 'Ən az 1 il barista təcrübəsi, qəhvə bilikləri',
    desc: 'Kukah komandası üçün peşəkar barista axtarırıq. Kreativlik, dəqiqlik və gülərüz olmaq vacibdir.',
    duties: 'Qəhvə içkilərinin hazırlanması, müştəri xidməti, kafe təmizliyi'
  },
  {
    id: 'v2',
    icon: '🛵',
    title: 'Kuryer',
    type: 'Yarım / Tam Ştat',
    salary: '500 – 800 AZN + bonus',
    schedule: 'Çevik qrafik',
    requirements: 'Sürücülük vəsiqəsi (B kateqoriyası), Bakı ərazisinə bələdlik',
    desc: 'Sürətli, etibarlı kuryer işə qəbul edirik. Öz nəqliyyatı olan üçün əlavə bonus nəzərdə tutulur.',
    duties: 'Sifarişlərin vaxtında çatdırılması, müştəri ilə ünsiyyət'
  },
  {
    id: 'v3',
    icon: '👩‍💼',
    title: 'Kassir / Operator',
    type: 'Tam Ştat',
    salary: '600 – 900 AZN',
    schedule: 'Dəyişən növbə',
    requirements: 'Kompüter savadlılığı, ünsiyyət bacarığı, 18+ yaş',
    desc: 'Müştəri xidmətləri üzrə kassir/operator axtarırıq. Gülərüz olmaq vacibdir.',
    duties: 'Sifarişlərin qəbulu, ödəniş əməliyyatları, müştəri məmnuniyyəti'
  },
  {
    id: 'v4',
    icon: '🧹',
    title: 'Sanitar Texnik',
    type: 'Tam Ştat',
    salary: '500 – 650 AZN',
    schedule: 'Günlük, 09:00–18:00',
    requirements: 'Gigiyena standartları bilikləri, fiziki hazırlıq',
    desc: 'Kafe sahəsinin gigiyena standartlarına uyğun saxlanılması üçün işçi axtarırıq.',
    duties: 'Kafe sahəsinin təmizliyi, sanitariya standartlarına riayət'
  }
];

// ─── PAGE NAVIGATION ───────────────────────────

function showPage(pageId) {
  const oldPage = document.getElementById('page-' + currentPage);
  if (oldPage) {
    PAGE_SCROLL_MAP[currentPage] = window.scrollY;
    oldPage.classList.remove('active');
  }
  currentPage = pageId;
  const newPage = document.getElementById('page-' + pageId);
  if (!newPage) return;
  newPage.classList.add('active');
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.dataset.page === pageId);
  });
  const savedScroll = PAGE_SCROLL_MAP[pageId] || 0;
  window.scrollTo({ top: savedScroll, behavior: 'instant' });
}

function goBack() {
  PAGE_SCROLL_MAP[currentPage] = window.scrollY;
  showPage('home');
}

// ─── MOBILE MENU ───────────────────────────────
function toggleMenu() {
  const menu = document.getElementById('mobileMenu');
  const overlay = document.getElementById('mobileOverlay');
  const isOpen = menu.classList.contains('open');
  menu.classList.toggle('open', !isOpen);
  overlay.classList.toggle('visible', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

// ─── CART ─────────────────────────────────────

function toggleCart() {
  const panel = document.getElementById('cartPanel');
  const backdrop = document.getElementById('cartBackdrop');
  const isOpen = panel.classList.contains('open');
  panel.classList.toggle('open', !isOpen);
  backdrop.classList.toggle('visible', !isOpen);
  document.body.style.overflow = isOpen ? '' : 'hidden';
}

function addToCart(productId) {
  const product = findProduct(productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  renderCart();
  bumpCartCount();
  showToast(`${product.name} səbətə əlavə edildi!`);
}

function addToCartFromModal() {
  if (!currentModalProduct) return;
  addToCart(currentModalProduct.id);
  closeProductModalBtn();
}

function findProduct(id) {
  for (const cat of Object.values(menuData)) {
    const found = cat.find(p => p.id === id);
    if (found) return found;
  }
  return null;
}

function removeFromCart(productId) {
  cart = cart.filter(item => item.id !== productId);
  renderCart();
}

function changeQty(productId, delta) {
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) removeFromCart(productId);
  else renderCart();
}

function renderCart() {
  const itemsEl = document.getElementById('cartItems');
  const emptyEl = document.getElementById('cartEmpty');
  const footerEl = document.getElementById('cartFooter');
  const countEl = document.getElementById('cartCount');
  const totalEl = document.getElementById('cartTotal');

  const totalItems = cart.reduce((sum, i) => sum + i.qty, 0);
  const totalPrice = cart.reduce((sum, i) => sum + i.price * i.qty, 0);

  countEl.textContent = totalItems;
  totalEl.textContent = totalPrice.toFixed(2) + ' AZN';

  const isEmpty = cart.length === 0;
  emptyEl.style.display = isEmpty ? 'flex' : 'none';
  footerEl.style.display = isEmpty ? 'none' : 'block';

  const existingItems = itemsEl.querySelectorAll('.cart-item');
  existingItems.forEach(el => el.remove());

  cart.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img class="cart-item-img" src="${item.img}" alt="${escHtml(item.name)}" loading="lazy" onerror="this.src='images/product.jpg'" />
      <div class="cart-item-info">
        <div class="cart-item-name">${escHtml(item.name)}</div>
        <div class="cart-item-price">${(item.price * item.qty).toFixed(2)} AZN</div>
      </div>
      <div class="cart-item-controls">
        <button class="qty-btn" onclick="changeQty('${item.id}',-1)" aria-label="Azalt">−</button>
        <span class="qty-num">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty('${item.id}',1)" aria-label="Artır">+</button>
      </div>
    `;
    itemsEl.insertBefore(div, emptyEl);
  });
}

function bumpCartCount() {
  const el = document.getElementById('cartCount');
  el.classList.remove('bump');
  void el.offsetWidth;
  el.classList.add('bump');
  setTimeout(() => el.classList.remove('bump'), 300);
}

function sendOrder() {
  if (cart.length === 0) return;
  let msg = '☕ *YENİ SİFARİŞ — Kukah*\n\n';
  msg += '━━━━━━━━━━━━━━━━━━━━\n';
  cart.forEach((item, idx) => {
    msg += `${idx + 1}. ${item.name}\n   ${item.qty} × ${item.price} AZN = ${(item.qty * item.price).toFixed(2)} AZN\n`;
  });
  const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
  msg += '━━━━━━━━━━━━━━━━━━━━\n';
  msg += `💰 *CƏMİ: ${total.toFixed(2)} AZN*\n\n`;
  msg += '📍 Çatdırılma ünvanınızı yazın.';
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

// ─── MENU RENDERING ───────────────────────────

function renderMenuGrids() {
  Object.entries(menuData).forEach(([cat, items]) => {
    const grid = document.getElementById('grid-' + cat);
    if (!grid) return;
    grid.innerHTML = '';
    items.forEach(item => {
      const card = document.createElement('div');
      card.className = 'menu-card';
      card.setAttribute('role', 'button');
      card.setAttribute('tabindex', '0');
      card.setAttribute('aria-label', item.name);

      const badgeHtml = item.badge
        ? `<div style="position:absolute;top:10px;left:10px;background:var(--accent);color:#fff;font-size:11px;font-weight:700;padding:3px 9px;border-radius:100px;z-index:1;">${escHtml(item.badge)}</div>`
        : '';

      card.innerHTML = `
        <div class="menu-card-img">
          ${badgeHtml}
          <img src="${item.img}" alt="${escHtml(item.name)}" loading="lazy" onerror="this.src='images/product.jpg'" />
        </div>
        <div class="menu-card-body">
          <div class="menu-card-name">${escHtml(item.name)}</div>
          <div class="menu-card-desc">${escHtml(item.desc)}</div>
          <div class="menu-card-footer">
            <span class="menu-card-price">${item.price} AZN</span>
            <button class="add-btn" onclick="event.stopPropagation();addToCart('${item.id}')" aria-label="Səbətə əlavə et">+</button>
          </div>
        </div>
      `;

      card.addEventListener('click', () => openProductModal(item));
      card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openProductModal(item); });
      grid.appendChild(card);
    });
  });
}

function switchTab(tabId) {
  document.querySelectorAll('.menu-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.tab === tabId);
  });
  document.querySelectorAll('.menu-section').forEach(s => {
    s.classList.toggle('active', s.id === 'tab-' + tabId);
  });
}

// ─── PRODUCT MODAL ────────────────────────────

function openProductModal(product) {
  currentModalProduct = product;
  document.getElementById('modalImg').src = product.img;
  document.getElementById('modalImg').alt = product.name;
  document.getElementById('modalName').textContent = product.name;
  document.getElementById('modalDesc').textContent = product.desc;
  document.getElementById('modalPrice').textContent = product.price + ' AZN';
  document.getElementById('modalWeight').textContent = product.weight;
  document.getElementById('productModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeProductModal(e) {
  if (e.target === document.getElementById('productModal')) closeProductModalBtn();
}
function closeProductModalBtn() {
  document.getElementById('productModal').classList.remove('open');
  currentModalProduct = null;
  document.body.style.overflow = '';
}

// ─── FAQ RENDERING ────────────────────────────

function renderFaq() {
  const list = document.getElementById('faqList');
  faqData.forEach(item => {
    const el = document.createElement('div');
    el.className = 'faq-item';
    el.innerHTML = `
      <div class="faq-q" onclick="toggleFaq(this)">
        <span>${escHtml(item.q)}</span>
        <span class="faq-icon">+</span>
      </div>
      <div class="faq-a">
        <div class="faq-a-inner">${escHtml(item.a)}</div>
      </div>
    `;
    list.appendChild(el);
  });
}

function toggleFaq(btn) {
  const item = btn.closest('.faq-item');
  const isOpen = item.classList.contains('open');
  document.querySelectorAll('.faq-item.open').forEach(el => el.classList.remove('open'));
  if (!isOpen) item.classList.add('open');
}

// ─── VACANCIES RENDERING ──────────────────────

function renderVacancies() {
  const grid = document.getElementById('vacancyGrid');
  vacanciesData.forEach(v => {
    const card = document.createElement('div');
    card.className = 'vacancy-card';
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.innerHTML = `
      <div class="vacancy-card-icon">${v.icon}</div>
      <div class="vacancy-card-title">${escHtml(v.title)}</div>
      <div class="vacancy-card-type">${escHtml(v.type)}</div>
      <div class="vacancy-card-desc">${escHtml(v.desc)}</div>
      <div class="vacancy-card-arrow">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
      </div>
    `;
    card.addEventListener('click', () => openVacancyModal(v));
    card.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openVacancyModal(v); });
    grid.appendChild(card);
  });
}

// ─── VACANCY MODAL ────────────────────────────

function openVacancyModal(v) {
  currentVacancy = v;
  document.getElementById('vacancyModalIcon').textContent = v.icon;
  document.getElementById('vacancyModalTitle').textContent = v.title;
  document.getElementById('vacancyModalType').textContent = v.type;
  const detailsEl = document.getElementById('vacancyModalDetails');
  detailsEl.innerHTML = `
    <div class="vacancy-detail-row"><span class="vacancy-detail-label">💰 Maaş:</span><span class="vacancy-detail-value">${escHtml(v.salary)}</span></div>
    <div class="vacancy-detail-row"><span class="vacancy-detail-label">⏰ Qrafik:</span><span class="vacancy-detail-value">${escHtml(v.schedule)}</span></div>
    <div class="vacancy-detail-row"><span class="vacancy-detail-label">📋 Tələblər:</span><span class="vacancy-detail-value">${escHtml(v.requirements)}</span></div>
    <div class="vacancy-detail-row"><span class="vacancy-detail-label">📝 Vəzifələr:</span><span class="vacancy-detail-value">${escHtml(v.duties)}</span></div>
  `;
  document.getElementById('vacancyModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeVacancyModal(e) {
  if (e.target === document.getElementById('vacancyModal')) closeVacancyModalBtn();
}
function closeVacancyModalBtn() {
  document.getElementById('vacancyModal').classList.remove('open');
  currentVacancy = null;
  document.body.style.overflow = '';
}

function applyVacancy() {
  if (!currentVacancy) return;
  const msg = `👋 *Vakansiyaya Müraciət — Kukah*\n\n🔹 *Vəzifə:* ${currentVacancy.title}\n🔹 *İş rejimi:* ${currentVacancy.type}\n\nSalam! Bu vakansiya ilə maraqlanıram. Əlaqə saxlamaq istəyirəm.`;
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

// ─── RESERVATION ─────────────────────────────

function submitReservation(e) {
  e.preventDefault();
  const name   = document.getElementById('resName').value.trim();
  const phone  = document.getElementById('resPhone').value.trim();
  const date   = document.getElementById('resDate').value;
  const time   = document.getElementById('resTime').value;
  const guests = document.getElementById('resGuests').value;
  const note   = document.getElementById('resNote').value.trim();

  if (!name || !phone || !date || !time || !guests) {
    showToast('Zəhmət olmasa bütün məcburi xanaları doldurun!');
    return;
  }

  const formattedDate = formatDate(date);
  let msg = `📅 *REZERVASIYA — Kukah*\n\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━\n`;
  msg += `👤 *Ad, Soyad:* ${name}\n`;
  msg += `📞 *Telefon:* ${phone}\n`;
  msg += `📅 *Tarix:* ${formattedDate}\n`;
  msg += `⏰ *Saat:* ${time}\n`;
  msg += `👥 *Nəfər sayı:* ${guests}\n`;
  if (note) msg += `📝 *Qeyd:* ${note}\n`;
  msg += `━━━━━━━━━━━━━━━━━━━━`;

  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
}

// ─── GALLERY LIGHTBOX ─────────────────────────

function openLightbox(img) {
  const lb = document.getElementById('lightbox');
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightboxImg').alt = img.alt;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// ─── TOAST ────────────────────────────────────

function showToast(msg) {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 2800);
}

// ─── UTILS ────────────────────────────────────

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatDate(dateStr) {
  try {
    const d = new Date(dateStr);
    return d.toLocaleDateString('az-AZ', { day: '2-digit', month: 'long', year: 'numeric' });
  } catch {
    return dateStr;
  }
}

// ─── KEYBOARD ACCESSIBILITY ───────────────────

document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    if (document.getElementById('productModal').classList.contains('open')) {
      closeProductModalBtn();
    } else if (document.getElementById('vacancyModal').classList.contains('open')) {
      closeVacancyModalBtn();
    } else if (document.getElementById('lightbox').classList.contains('open')) {
      closeLightbox();
    } else if (document.getElementById('cartPanel').classList.contains('open')) {
      toggleCart();
    } else if (document.getElementById('mobileMenu').classList.contains('open')) {
      toggleMenu();
    }
  }
});

// ─── INIT ─────────────────────────────────────

document.addEventListener('DOMContentLoaded', function() {
  renderMenuGrids();
  renderFaq();
  renderVacancies();
  renderCart();
  const today = new Date().toISOString().split('T')[0];
  const resDate = document.getElementById('resDate');
  if (resDate) resDate.min = today;
});

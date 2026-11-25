// =========================================================================
// MENU, VOUCHERS & INITIAL DATA (JUST SHAKE X : LEKKER STORY)
// =========================================================================
const MENU_DATA = [
  {
    id: 1,
    name: "Crispy Choco Cheese Lekker",
    category: "Lekker",
    price: 12000,
    prepMins: 6,
    bestseller: true,
    emoji: "🥞",
    desc: "Ultra-crispy Dutch pancake loaded with melted chocolate and grated cheddar cheese."
  },
  {
    id: 2,
    name: "Nutella Banana Crispy Lekker",
    category: "Lekker",
    price: 15000,
    prepMins: 7,
    bestseller: true,
    emoji: "🍌",
    desc: "Warm crispy lekker filled with authentic Nutella spread and sweet banana slices."
  },
  {
    id: 3,
    name: "Chicken Teriyaki Rice Bowl",
    category: "Rice Bowl",
    price: 20000,
    prepMins: 8,
    bestseller: true,
    emoji: "🍚",
    desc: "Steamed warm rice topped with juicy glazed teriyaki chicken, sesame seeds, and mayo."
  },
  {
    id: 4,
    name: "Spicy Salted Egg Rice Bowl",
    category: "Rice Bowl",
    price: 22000,
    prepMins: 8,
    bestseller: false,
    emoji: "🍛",
    desc: "Crispy popcorn chicken coated in creamy savory salted egg sauce over fluffy rice."
  },
  {
    id: 5,
    name: "Crispy Fried Banana (Pisang Goreng)",
    category: "Snacks",
    price: 13000,
    prepMins: 5,
    bestseller: false,
    emoji: "🍌",
    desc: "Golden crunchy fried bananas drizzled with sweet condensed milk and palm sugar."
  },
  {
    id: 6,
    name: "Garlic Herb French Fries",
    category: "Snacks",
    price: 14000,
    prepMins: 5,
    bestseller: false,
    emoji: "🍟",
    desc: "Crispy shoestring fries tossed in savory garlic seasoning with chili & cheese dip."
  },
  {
    id: 7,
    name: "Iced Kopi Susu Jababeka",
    category: "Drinks",
    price: 15000,
    prepMins: 4,
    bestseller: true,
    emoji: "☕",
    desc: "House-blend espresso shaken with creamy fresh milk and organic palm sugar."
  },
  {
    id: 8,
    name: "Signature Choco Shake",
    category: "Drinks",
    price: 16000,
    prepMins: 4,
    bestseller: true,
    emoji: "🥤",
    desc: "Rich Belgian cocoa milkshake blended smooth and topped with whipped cream."
  }
];

const HERO_BANNERS = [
  {
    title: "Fast, Tasty, and Hassle-Free Snacks in Jababeka!",
    desc: "Pre-order freshly crisped Dutch Lekkers, Rice Bowls, and Iced Kopi Susu from class, office, or home—pick up at New Beverly Hills with zero waiting line."
  },
  {
    title: "Beat the 3:00 PM – 7:00 PM Rush Hour Queue!",
    desc: "Schedule your pickup time in advance and show your Digital QR Pass at the counter for instant pickup."
  },
  {
    title: "Collect 10 Digital Stamps = 1 Free Crispy Lekker!",
    desc: "Every digital pre-order automatically rewards +1 stamp toward your next favorite snack."
  }
];

const VOUCHERS_DATA = [
  {
    id: "V1",
    code: "BREAK3K",
    title: "Rp 3.000 Off Class Break",
    desc: "Valid for pre-orders above Rp 20.000",
    discount: 3000,
    claimed: false
  },
  {
    id: "V2",
    code: "JABABEKA5K",
    title: "Rp 5.000 Off Rice Bowl Combo",
    desc: "Valid for pre-orders above Rp 30.000",
    discount: 5000,
    claimed: false
  }
];

const PAST_ORDERS = [
  {
    id: "#JSX-689",
    date: "Yesterday, 04:20 PM",
    items: [
      { menuId: 1, name: "Crispy Choco Cheese Lekker", qty: 1, price: 12000, custom: "Standard" },
      { menuId: 7, name: "Iced Kopi Susu Jababeka", qty: 1, price: 15000, custom: "Less Sugar, Normal Ice" }
    ],
    total: 27000
  },
  {
    id: "#JSX-642",
    date: "3 days ago, 12:15 PM",
    items: [
      { menuId: 3, name: "Chicken Teriyaki Rice Bowl", qty: 1, price: 20000, custom: "Standard" },
      { menuId: 8, name: "Signature Choco Shake", qty: 1, price: 16000, custom: "Normal Sugar, Less Ice" }
    ],
    total: 36000
  }
];

// =========================================================================
// SHARED STATE (SYNCS CUSTOMER WEB APP & KITCHEN/STAFF POS IN REAL TIME)
// =========================================================================
let appState = {
  portal: "customer",
  customerSection: "home",
  bannerIdx: 0,
  menuCategory: "All",
  menuQuickFilter: "all",
  cart: [
    { menuId: 1, name: "Crispy Choco Cheese Lekker", qty: 1, price: 12000, custom: "Extra Cheese (+Rp 3.000)" },
    { menuId: 7, name: "Iced Kopi Susu Jababeka", qty: 1, price: 15000, custom: "Less Sugar, Normal Ice" }
  ],
  appliedVoucherId: null,
  pickupType: "ASAP",
  paymentMethod: "QRIS",
  stamps: 5,
  completedTodayCount: 24,
  todayRevenue: 645000,
  // Shared live queue between Customer App & Kitchen/Staff POS
  liveOrders: [
    {
      id: "#JSX-704",
      customer: "Adit (App Pre-Order)",
      isCustomerAppOrder: true,
      stage: 1, // 0 = Accepted, 1 = Preparing, 2 = Ready for Pickup
      pickupInfo: "ASAP Pickup",
      payment: "QRIS",
      total: 30000,
      itemsSummary: "1x Crispy Choco Cheese Lekker (Extra Cheese), 1x Iced Kopi Susu Jababeka"
    }
  ],
  modalItem: null,
  modalQty: 1
};

const formatRp = (n) => "Rp " + n.toLocaleString("id-ID");

// =========================================================================
// PORTAL & NAVIGATION SWITCHING
// =========================================================================
function switchPortal(portal) {
  appState.portal = portal;
  const custPortal = document.getElementById("portal-customer");
  const posPortal = document.getElementById("portal-pos");
  const subnav = document.getElementById("customer-subnav");
  const btnCust = document.getElementById("portal-btn-customer");
  const btnPos = document.getElementById("portal-btn-pos");

  if (portal === "customer") {
    custPortal.classList.remove("hidden");
    subnav.classList.remove("hidden");
    posPortal.classList.add("hidden");
    btnCust.className = "px-4 py-2 rounded-xl text-xs font-bold transition bg-cereja text-white shadow";
    btnPos.className = "relative px-4 py-2 rounded-xl text-xs font-bold transition text-manteiga hover:text-white flex items-center gap-1.5";
    syncCustomerLiveOrderUI();
  } else {
    custPortal.classList.add("hidden");
    subnav.classList.add("hidden");
    posPortal.classList.remove("hidden");
    btnPos.className = "relative px-4 py-2 rounded-xl text-xs font-bold transition bg-cereja text-white shadow flex items-center gap-1.5";
    btnCust.className = "px-4 py-2 rounded-xl text-xs font-bold transition text-manteiga hover:text-white";
    renderKitchenPosBoard();
  }
}

function switchCustomerSection(sec) {
  appState.customerSection = sec;
  ["home", "menu", "cart", "status", "loyalty"].forEach((s) => {
    document.getElementById(`sec-${s}`).classList.toggle("hidden", s !== sec);
  });

  document.querySelectorAll(".cust-nav-btn").forEach((btn) => {
    const active = btn.dataset.sec === sec;
    btn.classList.toggle("active-cust-nav", active);
    btn.classList.toggle("text-espresso/70", !active);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (sec === "cart") renderCartPage();
  if (sec === "status") syncCustomerLiveOrderUI();
  if (sec === "loyalty") renderLoyaltySection();
}

// =========================================================================
// HOME SECTION
// =========================================================================
function cycleHeroBanner() {
  appState.bannerIdx = (appState.bannerIdx + 1) % HERO_BANNERS.length;
  document.getElementById("hero-banner-title").textContent = HERO_BANNERS[appState.bannerIdx].title;
  document.getElementById("hero-banner-desc").textContent = HERO_BANNERS[appState.bannerIdx].desc;
}

function jumpToMenuCategory(cat) {
  switchCustomerSection("menu");
  selectMenuCategory(cat);
}

function renderHomeBestsellers() {
  const grid = document.getElementById("home-bestseller-grid");
  const bests = MENU_DATA.filter((m) => m.bestseller).slice(0, 4);
  grid.innerHTML = bests.map((item) => `
    <div onclick="openItemModal(${item.id})" class="cursor-pointer bg-white border border-espresso/10 hover:border-cereja rounded-3xl p-4 shadow-sm transition flex flex-col justify-between space-y-3">
      <div class="flex items-center gap-3">
        <div class="w-14 h-14 rounded-2xl bg-linho flex items-center justify-center text-3xl shrink-0">${item.emoji}</div>
        <div>
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-toffee">${item.category} • ~${item.prepMins}m</span>
          <h4 class="font-bold text-sm text-espresso leading-snug">${item.name}</h4>
        </div>
      </div>
      <div class="flex items-center justify-between pt-2 border-t border-espresso/10">
        <span class="font-extrabold text-sm text-cereja">${formatRp(item.price)}</span>
        <span class="px-3 py-1 rounded-xl bg-espresso text-linho text-xs font-bold">+ Customize</span>
      </div>
    </div>
  `).join("");
}

// =========================================================================
// MENU CATALOG, SEARCH & FILTER
// =========================================================================
function toggleMenuFilterPanel() {
  document.getElementById("menu-filter-panel").classList.toggle("hidden");
}

function setMenuQuickFilter(qf) {
  appState.menuQuickFilter = qf;
  document.querySelectorAll(".qf-btn").forEach((btn) => {
    btn.classList.toggle("active-qf", btn.dataset.qf === qf);
  });
  renderMenuGrid();
}

function selectMenuCategory(cat) {
  appState.menuCategory = cat;
  document.querySelectorAll(".menu-cat-btn").forEach((btn) => {
    const active = btn.dataset.cat === cat;
    btn.className = active
      ? "menu-cat-btn px-4 py-2 rounded-xl text-xs font-bold bg-espresso text-linho shrink-0"
      : "menu-cat-btn px-4 py-2 rounded-xl text-xs font-bold bg-white text-espresso border border-espresso/15 shrink-0";
  });
  renderMenuGrid();
}

function renderMenuGrid() {
  const search = document.getElementById("menu-search-input").value.toLowerCase();
  const sort = document.getElementById("menu-sort-select").value;

  let items = MENU_DATA.filter((item) => {
    const matchCat = appState.menuCategory === "All" || item.category === appState.menuCategory;
    const matchSearch = item.name.toLowerCase().includes(search) || item.desc.toLowerCase().includes(search);
    let matchQf = true;
    if (appState.menuQuickFilter === "bestseller") matchQf = item.bestseller;
    if (appState.menuQuickFilter === "budget") matchQf = item.price <= 15000;
    if (appState.menuQuickFilter === "fast") matchQf = item.prepMins <= 5;
    return matchCat && matchSearch && matchQf;
  });

  if (sort === "low-high") items.sort((a, b) => a.price - b.price);
  if (sort === "high-low") items.sort((a, b) => b.price - a.price);

  const grid = document.getElementById("menu-catalog-grid");
  if (items.length === 0) {
    grid.innerHTML = `<div class="col-span-full bg-white rounded-3xl p-8 text-center text-xs text-espresso/70">No items match your filter.</div>`;
    return;
  }

  grid.innerHTML = items.map((item) => `
    <div onclick="openItemModal(${item.id})" class="cursor-pointer bg-white border border-espresso/10 hover:border-cereja rounded-3xl p-4 shadow-sm transition flex flex-col justify-between space-y-3">
      <div>
        <div class="flex items-center justify-between">
          <span class="text-[10px] font-extrabold uppercase tracking-wider text-toffee">${item.category} • ~${item.prepMins}m</span>
          ${item.bestseller ? `<span class="text-[10px] font-bold bg-manteiga text-espresso px-2 py-0.5 rounded-full">Best Seller</span>` : ""}
        </div>
        <div class="flex items-center gap-3 mt-2">
          <div class="w-12 h-12 rounded-2xl bg-linho flex items-center justify-center text-2xl shrink-0">${item.emoji}</div>
          <h4 class="font-bold text-sm text-espresso leading-snug">${item.name}</h4>
        </div>
        <p class="text-xs text-espresso/70 mt-2 line-clamp-2">${item.desc}</p>
      </div>
      <div class="flex items-center justify-between pt-2 border-t border-espresso/10">
        <span class="font-extrabold text-sm text-cereja">${formatRp(item.price)}</span>
        <button class="px-3 py-1.5 rounded-xl bg-espresso text-linho text-xs font-bold">+ Add</button>
      </div>
    </div>
  `).join("");
}

// =========================================================================
// PRODUCT CUSTOMIZATION MODAL
// =========================================================================
function openItemModal(id) {
  const item = MENU_DATA.find((m) => m.id === id);
  appState.modalItem = item;
  appState.modalQty = 1;

  document.getElementById("m-emoji").textContent = item.emoji;
  document.getElementById("m-cat").textContent = item.category;
  document.getElementById("m-name").textContent = item.name;
  document.getElementById("m-price").textContent = formatRp(item.price);
  document.getElementById("m-desc").textContent = item.desc;
  document.getElementById("m-qty").textContent = "1";

  document.querySelectorAll(".m-topping").forEach((c) => (c.checked = false));
  const isDrink = item.category === "Drinks";
  document.getElementById("m-food-box").classList.toggle("hidden", isDrink);
  document.getElementById("m-drink-box").classList.toggle("hidden", !isDrink);

  recalcModalPrice();
  document.getElementById("item-modal").classList.remove("hidden");
}

function closeItemModal() {
  document.getElementById("item-modal").classList.add("hidden");
}

function adjustModalQty(delta) {
  appState.modalQty = Math.max(1, appState.modalQty + delta);
  document.getElementById("m-qty").textContent = appState.modalQty;
  recalcModalPrice();
}

function recalcModalPrice() {
  if (!appState.modalItem) return;
  let extra = 0;
  if (appState.modalItem.category !== "Drinks") {
    document.querySelectorAll(".m-topping:checked").forEach((c) => {
      extra += parseInt(c.dataset.extra, 10);
    });
  }
  document.getElementById("m-total").textContent = formatRp((appState.modalItem.price + extra) * appState.modalQty);
}

function addModalItemToCart() {
  const item = appState.modalItem;
  let extra = 0;
  let custom = "Standard";

  if (item.category === "Drinks") {
    const sugar = document.querySelector('input[name="m-sugar"]:checked').value;
    const ice = document.querySelector('input[name="m-ice"]:checked').value;
    custom = `${sugar}, ${ice}`;
  } else {
    const tops = [];
    document.querySelectorAll(".m-topping:checked").forEach((c) => {
      tops.push(c.value);
      extra += parseInt(c.dataset.extra, 10);
    });
    if (tops.length > 0) custom = tops.join(", ");
  }

  appState.cart.push({
    menuId: item.id,
    name: item.name,
    qty: appState.modalQty,
    price: item.price + extra,
    custom
  });

  updateCartBadges();
  closeItemModal();
  showToast(`Added ${appState.modalQty}x ${item.name} to cart!`);
}

// =========================================================================
// CART & CHECKOUT
// =========================================================================
function updateCartBadges() {
  const count = appState.cart.reduce((acc, i) => acc + i.qty, 0);
  const badge = document.getElementById("header-cart-badge");
  badge.textContent = count;
  badge.classList.toggle("hidden", count === 0);
}

function changeCartQty(idx, delta) {
  appState.cart[idx].qty += delta;
  if (appState.cart[idx].qty <= 0) appState.cart.splice(idx, 1);
  updateCartBadges();
  renderCartPage();
}

function setPickupType(type) {
  appState.pickupType = type;
  const asap = document.getElementById("btn-pickup-asap");
  const sched = document.getElementById("btn-pickup-sched");
  const slotBox = document.getElementById("cart-slot-wrapper");

  if (type === "ASAP") {
    asap.className = "p-3 rounded-2xl border-2 border-espresso bg-espresso text-linho text-left";
    sched.className = "p-3 rounded-2xl border border-espresso/20 bg-linho/50 text-espresso text-left";
    slotBox.classList.add("hidden");
  } else {
    sched.className = "p-3 rounded-2xl border-2 border-espresso bg-espresso text-linho text-left";
    asap.className = "p-3 rounded-2xl border border-espresso/20 bg-linho/50 text-espresso text-left";
    slotBox.classList.remove("hidden");
  }
}

function setPaymentMethod(method) {
  appState.paymentMethod = method;
  document.getElementById("btn-pay-qris").className = method === "QRIS"
    ? "p-2.5 rounded-xl border-2 border-cereja bg-linho/40 text-xs font-bold flex items-center gap-2"
    : "p-2.5 rounded-xl border border-espresso/20 bg-white text-xs font-bold flex items-center gap-2";
  document.getElementById("btn-pay-ewallet").className = method === "E-Wallet"
    ? "p-2.5 rounded-xl border-2 border-cereja bg-linho/40 text-xs font-bold flex items-center gap-2"
    : "p-2.5 rounded-xl border border-espresso/20 bg-white text-xs font-bold flex items-center gap-2";
}

function renderCartPage() {
  const list = document.getElementById("cart-list-container");
  if (appState.cart.length === 0) {
    list.innerHTML = `<div class="bg-white rounded-3xl border border-espresso/15 p-8 text-center text-xs text-espresso/70">Your cart is empty. Add items from Menu Catalog!</div>`;
  } else {
    list.innerHTML = appState.cart.map((item, idx) => `
      <div class="bg-white rounded-2xl border border-espresso/15 p-4 flex items-center justify-between gap-4 shadow-sm">
        <div>
          <h4 class="font-bold text-sm text-espresso">${item.name}</h4>
          <p class="text-xs text-espresso/65">${item.custom}</p>
          <p class="text-xs font-extrabold text-cereja mt-1">${formatRp(item.price * item.qty)}</p>
        </div>
        <div class="flex items-center gap-2.5 bg-linho px-3 py-1.5 rounded-xl">
          <button onclick="changeCartQty(${idx}, -1)" class="w-6 h-6 rounded-lg bg-white font-bold text-xs">-</button>
          <span class="text-xs font-extrabold">${item.qty}</span>
          <button onclick="changeCartQty(${idx}, 1)" class="w-6 h-6 rounded-lg bg-white font-bold text-xs">+</button>
        </div>
      </div>
    `).join("");
  }

  const subtotal = appState.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const voucher = VOUCHERS_DATA.find((v) => v.id === appState.appliedVoucherId && v.claimed);
  const discount = voucher && subtotal > 0 ? voucher.discount : 0;

  if (voucher) {
    document.getElementById("checkout-voucher-name").textContent = `${voucher.code} Applied`;
    document.getElementById("checkout-voucher-desc").textContent = voucher.title;
  } else {
    document.getElementById("checkout-voucher-name").textContent = "No Voucher Applied";
    document.getElementById("checkout-voucher-desc").textContent = "Claim vouchers in Loyalty tab";
  }

  document.getElementById("checkout-subtotal").textContent = formatRp(subtotal);
  document.getElementById("checkout-discount").textContent = `- ${formatRp(discount)}`;
  document.getElementById("checkout-total").textContent = formatRp(Math.max(0, subtotal - discount));
}

function submitCustomerPreOrder() {
  if (appState.cart.length === 0) {
    showToast("Add at least 1 item to your cart first!");
    return;
  }

  const orderId = "#JSX-" + Math.floor(705 + Math.random() * 290);
  const pickupInfo = appState.pickupType === "ASAP"
    ? "ASAP Pickup (~6m)"
    : document.getElementById("cart-pickup-slot").value;
  const itemsSummary = appState.cart.map((i) => `${i.qty}x ${i.name} (${i.custom})`).join(", ");
  const subtotal = appState.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const voucher = VOUCHERS_DATA.find((v) => v.id === appState.appliedVoucherId && v.claimed);
  const totalPaid = Math.max(0, subtotal - (voucher ? voucher.discount : 0));

  // Push to Shared Live Orders (Immediately appears in Kitchen & Staff POS!)
  appState.liveOrders.unshift({
    id: orderId,
    customer: "Adit (App Pre-Order)",
    isCustomerAppOrder: true,
    stage: 0,
    pickupInfo,
    payment: appState.paymentMethod,
    total: totalPaid,
    itemsSummary
  });

  // Save to Order History
  PAST_ORDERS.unshift({
    id: orderId,
    date: "Today, Just Now",
    items: JSON.parse(JSON.stringify(appState.cart)),
    total: totalPaid
  });

  appState.todayRevenue += totalPaid;
  appState.cart = [];
  updateCartBadges();
  updatePosCountBadge();
  showToast(`✅ Paid via ${appState.paymentMethod}! Ticket ${orderId} sent to Kitchen POS!`);
  switchCustomerSection("status");
}

// =========================================================================
// LIVE ORDER SYNC (CUSTOMER VIEW)
// =========================================================================
function syncCustomerLiveOrderUI() {
  const active = appState.liveOrders.find((o) => o.isCustomerAppOrder);
  const homeStrip = document.getElementById("home-active-order-strip");
  const liveDot = document.getElementById("header-live-dot");
  const statusEmpty = document.getElementById("cust-status-empty");
  const statusCard = document.getElementById("cust-status-active");

  if (!active) {
    homeStrip.classList.add("hidden");
    liveDot.classList.add("hidden");
    statusEmpty.classList.remove("hidden");
    statusCard.classList.add("hidden");
    return;
  }

  homeStrip.classList.remove("hidden");
  liveDot.classList.remove("hidden");
  statusEmpty.classList.add("hidden");
  statusCard.classList.remove("hidden");

  const stageTitles = [
    "Order Accepted by Counter Staff",
    "Preparing your Lekker & Drink (Est. 4 mins)",
    "🎉 READY FOR PICKUP! Show QR Pass at Counter"
  ];

  document.getElementById("home-active-id").textContent = active.id;
  document.getElementById("home-active-title").textContent = stageTitles[active.stage];
  document.getElementById("home-active-items").textContent = active.itemsSummary;

  document.getElementById("status-order-id").textContent = active.id;
  document.getElementById("pass-order-id").textContent = active.id;
  document.getElementById("status-pickup-badge").textContent = active.pickupInfo;
  document.getElementById("pass-items-list").textContent = active.itemsSummary;

  document.getElementById("tracker-step-0").className = active.stage >= 0 ? "p-3.5 rounded-2xl bg-espresso text-linho text-center" : "p-3.5 rounded-2xl bg-linho text-espresso/45 text-center";
  document.getElementById("tracker-step-1").className = active.stage >= 1 ? "p-3.5 rounded-2xl bg-cereja text-white text-center" : "p-3.5 rounded-2xl bg-linho text-espresso/45 text-center";
  document.getElementById("tracker-step-2").className = active.stage >= 2 ? "p-3.5 rounded-2xl bg-green-700 text-white text-center" : "p-3.5 rounded-2xl bg-linho text-espresso/45 text-center";

  const bannerMsgs = [
    "✅ Order received! Kitchen staff will start preparing shortly.",
    "🍳 Kitchen is crisping up your Lekker! Est. ready in 4 mins.",
    "🛍️ Order READY at counter! Scan your Digital QR Pass below."
  ];
  document.getElementById("status-banner-msg").textContent = bannerMsgs[active.stage];
}

function customerVerifyPickup() {
  const idx = appState.liveOrders.findIndex((o) => o.isCustomerAppOrder);
  if (idx !== -1) {
    appState.liveOrders.splice(idx, 1);
  }
  appState.stamps = Math.min(10, appState.stamps + 1);
  appState.completedTodayCount += 1;
  updateStampUI();
  updatePosCountBadge();
  syncCustomerLiveOrderUI();
  showToast("🎉 QR Verified at Counter! +1 Digital Stamp earned!");
  switchCustomerSection("loyalty");
}

// =========================================================================
// LOYALTY STAMPS, VOUCHERS & ORDER HISTORY
// =========================================================================
function updateStampUI() {
  document.getElementById("header-stamp-count").textContent = appState.stamps;
  document.getElementById("home-card-stamps").textContent = appState.stamps;
  document.getElementById("home-card-progress").style.width = `${(appState.stamps / 10) * 100}%`;
  document.getElementById("loyalty-stamps-num").textContent = appState.stamps;
  document.getElementById("loyalty-stamps-bar").style.width = `${(appState.stamps / 10) * 100}%`;
}

function claimLoyaltyVoucher(vId) {
  const v = VOUCHERS_DATA.find((x) => x.id === vId);
  if (!v) return;
  v.claimed = true;
  appState.appliedVoucherId = vId;
  renderLoyaltySection();
  showToast(`🎟️ Voucher ${v.code} claimed & applied!`);
}

function reorderFromHistory(idx) {
  const past = PAST_ORDERS[idx];
  if (!past) return;
  past.items.forEach((i) => appState.cart.push({ ...i }));
  updateCartBadges();
  showToast(`Added items from ${past.id} to cart!`);
  switchCustomerSection("cart");
}

function renderLoyaltySection() {
  updateStampUI();
  const grid = document.getElementById("loyalty-stamps-grid");
  let html = "";
  for (let i = 1; i <= 10; i++) {
    const filled = i <= appState.stamps;
    html += `
      <div class="aspect-square rounded-2xl flex items-center justify-center text-sm font-bold ${
        filled ? "bg-manteiga text-espresso shadow" : "bg-white/10 text-white/40 border border-dashed border-white/25"
      }">
        ${filled ? "🥞" : i}
      </div>
    `;
  }
  grid.innerHTML = html;

  document.getElementById("loyalty-vouchers-list").innerHTML = VOUCHERS_DATA.map((v) => `
    <div class="p-3.5 rounded-2xl bg-linho/70 border border-espresso/15 flex items-center justify-between gap-2">
      <div>
        <span class="text-[10px] font-extrabold uppercase bg-white text-cereja px-2 py-0.5 rounded">${v.code}</span>
        <h4 class="font-bold text-xs text-espresso mt-1">${v.title}</h4>
        <p class="text-[11px] text-espresso/65">${v.desc}</p>
      </div>
      <button onclick="claimLoyaltyVoucher('${v.id}')" class="px-3 py-1.5 rounded-xl text-xs font-bold shrink-0 ${
        v.claimed ? "bg-white text-espresso/60" : "bg-cereja text-white shadow"
      }">
        ${v.claimed ? "Claimed ✓" : "Claim"}
      </button>
    </div>
  `).join("");

  document.getElementById("loyalty-history-list").innerHTML = PAST_ORDERS.map((o, idx) => `
    <div class="p-3.5 rounded-2xl bg-linho/70 border border-espresso/15 flex items-center justify-between gap-2">
      <div>
        <div class="flex items-center gap-2">
          <span class="font-bold text-xs text-espresso">${o.id}</span>
          <span class="text-[10px] text-espresso/60">${o.date}</span>
        </div>
        <p class="text-[11px] text-espresso/80 mt-0.5">${o.items.map((i) => `${i.qty}x ${i.name}`).join(", ")}</p>
        <p class="text-xs font-extrabold text-cereja mt-0.5">${formatRp(o.total)}</p>
      </div>
      <button onclick="reorderFromHistory(${idx})" class="px-3 py-1.5 rounded-xl bg-espresso text-linho text-xs font-bold shrink-0">
        Reorder ↻
      </button>
    </div>
  `).join("");
}

// =========================================================================
// KITCHEN & STAFF POS DASHBOARD LOGIC
// =========================================================================
function updatePosCountBadge() {
  document.getElementById("pos-active-badge").textContent = appState.liveOrders.length;
  document.getElementById("pos-stat-active").textContent = appState.liveOrders.length;
  document.getElementById("pos-stat-completed").textContent = appState.completedTodayCount;
  document.getElementById("pos-stat-revenue").textContent = formatRp(appState.todayRevenue);
}

function advanceKitchenTicket(orderId) {
  const order = appState.liveOrders.find((o) => o.id === orderId);
  if (!order) return;

  if (order.stage < 2) {
    order.stage += 1;
    showToast(order.stage === 2
      ? `🔔 ${order.id} marked READY! Push notification sent to customer.`
      : `🍳 ${order.id} moved to Preparing in Kitchen.`
    );
  } else {
    // Complete pickup from POS side
    const idx = appState.liveOrders.findIndex((o) => o.id === orderId);
    if (idx !== -1) appState.liveOrders.splice(idx, 1);
    appState.completedTodayCount += 1;
    if (order.isCustomerAppOrder) {
      appState.stamps = Math.min(10, appState.stamps + 1);
      updateStampUI();
    }
    showToast(`✅ ${order.id} handed over & verified!`);
  }

  updatePosCountBadge();
  renderKitchenPosBoard();
  syncCustomerLiveOrderUI();
}

function renderKitchenPosBoard() {
  updatePosCountBadge();
  [0, 1, 2].forEach((stageNum) => {
    const col = document.getElementById(`pos-col-${stageNum}`);
    const orders = appState.liveOrders.filter((o) => o.stage === stageNum);
    document.getElementById(`col-count-${stageNum}`).textContent = orders.length;

    if (orders.length === 0) {
      col.innerHTML = `<div class="p-6 rounded-2xl border border-dashed border-espresso/20 text-center text-xs text-espresso/50">No tickets in this stage</div>`;
      return;
    }

    const btnLabels = [
      "Start Preparing 🍳 →",
      "Mark Ready & Notify 🔔 →",
      "Verify QR & Complete ✅"
    ];

    col.innerHTML = orders.map((o) => `
      <div class="p-4 rounded-2xl bg-linho/75 border border-espresso/15 space-y-2.5 shadow-sm">
        <div class="flex items-center justify-between">
          <span class="font-display font-bold text-base text-espresso">${o.id}</span>
          <span class="text-[10px] font-extrabold bg-white text-espresso px-2 py-0.5 rounded-full border border-espresso/15">${o.pickupInfo}</span>
        </div>
        <p class="text-xs font-bold text-cereja">${o.customer} • ${o.payment}</p>
        <p class="text-xs text-espresso/85 bg-white p-2.5 rounded-xl border border-espresso/10">${o.itemsSummary}</p>
        <div class="flex items-center justify-between pt-1">
          <span class="text-xs font-extrabold text-espresso">${formatRp(o.total)}</span>
          <button onclick="advanceKitchenTicket('${o.id}')" class="px-3 py-1.5 rounded-xl bg-espresso text-linho text-xs font-bold hover:opacity-95">
            ${btnLabels[stageNum]}
          </button>
        </div>
      </div>
    `).join("");
  });
}

function openWalkInPosModal() {
  const select = document.getElementById("pos-walkin-item");
  select.innerHTML = MENU_DATA.map((m) => `<option value="${m.id}">${m.name} — ${formatRp(m.price)}</option>`).join("");
  document.getElementById("walkin-pos-modal").classList.remove("hidden");
}

function closeWalkInPosModal() {
  document.getElementById("walkin-pos-modal").classList.add("hidden");
}

function createWalkInPosOrder() {
  const custName = document.getElementById("pos-walkin-name").value || "Walk-In Customer";
  const menuId = parseInt(document.getElementById("pos-walkin-item").value, 10);
  const pay = document.getElementById("pos-walkin-pay").value;
  const item = MENU_DATA.find((m) => m.id === menuId);

  const newId = "#POS-" + Math.floor(101 + Math.random() * 890);
  appState.liveOrders.unshift({
    id: newId,
    customer: `${custName} (Walk-In)`,
    isCustomerAppOrder: false,
    stage: 0,
    pickupInfo: "Counter Walk-In",
    payment: pay,
    total: item.price,
    itemsSummary: `1x ${item.name}`
  });

  appState.todayRevenue += item.price;
  closeWalkInPosModal();
  renderKitchenPosBoard();
  showToast(`🧾 Walk-In ticket ${newId} added to Kitchen Queue!`);
}

// =========================================================================
// GLOBAL TOAST & INIT
// =========================================================================
function showToast(msg) {
  const toast = document.getElementById("global-toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  setTimeout(() => toast.classList.add("hidden"), 2800);
}

// Initial Render
renderHomeBestsellers();
renderMenuGrid();
updateCartBadges();
updateStampUI();
syncCustomerLiveOrderUI();
renderKitchenPosBoard();
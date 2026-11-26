// =========================================================================
// SUPABASE CONFIGURATION
// =========================================================================
const SUPABASE_URL = "https://esahyxneqwlzbbqkdmpf.supabase.co";
const SUPABASE_KEY = "sb_publishable_WNsF3m3wbL9wJAQP-dL0gA_Nn0GJvf4";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// =========================================================================
// MENU DATA (35 VARIANTS)
// =========================================================================
const MENU_DATA = [
  // --- LEKKER (10 VARIANTS) ---
  { id: 1, name: "Crispy Choco Cheese Lekker", category: "Lekker", price: 12000, prepMins: 6, bestseller: true, emoji: "🥞", desc: "Ultra-crispy Dutch pancake loaded with melted chocolate and grated cheddar cheese." },
  { id: 2, name: "Nutella Banana Crispy Lekker", category: "Lekker", price: 15000, prepMins: 7, bestseller: true, emoji: "🍌", desc: "Warm crispy lekker filled with authentic Nutella spread and banana slices." },
  { id: 9, name: "Ovomaltine Crunchy Lekker", category: "Lekker", price: 16000, prepMins: 6, bestseller: false, emoji: "🍫", desc: "Crispy Dutch crepe spread with rich crunchy Swiss Ovomaltine chocolate." },
  { id: 10, name: "Lotus Biscoff Caramel Lekker", category: "Lekker", price: 17000, prepMins: 6, bestseller: false, emoji: "🍪", desc: "Caramelized Lotus Biscoff spread topped with crushed speculoos biscuits." },
  { id: 11, name: "Matcha Almond Crispy Lekker", category: "Lekker", price: 15000, prepMins: 6, bestseller: false, emoji: "🍵", desc: "Fragrant Kyoto matcha glaze sprinkled with roasted sliced almonds." },
  { id: 12, name: "Tiramisu Oreo Crumble Lekker", category: "Lekker", price: 15000, prepMins: 6, bestseller: false, emoji: "☕", desc: "Creamy coffee tiramisu glaze topped with crunchy dark Oreo crumbs." },
  { id: 13, name: "Strawberry Cream Cheese Lekker", category: "Lekker", price: 16000, prepMins: 7, bestseller: false, emoji: "🍓", desc: "Sweet strawberry compote paired with whipped cream cheese inside a crisp shell." },
  { id: 14, name: "Classic Sugar Butter Lekker", category: "Lekker", price: 9000, prepMins: 4, bestseller: false, emoji: "🧈", desc: "Traditional Dutch lekker brushed with salted butter and caramelized palm sugar." },
  { id: 15, name: "Smoked Beef & Mayo Lekker", category: "Lekker", price: 17000, prepMins: 7, bestseller: false, emoji: "🥓", desc: "Savory crispy lekker filled with sliced smoked beef, cheddar, and creamy mayo." },
  { id: 16, name: "Tuna Melt Savory Lekker", category: "Lekker", price: 18000, prepMins: 7, bestseller: false, emoji: "🐟", desc: "Seasoned flaky tuna mixed with sweet corn, black pepper, and melted cheese." },

  // --- RICE BOWL & MAKANAN LAIN (8 VARIANTS) ---
  { id: 3, name: "Chicken Teriyaki Rice Bowl", category: "Rice Bowl", price: 20000, prepMins: 8, bestseller: true, emoji: "🍚", desc: "Steamed warm rice topped with juicy glazed teriyaki chicken, sesame seeds, and mayo." },
  { id: 4, name: "Spicy Salted Egg Rice Bowl", category: "Rice Bowl", price: 22000, prepMins: 8, bestseller: false, emoji: "🍛", desc: "Crispy popcorn chicken coated in creamy savory salted egg sauce over fluffy rice." },
  { id: 17, name: "Chicken Katsu Curry Rice", category: "Rice Bowl", price: 24000, prepMins: 9, bestseller: false, emoji: "🍛", desc: "Golden breaded chicken katsu served with rich Japanese curry sauce and warm rice." },
  { id: 18, name: "Beef Blackpepper Rice Bowl", category: "Rice Bowl", price: 26000, prepMins: 9, bestseller: false, emoji: "🥩", desc: "Tender sliced beef stir-fried in bold blackpepper garlic sauce over steamed rice." },
  { id: 19, name: "Chicken Sambal Matah Bowl", category: "Rice Bowl", price: 21000, prepMins: 8, bestseller: false, emoji: "🌶️", desc: "Crispy karaage chicken topped with fresh Balinese lemongrass & chili sambal matah." },
  { id: 20, name: "Crispy Dory Tartar Rice Bowl", category: "Rice Bowl", price: 23000, prepMins: 8, bestseller: false, emoji: "🐟", desc: "Crunchy battered dory fillet drizzled with zesty homemade tartar sauce." },
  { id: 21, name: "Korean Gochujang Chicken Bowl", category: "Rice Bowl", price: 22000, prepMins: 8, bestseller: false, emoji: "🍗", desc: "Sweet and spicy Korean glazed crispy chicken topped with toasted sesame." },
  { id: 22, name: "Creamy Carbonara Spaghetti", category: "Rice Bowl", price: 23000, prepMins: 9, bestseller: false, emoji: "🍝", desc: "Al dente spaghetti tossed in rich parmesan cream sauce with smoked beef bits." },

  // --- SNACKS (7 VARIANTS) ---
  { id: 5, name: "Crispy Fried Banana (Pisang Goreng)", category: "Snacks", price: 13000, prepMins: 5, bestseller: false, emoji: "🍌", desc: "Golden crunchy fried bananas drizzled with sweet condensed milk and palm sugar." },
  { id: 6, name: "Garlic Herb French Fries", category: "Snacks", price: 14000, prepMins: 5, bestseller: false, emoji: "🍟", desc: "Crispy shoestring fries tossed in savory garlic seasoning with chili & cheese dip." },
  { id: 23, name: "Cireng Bumbu Rujak", category: "Snacks", price: 12000, prepMins: 5, bestseller: false, emoji: "🥟", desc: "Crispy chewy tapioca fritters served with sweet & spicy palm sugar tamarind dip." },
  { id: 24, name: "Cheesy Chicken Popcorn", category: "Snacks", price: 16000, prepMins: 6, bestseller: false, emoji: "🍿", desc: "Bite-sized crunchy chicken tenders drizzled with warm cheddar cheese sauce." },
  { id: 25, name: "Crispy Onion Rings", category: "Snacks", price: 14000, prepMins: 5, bestseller: false, emoji: "🧅", desc: "Thick-cut sweet onion rings coated in golden seasoned batter with BBQ dip." },
  { id: 26, name: "Choco Melted Toast (Roti Bakar)", category: "Snacks", price: 14000, prepMins: 6, bestseller: false, emoji: "🍞", desc: "Buttery toasted brioche filled with rich chocolate sprinkles and grated cheese." },
  { id: 27, name: "Tahu Cabe Garam (Crispy Tofu)", category: "Snacks", price: 13000, prepMins: 5, bestseller: false, emoji: "🌶️", desc: "Crispy golden tofu cubes wok-tossed with garlic, scallions, and bird's eye chili." },

  // --- DRINKS (10 VARIANTS) ---
  { id: 7, name: "Iced Kopi Susu Jababeka", category: "Drinks", price: 15000, prepMins: 4, bestseller: true, emoji: "☕", desc: "House-blend espresso shaken with creamy fresh milk and organic palm sugar." },
  { id: 8, name: "Signature Choco Shake", category: "Drinks", price: 16000, prepMins: 4, bestseller: true, emoji: "🥤", desc: "Rich Belgian cocoa milkshake blended smooth and topped with whipped cream." },
  { id: 28, name: "Caramel Macchiato Iced", category: "Drinks", price: 18000, prepMins: 4, bestseller: false, emoji: "🧋", desc: "Fresh espresso layered over cold vanilla milk and finished with buttery caramel drizzle." },
  { id: 29, name: "Matcha Cream Latte", category: "Drinks", price: 17000, prepMins: 4, bestseller: false, emoji: "🍵", desc: "Earthy Uji matcha whisked with creamy fresh milk over ice." },
  { id: 30, name: "Oreo Vanilla Milkshake", category: "Drinks", price: 18000, prepMins: 5, bestseller: false, emoji: "🍪", desc: "Creamy vanilla ice cream shake blended with crunchy Oreo cookies." },
  { id: 31, name: "Strawberry Smoothie Shake", category: "Drinks", price: 18000, prepMins: 5, bestseller: false, emoji: "🍓", desc: "Refreshing sweet strawberry fruit shake blended with creamy milk." },
  { id: 32, name: "Brown Sugar Boba Fresh Milk", category: "Drinks", price: 17000, prepMins: 4, bestseller: false, emoji: "🧋", desc: "Warm caramelized brown sugar tapioca pearls swirled in chilled fresh milk." },
  { id: 33, name: "Iced Lychee Tea", category: "Drinks", price: 13000, prepMins: 3, bestseller: false, emoji: "🍹", desc: "Fragrant jasmine black tea infused with sweet lychee syrup and whole lychee fruits." },
  { id: 34, name: "Iced Lemon Honey Tea", category: "Drinks", price: 13000, prepMins: 3, bestseller: false, emoji: "🍋", desc: "Chilled brewed tea balanced with fresh squeezed lemon juice and natural honey." },
  { id: 35, name: "Taro Velvet Milkshake", category: "Drinks", price: 17000, prepMins: 4, bestseller: false, emoji: "🍠", desc: "Sweet nutty purple taro blended creamy and smooth over ice." }
];

const HERO_BANNERS = [
  {
    title: "Fast, Tasty, and Hassle-Free Snacks in Jababeka!",
    desc: "Pre-order freshly crisped Lekkers, Rice Bowls, and Iced Coffee—pick up at New Beverly Hills with zero waiting line."
  },
  {
    title: "Beat the 3:00 PM – 7:00 PM Rush Hour Queue!",
    desc: "Schedule your pickup time in advance and show your QR Pass at the counter for instant pickup."
  },
  {
    title: "Collect 10 Stamps = 1 Free Crispy Lekker!",
    desc: "Every digital pre-order rewards +1 stamp toward your next favorite snack."
  }
];

const VOUCHERS_DATA = [
  { id: "V1", code: "BREAK3K", title: "Rp 3.000 Off Class Break", desc: "Valid for pre-orders above Rp 20.000", discount: 3000, claimed: false },
  { id: "V2", code: "JABABEKA5K", title: "Rp 5.000 Off Rice Bowl Combo", desc: "Valid for pre-orders above Rp 30.000", discount: 5000, claimed: false }
];

// =========================================================================
// APPLICATION STATE
// =========================================================================
let appState = {
  currentUserRole: null,
  customerId: null,
  customerName: "Guest",
  customerEmail: "",
  customerSection: "home",
  posSubTab: "board",
  bannerIdx: 0,
  menuCategory: "All",
  menuQuickFilter: "all",
  soldOutIds: new Set(),
  cart: [],
  appliedVoucherId: null,
  pickupType: "ASAP",
  paymentMethod: "QRIS",
  stamps: 0,
  completedTodayCount: 24,
  todayRevenue: 645000,
  liveOrders: [],
  allOrdersHistory: [],
  pastOrders: [],
  modalItem: null,
  modalQty: 1
};

const formatRp = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

// =========================================================================
// SUPABASE DATA SYNC & REALTIME SUBSCRIPTION
// =========================================================================
async function fetchMenuStock() {
  const { data } = await supabaseClient.from("menu_stock").select("*");
  if (data) {
    const soldSet = new Set();
    data.forEach((row) => {
      if (row.is_sold_out) soldSet.add(Number(row.menu_id));
    });
    appState.soldOutIds = soldSet;
  }
  renderHomeBestsellers();
  renderMenuGrid();
  if (appState.currentUserRole === "seller") {
    renderPosStockManager();
  }
}

async function fetchOrdersAndStats() {
  try {
    // 1. Fetch active orders
    const { data: activeData } = await supabaseClient
      .from("orders")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (activeData) {
      appState.liveOrders = activeData;
    }

    // 2. Fetch all orders for Admin POS Transaction History & CSV Export
    const { data: allOrdersData } = await supabaseClient
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);

    if (allOrdersData) {
      appState.allOrdersHistory = allOrdersData;
    }

    // 3. Fetch store stats
    const { data: statsData } = await supabaseClient
      .from("store_stats")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (statsData) {
      appState.completedTodayCount = statsData.completed_today;
      appState.todayRevenue = statsData.today_revenue;
    }

    // 4. If customer is logged in, fetch their profile stamps & order history
    if (appState.currentUserRole === "customer" && appState.customerId) {
      const { data: prof } = await supabaseClient
        .from("profiles")
        .select("stamps, name")
        .eq("id", appState.customerId)
        .maybeSingle();

      if (prof) {
        appState.stamps = Number(prof.stamps || 0);
        appState.customerName = prof.name || appState.customerName;
      }

      const { data: historyData } = await supabaseClient
        .from("orders")
        .select("*")
        .eq("customer_id", appState.customerId)
        .order("created_at", { ascending: false })
        .limit(10);

      if (historyData) {
        appState.pastOrders = historyData;
      }
    }

    updateStampUI();
    updatePosStats();
    if (appState.currentUserRole === "seller") {
      renderKitchenPosBoard();
      renderPosTransactionHistory();
    } else if (appState.currentUserRole === "customer") {
      syncCustomerLiveOrderUI();
      if (appState.customerSection === "loyalty") renderLoyaltySection();
    }
  } catch (err) {
    console.error("Supabase sync error:", err);
  }
}

function initSupabaseRealtime() {
  supabaseClient
    .channel("just-shake-realtime")
    .on("postgres_changes", { event: "*", schema: "public", table: "orders" }, () => {
      fetchOrdersAndStats();
      if (appState.currentUserRole === "seller") {
        showToast("🔔 Live order queue updated!");
      }
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "profiles" }, (payload) => {
      if (
        appState.currentUserRole === "customer" &&
        payload.new &&
        payload.new.id === appState.customerId
      ) {
        appState.stamps = Number(payload.new.stamps || 0);
        updateStampUI();
        if (appState.customerSection === "loyalty") renderLoyaltySection();
      }
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "store_stats" }, () => {
      fetchOrdersAndStats();
    })
    .on("postgres_changes", { event: "*", schema: "public", table: "menu_stock" }, () => {
      fetchMenuStock();
    })
    .subscribe();
}

// =========================================================================
// AUTHENTICATION SYSTEM (SUPABASE EMAIL AUTH + ADMIN)
// =========================================================================
function showCustomerAuthView(view) {
  document.getElementById("form-login-customer").classList.toggle("hidden", view !== "login");
  document.getElementById("form-signup-customer").classList.toggle("hidden", view !== "signup");
  document.getElementById("form-forgot-customer").classList.toggle("hidden", view !== "forgot");
  document.getElementById("cust-login-error").classList.add("hidden");
  document.getElementById("cust-signup-error").classList.add("hidden");
  document.getElementById("cust-forgot-msg").classList.add("hidden");
}

function switchLoginRole(role) {
  const tabCust = document.getElementById("login-tab-customer");
  const tabSeller = document.getElementById("login-tab-seller");
  const formSeller = document.getElementById("form-login-seller");
  document.getElementById("seller-login-error").classList.add("hidden");

  if (role === "customer") {
    tabCust.className = "py-2.5 rounded-xl text-xs font-bold bg-espresso text-linho shadow-sm transition";
    tabSeller.className = "py-2.5 rounded-xl text-xs font-bold text-espresso/70 hover:text-espresso transition";
    formSeller.classList.add("hidden");
    showCustomerAuthView("login");
  } else {
    tabSeller.className = "py-2.5 rounded-xl text-xs font-bold bg-espresso text-linho shadow-sm transition";
    tabCust.className = "py-2.5 rounded-xl text-xs font-bold text-espresso/70 hover:text-espresso transition";
    document.getElementById("form-login-customer").classList.add("hidden");
    document.getElementById("form-signup-customer").classList.add("hidden");
    document.getElementById("form-forgot-customer").classList.add("hidden");
    formSeller.classList.remove("hidden");
  }
}

async function handleCustomerSignUp(e) {
  e.preventDefault();
  const name = document.getElementById("signup-cust-name").value.trim();
  const email = document.getElementById("signup-cust-email").value.trim().toLowerCase();
  const password = document.getElementById("signup-cust-pass").value;
  const errEl = document.getElementById("cust-signup-error");
  errEl.classList.add("hidden");

  const { data, error } = await supabaseClient.auth.signUp({
    email,
    password,
    options: { data: { full_name: name } }
  });

  if (error) {
    errEl.textContent = error.message;
    errEl.classList.remove("hidden");
    return;
  }

  if (data?.user) {
    await supabaseClient.from("profiles").upsert(
      { id: data.user.id, name, email, stamps: 0 },
      { onConflict: "id" }
    );
  }

  showToast("🎉 Account created! Please Sign In.");
  document.getElementById("login-cust-email").value = email;
  showCustomerAuthView("login");
}

async function handleCustomerLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-cust-email").value.trim().toLowerCase();
  const password = document.getElementById("login-cust-pass").value;
  const errEl = document.getElementById("cust-login-error");
  errEl.classList.add("hidden");

  const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });

  if (error || !data?.user) {
    errEl.textContent = error ? error.message : "Invalid email or password.";
    errEl.classList.remove("hidden");
    return;
  }

  let { data: profile } = await supabaseClient
    .from("profiles")
    .select("*")
    .eq("id", data.user.id)
    .maybeSingle();

  if (!profile) {
    const fallbackName = data.user.user_metadata?.full_name || email.split("@")[0];
    const { data: newProf } = await supabaseClient
      .from("profiles")
      .upsert(
        { id: data.user.id, name: fallbackName, email, stamps: 0 },
        { onConflict: "id" }
      )
      .select()
      .single();
    profile = newProf;
  }

  appState.currentUserRole = "customer";
  appState.customerId = data.user.id;
  appState.customerName = profile?.name || data.user.user_metadata?.full_name || email.split("@")[0];
  appState.customerEmail = email;
  appState.stamps = Number(profile?.stamps || 0);

  document.getElementById("login-portal-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");

  document.getElementById("portal-customer").classList.remove("hidden");
  document.getElementById("workspace-pos").classList.add("hidden");
  document.getElementById("customer-subnav").classList.remove("md:hidden");
  document.getElementById("customer-subnav").classList.add("md:block");
  document.getElementById("mobile-bottom-nav").classList.remove("hidden");

  document.getElementById("header-role-icon").textContent = "👤";
  document.getElementById("header-user-label").textContent = `Hi, ${appState.customerName}`;

  updateStampUI();
  await fetchMenuStock();
  await fetchOrdersAndStats();
  switchCustomerSection("home");
  showToast(`Welcome back, ${appState.customerName}! (${appState.stamps}/10 Stamps)`);
}

async function handleCustomerForgotPassword(e) {
  e.preventDefault();
  const email = document.getElementById("forgot-cust-email").value.trim().toLowerCase();
  const msgEl = document.getElementById("cust-forgot-msg");

  const { error } = await supabaseClient.auth.resetPasswordForEmail(email, {
    redirectTo: window.location.origin
  });

  if (error) {
    msgEl.textContent = error.message;
    msgEl.className = "text-xs font-bold text-cereja text-center";
    msgEl.classList.remove("hidden");
    return;
  }

  msgEl.textContent = "✅ Password reset link sent! Please check your email inbox.";
  msgEl.className = "text-xs font-bold text-green-700 text-center";
  msgEl.classList.remove("hidden");
}

async function handleSellerLogin(e) {
  e.preventDefault();
  const adminUser = document.getElementById("login-seller-id").value.trim();
  const adminPass = document.getElementById("login-seller-pass").value.trim();
  const errEl = document.getElementById("seller-login-error");

  if (adminUser !== "Admin" || adminPass !== "admin123") {
    errEl.classList.remove("hidden");
    return;
  }

  errEl.classList.add("hidden");
  appState.currentUserRole = "seller";

  document.getElementById("login-portal-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");

  document.getElementById("portal-customer").classList.add("hidden");
  document.getElementById("customer-subnav").classList.remove("md:block");
  document.getElementById("customer-subnav").classList.add("md:hidden");
  document.getElementById("mobile-bottom-nav").classList.add("hidden");
  document.getElementById("workspace-pos").classList.remove("hidden");

  document.getElementById("header-role-icon").textContent = "🧑‍🍳";
  document.getElementById("header-user-label").textContent = "Admin POS";

  await fetchMenuStock();
  await fetchOrdersAndStats();
  switchPosSubTab("board");
  showToast("Logged in to Admin POS Dashboard.");
}

async function logoutUser() {
  if (appState.currentUserRole === "customer") {
    await supabaseClient.auth.signOut();
  }
  appState.currentUserRole = null;
  appState.customerId = null;
  appState.cart = [];
  updateCartBadges();

  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("portal-customer").classList.add("hidden");
  document.getElementById("workspace-pos").classList.add("hidden");
  document.getElementById("mobile-bottom-nav").classList.add("hidden");
  document.getElementById("login-portal-screen").classList.remove("hidden");
  showToast("Logged out.");
}

// =========================================================================
// CUSTOMER SECTION NAVIGATION
// =========================================================================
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
  if (sec === "status") {
    fetchOrdersAndStats();
    syncCustomerLiveOrderUI();
  }
  if (sec === "loyalty") {
    fetchOrdersAndStats();
    renderLoyaltySection();
  }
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
  grid.innerHTML = bests.map((item) => {
    const isSoldOut = appState.soldOutIds.has(item.id);
    return `
      <div onclick="${isSoldOut ? `showToast('Sorry, ${item.name} is currently Sold Out!')` : `openItemModal(${item.id})`}"
        class="${isSoldOut ? "opacity-60 cursor-not-allowed" : "cursor-pointer hover:border-cereja"} bg-white border border-espresso/10 rounded-3xl p-4 shadow-sm transition flex flex-col justify-between space-y-3">
        <div class="flex items-center gap-3">
          <div class="w-14 h-14 rounded-2xl bg-linho flex items-center justify-center text-3xl shrink-0">${item.emoji}</div>
          <div>
            <span class="text-[10px] font-extrabold uppercase tracking-wider text-toffee">${item.category} • ~${item.prepMins}m</span>
            <h4 class="font-bold text-sm text-espresso leading-snug">${item.name}</h4>
          </div>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-espresso/10">
          <span class="font-extrabold text-sm text-cereja">${formatRp(item.price)}</span>
          ${isSoldOut
            ? `<span class="px-2.5 py-1 rounded-xl bg-espresso/15 text-espresso text-xs font-bold">Sold Out</span>`
            : `<span class="px-3 py-1 rounded-xl bg-espresso text-linho text-xs font-bold">+ Customize</span>`
          }
        </div>
      </div>
    `;
  }).join("");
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

  grid.innerHTML = items.map((item) => {
    const isSoldOut = appState.soldOutIds.has(item.id);
    return `
      <div onclick="${isSoldOut ? `showToast('Sorry, ${item.name} is currently Sold Out!')` : `openItemModal(${item.id})`}"
        class="${isSoldOut ? "opacity-60 cursor-not-allowed" : "cursor-pointer hover:border-cereja"} bg-white border border-espresso/10 rounded-3xl p-4 shadow-sm transition flex flex-col justify-between space-y-3">
        <div>
          <div class="flex items-center justify-between">
            <span class="text-[10px] font-extrabold uppercase tracking-wider text-toffee">${item.category} • ~${item.prepMins}m</span>
            ${isSoldOut
              ? `<span class="text-[10px] font-extrabold bg-cereja text-white px-2 py-0.5 rounded-full">Sold Out</span>`
              : (item.bestseller ? `<span class="text-[10px] font-bold bg-manteiga text-espresso px-2 py-0.5 rounded-full">Best Seller</span>` : "")
            }
          </div>
          <div class="flex items-center gap-3 mt-2">
            <div class="w-12 h-12 rounded-2xl bg-linho flex items-center justify-center text-2xl shrink-0">${item.emoji}</div>
            <h4 class="font-bold text-sm text-espresso leading-snug">${item.name}</h4>
          </div>
          <p class="text-xs text-espresso/70 mt-2 line-clamp-2">${item.desc}</p>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-espresso/10">
          <span class="font-extrabold text-sm text-cereja">${formatRp(item.price)}</span>
          ${isSoldOut
            ? `<span class="px-3 py-1.5 rounded-xl bg-espresso/15 text-espresso/70 text-xs font-bold">Unavailable</span>`
            : `<button class="px-3 py-1.5 rounded-xl bg-espresso text-linho text-xs font-bold">+ Add</button>`
          }
        </div>
      </div>
    `;
  }).join("");
}

// =========================================================================
// PRODUCT CUSTOMIZATION MODAL
// =========================================================================
function openItemModal(id) {
  if (appState.soldOutIds.has(id)) {
    showToast("This item is currently Sold Out!");
    return;
  }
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
// CART & CHECKOUT (SAVING ORDERS TO SUPABASE)
// =========================================================================
function updateCartBadges() {
  const count = appState.cart.reduce((acc, i) => acc + i.qty, 0);
  const badge = document.getElementById("header-cart-badge");
  if (badge) {
    badge.textContent = count;
    badge.classList.toggle("hidden", count === 0);
  }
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

function setQuickPickupTime(time24) {
  document.getElementById("cart-custom-time").value = time24;
}

function formatTime24To12(time24) {
  if (!time24) return "Scheduled";
  const [hourStr, minStr] = time24.split(":");
  let h = parseInt(hourStr, 10);
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${String(h).padStart(2, "0")}:${minStr} ${ampm}`;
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
    list.innerHTML = `<div class="bg-white rounded-3xl border border-espresso/15 p-8 text-center text-xs text-espresso/70">Your cart is empty. Add items from Menu!</div>`;
  } else {
    list.innerHTML = appState.cart.map((item, idx) => `
      <div class="bg-white rounded-2xl border border-espresso/15 p-4 flex items-center justify-between gap-4 shadow-sm">
        <div>
          <h4 class="font-bold text-sm text-espresso">${item.name}</h4>
          <p class="text-xs text-espresso/65">${item.custom}</p>
          <p class="text-xs font-extrabold text-cereja mt-1">${item.price === 0 ? "FREE (10 Stamps Reward)" : formatRp(item.price * item.qty)}</p>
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
    document.getElementById("checkout-voucher-name").textContent = "No Voucher";
    document.getElementById("checkout-voucher-desc").textContent = "Claim in Loyalty tab";
  }

  document.getElementById("checkout-subtotal").textContent = formatRp(subtotal);
  document.getElementById("checkout-discount").textContent = `- ${formatRp(discount)}`;
  document.getElementById("checkout-total").textContent = formatRp(Math.max(0, subtotal - discount));
}

async function submitCustomerPreOrder() {
  if (appState.cart.length === 0) {
    showToast("Add at least 1 item to your cart first!");
    return;
  }

  const soldOutInCart = appState.cart.find((i) => appState.soldOutIds.has(i.menuId));
  if (soldOutInCart) {
    showToast(`Sorry, ${soldOutInCart.name} just went Sold Out! Please remove it.`);
    return;
  }

  const orderId = "#JSX-" + Math.floor(100 + Math.random() * 899);
  const rawTime = document.getElementById("cart-custom-time").value;
  const pickupInfo = appState.pickupType === "ASAP"
    ? "ASAP Pickup (~6m)"
    : `Scheduled (${formatTime24To12(rawTime)})`;
  const itemsSummary = appState.cart.map((i) => `${i.qty}x ${i.name} (${i.custom})`).join(", ");
  const subtotal = appState.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const voucher = VOUCHERS_DATA.find((v) => v.id === appState.appliedVoucherId && v.claimed);
  const totalPaid = Math.max(0, subtotal - (voucher ? voucher.discount : 0));

  const newOrderRow = {
    id: orderId,
    customer_id: appState.customerId,
    customer_name: `${appState.customerName} (App Pre-Order)`,
    customer_email: appState.customerEmail,
    is_app_order: true,
    status: "active",
    stage: 0,
    stamp_claimed: false,
    pickup_info: pickupInfo,
    payment_method: totalPaid === 0 ? "FREE REWARD" : appState.paymentMethod,
    total: totalPaid,
    items_summary: itemsSummary,
    items_json: appState.cart
  };

  const { error } = await supabaseClient.from("orders").insert(newOrderRow);
  if (error) {
    showToast("Failed to send order: " + error.message);
    return;
  }

  appState.todayRevenue += totalPaid;
  await supabaseClient
    .from("store_stats")
    .update({ today_revenue: appState.todayRevenue })
    .eq("id", 1);

  appState.cart = [];
  updateCartBadges();
  await fetchOrdersAndStats();
  showToast(`✅ Order ${orderId} sent to Kitchen!`);
  switchCustomerSection("status");
}

// =========================================================================
// HELPER: INCREMENT & PERSIST CUSTOMER STAMPS IN SUPABASE
// =========================================================================
async function awardStampToCustomer(customerId, customerEmail, fallbackName) {
  if (!customerId && !customerEmail) return 0;

  let existingProfile = null;

  if (customerId) {
    const { data } = await supabaseClient
      .from("profiles")
      .select("*")
      .eq("id", customerId)
      .maybeSingle();
    existingProfile = data;
  }

  if (!existingProfile && customerEmail) {
    const { data } = await supabaseClient
      .from("profiles")
      .select("*")
      .eq("email", customerEmail)
      .maybeSingle();
    existingProfile = data;
  }

  const currentStamps = Number(existingProfile?.stamps || 0);
  const newStamps = Math.min(10, currentStamps + 1);

  if (existingProfile) {
    await supabaseClient
      .from("profiles")
      .update({ stamps: newStamps })
      .eq("id", existingProfile.id);
  } else if (customerId) {
    await supabaseClient
      .from("profiles")
      .upsert(
        {
          id: customerId,
          name: fallbackName || "Customer",
          email: customerEmail || "",
          stamps: newStamps
        },
        { onConflict: "id" }
      );
  }

  return newStamps;
}

// =========================================================================
// LIVE ORDER SYNC (CUSTOMER CAN COLLECT +1 STAMP ONLY AFTER ADMIN VERIFIES QR)
// =========================================================================
function getRelevantCustomerOrder() {
  // 1. Check if user has an ongoing active order
  const active = appState.liveOrders.find(
    (o) => o.is_app_order && o.customer_id === appState.customerId && o.status === "active"
  );
  if (active) return active;

  // 2. If stamps are already 10/10, user must redeem their Free Lekker first before claiming more stamps
  if (appState.stamps >= 10) return null;

  // 3. Otherwise check if user has a completed order verified by Admin whose +1 stamp hasn't been collected yet
  const claimable = appState.pastOrders.find(
    (o) => o.is_app_order && o.status === "completed" && !o.stamp_claimed
  );
  return claimable || null;
}

function syncCustomerLiveOrderUI() {
  const order = getRelevantCustomerOrder();
  const homeStrip = document.getElementById("home-active-order-strip");
  const claimStrip = document.getElementById("home-claim-stamp-strip");
  const liveDot = document.getElementById("header-live-dot");
  const statusEmpty = document.getElementById("cust-status-empty");
  const statusCard = document.getElementById("cust-status-active");

  if (!order) {
    homeStrip.classList.add("hidden");
    if (claimStrip) claimStrip.classList.add("hidden");
    if (liveDot) liveDot.classList.add("hidden");
    statusEmpty.classList.remove("hidden");
    statusCard.classList.add("hidden");
    return;
  }

  const isVerifiedReadyToClaim = order.status === "completed" && !order.stamp_claimed;

  if (isVerifiedReadyToClaim) {
    homeStrip.classList.add("hidden");
    if (claimStrip) claimStrip.classList.remove("hidden");
  } else {
    homeStrip.classList.remove("hidden");
    if (claimStrip) claimStrip.classList.add("hidden");
  }

  if (liveDot) liveDot.classList.remove("hidden");
  statusEmpty.classList.add("hidden");
  statusCard.classList.remove("hidden");

  const stageTitles = [
    "Order Accepted by Counter Staff",
    "Preparing your order (Est. 4 mins)",
    "🎉 READY FOR PICKUP! Show QR Pass to Admin"
  ];

  document.getElementById("home-active-id").textContent = order.id;
  document.getElementById("home-active-title").textContent = stageTitles[order.stage] || stageTitles[2];
  document.getElementById("home-active-items").textContent = order.items_summary;

  document.getElementById("status-order-id").textContent = order.id;
  document.getElementById("pass-order-id").textContent = order.id;
  document.getElementById("status-pickup-badge").textContent = isVerifiedReadyToClaim ? "QR Verified ✅" : order.pickup_info;
  document.getElementById("pass-items-list").textContent = order.items_summary;

  document.getElementById("tracker-step-0").className = order.stage >= 0 ? "p-3.5 rounded-2xl bg-espresso text-linho text-center" : "p-3.5 rounded-2xl bg-linho text-espresso/45 text-center";
  document.getElementById("tracker-step-1").className = order.stage >= 1 ? "p-3.5 rounded-2xl bg-cereja text-white text-center" : "p-3.5 rounded-2xl bg-linho text-espresso/45 text-center";
  document.getElementById("tracker-step-2").className = order.stage >= 2 ? "p-3.5 rounded-2xl bg-green-700 text-white text-center" : "p-3.5 rounded-2xl bg-linho text-espresso/45 text-center";

  const bannerMsgs = [
    "✅ Order received! Kitchen will prepare shortly.",
    "🍳 Preparing your order (Est. 4 mins).",
    "🛍️ Order READY at counter! Show QR Pass to Admin."
  ];
  document.getElementById("status-banner-msg").textContent = isVerifiedReadyToClaim
    ? "🎉 Admin verified your QR Pass! Tap 'Collect +1 Stamp' below to claim your stamp."
    : bannerMsgs[order.stage];

  // Enable "Collect +1 Stamp" button ONLY after Admin has clicked "Verify QR & Complete"
  const collectBtn = document.getElementById("btn-cust-collect-stamp");
  if (collectBtn) {
    if (isVerifiedReadyToClaim) {
      collectBtn.disabled = false;
      collectBtn.textContent = "Collect +1 Stamp ⭐";
      collectBtn.className = "w-full py-3.5 rounded-2xl bg-cereja text-white font-display font-bold text-sm shadow-md hover:opacity-95 transition animate-pulse";
    } else {
      collectBtn.disabled = true;
      collectBtn.textContent = "Waiting Admin QR Verification...";
      collectBtn.className = "w-full py-3.5 rounded-2xl bg-white/15 text-manteiga/70 font-display font-bold text-xs cursor-not-allowed";
    }
  }
}

async function customerCollectStamp() {
  if (appState.stamps >= 10) {
    redeemFreeStampLekker();
    return;
  }

  const claimable = appState.pastOrders.find(
    (o) => o.is_app_order && o.status === "completed" && !o.stamp_claimed
  );
  if (!claimable) {
    showToast("Please ask Admin to verify your QR Pass first!");
    return;
  }

  // Mark stamp_claimed = true so user can only claim +1 stamp once for this order
  await supabaseClient.from("orders").update({ stamp_claimed: true }).eq("id", claimable.id);

  const updatedStamps = await awardStampToCustomer(
    appState.customerId,
    appState.customerEmail,
    appState.customerName
  );
  appState.stamps = updatedStamps;

  await fetchOrdersAndStats();
  if (appState.stamps >= 10) {
    showToast("🎉 10/10 Stamps Reached! Claim your FREE Crispy Lekker!");
  } else {
    showToast(`⭐ +1 Stamp collected (${appState.stamps}/10)!`);
  }
  switchCustomerSection("loyalty");
}

// =========================================================================
// LOYALTY STAMPS (WITH 10-STAMP FREE LEKKER REWARD), VOUCHERS & HISTORY
// =========================================================================
function updateStampUI() {
  const headerStamp = document.getElementById("header-stamp-count");
  if (headerStamp) headerStamp.textContent = appState.stamps;
  document.getElementById("home-card-stamps").textContent = appState.stamps;
  document.getElementById("home-card-progress").style.width = `${(appState.stamps / 10) * 100}%`;
  document.getElementById("loyalty-stamps-num").textContent = appState.stamps;
  document.getElementById("loyalty-stamps-bar").style.width = `${(appState.stamps / 10) * 100}%`;
}

async function redeemFreeStampLekker() {
  if (appState.stamps < 10) {
    showToast("Collect 10 stamps first to unlock Free Crispy Lekker!");
    return;
  }

  // Mark any leftover unclaimed completed orders as claimed so they don't block the next stamp cycle
  await supabaseClient
    .from("orders")
    .update({ stamp_claimed: true })
    .eq("customer_id", appState.customerId)
    .eq("status", "completed")
    .eq("stamp_claimed", false);

  appState.stamps = 0;
  if (appState.customerId) {
    await supabaseClient
      .from("profiles")
      .upsert(
        {
          id: appState.customerId,
          name: appState.customerName,
          email: appState.customerEmail,
          stamps: 0
        },
        { onConflict: "id" }
      );
  }
  updateStampUI();

  appState.cart.push({
    menuId: 1,
    name: "Crispy Choco Cheese Lekker",
    qty: 1,
    price: 0,
    custom: "🎁 Free 10-Stamps Loyalty Reward"
  });

  updateCartBadges();
  await fetchOrdersAndStats();
  showToast("🎉 Redeemed! 1x Free Crispy Lekker added to Cart!");
  switchCustomerSection("cart");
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
  const past = appState.pastOrders[idx];
  if (!past || !Array.isArray(past.items_json)) return;
  past.items_json.forEach((i) => {
    if (appState.soldOutIds.has(i.menuId)) {
      showToast(`Skipped ${i.name} (Sold Out)`);
      return;
    }
    const baseItem = MENU_DATA.find((m) => m.id === i.menuId);
    appState.cart.push({
      ...i,
      price: i.price === 0 && baseItem ? baseItem.price : i.price
    });
  });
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

  // Check if user has a verified order waiting for them to collect +1 stamp
  const pendingClaimOrder = appState.pastOrders.find(
    (o) => o.is_app_order && o.status === "completed" && !o.stamp_claimed
  );

  let actionBtnHtml = "";
  // PRIORITIZE 10/10 FREE LEKKER REWARD FIRST!
  if (appState.stamps >= 10) {
    actionBtnHtml = `
      <button onclick="redeemFreeStampLekker()" class="col-span-5 mt-2 w-full py-3 rounded-2xl bg-cereja text-white font-display font-bold text-sm shadow-lg animate-pulse hover:opacity-95 transition">
        🎁 Claim Free Crispy Lekker (Rp 0) →
      </button>
    `;
  } else if (pendingClaimOrder) {
    actionBtnHtml = `
      <button onclick="customerCollectStamp()" class="col-span-5 mt-2 w-full py-3 rounded-2xl bg-manteiga text-espresso font-display font-bold text-sm shadow-lg animate-pulse hover:opacity-95 transition">
        Collect +1 Stamp ⭐ (Order ${pendingClaimOrder.id})
      </button>
    `;
  } else {
    actionBtnHtml = `
      <p class="col-span-5 mt-2 text-center text-[11px] text-manteiga/85">
        Collect <strong>${10 - appState.stamps} more stamp(s)</strong> to unlock 1 Free Crispy Lekker!
      </p>
    `;
  }

  grid.innerHTML = html + actionBtnHtml;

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

  if (appState.pastOrders.length === 0) {
    document.getElementById("loyalty-history-list").innerHTML = `<p class="text-xs text-espresso/60 text-center py-4">No past orders yet.</p>`;
  } else {
    document.getElementById("loyalty-history-list").innerHTML = appState.pastOrders.map((o, idx) => `
      <div class="p-3.5 rounded-2xl bg-linho/70 border border-espresso/15 flex items-center justify-between gap-2">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-bold text-xs text-espresso">${o.id}</span>
            <span class="text-[10px] text-espresso/60">${new Date(o.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <p class="text-[11px] text-espresso/80 mt-0.5">${o.items_summary}</p>
          <p class="text-xs font-extrabold text-cereja mt-0.5">${o.total === 0 ? "FREE REWARD" : formatRp(o.total)}</p>
        </div>
        <button onclick="reorderFromHistory(${idx})" class="px-3 py-1.5 rounded-xl bg-espresso text-linho text-xs font-bold shrink-0">
          Reorder ↻
        </button>
      </div>
    `).join("");
  }
}

// =========================================================================
// KITCHEN & STAFF POS DASHBOARD LOGIC (BOARD, HISTORY, CSV EXPORT, STOCK)
// =========================================================================
function switchPosSubTab(tab) {
  appState.posSubTab = tab;
  ["board", "history", "stock"].forEach((t) => {
    document.getElementById(`pos-tab-${t}`).classList.toggle("hidden", t !== tab);
  });

  document.querySelectorAll(".pos-subtab-btn").forEach((btn) => {
    const active = btn.dataset.postab === tab;
    btn.className = active
      ? "pos-subtab-btn px-4 py-2 rounded-xl text-xs font-bold bg-espresso text-linho transition"
      : "pos-subtab-btn px-4 py-2 rounded-xl text-xs font-bold text-espresso/70 hover:text-espresso transition";
  });

  if (tab === "history") renderPosTransactionHistory();
  if (tab === "stock") renderPosStockManager();
}

function updatePosStats() {
  document.getElementById("pos-stat-active").textContent = appState.liveOrders.length;
  document.getElementById("pos-stat-completed").textContent = appState.completedTodayCount;
  document.getElementById("pos-stat-revenue").textContent = formatRp(appState.todayRevenue);
}

async function advanceKitchenTicket(orderId) {
  const order = appState.liveOrders.find((o) => o.id === orderId);
  if (!order) return;

  if (order.stage < 2) {
    const nextStage = order.stage + 1;
    await supabaseClient.from("orders").update({ stage: nextStage }).eq("id", orderId);
    showToast(nextStage === 2
      ? `🔔 ${order.id} marked READY! Customer notified.`
      : `🍳 ${order.id} moved to Preparing.`
    );
  } else {
    // Admin verifies QR & marks order Done; customer can now click "Collect +1 Stamp" on their dashboard
    await supabaseClient
      .from("orders")
      .update({ status: "completed", stage: 2, stamp_claimed: false })
      .eq("id", orderId);

    appState.completedTodayCount += 1;
    await supabaseClient
      .from("store_stats")
      .update({ completed_today: appState.completedTodayCount })
      .eq("id", 1);

    showToast(`✅ ${order.id} QR verified & marked DONE! Customer can now collect +1 Stamp.`);
  }

  await fetchOrdersAndStats();
}

function renderKitchenPosBoard() {
  updatePosStats();
  [0, 1, 2].forEach((stageNum) => {
    const col = document.getElementById(`pos-col-${stageNum}`);
    const orders = appState.liveOrders.filter((o) => o.stage === stageNum && o.status === "active");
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
          <span class="text-[10px] font-extrabold bg-white text-espresso px-2 py-0.5 rounded-full border border-espresso/15">${o.pickup_info}</span>
        </div>
        <p class="text-xs font-bold text-cereja">${o.customer_name} • ${o.payment_method}</p>
        <p class="text-xs text-espresso/85 bg-white p-2.5 rounded-xl border border-espresso/10">${o.items_summary}</p>
        <div class="flex items-center justify-between pt-1">
          <span class="text-xs font-extrabold text-espresso">${o.total === 0 ? "FREE (10 Stamps)" : formatRp(o.total)}</span>
          <button onclick="advanceKitchenTicket('${o.id}')" class="px-3 py-1.5 rounded-xl bg-espresso text-linho text-xs font-bold hover:opacity-95">
            ${btnLabels[stageNum]}
          </button>
        </div>
      </div>
    `).join("");
  });
}

// --- TRANSACTION HISTORY & CSV EXPORT ---
function renderPosTransactionHistory() {
  const tbody = document.getElementById("pos-history-tbody");
  if (!tbody) return;

  const q = (document.getElementById("pos-history-search")?.value || "").toLowerCase();
  const filtered = appState.allOrdersHistory.filter((o) =>
    (o.id || "").toLowerCase().includes(q) ||
    (o.customer_name || "").toLowerCase().includes(q) ||
    (o.items_summary || "").toLowerCase().includes(q)
  );

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7" class="py-6 text-center text-espresso/60">No transactions found.</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered.map((o) => {
    const dt = o.created_at ? new Date(o.created_at).toLocaleString("id-ID", { dateStyle: "short", timeStyle: "short" }) : "-";
    const isCompleted = o.status === "completed";
    return `
      <tr class="hover:bg-linho/40">
        <td class="py-2.5 px-3 font-extrabold text-espresso">${o.id}</td>
        <td class="py-2.5 px-3 text-espresso/75">${dt}</td>
        <td class="py-2.5 px-3 font-bold text-espresso">${o.customer_name}</td>
        <td class="py-2.5 px-3 text-espresso/80 max-w-xs truncate">${o.items_summary}</td>
        <td class="py-2.5 px-3 font-semibold">${o.payment_method}</td>
        <td class="py-2.5 px-3">
          <span class="px-2 py-0.5 rounded-full text-[10px] font-bold ${isCompleted ? "bg-green-100 text-green-800" : "bg-manteiga text-espresso"}">
            ${isCompleted ? "Completed" : "Active"}
          </span>
        </td>
        <td class="py-2.5 px-3 text-right font-extrabold text-cereja">${formatRp(o.total)}</td>
      </tr>
    `;
  }).join("");
}

async function exportSalesReportCsv() {
  // Refresh latest orders from Supabase first so data is always up-to-date
  await fetchOrdersAndStats();

  if (!appState.allOrdersHistory || appState.allOrdersHistory.length === 0) {
    showToast("No transactions available to export yet.");
    return;
  }

  const headers = ["Order ID", "Date Time", "Customer Name", "Customer Email", "Pickup Info", "Payment Method", "Status", "Total (IDR)", "Items"];
  const rows = appState.allOrdersHistory.map((o) => [
    `"${(o.id || "-").replace(/"/g, '""')}"`,
    `"${o.created_at ? new Date(o.created_at).toLocaleString("id-ID") : "-"}"`,
    `"${(o.customer_name || "-").replace(/"/g, '""')}"`,
    `"${(o.customer_email || "-").replace(/"/g, '""')}"`,
    `"${(o.pickup_info || "-").replace(/"/g, '""')}"`,
    `"${(o.payment_method || "-").replace(/"/g, '""')}"`,
    `"${(o.status || "-").replace(/"/g, '""')}"`,
    Number(o.total || 0),
    `"${(o.items_summary || "-").replace(/"/g, '""')}"`
  ]);

  // Use 'sep=,' + UTF-8 BOM + Blob URL so '#' in Order IDs doesn't cut off data and Excel splits columns cleanly
  const csvString = "\uFEFFsep=,\n" + [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
  const blob = new Blob([csvString], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  const todayStr = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.setAttribute("download", `JustShakeLekker_SalesReport_${todayStr}.csv`);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
  showToast("📥 Sales report CSV downloaded!");
}

// --- MENU STOCK CONTROL (SOLD OUT TOGGLE) ---
function renderPosStockManager() {
  const grid = document.getElementById("pos-stock-grid");
  if (!grid) return;

  const q = (document.getElementById("pos-stock-search")?.value || "").toLowerCase();
  const filtered = MENU_DATA.filter((m) =>
    m.name.toLowerCase().includes(q) || m.category.toLowerCase().includes(q)
  );

  grid.innerHTML = filtered.map((m) => {
    const isSoldOut = appState.soldOutIds.has(m.id);
    return `
      <div class="p-3.5 rounded-2xl border ${isSoldOut ? "border-cereja/40 bg-cereja/5" : "border-espresso/15 bg-linho/40"} flex items-center justify-between gap-3">
        <div class="flex items-center gap-2.5 min-w-0">
          <span class="text-2xl shrink-0">${m.emoji}</span>
          <div class="truncate">
            <p class="font-bold text-xs text-espresso truncate">${m.name}</p>
            <p class="text-[10px] text-espresso/65">${m.category} • ${formatRp(m.price)}</p>
          </div>
        </div>
        <button onclick="toggleMenuItemStock(${m.id})" class="px-3 py-1.5 rounded-xl text-[11px] font-bold shrink-0 transition ${
          isSoldOut ? "bg-cereja text-white shadow" : "bg-green-700 text-white"
        }">
          ${isSoldOut ? "Sold Out ✕" : "Available ✓"}
        </button>
      </div>
    `;
  }).join("");
}

async function toggleMenuItemStock(menuId) {
  const currentlySoldOut = appState.soldOutIds.has(menuId);
  const nextSoldOut = !currentlySoldOut;

  if (nextSoldOut) {
    appState.soldOutIds.add(menuId);
  } else {
    appState.soldOutIds.delete(menuId);
  }
  renderPosStockManager();

  await supabaseClient.from("menu_stock").upsert(
    { menu_id: menuId, is_sold_out: nextSoldOut, updated_at: new Date().toISOString() },
    { onConflict: "menu_id" }
  );

  const item = MENU_DATA.find((m) => m.id === menuId);
  showToast(nextSoldOut ? `⚠️ ${item.name} marked Sold Out` : `✅ ${item.name} is Available again`);
}

function openWalkInPosModal() {
  const select = document.getElementById("pos-walkin-item");
  select.innerHTML = MENU_DATA.filter((m) => !appState.soldOutIds.has(m.id))
    .map((m) => `<option value="${m.id}">${m.name} — ${formatRp(m.price)}</option>`)
    .join("");
  document.getElementById("walkin-pos-modal").classList.remove("hidden");
}

function closeWalkInPosModal() {
  document.getElementById("walkin-pos-modal").classList.add("hidden");
}

async function createWalkInPosOrder() {
  const custName = document.getElementById("pos-walkin-name").value || "Walk-In Customer";
  const menuId = parseInt(document.getElementById("pos-walkin-item").value, 10);
  const pay = document.getElementById("pos-walkin-pay").value;
  const item = MENU_DATA.find((m) => m.id === menuId);

  const newId = "#POS-" + Math.floor(101 + Math.random() * 890);
  await supabaseClient.from("orders").insert({
    id: newId,
    customer_id: null,
    customer_name: `${custName} (Walk-In)`,
    is_app_order: false,
    status: "active",
    stage: 0,
    stamp_claimed: true,
    pickup_info: "Counter Walk-In",
    payment_method: pay,
    total: item.price,
    items_summary: `1x ${item.name}`,
    items_json: [{ menuId: item.id, name: item.name, qty: 1, price: item.price, custom: "Walk-In" }]
  });

  appState.todayRevenue += item.price;
  await supabaseClient.from("store_stats").update({ today_revenue: appState.todayRevenue }).eq("id", 1);

  closeWalkInPosModal();
  await fetchOrdersAndStats();
  showToast(`🧾 Walk-In ticket ${newId} added!`);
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

// Initial Render & Start Realtime
renderHomeBestsellers();
renderMenuGrid();
updateCartBadges();
updateStampUI();
initSupabaseRealtime();
fetchMenuStock();
fetchOrdersAndStats();
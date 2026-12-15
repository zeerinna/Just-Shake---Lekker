// =========================================================================
// SUPABASE CONFIGURATION
// =========================================================================
const SUPABASE_URL = "https://esahyxneqwlzbbqkdmpf.supabase.co";
const SUPABASE_KEY = "sb_publishable_WNsF3m3wbL9wJAQP-dL0gA_Nn0GJvf4";
const supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);

// =========================================================================
// MENU DATA (35 VARIANTS WITH ACCURATELY MATCHED FOOD & DRINK PHOTOGRAPHY)
// =========================================================================
const MENU_DATA = [
  // --- LEKKER (10 VARIANTS) ---
  {
    id: 1,
    name: "Crispy Choco Cheese Lekker",
    category: "Lekker",
    price: 12000,
    prepMins: 6,
    bestseller: true,
    image: "https://images.pexels.com/photos/31856262/pexels-photo-31856262/free-photo-of-delicious-chocolate-drizzled-crepe-on-brown-paper.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Ultra-crispy Dutch pancake loaded with melted chocolate and grated cheddar cheese."
  },
  {
    id: 2,
    name: "Nutella Banana Crispy Lekker",
    category: "Lekker",
    price: 15000,
    prepMins: 7,
    bestseller: true,
    image: "https://images.pexels.com/photos/39037870/pexels-photo-39037870/free-photo-of-banana-crepes-with-chocolate-drizzle-and-coffee.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Warm crispy lekker filled with authentic Nutella chocolate spread and fresh banana slices."
  },
  {
    id: 9,
    name: "Ovomaltine Crunchy Lekker",
    category: "Lekker",
    price: 16000,
    prepMins: 6,
    bestseller: false,
    image: "https://images.pexels.com/photos/39083062/pexels-photo-39083062.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Crispy Dutch crepe spread with rich crunchy Swiss Ovomaltine chocolate malt."
  },
  {
    id: 10,
    name: "Lotus Biscoff Caramel Lekker",
    category: "Lekker",
    price: 17000,
    prepMins: 6,
    bestseller: false,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/09/Biscoff_spread_%26_biscuits_-_Oui_Cr%C3%AAperie_2024-03-18.jpg/960px-Biscoff_spread_%26_biscuits_-_Oui_Cr%C3%AAperie_2024-03-18.jpg",
    desc: "Golden crispy wafer crepe spread with caramelized Lotus Biscoff and crushed biscuits."
  },
  {
    id: 11,
    name: "Matcha Almond Crispy Lekker",
    category: "Lekker",
    price: 15000,
    prepMins: 6,
    bestseller: false,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Matcha_Mille_Crepe_with_Ice_Cream.jpg/960px-Matcha_Mille_Crepe_with_Ice_Cream.jpg",
    desc: "Fragrant green Kyoto matcha glaze sprinkled with roasted sliced almonds."
  },
  {
    id: 12,
    name: "Tiramisu Oreo Crumble Lekker",
    category: "Lekker",
    price: 15000,
    prepMins: 6,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1566704296228-2bee2f5832ca?auto=format&fit=crop&w=600&q=85",
    desc: "Creamy coffee tiramisu glaze topped with crunchy dark Oreo cookie crumbs."
  },
  {
    id: 13,
    name: "Strawberry Cream Cheese Lekker",
    category: "Lekker",
    price: 16000,
    prepMins: 7,
    bestseller: false,
    image: "https://images.pexels.com/photos/31262976/pexels-photo-31262976.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Sweet strawberry compote paired with whipped cream cheese inside a crisp golden shell."
  },
  {
    id: 14,
    name: "Classic Sugar Butter Lekker",
    category: "Lekker",
    price: 9000,
    prepMins: 4,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1777891257768-2e51e805c3ae?auto=format&fit=crop&w=600&q=85",
    desc: "Traditional Dutch lekker brushed with salted butter and caramelized palm sugar."
  },
  {
    id: 15,
    name: "Smoked Beef & Mayo Lekker",
    category: "Lekker",
    price: 17000,
    prepMins: 7,
    bestseller: false,
    image: "https://upload.wikimedia.org/wikipedia/commons/5/58/Loaded_Gianniotiki_Savory_Crepe_%28Almyri_Krepa_Gianniotiki%29.png",
    desc: "Savory crispy lekker filled with sliced smoked beef, cheddar cheese, and creamy mayo."
  },
  {
    id: 16,
    name: "Tuna Melt Savory Lekker",
    category: "Lekker",
    price: 18000,
    prepMins: 7,
    bestseller: false,
    image: "https://images.pexels.com/photos/29143160/pexels-photo-29143160/free-photo-of-close-up-of-savory-meat-filled-crepes-on-plate.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Seasoned flaky tuna mixed with sweet corn, black pepper, and melted mozzarella."
  },

  // --- RICE BOWL & MAKANAN LAIN (8 VARIANTS) ---
  {
    id: 3,
    name: "Chicken Teriyaki Rice Bowl",
    category: "Rice Bowl",
    price: 20000,
    prepMins: 8,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1791386804685-01b06b13a722?auto=format&fit=crop&w=600&q=85",
    desc: "Steamed warm rice topped with juicy glazed teriyaki chicken, sesame seeds, and mayo."
  },
  {
    id: 4,
    name: "Spicy Salted Egg Rice Bowl",
    category: "Rice Bowl",
    price: 22000,
    prepMins: 8,
    bestseller: false,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Salted_Egg_Chicken_from_BOK_Korean_Fried_Chicken_in_Talamban_%282026-07-19%29.jpg/960px-Salted_Egg_Chicken_from_BOK_Korean_Fried_Chicken_in_Talamban_%282026-07-19%29.jpg",
    desc: "Crispy popcorn chicken coated in creamy savory salted egg sauce over fluffy rice."
  },
  {
    id: 17,
    name: "Chicken Katsu Curry Rice",
    category: "Rice Bowl",
    price: 24000,
    prepMins: 9,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1784955725783-76d170a05619?auto=format&fit=crop&w=600&q=85",
    desc: "Golden breaded chicken katsu served with rich Japanese curry sauce and warm rice."
  },
  {
    id: 18,
    name: "Beef Blackpepper Rice Bowl",
    category: "Rice Bowl",
    price: 26000,
    prepMins: 9,
    bestseller: false,
    image: "https://images.pexels.com/photos/16569553/pexels-photo-16569553/free-photo-of-meal-in-bowl.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Tender sliced beef stir-fried in bold blackpepper garlic sauce over steamed rice."
  },
  {
    id: 19,
    name: "Chicken Sambal Matah Bowl",
    category: "Rice Bowl",
    price: 21000,
    prepMins: 8,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1791800935942-72ce26ebc0b2?auto=format&fit=crop&w=600&q=85",
    desc: "Crispy karaage chicken topped with fresh Balinese lemongrass & chili sambal matah."
  },
  {
    id: 20,
    name: "Crispy Dory Tartar Rice Bowl",
    category: "Rice Bowl",
    price: 23000,
    prepMins: 8,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1761314026108-09a62aa78ae3?auto=format&fit=crop&w=600&q=85",
    desc: "Crunchy battered dory fish fillet drizzled with zesty homemade tartar sauce over rice."
  },
  {
    id: 21,
    name: "Korean Gochujang Chicken Bowl",
    category: "Rice Bowl",
    price: 22000,
    prepMins: 8,
    bestseller: false,
    image: "https://images.pexels.com/photos/6368740/pexels-photo-6368740.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Sweet and spicy Korean glazed crispy chicken topped with toasted sesame seeds."
  },
  {
    id: 22,
    name: "Creamy Carbonara Spaghetti",
    category: "Rice Bowl",
    price: 23000,
    prepMins: 9,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?auto=format&fit=crop&w=600&q=85",
    desc: "Al dente spaghetti tossed in rich parmesan cream sauce with smoked beef bits."
  },

  // --- SNACKS (7 VARIANTS) ---
  {
    id: 5,
    name: "Crispy Fried Banana (Pisang Goreng)",
    category: "Snacks",
    price: 13000,
    prepMins: 5,
    bestseller: false,
    image: "https://images.pexels.com/photos/35215476/pexels-photo-35215476/free-photo-of-crispy-fried-bananas-on-plate-with-dip.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Golden crunchy fried bananas drizzled with sweet condensed milk and palm sugar."
  },
  {
    id: 6,
    name: "Garlic Herb French Fries",
    category: "Snacks",
    price: 14000,
    prepMins: 5,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=600&q=85",
    desc: "Crispy shoestring french fries tossed in savory garlic herb seasoning with dip."
  },
  {
    id: 23,
    name: "Cireng Bumbu Rujak",
    category: "Snacks",
    price: 12000,
    prepMins: 5,
    bestseller: false,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Cireng_di_kafe.jpg/960px-Cireng_di_kafe.jpg",
    desc: "Crispy chewy tapioca fritters served with sweet & spicy palm sugar tamarind dip."
  },
  {
    id: 24,
    name: "Cheesy Chicken Popcorn",
    category: "Snacks",
    price: 16000,
    prepMins: 6,
    bestseller: false,
    image: "https://images.pexels.com/photos/33254639/pexels-photo-33254639/free-photo-of-close-up-of-crispy-fried-chicken-on-plate.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Bite-sized golden crunchy chicken popcorn drizzled with warm cheddar cheese sauce."
  },
  {
    id: 25,
    name: "Crispy Onion Rings",
    category: "Snacks",
    price: 14000,
    prepMins: 5,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1639024471283-03518883512d?auto=format&fit=crop&w=600&q=85",
    desc: "Thick-cut sweet onion rings coated in golden seasoned batter with smoky BBQ dip."
  },
  {
    id: 26,
    name: "Choco Melted Toast (Roti Bakar)",
    category: "Snacks",
    price: 14000,
    prepMins: 6,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1693835791992-ae0c42f7074d?auto=format&fit=crop&w=600&q=85",
    desc: "Buttery toasted thick brioche filled with rich melted chocolate and grated cheese."
  },
  {
    id: 27,
    name: "Tahu Cabe Garam (Crispy Tofu)",
    category: "Snacks",
    price: 13000,
    prepMins: 5,
    bestseller: false,
    image: "https://images.pexels.com/photos/36010457/pexels-photo-36010457/free-photo-of-appetizing-fried-tofu-with-red-chili-peppers.jpeg?auto=compress&cs=tinysrgb&w=600",
    desc: "Crispy golden tofu cubes wok-tossed with garlic, scallions, and bird's eye chili."
  },

  // --- DRINKS (10 VARIANTS) ---
  {
    id: 7,
    name: "Iced Kopi Susu Jababeka",
    category: "Drinks",
    price: 15000,
    prepMins: 4,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=600&q=85",
    desc: "House-blend espresso shaken with creamy fresh milk and organic palm sugar."
  },
  {
    id: 8,
    name: "Signature Choco Shake",
    category: "Drinks",
    price: 16000,
    prepMins: 4,
    bestseller: true,
    image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&w=600&q=85",
    desc: "Rich Belgian cocoa milkshake blended smooth and topped with whipped cream."
  },
  {
    id: 28,
    name: "Caramel Macchiato Iced",
    category: "Drinks",
    price: 18000,
    prepMins: 4,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1738704772924-42239b1b36cf?auto=format&fit=crop&w=600&q=85",
    desc: "Fresh espresso layered over cold vanilla milk and finished with buttery caramel drizzle."
  },
  {
    id: 29,
    name: "Matcha Cream Latte",
    category: "Drinks",
    price: 17000,
    prepMins: 4,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1749280447307-31a68eb38673?auto=format&fit=crop&w=600&q=85",
    desc: "Earthy Uji green matcha whisked with creamy fresh milk over crystal ice."
  },
  {
    id: 30,
    name: "Oreo Vanilla Milkshake",
    category: "Drinks",
    price: 18000,
    prepMins: 5,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1641665271888-575e46923776?auto=format&fit=crop&w=600&q=85",
    desc: "Creamy vanilla ice cream shake blended with crunchy dark Oreo cookies."
  },
  {
    id: 31,
    name: "Strawberry Smoothie Shake",
    category: "Drinks",
    price: 18000,
    prepMins: 5,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1686638745403-d21193f16b2f?auto=format&fit=crop&w=600&q=85",
    desc: "Refreshing sweet pink strawberry fruit shake blended with creamy milk."
  },
  {
    id: 32,
    name: "Brown Sugar Boba Fresh Milk",
    category: "Drinks",
    price: 17000,
    prepMins: 4,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?auto=format&fit=crop&w=600&q=85",
    desc: "Warm caramelized brown sugar tapioca boba pearls swirled in chilled fresh milk."
  },
  {
    id: 33,
    name: "Iced Lychee Tea",
    category: "Drinks",
    price: 13000,
    prepMins: 3,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1785950179234-7aee375c02f7?auto=format&fit=crop&w=600&q=85",
    desc: "Fragrant jasmine iced tea infused with sweet lychee syrup and whole lychee fruits."
  },
  {
    id: 34,
    name: "Iced Lemon Honey Tea",
    category: "Drinks",
    price: 13000,
    prepMins: 3,
    bestseller: false,
    image: "https://images.unsplash.com/photo-1758705206938-a196ac3ae3bb?auto=format&fit=crop&w=600&q=85",
    desc: "Chilled brewed tea balanced with fresh squeezed yellow lemon slices and natural honey."
  },
  {
    id: 35,
    name: "Taro Velvet Milkshake",
    category: "Drinks",
    price: 17000,
    prepMins: 4,
    bestseller: false,
    image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/Ube_Latte_in_plastic_cup.jpg/960px-Ube_Latte_in_plastic_cup.jpg",
    desc: "Sweet nutty purple taro blended creamy and smooth over ice."
  }
];

const HERO_BANNERS = [
  {
    htmlTitle: `Brewed Fresh, <span class="italic font-semibold text-manteiga">Served Warm</span> in Jababeka`,
    desc: "Pre-order freshly crisped Lekkers, Rice Bowls, and Iced Coffee—pick up at New Beverly Hills with zero waiting line."
  },
  {
    htmlTitle: `Beat the <span class="italic font-semibold text-manteiga">Afternoon</span> Rush Hour Queue`,
    desc: "Schedule your pickup time in advance and show your QR Pass at the counter for instant pickup."
  },
  {
    htmlTitle: `Collect 10 Stamps = <span class="italic font-semibold text-manteiga">1 Free</span> Crispy Lekker`,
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
  modalQty: 1,
  isStockLoading: true,
  justCollectedStampIndex: null,
  lastTicketStageMap: {}
};

const formatRp = (n) => "Rp " + Number(n || 0).toLocaleString("id-ID");

function refreshLucideIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

// =========================================================================
// SCROLL REVEAL & STICKY HEADER SHADOW OBSERVER
// =========================================================================
let scrollRevealObserver = null;

function initScrollEffects() {
  const headerEl = document.getElementById("main-sticky-header");
  const heroBgEl = document.getElementById("hero-bg-parallax");
  let scrollRafPending = false;

  window.addEventListener(
    "scroll",
    () => {
      if (scrollRafPending) return;
      scrollRafPending = true;
      requestAnimationFrame(() => {
        scrollRafPending = false;
        const y = window.scrollY;
        if (headerEl) {
          headerEl.classList.toggle("header-scrolled", y > 12);
        }
        if (heroBgEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          const offset = Math.max(0, Math.min(44, y * 0.14));
          heroBgEl.style.setProperty("--hero-parallax-y", `${offset.toFixed(1)}px`);
        }
      });
    },
    { passive: true }
  );

  if ("IntersectionObserver" in window) {
    scrollRevealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            scrollRevealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
  }
  observeScrollElements();
}

function observeScrollElements() {
  document.querySelectorAll(".reveal-on-scroll").forEach((el) => {
    if (scrollRevealObserver) {
      scrollRevealObserver.observe(el);
    } else {
      el.classList.add("is-visible");
    }
  });
}

// =========================================================================
// SUPABASE DATA SYNC & REALTIME SUBSCRIPTION
// =========================================================================
async function fetchMenuStock() {
  try {
    const { data } = await supabaseClient.from("menu_stock").select("*");
    if (data) {
      const soldSet = new Set();
      data.forEach((row) => {
        if (row.is_sold_out) soldSet.add(Number(row.menu_id));
      });
      appState.soldOutIds = soldSet;
    }
  } catch (err) {
    console.warn("Menu stock fetch fallback:", err);
  } finally {
    appState.isStockLoading = false;
    renderHomeBestsellers();
    renderMenuGrid();
    if (appState.currentUserRole === "seller") {
      renderPosStockManager();
    }
  }
}

async function fetchOrdersAndStats() {
  try {
    const { data: activeData } = await supabaseClient
      .from("orders")
      .select("*")
      .eq("status", "active")
      .order("created_at", { ascending: false });

    if (activeData) {
      appState.liveOrders = activeData;
    }

    const { data: allOrdersData } = await supabaseClient
      .from("orders")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(200);

    if (allOrdersData) {
      appState.allOrdersHistory = allOrdersData;
    }

    const { data: statsData } = await supabaseClient
      .from("store_stats")
      .select("*")
      .eq("id", 1)
      .maybeSingle();

    if (statsData) {
      appState.completedTodayCount = statsData.completed_today;
      appState.todayRevenue = statsData.today_revenue;
    }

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
    refreshLucideIcons();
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
        showToast("Live order queue updated.");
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
    tabCust.className = "btn-tactile py-2.5 rounded-xl text-xs font-bold bg-espresso text-linho shadow-sm transition flex items-center justify-center gap-1.5";
    tabSeller.className = "btn-tactile py-2.5 rounded-xl text-xs font-bold text-espresso/70 hover:text-espresso transition flex items-center justify-center gap-1.5";
    formSeller.classList.add("hidden");
    showCustomerAuthView("login");
  } else {
    tabSeller.className = "btn-tactile py-2.5 rounded-xl text-xs font-bold bg-espresso text-linho shadow-sm transition flex items-center justify-center gap-1.5";
    tabCust.className = "btn-tactile py-2.5 rounded-xl text-xs font-bold text-espresso/70 hover:text-espresso transition flex items-center justify-center gap-1.5";
    document.getElementById("form-login-customer").classList.add("hidden");
    document.getElementById("form-signup-customer").classList.add("hidden");
    document.getElementById("form-forgot-customer").classList.add("hidden");
    formSeller.classList.remove("hidden");
  }
  refreshLucideIcons();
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

  showToast("Account created! Please Sign In.");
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

  document.getElementById("header-user-label").textContent = `Hi, ${appState.customerName}`;

  updateStampUI();
  await fetchMenuStock();
  await fetchOrdersAndStats();
  switchCustomerSection("home");
  showToast(`Welcome back, ${appState.customerName} (${appState.stamps}/10 Stamps)`);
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

  msgEl.textContent = "Password reset link sent. Please check your email inbox.";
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
  MotionUI.resetDolly(true);
  ["home", "menu", "cart", "status", "loyalty"].forEach((s) => {
    const el = document.getElementById(`sec-${s}`);
    if (s === sec) {
      el.classList.remove("hidden");
      el.classList.remove("section-enter");
      void el.offsetWidth;
      el.classList.add("section-enter");
    } else {
      el.classList.add("hidden");
    }
  });

  document.querySelectorAll(".cust-nav-btn").forEach((btn) => {
    const active = btn.dataset.sec === sec;
    btn.classList.toggle("active-cust-nav", active);
    btn.classList.toggle("text-espresso/70", !active);
  });

  requestAnimationFrame(() => MotionUI.updateSubnavPill(sec));

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (sec === "home") observeScrollElements();
  if (sec === "menu") renderMenuGrid();
  if (sec === "cart") renderCartPage();
  if (sec === "status") {
    fetchOrdersAndStats();
    syncCustomerLiveOrderUI();
  }
  if (sec === "loyalty") {
    fetchOrdersAndStats();
    renderLoyaltySection();
  }
  refreshLucideIcons();
}

// =========================================================================
// HOME SECTION
// =========================================================================
let heroBannerTimer = null;
function cycleHeroBanner() {
  const titleEl = document.getElementById("hero-banner-title");
  const descEl = document.getElementById("hero-banner-desc");
  if (!titleEl || !descEl) return;

  if (heroBannerTimer) clearTimeout(heroBannerTimer);

  titleEl.classList.remove("hero-kinetic-in");
  titleEl.classList.add("hero-kinetic-out");
  descEl.style.opacity = "0";

  heroBannerTimer = setTimeout(() => {
    appState.bannerIdx = (appState.bannerIdx + 1) % HERO_BANNERS.length;
    titleEl.innerHTML = HERO_BANNERS[appState.bannerIdx].htmlTitle;
    descEl.textContent = HERO_BANNERS[appState.bannerIdx].desc;

    titleEl.classList.remove("hero-kinetic-out");
    void titleEl.offsetWidth;
    titleEl.classList.add("hero-kinetic-in");
    descEl.style.opacity = "1";
  }, 180);
}

function jumpToMenuCategory(cat) {
  switchCustomerSection("menu");
  selectMenuCategory(cat);
}

function renderSkeletonCards(count, imgHeightClass = "h-32") {
  return Array.from({ length: count }).map(() => `
    <div class="skeleton-glass-card rounded-3xl p-4 flex flex-col justify-between space-y-3" aria-hidden="true">
      <div class="space-y-2.5">
        <div class="skeleton-shimmer-line w-full ${imgHeightClass} rounded-2xl"></div>
        <div class="skeleton-shimmer-line h-4 w-3/4 rounded-full"></div>
      </div>
      <div class="flex items-center justify-between pt-2 border-t border-espresso/10">
        <div class="skeleton-shimmer-line h-4 w-20 rounded-full"></div>
        <div class="skeleton-shimmer-line h-7 w-20 rounded-full"></div>
      </div>
    </div>
  `).join("");
}

function renderHomeBestsellers() {
  const grid = document.getElementById("home-bestseller-grid");
  if (!grid) return;
  if (appState.isStockLoading) {
    grid.innerHTML = renderSkeletonCards(4, "h-32");
    return;
  }
  const bests = MENU_DATA.filter((m) => m.bestseller).slice(0, 4);
  grid.innerHTML = bests.map((item, idx) => {
    const isSoldOut = appState.soldOutIds.has(item.id);
    const delay = idx * 65;
    return `
      <div onclick="${isSoldOut ? `showToast('Sorry, ${item.name} is currently Sold Out.')` : `openItemModal(${item.id})`}"
        data-dolly-modal="${isSoldOut ? "false" : "true"}"
        style="animation-delay: ${delay}ms"
        class="${isSoldOut ? "opacity-60 cursor-not-allowed" : "dolly-card cursor-pointer glass-card-hover"} card-stagger glass-card glass-shimmer rounded-3xl p-4 flex flex-col justify-between space-y-3 group">
        <div class="space-y-2.5">
          <div class="w-full h-32 rounded-2xl overflow-hidden bg-espresso/5 relative">
            <img src="${item.image}" alt="${item.name}" loading="lazy" onload="this.classList.add('img-loaded')" class="img-fade w-full h-full object-cover group-hover:scale-105 transition duration-300" />
            <span class="absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-linho/85 backdrop-blur-md text-espresso px-2.5 py-0.5 rounded-full">
              ${item.category} • ~${item.prepMins}m
            </span>
          </div>
          <h4 class="font-bold text-sm text-espresso leading-snug">${item.name}</h4>
        </div>
        <div class="flex items-center justify-between pt-2 border-t border-espresso/10 tabular-nums">
          <span class="font-extrabold text-sm text-toffee">${formatRp(item.price)}</span>
          ${isSoldOut
            ? `<span class="px-2.5 py-1 rounded-full bg-cereja/15 text-cereja text-xs font-semibold">Sold Out</span>`
            : `<span class="btn-tactile px-3.5 py-1 rounded-full bg-espresso text-linho text-xs font-semibold group-hover:bg-pistachio-light group-hover:text-espresso transition">+ Customize</span>`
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
      ? "menu-cat-btn btn-tactile px-4 py-2 rounded-full text-xs font-semibold bg-espresso text-linho shrink-0 transition"
      : "menu-cat-btn btn-tactile px-4 py-2 rounded-full text-xs font-semibold bg-white/75 text-espresso border border-espresso/10 hover:bg-white shrink-0 transition";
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
  if (!grid) return;
  if (appState.isStockLoading) {
    grid.innerHTML = renderSkeletonCards(8, "h-36");
    return;
  }
  if (items.length === 0) {
    grid.innerHTML = `<div class="col-span-full glass-card rounded-3xl p-8 text-center text-xs text-espresso/70">No items match your filter.</div>`;
    return;
  }

  grid.innerHTML = items.map((item, idx) => {
    const isSoldOut = appState.soldOutIds.has(item.id);
    const delay = Math.min(idx * 40, 480);
    return `
      <div onclick="${isSoldOut ? `showToast('Sorry, ${item.name} is currently Sold Out.')` : `openItemModal(${item.id})`}"
        data-dolly-modal="${isSoldOut ? "false" : "true"}"
        style="animation-delay: ${delay}ms"
        class="${isSoldOut ? "opacity-60 cursor-not-allowed" : "dolly-card cursor-pointer glass-card-hover"} card-stagger glass-card glass-shimmer rounded-3xl p-4 flex flex-col justify-between space-y-3 group">
        <div>
          <div class="w-full h-36 rounded-2xl overflow-hidden bg-espresso/5 relative">
            <img src="${item.image}" alt="${item.name}" loading="lazy" onload="this.classList.add('img-loaded')" class="img-fade w-full h-full object-cover group-hover:scale-105 transition duration-300" />
            <span class="absolute top-2 left-2 text-[10px] font-semibold uppercase tracking-wider bg-linho/85 backdrop-blur-md text-espresso px-2.5 py-0.5 rounded-full">
              ${item.category} • ~${item.prepMins}m
            </span>
            ${isSoldOut
              ? `<span class="absolute top-2 right-2 text-[10px] font-bold bg-cereja text-white px-2.5 py-0.5 rounded-full">Sold Out</span>`
              : (item.bestseller ? `<span class="absolute top-2 right-2 text-[10px] font-bold bg-espresso/90 text-manteiga px-2.5 py-0.5 rounded-full">Best Seller</span>` : "")
            }
          </div>
          <h4 class="font-bold text-sm text-espresso leading-snug mt-3">${item.name}</h4>
          <p class="text-xs text-espresso/70 mt-1 line-clamp-2">${item.desc}</p>
        </div>
        <div class="flex items-center justify-between pt-2.5 border-t border-espresso/10 tabular-nums">
          <span class="font-extrabold text-sm text-toffee">${formatRp(item.price)}</span>
          ${isSoldOut
            ? `<span class="px-3 py-1.5 rounded-full bg-cereja/15 text-cereja text-xs font-semibold">Unavailable</span>`
            : `<button class="btn-tactile px-4 py-1.5 rounded-full bg-espresso text-linho text-xs font-semibold group-hover:bg-pistachio-light group-hover:text-espresso transition">+ Add</button>`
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
    showToast("This item is currently Sold Out.");
    return;
  }
  const item = MENU_DATA.find((m) => m.id === id);
  appState.modalItem = item;
  appState.modalQty = 1;

  document.getElementById("m-img").src = item.image;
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
  MotionUI.lockDollyForModal();
  document.getElementById("item-modal").classList.remove("hidden");
}

function closeItemModal() {
  document.getElementById("item-modal").classList.add("hidden");
  MotionUI.releaseDollyFromModal();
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
  const newText = formatRp((appState.modalItem.price + extra) * appState.modalQty);
  MotionUI.animateOdometer(document.getElementById("m-total"), newText);
}

function pulseCartNavBadge() {
  ["nav-cart-btn", "mobile-cart-btn"].forEach((btnId) => {
    const el = document.getElementById(btnId);
    if (!el) return;
    el.classList.remove("cart-pulse");
    void el.offsetWidth;
    el.classList.add("cart-pulse");
  });

  ["header-cart-badge", "mobile-cart-badge"].forEach((badgeId) => {
    const badge = document.getElementById(badgeId);
    if (badge && !badge.classList.contains("hidden")) {
      badge.classList.remove("badge-spring-pop");
      void badge.offsetWidth;
      badge.classList.add("badge-spring-pop");
    }
  });
}

function addModalItemToCart() {
  const item = appState.modalItem;
  if (!item) return;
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

  const unitPrice = item.price + extra;
  const imgEl = document.getElementById("m-img");
  const startRect = imgEl ? imgEl.getBoundingClientRect() : null;
  const imgSrc = imgEl ? imgEl.src : item.image;

  // Merge identical items (menuId + custom + price)
  const existing = appState.cart.find(
    (c) => c.menuId === item.id && c.custom === custom && c.price === unitPrice
  );
  if (existing) {
    existing.qty += appState.modalQty;
  } else {
    appState.cart.push({
      menuId: item.id,
      name: item.name,
      qty: appState.modalQty,
      price: unitPrice,
      custom
    });
  }

  updateCartBadges();
  closeItemModal();
  MotionUI.flyIngredientToCart(imgSrc, startRect, () => {
    pulseCartNavBadge();
  });
  showToast(`Added ${appState.modalQty}x ${item.name} to cart.`);
}

// =========================================================================
// CART & CHECKOUT (SAVING ORDERS TO SUPABASE)
// =========================================================================
function updateCartBadges() {
  const count = appState.cart.reduce((acc, i) => acc + i.qty, 0);
  ["header-cart-badge", "mobile-cart-badge"].forEach((badgeId) => {
    const badge = document.getElementById(badgeId);
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle("hidden", count === 0);
    }
  });
}

function removeCartItemAnimated(idx, rowEl) {
  if (idx < 0 || idx >= appState.cart.length) return;
  const target = rowEl || document.querySelector(`.cart-swipe-row[data-cart-idx="${idx}"]`);
  const finishRemove = () => {
    appState.cart.splice(idx, 1);
    updateCartBadges();
    renderCartPage();
    showToast("Item removed from cart.");
  };

  if (target && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    target.style.maxHeight = `${target.offsetHeight}px`;
    void target.offsetHeight;
    target.classList.add("is-collapsing");
    setTimeout(finishRemove, 250);
  } else {
    finishRemove();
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
    asap.className = "btn-tactile p-3 rounded-2xl border border-espresso bg-espresso text-linho text-left transition";
    sched.className = "btn-tactile p-3 rounded-2xl border border-espresso/15 bg-white/60 text-espresso text-left transition";
    slotBox.classList.add("hidden");
  } else {
    sched.className = "btn-tactile p-3 rounded-2xl border border-espresso bg-espresso text-linho text-left transition";
    asap.className = "btn-tactile p-3 rounded-2xl border border-espresso/15 bg-white/60 text-espresso text-left transition";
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
    ? "btn-tactile p-2.5 rounded-xl border-2 border-espresso bg-white/80 text-xs font-bold flex items-center justify-center gap-2"
    : "btn-tactile p-2.5 rounded-xl border border-espresso/15 bg-white/50 text-xs font-bold flex items-center justify-center gap-2";
  document.getElementById("btn-pay-ewallet").className = method === "E-Wallet"
    ? "btn-tactile p-2.5 rounded-xl border-2 border-espresso bg-white/80 text-xs font-bold flex items-center justify-center gap-2"
    : "btn-tactile p-2.5 rounded-xl border border-espresso/15 bg-white/50 text-xs font-bold flex items-center justify-center gap-2";
  refreshLucideIcons();
}

function renderCartPage() {
  const list = document.getElementById("cart-list-container");
  if (appState.cart.length === 0) {
    list.innerHTML = `<div class="glass-card rounded-3xl p-8 text-center text-xs text-espresso/70">Your cart is empty. Add items from Menu.</div>`;
  } else {
    list.innerHTML = appState.cart.map((item, idx) => `
      <div class="cart-swipe-row relative overflow-hidden rounded-2xl" data-cart-idx="${idx}">
        <button type="button" onclick="removeCartItemAnimated(${idx}, this.closest('.cart-swipe-row'))"
          class="cart-swipe-delete absolute inset-y-0 right-0 w-24 bg-cereja text-white text-xs font-bold flex flex-col items-center justify-center gap-1 rounded-r-2xl hover:brightness-110 transition">
          <i data-lucide="trash-2" class="w-4 h-4"></i>
          <span>Delete</span>
        </button>
        <div class="cart-swipe-content glass-card rounded-2xl p-4 flex items-center justify-between gap-4 relative z-10">
          <div class="min-w-0">
            <h4 class="font-bold text-sm text-espresso truncate">${item.name}</h4>
            <p class="text-xs text-espresso/65 truncate">${item.custom}</p>
            <p class="text-xs font-extrabold text-toffee mt-1 tabular-nums">${item.price === 0 ? "FREE (10 Stamps Reward)" : formatRp(item.price * item.qty)}</p>
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <div class="flex items-center gap-2.5 bg-linho/80 border border-espresso/10 px-3 py-1.5 rounded-full tabular-nums">
              <button onclick="changeCartQty(${idx}, -1)" class="btn-tactile w-6 h-6 rounded-full bg-white/80 font-bold text-xs">-</button>
              <span class="text-xs font-extrabold">${item.qty}</span>
              <button onclick="changeCartQty(${idx}, 1)" class="btn-tactile w-6 h-6 rounded-full bg-white/80 font-bold text-xs">+</button>
            </div>
          </div>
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
  MotionUI.animateOdometer(
    document.getElementById("checkout-total"),
    formatRp(Math.max(0, subtotal - discount))
  );
  refreshLucideIcons();
}

async function submitCustomerPreOrder() {
  if (appState.cart.length === 0) {
    showToast("Add at least 1 item to your cart first.");
    return;
  }

  const soldOutInCart = appState.cart.find((i) => appState.soldOutIds.has(i.menuId));
  if (soldOutInCart) {
    showToast(`Sorry, ${soldOutInCart.name} just went Sold Out. Please remove it.`);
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
  showToast(`Order ${orderId} sent to Kitchen.`);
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
// LIVE ORDER SYNC
// =========================================================================
function getRelevantCustomerOrder() {
  const active = appState.liveOrders.find(
    (o) => o.is_app_order && o.customer_id === appState.customerId && o.status === "active"
  );
  if (active) return active;

  if (appState.stamps >= 10) return null;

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
    "Ready for Pickup — Show QR Pass to Admin"
  ];

  document.getElementById("home-active-id").textContent = order.id;
  document.getElementById("home-active-title").textContent = stageTitles[order.stage] || stageTitles[2];
  document.getElementById("home-active-items").textContent = order.items_summary;

  document.getElementById("status-order-id").textContent = order.id;
  document.getElementById("pass-order-id").textContent = order.id;
  document.getElementById("status-pickup-badge").textContent = isVerifiedReadyToClaim ? "QR Verified" : order.pickup_info;
  document.getElementById("pass-items-list").textContent = order.items_summary;

  document.getElementById("tracker-step-0").className = order.stage >= 0 ? "p-3.5 rounded-2xl bg-espresso text-linho text-center transition-all duration-300" : "p-3.5 rounded-2xl bg-white/60 text-espresso/45 text-center transition-all duration-300";
  document.getElementById("tracker-step-1").className = order.stage >= 1 ? "p-3.5 rounded-2xl bg-toffee text-linho text-center transition-all duration-300" : "p-3.5 rounded-2xl bg-white/60 text-espresso/45 text-center transition-all duration-300";
  document.getElementById("tracker-step-2").className = order.stage >= 2 ? "p-3.5 rounded-2xl bg-green-800 text-white text-center transition-all duration-300" : "p-3.5 rounded-2xl bg-white/60 text-espresso/45 text-center transition-all duration-300";

  const stepperFill = document.getElementById("order-stepper-fill");
  if (stepperFill) {
    const pct = order.stage === 0 ? "33%" : order.stage === 1 ? "67%" : "100%";
    stepperFill.style.width = pct;
    stepperFill.classList.toggle("is-preparing", order.stage === 1 && !isVerifiedReadyToClaim);
    stepperFill.classList.toggle("is-ready", order.stage >= 2 || isVerifiedReadyToClaim);
  }

  const qrCard = document.getElementById("counter-qr-pass-card");
  if (qrCard) {
    qrCard.classList.toggle("qr-holo-ready", order.stage >= 2 || isVerifiedReadyToClaim);
  }

  const bannerMsgs = [
    "Order received. Kitchen will prepare shortly.",
    "Preparing your order (Est. 4 mins).",
    "Order READY at counter. Show QR Pass to Admin."
  ];
  document.getElementById("status-banner-msg").textContent = isVerifiedReadyToClaim
    ? "Admin verified your QR Pass. Tap 'Collect +1 Stamp' below to claim your stamp."
    : bannerMsgs[order.stage];

  const collectBtn = document.getElementById("btn-cust-collect-stamp");
  if (collectBtn) {
    if (isVerifiedReadyToClaim) {
      collectBtn.disabled = false;
      collectBtn.textContent = "Collect +1 Stamp";
      collectBtn.className = "btn-tactile w-full py-3.5 rounded-full bg-linho text-espresso font-semibold text-sm shadow-md hover:bg-manteiga transition";
    } else {
      collectBtn.disabled = true;
      collectBtn.textContent = "Waiting Admin QR Verification...";
      collectBtn.className = "w-full py-3.5 rounded-full bg-white/15 text-manteiga/70 font-semibold text-xs cursor-not-allowed";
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
    showToast("Please ask Admin to verify your QR Pass first.");
    return;
  }

  await supabaseClient.from("orders").update({ stamp_claimed: true }).eq("id", claimable.id);

  const updatedStamps = await awardStampToCustomer(
    appState.customerId,
    appState.customerEmail,
    appState.customerName
  );
  appState.stamps = updatedStamps;
  appState.justCollectedStampIndex = updatedStamps;

  await fetchOrdersAndStats();
  if (appState.stamps >= 10) {
    showToast("10/10 Stamps Reached! Claim your FREE Crispy Lekker.");
  } else {
    showToast(`+1 Stamp collected (${appState.stamps}/10).`);
  }
  switchCustomerSection("loyalty");
}

// =========================================================================
// LOYALTY STAMPS, VOUCHERS & HISTORY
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
    showToast("Collect 10 stamps first to unlock Free Crispy Lekker.");
    return;
  }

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
    custom: "Free 10-Stamps Loyalty Reward"
  });

  updateCartBadges();
  pulseCartNavBadge();
  await fetchOrdersAndStats();
  showToast("Redeemed! 1x Free Crispy Lekker added to Cart.");
  switchCustomerSection("cart");
}

function claimLoyaltyVoucher(vId) {
  const v = VOUCHERS_DATA.find((x) => x.id === vId);
  if (!v) return;
  v.claimed = true;
  appState.appliedVoucherId = vId;
  renderLoyaltySection();
  showToast(`Voucher ${v.code} claimed & applied.`);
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
  pulseCartNavBadge();
  showToast(`Added items from ${past.id} to cart.`);
  switchCustomerSection("cart");
}

function renderLoyaltySection() {
  updateStampUI();
  const grid = document.getElementById("loyalty-stamps-grid");
  const slamTarget = appState.justCollectedStampIndex;
  appState.justCollectedStampIndex = null;

  let html = "";
  for (let i = 1; i <= 10; i++) {
    const filled = i <= appState.stamps;
    const isMilestone = i === 5 || i === 10;
    const isSlam = slamTarget === i && filled;
    let cellClass = "bg-white/10 text-white/45 border border-dashed border-white/25";
    if (filled && isMilestone) {
      cellClass = "bg-pistachio-light text-espresso shadow-[0_0_14px_rgba(163,230,53,0.45)] ring-2 ring-pistachio/60 scale-100";
    } else if (filled) {
      cellClass = "bg-manteiga text-espresso shadow-sm scale-100";
    } else if (isMilestone) {
      cellClass = "bg-white/10 text-pistachio-light border border-dashed border-pistachio-light/60";
    }
    html += `
      <div data-stamp-slot="${i}" class="relative aspect-square rounded-2xl flex items-center justify-center text-xs font-bold transition-all duration-300 ${cellClass} ${isSlam ? "stamp-slam-in" : ""}">
        ${filled ? "✓" : i}
      </div>
    `;
  }

  const pendingClaimOrder = appState.pastOrders.find(
    (o) => o.is_app_order && o.status === "completed" && !o.stamp_claimed
  );

  let actionBtnHtml = "";
  if (appState.stamps >= 10) {
    actionBtnHtml = `
      <button onclick="redeemFreeStampLekker()" class="btn-tactile cta-accent-pop col-span-5 mt-2 w-full py-3 rounded-full bg-pistachio-light text-espresso font-bold text-xs shadow-lg hover:bg-pistachio transition">
        Claim Free Crispy Lekker (Rp 0) →
      </button>
    `;
  } else if (pendingClaimOrder) {
    actionBtnHtml = `
      <button onclick="customerCollectStamp()" class="btn-tactile cta-accent-pop col-span-5 mt-2 w-full py-3 rounded-full bg-pistachio-light text-espresso font-bold text-xs shadow-lg hover:bg-pistachio transition">
        Collect +1 Stamp (Order ${pendingClaimOrder.id})
      </button>
    `;
  } else {
    actionBtnHtml = `
      <p class="col-span-5 mt-2 text-center text-[11px] text-manteiga/85">
        Collect <strong>${10 - appState.stamps} more stamp(s)</strong> to unlock 1 Free Crispy Lekker.
      </p>
    `;
  }

  grid.innerHTML = html + actionBtnHtml;
  if (slamTarget) {
    requestAnimationFrame(() => {
      const slotEl = grid.querySelector(`[data-stamp-slot="${slamTarget}"]`);
      MotionUI.emitStampSparkles(slotEl);
    });
  }

  document.getElementById("loyalty-vouchers-list").innerHTML = VOUCHERS_DATA.map((v) => `
    <div class="dolly-card glass-card-hover p-3.5 rounded-2xl bg-linho/75 border border-espresso/10 flex items-center justify-between gap-2">
      <div>
        <span class="text-[10px] font-bold uppercase bg-white/85 text-toffee px-2 py-0.5 rounded-full">${v.code}</span>
        <h4 class="font-bold text-xs text-espresso mt-1">${v.title}</h4>
        <p class="text-[11px] text-espresso/65">${v.desc}</p>
      </div>
      <button onclick="claimLoyaltyVoucher('${v.id}')" class="btn-tactile px-3.5 py-1.5 rounded-full text-xs font-semibold shrink-0 ${
        v.claimed ? "bg-pistachio-light/30 text-espresso border border-pistachio/60" : "bg-espresso text-linho shadow-sm hover:bg-pistachio-light hover:text-espresso"
      }">
        ${v.claimed ? "Claimed" : "Claim"}
      </button>
    </div>
  `).join("");

  if (appState.pastOrders.length === 0) {
    document.getElementById("loyalty-history-list").innerHTML = `<p class="text-xs text-espresso/60 text-center py-4">No past orders yet.</p>`;
  } else {
    document.getElementById("loyalty-history-list").innerHTML = appState.pastOrders.map((o, idx) => `
      <div class="dolly-card glass-card-hover p-3.5 rounded-2xl bg-linho/75 border border-espresso/10 flex items-center justify-between gap-2 tabular-nums">
        <div>
          <div class="flex items-center gap-2">
            <span class="font-bold text-xs text-espresso">${o.id}</span>
            <span class="text-[10px] text-espresso/60">${new Date(o.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
          <p class="text-[11px] text-espresso/80 mt-0.5">${o.items_summary}</p>
          <p class="text-xs font-extrabold text-toffee mt-0.5">${o.total === 0 ? "FREE REWARD" : formatRp(o.total)}</p>
        </div>
        <button onclick="reorderFromHistory(${idx})" class="btn-tactile px-3.5 py-1.5 rounded-full bg-espresso text-linho text-xs font-semibold shrink-0 hover:bg-pistachio-light hover:text-espresso transition">
          Reorder
        </button>
      </div>
    `).join("");
  }
}

// =========================================================================
// KITCHEN & STAFF POS DASHBOARD LOGIC
// =========================================================================
function switchPosSubTab(tab) {
  appState.posSubTab = tab;
  ["board", "history", "stock"].forEach((t) => {
    document.getElementById(`pos-tab-${t}`).classList.toggle("hidden", t !== tab);
  });

  document.querySelectorAll(".pos-subtab-btn").forEach((btn) => {
    const active = btn.dataset.postab === tab;
    btn.className = active
      ? "pos-subtab-btn btn-tactile px-4 py-2 rounded-full text-xs font-semibold bg-espresso text-linho transition"
      : "pos-subtab-btn btn-tactile px-4 py-2 rounded-full text-xs font-semibold text-espresso/70 hover:text-espresso transition";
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

  const ticketEl = document.querySelector(`[data-ticket-id="${orderId}"]`);
  if (ticketEl && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    ticketEl.classList.add("pos-ticket-exit");
    await new Promise((resolve) => setTimeout(resolve, 210));
  }

  if (order.stage < 2) {
    const nextStage = order.stage + 1;
    await supabaseClient.from("orders").update({ stage: nextStage }).eq("id", orderId);
    showToast(nextStage === 2
      ? `${order.id} marked READY. Customer notified.`
      : `${order.id} moved to Preparing.`
    );
  } else {
    await supabaseClient
      .from("orders")
      .update({ status: "completed", stage: 2, stamp_claimed: false })
      .eq("id", orderId);

    appState.completedTodayCount += 1;
    await supabaseClient
      .from("store_stats")
      .update({ completed_today: appState.completedTodayCount })
      .eq("id", 1);

    showToast(`${order.id} QR verified & marked DONE.`);
  }

  await fetchOrdersAndStats();
}

function renderKitchenPosBoard() {
  updatePosStats();
  const nextStageMap = {};
  [0, 1, 2].forEach((stageNum) => {
    const col = document.getElementById(`pos-col-${stageNum}`);
    const orders = appState.liveOrders.filter((o) => o.stage === stageNum && o.status === "active");
    document.getElementById(`col-count-${stageNum}`).textContent = orders.length;

    if (orders.length === 0) {
      col.innerHTML = `<div class="p-6 rounded-2xl border border-dashed border-espresso/15 text-center text-xs text-espresso/50">No tickets in this stage</div>`;
      return;
    }

    const btnLabels = [
      "Start Preparing →",
      "Mark Ready →",
      "Verify QR & Done"
    ];

    col.innerHTML = orders.map((o) => {
      nextStageMap[o.id] = stageNum;
      const prevStage = appState.lastTicketStageMap[o.id];
      const justMoved = prevStage !== undefined && prevStage !== stageNum;
      return `
      <div data-ticket-id="${o.id}" class="${justMoved ? "pos-ticket-enter" : "animate-fade-in"} p-4 rounded-2xl bg-linho/75 border border-espresso/10 space-y-2.5 shadow-sm tabular-nums">
        <div class="flex items-center justify-between">
          <span class="font-display font-bold text-base text-espresso">${o.id}</span>
          <span class="text-[10px] font-bold bg-white/85 text-espresso px-2.5 py-0.5 rounded-full border border-espresso/10">${o.pickup_info}</span>
        </div>
        <p class="text-xs font-bold text-toffee">${o.customer_name} • ${o.payment_method}</p>
        <p class="text-xs text-espresso/85 bg-white/85 p-2.5 rounded-xl border border-espresso/10">${o.items_summary}</p>
        <div class="flex items-center justify-between pt-1">
          <span class="text-xs font-extrabold text-espresso">${o.total === 0 ? "FREE (10 Stamps)" : formatRp(o.total)}</span>
          <button onclick="advanceKitchenTicket('${o.id}')" class="btn-tactile px-3.5 py-1.5 rounded-full bg-espresso text-linho text-xs font-semibold hover:bg-toffee transition">
            ${btnLabels[stageNum]}
          </button>
        </div>
      </div>
    `;
    }).join("");
  });
  appState.lastTicketStageMap = nextStageMap;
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
      <tr class="hover:bg-white/60 transition">
        <td class="py-2.5 px-3 font-extrabold text-espresso">${o.id}</td>
        <td class="py-2.5 px-3 text-espresso/75">${dt}</td>
        <td class="py-2.5 px-3 font-bold text-espresso">${o.customer_name}</td>
        <td class="py-2.5 px-3 text-espresso/80 max-w-xs truncate">${o.items_summary}</td>
        <td class="py-2.5 px-3 font-semibold">${o.payment_method}</td>
        <td class="py-2.5 px-3">
          <span class="px-2.5 py-0.5 rounded-full text-[10px] font-bold ${isCompleted ? "bg-green-100 text-green-800" : "bg-manteiga text-espresso"}">
            ${isCompleted ? "Completed" : "Active"}
          </span>
        </td>
        <td class="py-2.5 px-3 text-right font-extrabold text-toffee">${formatRp(o.total)}</td>
      </tr>
    `;
  }).join("");
}

async function exportSalesReportCsv() {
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
  showToast("Sales report CSV downloaded.");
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
      <div class="p-3.5 rounded-2xl border ${isSoldOut ? "border-cereja/30 bg-cereja/5" : "border-espresso/10 bg-linho/55"} flex items-center justify-between gap-3 tabular-nums">
        <div class="flex items-center gap-2.5 min-w-0">
          <img src="${m.image}" alt="${m.name}" onload="this.classList.add('img-loaded')" class="img-fade w-10 h-10 rounded-xl object-cover shrink-0" />
          <div class="truncate">
            <p class="font-bold text-xs text-espresso truncate">${m.name}</p>
            <p class="text-[10px] text-espresso/65">${m.category} • ${formatRp(m.price)}</p>
          </div>
        </div>
        <button onclick="toggleMenuItemStock(${m.id})" class="btn-tactile px-3.5 py-1.5 rounded-full text-[11px] font-semibold shrink-0 transition ${
          isSoldOut ? "bg-cereja text-white shadow-sm" : "bg-espresso text-linho"
        }">
          ${isSoldOut ? "Sold Out" : "Available"}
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
  showToast(nextSoldOut ? `${item.name} marked Sold Out.` : `${item.name} is Available again.`);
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
  showToast(`Walk-In ticket ${newId} added.`);
}

// =========================================================================
// GLOBAL TOAST & INIT
// =========================================================================
let toastTimeout = null;
function showToast(msg) {
  const toast = document.getElementById("global-toast");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  toast.classList.remove("animate-toast-in");
  void toast.offsetWidth;
  toast.classList.add("animate-toast-in");

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.add("hidden"), 2800);
}

// =========================================================================
// MODULAR MOTION & INTERACTION ENGINE (DOLLY ZOOM, 3D TILT, LIQUID NAV, MAGNETIC)
// =========================================================================
const MotionUI = (() => {
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isReducedMotion = () => reducedMotionQuery.matches;

  let activeDollyCard = null;
  let activeDollyGrid = null;
  let dollyLockedByModal = false;
  let dollyReleaseTimer = null;

  let activeTiltCard = null;
  let tiltRafId = null;

  let activeMagBtn = null;
  let magRafId = null;

  let activeHoloCard = null;
  let swipeState = null;

  function clearStaggerLock(container) {
    if (!container) return;
    container.querySelectorAll(".card-stagger").forEach((el) => {
      el.classList.remove("card-stagger");
      el.style.opacity = "1";
    });
  }

  function resetDolly(force = false) {
    if (dollyReleaseTimer) {
      clearTimeout(dollyReleaseTimer);
      dollyReleaseTimer = null;
    }
    if (!force && dollyLockedByModal) return;
    dollyLockedByModal = false;

    if (activeDollyGrid) {
      activeDollyGrid.classList.remove("has-dolly-focus");
      activeDollyGrid.querySelectorAll(".dolly-recede, .dolly-active").forEach((el) => {
        el.classList.remove("dolly-recede", "dolly-active");
      });
    }
    if (activeDollyCard) {
      activeDollyCard.classList.remove("dolly-active");
    }
    activeDollyCard = null;
    activeDollyGrid = null;
  }

  function activateDolly(card) {
    if (!card || isReducedMotion()) return;
    const grid = card.closest(".dolly-grid");
    if (!grid) return;

    if (activeDollyCard && activeDollyCard !== card) {
      resetDolly(true);
    }
    if (dollyReleaseTimer) {
      clearTimeout(dollyReleaseTimer);
      dollyReleaseTimer = null;
    }

    clearStaggerLock(grid);
    clearTilt(card);

    activeDollyCard = card;
    activeDollyGrid = grid;

    grid.classList.add("has-dolly-focus");
    grid.querySelectorAll(".dolly-card").forEach((sibling) => {
      if (sibling.closest(".dolly-grid") !== grid) return;
      if (sibling === card) {
        sibling.classList.add("dolly-active");
        sibling.classList.remove("dolly-recede");
      } else {
        sibling.classList.add("dolly-recede");
        sibling.classList.remove("dolly-active");
      }
    });

    if (card.dataset.dollyModal !== "true") {
      dollyReleaseTimer = setTimeout(() => resetDolly(true), 420);
    }
  }

  function lockDollyForModal() {
    if (dollyReleaseTimer) {
      clearTimeout(dollyReleaseTimer);
      dollyReleaseTimer = null;
    }
    dollyLockedByModal = true;
  }

  function releaseDollyFromModal() {
    dollyLockedByModal = false;
    resetDolly(true);
  }

  function clearTilt(card) {
    if (!card) return;
    card.classList.remove("is-tilting");
    card.style.setProperty("--tilt-x", "0deg");
    card.style.setProperty("--tilt-y", "0deg");
  }

  function handlePointerTilt(card, clientX, clientY) {
    if (!card || isReducedMotion() || card.classList.contains("dolly-active") || card.classList.contains("dolly-recede")) {
      return;
    }
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const nx = Math.max(-1, Math.min(1, (x / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, (y / rect.height) * 2 - 1));

    const rotateX = (-ny * 5).toFixed(2);
    const rotateY = (nx * 5).toFixed(2);

    if (activeTiltCard && activeTiltCard !== card) {
      clearTilt(activeTiltCard);
    }
    activeTiltCard = card;

    if (tiltRafId) cancelAnimationFrame(tiltRafId);
    tiltRafId = requestAnimationFrame(() => {
      card.classList.add("is-tilting");
      card.style.setProperty("--mouse-x", `${x.toFixed(1)}px`);
      card.style.setProperty("--mouse-y", `${y.toFixed(1)}px`);
      card.style.setProperty("--tilt-x", `${rotateX}deg`);
      card.style.setProperty("--tilt-y", `${rotateY}deg`);
    });
  }

  function clearMagnetic(btn) {
    if (!btn) return;
    btn.style.setProperty("--mag-x", "0px");
    btn.style.setProperty("--mag-y", "0px");
  }

  function handleMagneticMove(btn, clientX, clientY) {
    if (!btn || isReducedMotion() || btn.disabled || btn.classList.contains("dolly-card")) return;
    const rect = btn.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const dx = ((clientX - (rect.left + rect.width / 2)) / (rect.width / 2)) * 3;
    const dy = ((clientY - (rect.top + rect.height / 2)) / (rect.height / 2)) * 3;
    const clampedX = Math.max(-3, Math.min(3, dx)).toFixed(2);
    const clampedY = Math.max(-3, Math.min(3, dy)).toFixed(2);

    if (activeMagBtn && activeMagBtn !== btn) {
      clearMagnetic(activeMagBtn);
    }
    activeMagBtn = btn;

    if (magRafId) cancelAnimationFrame(magRafId);
    magRafId = requestAnimationFrame(() => {
      btn.style.setProperty("--mag-x", `${clampedX}px`);
      btn.style.setProperty("--mag-y", `${clampedY}px`);
    });
  }

  function emitAccentTapRing(btn) {
    if (!btn || isReducedMotion() || btn.disabled) return;
    const existing = btn.querySelector(".accent-tap-ring");
    if (existing) existing.remove();

    const ring = document.createElement("span");
    ring.className = "accent-tap-ring";
    ring.setAttribute("aria-hidden", "true");
    btn.appendChild(ring);
    ring.addEventListener("animationend", () => ring.remove(), { once: true });
    setTimeout(() => {
      if (ring.parentNode) ring.remove();
    }, 520);
  }

  function updateSubnavPill(sec = appState.customerSection) {
    const track = document.getElementById("customer-subnav-track");
    const pill = document.getElementById("subnav-liquid-pill");
    const trail = document.getElementById("subnav-liquid-trail");
    const rim = document.getElementById("subnav-rim-pill");

    if (track && pill) {
      const activeBtn = track.querySelector(`.cust-nav-btn[data-sec="${sec}"]`);
      if (activeBtn) {
        const trackRect = track.getBoundingClientRect();
        const btnRect = activeBtn.getBoundingClientRect();
        if (trackRect.width && btnRect.width) {
          const offsetX = btnRect.left - trackRect.left;
          const prevX = parseFloat(pill.dataset.lastX || String(offsetX));
          const moved = Math.abs(prevX - offsetX) > 2;
          pill.dataset.lastX = String(offsetX);

          pill.style.width = `${btnRect.width}px`;
          pill.style.transform = `translate3d(${offsetX}px, 0, 0)`;
          pill.style.opacity = "1";

          if (trail) {
            trail.style.width = `${Math.max(28, btnRect.width * 0.72)}px`;
            trail.style.transform = `translate3d(${offsetX + btnRect.width * 0.14}px, 0, 0)`;
            trail.style.opacity = "1";
          }

          if (rim) {
            rim.style.width = `${btnRect.width}px`;
            rim.style.transform = `translate3d(${offsetX}px, 0, 0)`;
            rim.style.opacity = "1";
          }

          if (moved && !isReducedMotion()) {
            pill.classList.remove("is-bulging");
            void pill.offsetWidth;
            pill.classList.add("is-bulging");
          }
        }
      }
    }

    updateMobileNavBulge(sec);
  }

  function updateMobileNavBulge(sec = appState.customerSection) {
    const mobileNav = document.getElementById("mobile-bottom-nav");
    const bulge = document.getElementById("mobile-nav-bulge");
    if (!mobileNav || !bulge) return;

    const activeBtn = mobileNav.querySelector(`.cust-nav-btn[data-sec="${sec}"]`);
    if (!activeBtn) return;

    const navRect = mobileNav.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    if (!navRect.width || !btnRect.width) return;

    const offsetX = btnRect.left - navRect.left;
    const prevX = parseFloat(bulge.dataset.lastX || String(offsetX));
    const moved = Math.abs(prevX - offsetX) > 2;
    bulge.dataset.lastX = String(offsetX);

    bulge.style.width = `${btnRect.width}px`;
    bulge.style.transform = `translate3d(${offsetX}px, 0, 0)`;
    bulge.style.opacity = "1";

    if (moved && !isReducedMotion()) {
      bulge.classList.remove("is-bulging");
      void bulge.offsetWidth;
      bulge.classList.add("is-bulging");
    }
  }

  function animateOdometer(el, newText) {
    if (!el) return;
    const prevText = el.dataset.odometerValue || "";
    el.dataset.odometerValue = newText;

    if (isReducedMotion() || !prevText || prevText === newText) {
      el.textContent = newText;
      return;
    }

    const chars = Array.from(newText);
    const prevChars = Array.from(prevText);
    const offset = chars.length - prevChars.length;

    el.innerHTML = chars
      .map((ch, i) => {
        const prevCh = prevChars[i - offset];
        const changed = ch !== prevCh && /\d/.test(ch);
        const delay = i * 16;
        if (!changed) return `<span>${ch}</span>`;
        return `<span class="odometer-slot"><span class="odometer-digit-roll" style="animation-delay:${delay}ms">${ch}</span></span>`;
      })
      .join("");
  }

  function flyIngredientToCart(imgSrc, startRect, onArrive) {
    if (isReducedMotion() || !startRect || !startRect.width) {
      if (onArrive) onArrive();
      return;
    }

    const candidates = [
      document.getElementById("header-cart-badge"),
      document.getElementById("nav-cart-btn"),
      document.getElementById("mobile-cart-badge"),
      document.getElementById("mobile-cart-btn")
    ];
    let targetRect = null;
    for (const el of candidates) {
      if (!el) continue;
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        targetRect = r;
        break;
      }
    }
    if (!targetRect) {
      if (onArrive) onArrive();
      return;
    }

    const size = 44;
    const startX = startRect.left + startRect.width / 2 - size / 2;
    const startY = startRect.top + startRect.height / 2 - size / 2;
    const endX = targetRect.left + targetRect.width / 2 - size / 2;
    const endY = targetRect.top + targetRect.height / 2 - size / 2;

    const clone = document.createElement("img");
    clone.src = imgSrc;
    clone.alt = "";
    clone.className = "flying-ingredient-clone";
    clone.style.width = `${size}px`;
    clone.style.height = `${size}px`;
    clone.style.left = `${startX}px`;
    clone.style.top = `${startY}px`;
    document.body.appendChild(clone);

    const cpX = (startX + endX) / 2 + (endX >= startX ? -40 : 40);
    const cpY = Math.min(startY, endY) - 110;
    const duration = 560;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - t, 3);
      const inv = 1 - ease;

      const x = inv * inv * startX + 2 * inv * ease * cpX + ease * ease * endX;
      const y = inv * inv * startY + 2 * inv * ease * cpY + ease * ease * endY;
      const scale = 1 - ease * 0.62;
      const opacity = t > 0.85 ? 1 - (t - 0.85) / 0.15 : 1;

      clone.style.transform = `translate3d(${(x - startX).toFixed(1)}px, ${(y - startY).toFixed(1)}px, 0) scale(${scale.toFixed(2)})`;
      clone.style.opacity = opacity.toFixed(2);

      if (t < 1) {
        requestAnimationFrame(step);
      } else {
        clone.remove();
        if (onArrive) onArrive();
      }
    }
    requestAnimationFrame(step);
  }

  function emitStampSparkles(slotEl) {
    if (!slotEl || isReducedMotion()) return;
    const vectors = [
      [-18, -22], [18, -20], [-24, 4], [24, 6], [0, -26], [-12, 18], [14, 18]
    ];
    vectors.forEach(([sx, sy]) => {
      const dot = document.createElement("span");
      dot.className = "stamp-sparkle-dot";
      dot.style.left = "50%";
      dot.style.top = "50%";
      dot.style.setProperty("--sx", `${sx}px`);
      dot.style.setProperty("--sy", `${sy}px`);
      slotEl.appendChild(dot);
      setTimeout(() => dot.remove(), 580);
    });
  }

  function handleQrHoloTilt(card, clientX, clientY) {
    if (!card || isReducedMotion()) return;
    const rect = card.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const nx = Math.max(-1, Math.min(1, (x / rect.width) * 2 - 1));
    const ny = Math.max(-1, Math.min(1, (y / rect.height) * 2 - 1));
    const rx = (-ny * 6).toFixed(2);
    const ry = (nx * 6).toFixed(2);

    activeHoloCard = card;
    card.classList.add("is-tilting");
    card.style.setProperty("--holo-x", `${x.toFixed(1)}px`);
    card.style.setProperty("--holo-y", `${y.toFixed(1)}px`);
    card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  }

  function clearQrHoloTilt(card) {
    if (!card) return;
    card.classList.remove("is-tilting");
    card.style.transform = "";
  }

  function init() {
    // Release card-stagger animation lock once initial entrance completes
    document.addEventListener("animationend", (e) => {
      if (e.animationName === "cardStaggerUp" && e.target.classList.contains("card-stagger")) {
        e.target.classList.remove("card-stagger");
        e.target.style.opacity = "1";
      }
    });

    // Camera Dolly Zoom, Cart Swipe-to-Delete & Tactile Accent Ripple on pointerdown
    document.addEventListener("pointerdown", (e) => {
      const btn = e.target.closest(".btn-tactile");
      if (btn && !btn.disabled) {
        emitAccentTapRing(btn);
      }

      const swipeContent = e.target.closest(".cart-swipe-content");
      if (swipeContent && !e.target.closest("button")) {
        const currentX = parseFloat(swipeContent.dataset.swipeX || "0");
        swipeState = {
          el: swipeContent,
          startX: e.clientX,
          startY: e.clientY,
          baseX: currentX,
          dx: currentX,
          locked: false
        };
      }

      const card = e.target.closest(".dolly-card");
      if (card) {
        activateDolly(card);
      } else if (!e.target.closest("#item-modal")) {
        resetDolly(false);
      }
    }, { passive: true });

    // Smoothly reset non-modal dolly focus & settle cart swipe after pointer release
    const handlePointerFinish = () => {
      if (swipeState) {
        const { el, dx } = swipeState;
        el.classList.remove("is-dragging");
        const snapOpen = dx < -46;
        const targetX = snapOpen ? -92 : 0;
        el.dataset.swipeX = String(targetX);
        el.style.transform = targetX === 0 ? "" : `translate3d(${targetX}px, 0, 0)`;
        swipeState = null;
      }
      if (activeHoloCard) {
        clearQrHoloTilt(activeHoloCard);
        activeHoloCard = null;
      }
      if (activeTiltCard) {
        clearTilt(activeTiltCard);
        activeTiltCard = null;
      }
      if (activeDollyCard && !dollyLockedByModal && activeDollyCard.dataset.dollyModal !== "true") {
        if (dollyReleaseTimer) clearTimeout(dollyReleaseTimer);
        dollyReleaseTimer = setTimeout(() => resetDolly(true), 240);
      } else if (activeDollyCard && !dollyLockedByModal && activeDollyCard.dataset.dollyModal === "true") {
        // Safety cleanup if user dragged/scrolled off a menu card without firing click
        if (dollyReleaseTimer) clearTimeout(dollyReleaseTimer);
        dollyReleaseTimer = setTimeout(() => {
          const modalEl = document.getElementById("item-modal");
          if (modalEl && modalEl.classList.contains("hidden")) {
            resetDolly(true);
          }
        }, 280);
      }
    };

    document.addEventListener("pointerup", handlePointerFinish, { passive: true });
    document.addEventListener("pointercancel", handlePointerFinish, { passive: true });

    // 3D Glass Tilt, QR Holo Tilt, Cart Swipe & Magnetic Button Pull on pointermove
    document.addEventListener("pointermove", (e) => {
      if (swipeState) {
        const deltaX = e.clientX - swipeState.startX;
        const deltaY = e.clientY - swipeState.startY;
        if (!swipeState.locked && Math.abs(deltaX) > 8 && Math.abs(deltaX) > Math.abs(deltaY)) {
          swipeState.locked = true;
          swipeState.el.classList.add("is-dragging");
        }
        if (swipeState.locked) {
          const clamped = Math.max(-104, Math.min(0, swipeState.baseX + deltaX));
          swipeState.dx = clamped;
          swipeState.el.style.transform = `translate3d(${clamped.toFixed(1)}px, 0, 0)`;
          return;
        }
      }

      const holoCard = e.target.closest(".qr-holo-card");
      if (holoCard) {
        handleQrHoloTilt(holoCard, e.clientX, e.clientY);
      } else if (activeHoloCard) {
        clearQrHoloTilt(activeHoloCard);
        activeHoloCard = null;
      }

      const tiltCard = e.target.closest(".glass-card-hover");
      if (tiltCard) {
        handlePointerTilt(tiltCard, e.clientX, e.clientY);
      } else if (activeTiltCard) {
        clearTilt(activeTiltCard);
        activeTiltCard = null;
      }

      if (e.pointerType === "mouse") {
        const magBtn = e.target.closest(".btn-tactile");
        if (magBtn && !magBtn.classList.contains("dolly-card")) {
          handleMagneticMove(magBtn, e.clientX, e.clientY);
        } else if (activeMagBtn) {
          clearMagnetic(activeMagBtn);
          activeMagBtn = null;
        }
      }
    }, { passive: true });

    document.addEventListener("pointerout", (e) => {
      if (activeHoloCard && !activeHoloCard.contains(e.relatedTarget)) {
        clearQrHoloTilt(activeHoloCard);
        activeHoloCard = null;
      }
      if (activeTiltCard && !activeTiltCard.contains(e.relatedTarget)) {
        clearTilt(activeTiltCard);
        activeTiltCard = null;
      }
      if (activeMagBtn && !activeMagBtn.contains(e.relatedTarget)) {
        clearMagnetic(activeMagBtn);
        activeMagBtn = null;
      }
    });

    // Escape key closes item modal & releases dolly focus
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        const modalEl = document.getElementById("item-modal");
        if (modalEl && !modalEl.classList.contains("hidden")) {
          closeItemModal();
        }
      }
    });

    // Keep sliding sub-nav pill aligned on resize
    window.addEventListener("resize", () => updateSubnavPill(), { passive: true });
    updateSubnavPill();
  }

  return {
    init,
    activateDolly,
    resetDolly,
    lockDollyForModal,
    releaseDollyFromModal,
    updateSubnavPill,
    updateMobileNavBulge,
    animateOdometer,
    flyIngredientToCart,
    emitStampSparkles
  };
})();

// Initial Render & Start Realtime + Scroll Effects + MotionUI
renderHomeBestsellers();
renderMenuGrid();
updateCartBadges();
updateStampUI();
refreshLucideIcons();
initScrollEffects();
MotionUI.init();
initSupabaseRealtime();
fetchMenuStock();
fetchOrdersAndStats();
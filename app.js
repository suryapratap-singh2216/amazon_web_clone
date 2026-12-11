/**
 * Amazon Web Clone - Shared Storefront State & Interactive UI Engine
 * Works seamlessly on file://, VS Code Live Server, and GitHub Pages.
 */

(function () {
  "use strict";

  const STORAGE_KEYS = {
    USER: "amz_user_v1",
    CART: "amz_cart_v1",
    SAVED: "amz_saved_v1",
    ORDERS: "amz_orders_v1",
    COMPLAINTS: "amz_complaints_v1",
    LOCATION: "amz_location_v1",
    INIT: "amz_initialized_v1"
  };

  const PRODUCTS = [
    {
      id: "amz-headphones-01",
      title: "Sony WH-CH720N Wireless Noise-Cancelling Over-Ear Headphones, 35 Hrs Battery, Black",
      shortTitle: "Wireless Noise-Cancelling Headphones",
      category: "Electronics",
      price: 1499,
      mrp: 2999,
      rating: 4.6,
      reviews: 12840,
      prime: true,
      image: "images/product-headphones.jpg",
      badge: "Limited time deal",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Midnight Black",
      description: "Lightweight wireless Bluetooth headphones featuring active noise cancellation, crystal-clear call mic, multipoint pairing, and up to 35 hours of battery life.",
      specs: ["Bluetooth 5.3 + Aux Support", "Active Noise Cancellation", "35 Hours Playback + Fast Charge", "1 Year Brand Warranty"]
    },
    {
      id: "amz-phone-13",
      title: "ProMax 16 Titanium 5G Smartphone (256GB, Natural Titanium) with 48MP Triple Pro Camera",
      shortTitle: "ProMax Titanium 5G Smartphone",
      category: "Electronics",
      price: 54999,
      mrp: 69999,
      rating: 4.8,
      reviews: 16420,
      prime: true,
      image: "images/product-smartphone.jpg",
      badge: "Blockbuster Deal",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Natural Titanium",
      description: "Aerospace-grade brushed titanium frame with 120Hz Super OLED display, 48MP triple-lens pro camera system, and all-day battery life.",
      specs: ["6.3\" 120Hz Pro OLED Display", "48MP Triple Optical Camera", "256GB UFS 4.0 Storage", "Fast Mag-Safe & USB-C Charging"]
    },
    {
      id: "amz-laptop-14",
      title: "ZenBook Air 14 Ultra-Slim Brushed Aluminum Creator Laptop (16GB RAM, 512GB NVMe SSD)",
      shortTitle: "ZenBook Air Aluminum Laptop",
      category: "Electronics",
      price: 49999,
      mrp: 68990,
      rating: 4.7,
      reviews: 7230,
      prime: true,
      image: "images/product-laptop.jpg",
      badge: "Amazon's Choice",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Starlight Silver",
      description: "Featherweight 1.24 kg aluminum laptop engineered for coding, editing, and multitasking with a vivid color-calibrated display and 15-hour battery.",
      specs: ["14\" 2.8K Anti-Glare IPS Display", "16GB LPDDR5 + 512GB Gen4 SSD", "Backlit Keyboard & Precision Trackpad", "Wi-Fi 6E + Dual Thunderbolt USB-C"]
    },
    {
      id: "amz-watch-02",
      title: "Amazfit Active AMOLED Smartwatch with Bluetooth Calling, GPS & 14-Day Battery",
      shortTitle: "ProFit AMOLED Smartwatch",
      category: "Electronics",
      price: 2999,
      mrp: 5499,
      rating: 4.5,
      reviews: 8420,
      prime: true,
      image: "images/product-smartwatch.jpg",
      badge: "Deal of the Day",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Obsidian Black",
      description: "1.75-inch HD AMOLED display, built-in GPS, 120+ sports modes, SpO2 & heart-rate monitoring, and Bluetooth calling directly from your wrist.",
      specs: ["1.75\" HD AMOLED Always-On Display", "Bluetooth Calling & Voice Assistant", "5 ATM Water Resistant", "Up to 14 Days Battery"]
    },
    {
      id: "amz-sneakers-15",
      title: "AeroStride Men's & Women's Lightweight Breathable Mesh Running Sneakers (White/Navy)",
      shortTitle: "AeroStride Breathable Sneakers",
      category: "Fashion",
      price: 1799,
      mrp: 3499,
      rating: 4.7,
      reviews: 9120,
      prime: true,
      image: "images/product-sneakers.jpg",
      badge: "Best Seller",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Cloud White / Navy Suede",
      description: "Ultra-cushioned everyday streetwear and running sneakers crafted with breathable engineered mesh, suede overlays, and high-grip EVA outsoles.",
      specs: ["Memory-Foam Cushioned Insole", "Breathable Mesh & Suede Upper", "Slip-Resistant EVA Sole", "30-Day Free Size Exchange"]
    },
    {
      id: "amz-fashion-curated-16",
      title: "Minimalist Champagne Capsule: Structured Leather Tote, White Sneakers & Knitwear Set",
      shortTitle: "Champagne Capsule Fashion Set",
      category: "Fashion",
      price: 3299,
      mrp: 5999,
      rating: 4.8,
      reviews: 4650,
      prime: true,
      image: "images/hero-fashion-sale.jpg",
      badge: "Trending on Amazon Fashion",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Champagne Tan / Ivory",
      description: "Editorial-inspired everyday wardrobe bundle featuring a structured vegan-leather satchel, UV400 tortoiseshell sunglasses, and soft wool-blend knit.",
      specs: ["Structured Top-Handle Leather Bag", "UV400 Polarized Sunglasses", "Breathable Soft Knit Sweater", "Easy 10-Day Wardrobe Returns"]
    },
    {
      id: "amz-backpack-17",
      title: "NomadShield Anti-Theft 16-Inch Water-Resistant Urban Laptop Backpack (Charcoal Gray)",
      shortTitle: "NomadShield Urban Laptop Backpack",
      category: "Fashion",
      price: 1399,
      mrp: 2499,
      rating: 4.7,
      reviews: 11240,
      prime: true,
      image: "images/product-backpack.jpg",
      badge: "Amazon's Choice",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Charcoal Slate",
      description: "Minimalist everyday travel and campus backpack with padded 16-inch laptop compartment, water-repellent oxford fabric, and luggage pass-through strap.",
      specs: ["Fits up to 16\" Laptops Safely", "Water-Resistant High-Density Fabric", "Hidden Anti-Theft Back Pocket", "Ergonomic Breathable Shoulder Straps"]
    },
    {
      id: "amz-kitchen-18",
      title: "BaristaPro Stainless Steel 15-Bar Espresso Coffee Machine & Electric Kettle Kitchen Set",
      shortTitle: "BaristaPro Espresso & Kitchen Combo",
      category: "Home & Kitchen",
      price: 8999,
      mrp: 14999,
      rating: 4.8,
      reviews: 5490,
      prime: true,
      image: "images/hero-home-living.jpg",
      badge: "Home Bestseller",
      delivery: "FREE delivery Saturday, 13 Dec",
      color: "Brushed Steel / Matte Black",
      description: "Transform your kitchen counter into a cafe with a 15-bar steam espresso maker, rapid-boil stainless electric kettle, and non-stick Dutch oven pot.",
      specs: ["15-Bar Italian Pressure Pump", "Built-in Milk Frother Steam Wand", "Auto Shut-Off Rapid Boil Kettle", "2 Year Comprehensive Warranty"]
    },
    {
      id: "amz-gaming-03",
      title: "HyperStrike RGB Mechanical Gaming Keyboard, Pro Mouse & Dual Controller Desk Combo",
      shortTitle: "Pro Gaming Desk & RGB Combo",
      category: "Gaming",
      price: 4499,
      mrp: 7999,
      rating: 4.8,
      reviews: 5310,
      prime: true,
      image: "images/box2-image2.jpeg",
      badge: "Amazon's Choice",
      delivery: "FREE delivery Saturday, 13 Dec",
      color: "RGB Matte Black",
      description: "Complete eSports setup with tactile hot-swappable RGB mechanical keyboard, 16000 DPI ultra-light gaming mouse, and extended XXL stitched desk mat.",
      specs: ["Hot-Swappable Blue/Red Switches", "16.8M Per-Key RGB Lighting", "Anti-Ghosting N-Key Rollover", "XXL Water-Resistant Desk Pad"]
    },
    {
      id: "amz-fashion-06",
      title: "Amazon Essentials Seasonal Layers: Utility Jacket, Floral Midi & Fleece Hoodie",
      shortTitle: "Layers & Dresses Collection",
      category: "Fashion",
      price: 1599,
      mrp: 2799,
      rating: 4.3,
      reviews: 2780,
      prime: true,
      image: "images/box2-image.jpeg",
      badge: "Limited time deal",
      delivery: "FREE delivery Sunday, 14 Dec",
      color: "Olive / Charcoal / Floral",
      description: "Versatile all-weather layering collection featuring brushed cotton twill utility jackets, soft fleece pullovers, and tailored evening blazers.",
      specs: ["Pre-Shrunk Combed Cotton", "Tailored Everyday Fit", "Machine Washable", "Multi-Piece Wardrobe Savings"]
    },
    {
      id: "amz-beauty-07",
      title: "SeoulGlow K-Beauty Collagen Serum, Pore Cleanser, Lip Tint & Neutral Eye Palette Kit",
      shortTitle: "K-Beauty Glass Skin Combo",
      category: "Beauty",
      price: 1299,
      mrp: 2199,
      rating: 4.7,
      reviews: 9410,
      prime: true,
      image: "images/amazon3.jpg",
      badge: "Amazon's Choice",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Rose Nude / 9-Shade Palette",
      description: "Complete Korean skincare and soft-glam makeup kit infused with hyaluronic acid, deep marine collagen, and creamy long-wear mineral pigments.",
      specs: ["Dermatologist Tested", "Paraben & Sulfate Free", "9-Pan Shimmer & Matte Palette", "Includes Kabuki Face Brush"]
    },
    {
      id: "amz-beauty-08",
      title: "Luna & Aura Botanical Organic Skincare Set: Clarifying Toner, Serum & Vegan Lipsticks",
      shortTitle: "Luna Botanical Skincare & Beauty Kit",
      category: "Beauty",
      price: 2199,
      mrp: 3699,
      rating: 4.8,
      reviews: 4120,
      prime: true,
      image: "images/image4-box.jpeg",
      badge: "Luxury Beauty",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Warm Beige / Botanical",
      description: "100% vegan and cruelty-free botanical beauty collection featuring Aura Hydrating Serum, Luna Facial Toner, Aloe Cleanse Gel, and bamboo-cased vegan lipsticks.",
      specs: ["100% Vegan & Cruelty-Free", "Eco-Friendly Bamboo Packaging", "Aloe, Rosehip & Niacinamide", "Suitable for Sensitive Skin"]
    },
    {
      id: "amz-gifts-10",
      title: "Curated Premium Gift Hamper: Genuine Leather Crossbody, Smartwatch, Oak Frame & Audio",
      shortTitle: "Premium Tech & Lifestyle Gift Box",
      category: "Gifts & Toys",
      price: 3499,
      mrp: 5999,
      rating: 4.7,
      reviews: 2190,
      prime: true,
      image: "images/box3-image.jpeg",
      badge: "Festival Special",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Saddle Tan / Slate",
      description: "Thoughtfully curated milestone gift box combining full-grain leather essentials, natural white-oak photo frame, and wireless travel audio.",
      specs: ["Full-Grain Leather Camera Bag", "Solid Oak 8x10 Photo Frame", "Protective Hard-Shell Audio Case", "Complimentary Greeting Card"]
    },
    {
      id: "amz-tech-11",
      title: "Everyday Nomad Tech & Travel Bundle: 5G Smartphone Case, Headphones, Watch & Knitwear",
      shortTitle: "Nomad Travel & Audio Kit",
      category: "Electronics",
      price: 5999,
      mrp: 8999,
      rating: 4.5,
      reviews: 1940,
      prime: true,
      image: "images/hero-image..jpeg",
      badge: "Top Rated",
      delivery: "FREE delivery Saturday, 13 Dec",
      color: "Denim Blue / Gold Trim",
      description: "All-in-one commuter & creator kit featuring studio wireless headphones, fitness wearable, leather organizer pouch, and ceramic travel mug.",
      specs: ["Studio Sound Wireless Audio", "Leather Travel Tech Organizer", "All-Day Fitness Wearable", "1 Year Amazon Guarantee"]
    },
    {
      id: "amz-flagship-12",
      title: "Amazon Mega Tech Bundle: Flagship Ultrabook Laptop, 5G Phone, Smartwatch & ANC Audio",
      shortTitle: "Amazon Flagship Tech Ecosystem",
      category: "Electronics",
      price: 14999,
      mrp: 22999,
      rating: 4.9,
      reviews: 3480,
      prime: true,
      image: "images/hero-electronics.jpg",
      badge: "Blockbuster Deal",
      delivery: "FREE delivery Tomorrow, 12 Dec",
      color: "Titanium Slate",
      description: "Flagship smart-ecosystem bundle designed for students, creators, and professionals with seamless cross-device sync and fast USB-C charging.",
      specs: ["Fast USB-C 65W PD Charging", "Multi-Device Ecosystem Sync", "No-Cost EMI Available", "24x7 Priority Amazon Support"]
    }
  ];

  /* -------------------- Storage & Data Seeders -------------------- */

  function loadState(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function saveState(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      // Ignore storage quota issues in restricted environments
    }
  }

  function initStore() {
    const initialized = loadState(STORAGE_KEYS.INIT, false);
    if (!initialized) {
      const seedOrders = [
        {
          id: "ORD123456",
          date: "10 December 2026",
          status: "Delivered",
          statusDetail: "Delivered 10 December 2026 — Left near front door",
          recipient: "Surya Pratap Singh",
          address: "Bhopal, Madhya Pradesh 462001",
          payment: "Amazon Pay UPI",
          total: 1499,
          items: [
            {
              productId: "amz-headphones-01",
              title: "Sony WH-CH720N Wireless Noise-Cancelling Over-Ear Headphones",
              color: "Midnight Black",
              qty: 1,
              price: 1499,
              image: "images/product-headphones.jpg"
            }
          ],
          trackingStep: 4
        },
        {
          id: "ORD908742",
          date: "11 December 2026",
          status: "Shipped",
          statusDetail: "Arriving Tomorrow by 9:00 PM — Out from Indore Hub",
          recipient: "Surya Pratap Singh",
          address: "Bhopal, Madhya Pradesh 462001",
          payment: "ICICI Amazon Pay Card",
          total: 4499,
          items: [
            {
              productId: "amz-gaming-03",
              title: "HyperStrike RGB Mechanical Gaming Keyboard & Pro Mouse Combo",
              color: "RGB Matte Black",
              qty: 1,
              price: 4499,
              image: "images/box2-image2.jpeg"
            }
          ],
          trackingStep: 2
        },
        {
          id: "ORD774210",
          date: "28 November 2026",
          status: "Delivered",
          statusDetail: "Delivered 30 November 2026 — Handed directly to resident",
          recipient: "Surya Pratap Singh",
          address: "Bhopal, Madhya Pradesh 462001",
          payment: "Cash on Delivery",
          total: 2199,
          items: [
            {
              productId: "amz-beauty-08",
              title: "Luna & Aura Botanical Organic Skincare & Vegan Beauty Set",
              color: "Warm Beige / Botanical",
              qty: 1,
              price: 2199,
              image: "images/image4-box.jpeg"
            }
          ],
          trackingStep: 4
        }
      ];

      const seedCart = [
        { productId: "amz-headphones-01", qty: 1, selected: true, gift: false },
        { productId: "amz-watch-02", qty: 1, selected: true, gift: false }
      ];

      const seedComplaints = [
        {
          id: "CMP-2026-104",
          date: "09 Dec 2026",
          orderId: "ORD123456",
          category: "Late / Missing Delivery",
          priority: "Normal",
          subject: "Delivery slot timing confirmation",
          description: "Package showed arrived at local hub for 24 hours; requested updated delivery ETA before evening.",
          resolution: "Callback from Support",
          status: "Resolved",
          notes: ["Support Agent: Shipment prioritized for morning slot and delivered on 10 Dec 2026."]
        },
        {
          id: "CMP-2026-219",
          date: "11 Dec 2026",
          orderId: "ORD908742",
          category: "Damaged Product",
          priority: "High",
          subject: "Requesting fragile-handling packaging check",
          description: "Please ensure mechanical keyboard outer box has bubble wrap protection during transit from Indore hub.",
          resolution: "Instant Replacement",
          status: "In Review",
          notes: ["Logistics Team: Transit packaging flag added to shipment #ORD908742."]
        }
      ];

      saveState(STORAGE_KEYS.ORDERS, seedOrders);
      saveState(STORAGE_KEYS.CART, seedCart);
      saveState(STORAGE_KEYS.SAVED, []);
      saveState(STORAGE_KEYS.COMPLAINTS, seedComplaints);
      saveState(STORAGE_KEYS.LOCATION, { city: "India", pincode: "462001" });
      saveState(STORAGE_KEYS.INIT, true);
    }
  }

  /* -------------------- Formatting & Helper Utilities -------------------- */

  function formatINR(amount) {
    return "₹" + Number(amount || 0).toLocaleString("en-IN");
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getDiscountPercent(price, mrp) {
    if (!mrp || mrp <= price) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  }

  function getProductById(id) {
    return PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];
  }

  function renderStars(rating) {
    const full = Math.floor(rating);
    const half = rating - full >= 0.3 ? 1 : 0;
    const empty = 5 - full - half;
    let html = "";
    for (let i = 0; i < full; i++) html += '<i class="fa-solid fa-star"></i>';
    if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
    for (let i = 0; i < empty; i++) html += '<i class="fa-regular fa-star"></i>';
    return html;
  }

  function getUser() {
    return loadState(STORAGE_KEYS.USER, null);
  }

  function getCart() {
    return loadState(STORAGE_KEYS.CART, []);
  }

  function setCart(cart) {
    saveState(STORAGE_KEYS.CART, cart);
    updateCartBadge();
  }

  function addToCart(productId, qty = 1) {
    const cart = getCart();
    const existing = cart.find((item) => item.productId === productId);
    if (existing) {
      existing.qty = Math.min(10, existing.qty + qty);
      existing.selected = true;
    } else {
      cart.push({ productId, qty: Math.min(10, qty), selected: true, gift: false });
    }
    setCart(cart);
    const prod = getProductById(productId);
    showToast(`Added "${prod.shortTitle}" to Cart`, "Go to Cart", "cart.html");
  }

  function updateCartBadge() {
    const cart = getCart();
    const totalCount = cart.reduce((sum, item) => sum + Number(item.qty || 1), 0);
    document.querySelectorAll("[data-cart-count]").forEach((el) => {
      el.textContent = totalCount;
    });
  }

  /* -------------------- Toast Notification -------------------- */

  function showToast(message, actionLabel, actionHref) {
    let container = document.getElementById("amz-toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "amz-toast-container";
      container.className = "amz-toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "amz-toast";
    toast.innerHTML = `
      <div class="amz-toast-icon"><i class="fa-solid fa-circle-check"></i></div>
      <div class="amz-toast-body">
        <span>${escapeHtml(message)}</span>
        ${actionLabel ? `<a href="${escapeHtml(actionHref || "#")}">${escapeHtml(actionLabel)}</a>` : ""}
      </div>
    `;
    container.appendChild(toast);
    requestAnimationFrame(() => toast.classList.add("show"));

    setTimeout(() => {
      toast.classList.remove("show");
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  }

  /* -------------------- Global Header, Drawer, Search & Modals -------------------- */

  function ensureGlobalDrawer() {
    if (document.getElementById("amz-drawer-overlay")) return;
    const wrapper = document.createElement("div");
    wrapper.id = "amz-drawer-overlay";
    wrapper.className = "amz-drawer-overlay";
    wrapper.innerHTML = `
      <aside class="amz-drawer" aria-label="Amazon Menu">
        <div class="amz-drawer-top">
          <div class="amz-drawer-top-left">
            <i class="fa-solid fa-circle-user"></i>
            <span data-user-greeting>Hello, sign in</span>
          </div>
          <button type="button" class="amz-drawer-close" data-close-drawer aria-label="Close menu">&times;</button>
        </div>
        <div class="amz-drawer-body">
          <div class="amz-drawer-section">
            <h4>Trending</h4>
            <a href="deals.html">Today's Deals <i class="fa-solid fa-chevron-right"></i></a>
            <a href="deals.html?cat=Electronics">New Tech Releases <i class="fa-solid fa-chevron-right"></i></a>
            <a href="deals.html?cat=Fashion">Amazon Fashion <i class="fa-solid fa-chevron-right"></i></a>
          </div>
          <div class="amz-drawer-section">
            <h4>Shop by Department</h4>
            <a href="deals.html?cat=Electronics">Electronics &amp; Smart Devices <i class="fa-solid fa-chevron-right"></i></a>
            <a href="deals.html?cat=Home+%26+Kitchen">Home &amp; Kitchen Appliances <i class="fa-solid fa-chevron-right"></i></a>
            <a href="deals.html?cat=Gaming">Gaming &amp; Accessories <i class="fa-solid fa-chevron-right"></i></a>
            <a href="deals.html?cat=Fashion">Fashion, Sneakers &amp; Bags <i class="fa-solid fa-chevron-right"></i></a>
            <a href="deals.html?cat=Beauty">Beauty &amp; Skincare <i class="fa-solid fa-chevron-right"></i></a>
            <a href="deals.html?cat=Gifts+%26+Toys">Gifts &amp; Lifestyle <i class="fa-solid fa-chevron-right"></i></a>
          </div>
          <div class="amz-drawer-section">
            <h4>Your Account & Help</h4>
            <a href="order.html">Your Orders & Tracking <i class="fa-solid fa-chevron-right"></i></a>
            <a href="cart.html">Shopping Cart <i class="fa-solid fa-chevron-right"></i></a>
            <a href="complaint.html">Customer Service & Complaints <i class="fa-solid fa-chevron-right"></i></a>
            <a href="signin.html">Sign In / Switch Account <i class="fa-solid fa-chevron-right"></i></a>
          </div>
        </div>
      </aside>
    `;
    document.body.appendChild(wrapper);
  }

  function hydrateGlobalShell() {
    ensureGlobalDrawer();
    updateCartBadge();

    // Update User greeting in header & sidebar
    const user = getUser();
    const greetingText = user ? `Hello, ${user.name.split(" ")[0]}` : "Hello, sign in";
    document.querySelectorAll("[data-user-greeting]").forEach((el) => {
      el.textContent = greetingText;
    });

    document.querySelectorAll("[data-account-action]").forEach((el) => {
      if (user) {
        el.innerHTML = `
          <div class="amz-pop-signedin">
            <div>Signed in as <strong>${escapeHtml(user.name)}</strong></div>
            <div class="amz-pop-email">${escapeHtml(user.email)}</div>
            <button type="button" class="amz-btn-secondary amz-btn-sm" id="amz-signout-btn">Sign Out</button>
          </div>
        `;
      } else {
        el.innerHTML = `
          <a href="signin.html" class="amz-btn-primary amz-btn-full">Sign in</a>
          <p class="amz-pop-new">New customer? <a href="signin.html?mode=register">Start here.</a></p>
        `;
      }
    });

    const signOutBtn = document.getElementById("amz-signout-btn");
    if (signOutBtn) {
      signOutBtn.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        localStorage.removeItem(STORAGE_KEYS.USER);
        showToast("Signed out of your Amazon account");
        setTimeout(() => window.location.reload(), 650);
      });
    }

    // Delivery location hydration
    const loc = loadState(STORAGE_KEYS.LOCATION, { city: "India", pincode: "462001" });
    document.querySelectorAll("[data-location-text]").forEach((el) => {
      el.textContent = loc.pincode ? `${loc.city} ${loc.pincode}` : loc.city;
    });

    // Location picker modal trigger
    document.querySelectorAll("[data-open-location]").forEach((el) => {
      el.addEventListener("click", openLocationModal);
    });

    // Slide-out "All" Drawer
    const drawerOverlay = document.getElementById("amz-drawer-overlay");
    const openDrawerBtns = document.querySelectorAll("[data-open-drawer]");
    const closeDrawerBtns = document.querySelectorAll("[data-close-drawer]");

    function toggleDrawer(show) {
      if (!drawerOverlay) return;
      drawerOverlay.classList.toggle("open", show);
      document.body.style.overflow = show ? "hidden" : "";
    }

    openDrawerBtns.forEach((btn) => btn.addEventListener("click", () => toggleDrawer(true)));
    closeDrawerBtns.forEach((btn) => btn.addEventListener("click", () => toggleDrawer(false)));
    if (drawerOverlay) {
      drawerOverlay.addEventListener("click", (e) => {
        if (e.target === drawerOverlay) toggleDrawer(false);
      });
    }

    // Global Search Bar with Live Suggestions
    initGlobalSearch();

    // Back to top
    document.querySelectorAll("[data-back-to-top]").forEach((btn) => {
      btn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Global Quick-View Modal Close
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        toggleDrawer(false);
        closeAllModals();
      }
    });
  }

  function initGlobalSearch() {
    const searchForm = document.getElementById("amz-search-form");
    const searchInput = document.getElementById("amz-search-input");
    const searchSelect = document.getElementById("amz-search-category");
    const suggestBox = document.getElementById("amz-search-suggestions");

    if (!searchForm || !searchInput) return;

    const params = new URLSearchParams(window.location.search);
    if (params.get("q")) searchInput.value = params.get("q");
    if (params.get("cat") && searchSelect) {
      const catVal = params.get("cat");
      if ([...searchSelect.options].some((o) => o.value === catVal)) {
        searchSelect.value = catVal;
      }
    }

    searchForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = searchInput.value.trim();
      const cat = searchSelect ? searchSelect.value : "All";
      const nextUrl = new URL("deals.html", window.location.href);
      if (q) nextUrl.searchParams.set("q", q);
      if (cat && cat !== "All") nextUrl.searchParams.set("cat", cat);
      window.location.href = nextUrl.toString();
    });

    if (suggestBox) {
      searchInput.addEventListener("input", () => {
        const term = searchInput.value.trim().toLowerCase();
        const cat = searchSelect ? searchSelect.value : "All";
        if (!term) {
          suggestBox.classList.remove("open");
          suggestBox.innerHTML = "";
          return;
        }
        const matches = PRODUCTS.filter((p) => {
          const catMatch = cat === "All" || p.category === cat;
          const textMatch =
            p.title.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term) ||
            p.shortTitle.toLowerCase().includes(term);
          return catMatch && textMatch;
        }).slice(0, 6);

        if (!matches.length) {
          suggestBox.innerHTML = `<div class="amz-suggest-empty">No instant match — press Enter to search all products</div>`;
        } else {
          suggestBox.innerHTML = matches
            .map(
              (p) => `
              <a href="deals.html?q=${encodeURIComponent(p.shortTitle)}" class="amz-suggest-item">
                <img src="${escapeHtml(p.image)}" alt="">
                <div class="amz-suggest-meta">
                  <div class="amz-suggest-title">${escapeHtml(p.shortTitle)}</div>
                  <div class="amz-suggest-sub">${escapeHtml(p.category)} • <strong>${formatINR(p.price)}</strong></div>
                </div>
              </a>`
            )
            .join("");
        }
        suggestBox.classList.add("open");
      });

      document.addEventListener("click", (e) => {
        if (!searchForm.contains(e.target)) {
          suggestBox.classList.remove("open");
        }
      });
    }
  }

  /* -------------------- Shared Modals (Location & Quick View) -------------------- */

  function closeAllModals() {
    document.querySelectorAll(".amz-modal-backdrop").forEach((m) => m.remove());
  }

  function openLocationModal() {
    closeAllModals();
    const loc = loadState(STORAGE_KEYS.LOCATION, { city: "India", pincode: "462001" });
    const modal = document.createElement("div");
    modal.className = "amz-modal-backdrop open";
    modal.innerHTML = `
      <div class="amz-modal amz-modal-sm" role="dialog" aria-modal="true" aria-label="Choose your location">
        <div class="amz-modal-header">
          <h3>Choose your location</h3>
          <button type="button" class="amz-modal-close" aria-label="Close">&times;</button>
        </div>
        <div class="amz-modal-body">
          <p class="amz-muted">Delivery options and delivery speeds may vary for different locations.</p>
          <div class="amz-loc-presets">
            <button type="button" class="amz-loc-chip" data-city="Bhopal" data-pin="462001">Bhopal 462001</button>
            <button type="button" class="amz-loc-chip" data-city="New Delhi" data-pin="110001">New Delhi 110001</button>
            <button type="button" class="amz-loc-chip" data-city="Mumbai" data-pin="400001">Mumbai 400001</button>
            <button type="button" class="amz-loc-chip" data-city="Bengaluru" data-pin="560001">Bengaluru 560001</button>
          </div>
          <form id="amz-loc-form" class="amz-form-stack">
            <label for="amz-loc-city">City / Country</label>
            <input id="amz-loc-city" type="text" value="${escapeHtml(loc.city)}" required>
            <label for="amz-loc-pin">PIN Code</label>
            <input id="amz-loc-pin" type="text" maxlength="10" value="${escapeHtml(loc.pincode || "")}" placeholder="e.g. 462001">
            <button type="submit" class="amz-btn-primary amz-btn-full">Apply Location</button>
          </form>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector(".amz-modal-close").addEventListener("click", closeAllModals);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeAllModals();
    });

    modal.querySelectorAll(".amz-loc-chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        saveState(STORAGE_KEYS.LOCATION, { city: chip.dataset.city, pincode: chip.dataset.pin });
        hydrateGlobalShell();
        closeAllModals();
        showToast(`Delivering to ${chip.dataset.city} ${chip.dataset.pin}`);
      });
    });

    modal.querySelector("#amz-loc-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const city = modal.querySelector("#amz-loc-city").value.trim() || "India";
      const pincode = modal.querySelector("#amz-loc-pin").value.trim();
      saveState(STORAGE_KEYS.LOCATION, { city, pincode });
      hydrateGlobalShell();
      closeAllModals();
      showToast(`Delivery location updated to ${city}${pincode ? " " + pincode : ""}`);
    });
  }

  function openProductModal(productId) {
    const p = getProductById(productId);
    const discount = getDiscountPercent(p.price, p.mrp);
    closeAllModals();

    const modal = document.createElement("div");
    modal.className = "amz-modal-backdrop open";
    modal.innerHTML = `
      <div class="amz-modal amz-modal-lg" role="dialog" aria-modal="true">
        <div class="amz-modal-header">
          <h3>Product Quick View</h3>
          <button type="button" class="amz-modal-close" aria-label="Close">&times;</button>
        </div>
        <div class="amz-modal-body amz-qv-grid">
          <div class="amz-qv-img">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.shortTitle)}">
          </div>
          <div class="amz-qv-info">
            <span class="amz-badge-deal">${escapeHtml(p.badge)}</span>
            <h2>${escapeHtml(p.title)}</h2>
            <div class="amz-rating-row">
              <span class="amz-stars">${renderStars(p.rating)}</span>
              <span class="amz-rating-num">${p.rating}</span>
              <span class="amz-muted">(${p.reviews.toLocaleString("en-IN")} ratings)</span>
            </div>
            <hr class="amz-hr">
            <div class="amz-qv-price-block">
              ${discount ? `<span class="amz-discount-tag">-${discount}%</span>` : ""}
              <span class="amz-price-big">${formatINR(p.price)}</span>
              <div class="amz-mrp">M.R.P.: <s>${formatINR(p.mrp)}</s></div>
            </div>
            ${p.prime ? `<div class="amz-prime-row"><span class="amz-prime-pill"><i class="fa-solid fa-check"></i> prime</span> <span>${escapeHtml(p.delivery)}</span></div>` : ""}
            <p class="amz-qv-desc">${escapeHtml(p.description)}</p>
            <ul class="amz-qv-specs">
              ${p.specs.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
            </ul>
            <div class="amz-qv-actions">
              <label class="amz-qty-inline">
                Qty:
                <select id="amz-qv-qty">
                  <option value="1">1</option>
                  <option value="2">2</option>
                  <option value="3">3</option>
                  <option value="4">4</option>
                  <option value="5">5</option>
                </select>
              </label>
              <button type="button" class="amz-btn-primary" id="amz-qv-add">Add to Cart</button>
              <button type="button" class="amz-btn-buy" id="amz-qv-buy">Buy Now</button>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector(".amz-modal-close").addEventListener("click", closeAllModals);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeAllModals();
    });

    modal.querySelector("#amz-qv-add").addEventListener("click", () => {
      const qty = Number(modal.querySelector("#amz-qv-qty").value || 1);
      addToCart(p.id, qty);
      closeAllModals();
    });

    modal.querySelector("#amz-qv-buy").addEventListener("click", () => {
      const qty = Number(modal.querySelector("#amz-qv-qty").value || 1);
      addToCart(p.id, qty);
      window.location.href = "cart.html";
    });
  }

  /* -------------------- Product Card Template -------------------- */

  function renderProductCard(p) {
    const discount = getDiscountPercent(p.price, p.mrp);
    return `
      <article class="amz-product-card" data-product-id="${escapeHtml(p.id)}">
        <div class="amz-prod-thumb" data-quick-view="${escapeHtml(p.id)}">
          <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.shortTitle)}" loading="lazy">
          ${discount ? `<span class="amz-prod-badge">${discount}% off</span>` : ""}
        </div>
        <div class="amz-prod-body">
          <div class="amz-prod-deal-row">
            <span class="amz-deal-tag">${escapeHtml(p.badge)}</span>
          </div>
          <h3 class="amz-prod-title" data-quick-view="${escapeHtml(p.id)}">${escapeHtml(p.title)}</h3>
          <div class="amz-rating-row">
            <span class="amz-stars">${renderStars(p.rating)}</span>
            <span class="amz-muted small">${p.reviews.toLocaleString("en-IN")}</span>
          </div>
          <div class="amz-prod-price-row">
            <span class="amz-price-currency">₹</span>
            <span class="amz-price-whole">${Number(p.price).toLocaleString("en-IN")}</span>
            <span class="amz-mrp-inline">M.R.P: <s>${formatINR(p.mrp)}</s></span>
          </div>
          ${p.prime ? `<div class="amz-prime-row small"><span class="amz-prime-pill"><i class="fa-solid fa-check"></i> prime</span> <span>${escapeHtml(p.delivery)}</span></div>` : ""}
          <div class="amz-prod-actions">
            <button type="button" class="amz-btn-primary amz-btn-full" data-add-cart="${escapeHtml(p.id)}">Add to Cart</button>
          </div>
        </div>
      </article>
    `;
  }

  function bindProductCards(container) {
    if (!container) return;
    container.querySelectorAll("[data-add-cart]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        addToCart(btn.dataset.addCart, 1);
      });
    });
    container.querySelectorAll("[data-quick-view]").forEach((el) => {
      el.addEventListener("click", () => {
        openProductModal(el.dataset.quickView);
      });
    });
  }

  /* -------------------- Page 1: HOME (index.html) -------------------- */

  function initHomePage() {
    // Hero Carousel
    const slides = document.querySelectorAll(".amz-hero-slide");
    const dotsWrap = document.getElementById("amz-hero-dots");
    const prevBtn = document.getElementById("amz-hero-prev");
    const nextBtn = document.getElementById("amz-hero-next");
    let current = 0;
    let timer = null;

    function showSlide(index) {
      if (!slides.length) return;
      current = (index + slides.length) % slides.length;
      slides.forEach((s, i) => s.classList.toggle("active", i === current));
      if (dotsWrap) {
        dotsWrap.querySelectorAll("button").forEach((d, i) => d.classList.toggle("active", i === current));
      }
    }

    if (slides.length && dotsWrap) {
      dotsWrap.innerHTML = [...slides]
        .map((_, i) => `<button type="button" aria-label="Slide ${i + 1}" class="${i === 0 ? "active" : ""}"></button>`)
        .join("");
      dotsWrap.querySelectorAll("button").forEach((btn, i) => {
        btn.addEventListener("click", () => showSlide(i));
      });
    }

    if (prevBtn) prevBtn.addEventListener("click", () => showSlide(current - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => showSlide(current + 1));

    const heroSection = document.querySelector(".amz-hero-carousel");
    if (slides.length > 1) {
      timer = setInterval(() => showSlide(current + 1), 5500);
      if (heroSection) {
        heroSection.addEventListener("mouseenter", () => clearInterval(timer));
        heroSection.addEventListener("mouseleave", () => {
          timer = setInterval(() => showSlide(current + 1), 5500);
        });
      }
    }

    // Horizontal Lightning Deals Strip
    const dealsStrip = document.getElementById("amz-home-deals-track");
    if (dealsStrip) {
      dealsStrip.innerHTML = PRODUCTS.slice(0, 8)
        .map((p) => {
          const disc = getDiscountPercent(p.price, p.mrp);
          return `
            <div class="amz-deal-tile" data-quick-view="${escapeHtml(p.id)}">
              <div class="amz-deal-tile-img">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.shortTitle)}" loading="lazy">
              </div>
              <div class="amz-deal-tile-badges">
                <span class="amz-deal-red">${disc}% off</span>
                <span class="amz-deal-label">Limited time deal</span>
              </div>
              <div class="amz-deal-tile-price">
                <strong>${formatINR(p.price)}</strong>
                <span>M.R.P.: <s>${formatINR(p.mrp)}</s></span>
              </div>
              <div class="amz-deal-tile-name">${escapeHtml(p.shortTitle)}</div>
              <button type="button" class="amz-btn-primary amz-btn-sm amz-btn-full" data-add-cart="${escapeHtml(p.id)}">Add to Cart</button>
            </div>
          `;
        })
        .join("");
      bindProductCards(dealsStrip);

      const stripLeft = document.getElementById("amz-strip-left");
      const stripRight = document.getElementById("amz-strip-right");
      if (stripLeft) stripLeft.addEventListener("click", () => dealsStrip.scrollBy({ left: -460, behavior: "smooth" }));
      if (stripRight) stripRight.addEventListener("click", () => dealsStrip.scrollBy({ left: 460, behavior: "smooth" }));
    }

    // Best Sellers Grid (8 items)
    const bestGrid = document.getElementById("amz-home-bestsellers");
    if (bestGrid) {
      bestGrid.innerHTML = PRODUCTS.slice(0, 8).map(renderProductCard).join("");
      bindProductCards(bestGrid);
    }

    // Personalized Sign-in Card & Recommendation Footer
    const user = getUser();
    const homeSignBox = document.getElementById("amz-home-signin-card");
    const homeRecStrip = document.getElementById("amz-home-rec-strip");
    if (user && homeSignBox) {
      const orders = loadState(STORAGE_KEYS.ORDERS, []);
      homeSignBox.innerHTML = `
        <h3>Welcome back, ${escapeHtml(user.name.split(" ")[0])}</h3>
        <p class="amz-muted small">You have <strong>${orders.length}</strong> recent orders and active Prime fast delivery.</p>
        <div class="amz-mini-order-preview">
          <a href="order.html" class="amz-btn-primary amz-btn-full">Track Your Orders</a>
          <a href="complaint.html" class="amz-btn-secondary amz-btn-full">Customer Support</a>
        </div>
      `;
    }
    if (user && homeRecStrip) {
      homeRecStrip.innerHTML = `
        <p>Shopping as <strong>${escapeHtml(user.name)}</strong> • Prime benefits active</p>
        <a href="deals.html" class="amz-btn-primary">Browse Personalized Deals</a>
      `;
    }
  }

  /* -------------------- Page 2: DEALS & CATALOG (deals.html) -------------------- */

  function initDealsPage() {
    const grid = document.getElementById("amz-deals-grid");
    const countEl = document.getElementById("amz-results-count");
    const sortEl = document.getElementById("amz-sort-select");
    const primeFilter = document.getElementById("amz-filter-prime");
    const resetBtn = document.getElementById("amz-reset-filters");
    const catPills = document.querySelectorAll("[data-cat-filter]");
    const priceRadios = document.querySelectorAll("input[name='amz-price']");
    const ratingButtons = document.querySelectorAll("[data-min-rating]");
    const discRadios = document.querySelectorAll("input[name='amz-discount']");

    const params = new URLSearchParams(window.location.search);
    const state = {
      q: params.get("q") || "",
      category: params.get("cat") || "All",
      priceRange: "all",
      minRating: 0,
      minDiscount: 0,
      primeOnly: false,
      sort: "featured"
    };

    function syncControls() {
      catPills.forEach((p) => p.classList.toggle("active", p.dataset.catFilter === state.category));
      ratingButtons.forEach((b) => b.classList.toggle("active", Number(b.dataset.minRating) === state.minRating));
      if (primeFilter) primeFilter.checked = state.primeOnly;
    }

    function renderCatalog() {
      let list = PRODUCTS.filter((p) => {
        if (state.category !== "All" && p.category !== state.category) return false;
        if (state.q) {
          const term = state.q.toLowerCase();
          const hit =
            p.title.toLowerCase().includes(term) ||
            p.shortTitle.toLowerCase().includes(term) ||
            p.category.toLowerCase().includes(term) ||
            p.description.toLowerCase().includes(term);
          if (!hit) return false;
        }
        if (state.primeOnly && !p.prime) return false;
        if (p.rating < state.minRating) return false;
        if (getDiscountPercent(p.price, p.mrp) < state.minDiscount) return false;
        if (state.priceRange === "under1000" && p.price >= 1000) return false;
        if (state.priceRange === "1000to3000" && (p.price < 1000 || p.price > 3000)) return false;
        if (state.priceRange === "above3000" && p.price <= 3000) return false;
        return true;
      });

      if (state.sort === "price-asc") list.sort((a, b) => a.price - b.price);
      else if (state.sort === "price-desc") list.sort((a, b) => b.price - a.price);
      else if (state.sort === "rating") list.sort((a, b) => b.rating - a.rating);
      else if (state.sort === "discount") {
        list.sort((a, b) => getDiscountPercent(b.price, b.mrp) - getDiscountPercent(a.price, a.mrp));
      }

      if (countEl) {
        const queryLabel = state.q ? ` for "${escapeHtml(state.q)}"` : "";
        const catLabel = state.category !== "All" ? ` in ${escapeHtml(state.category)}` : "";
        countEl.innerHTML = `Showing <strong>${list.length}</strong> of ${PRODUCTS.length} results${catLabel}${queryLabel}`;
      }

      if (!list.length) {
        grid.innerHTML = `
          <div class="amz-empty-card">
            <i class="fa-solid fa-magnifying-glass"></i>
            <h3>No products matched your filters</h3>
            <p>Try clearing some filters or searching for another item like Headphones, Jacket, Watch, or Skincare.</p>
            <button type="button" class="amz-btn-primary" id="amz-empty-reset">Reset All Filters</button>
          </div>
        `;
        const er = document.getElementById("amz-empty-reset");
        if (er) er.addEventListener("click", resetFilters);
        return;
      }

      grid.innerHTML = list.map(renderProductCard).join("");
      bindProductCards(grid);
    }

    function resetFilters() {
      state.q = "";
      state.category = "All";
      state.priceRange = "all";
      state.minRating = 0;
      state.minDiscount = 0;
      state.primeOnly = false;
      state.sort = "featured";
      const searchInput = document.getElementById("amz-search-input");
      if (searchInput) searchInput.value = "";
      if (sortEl) sortEl.value = "featured";
      priceRadios.forEach((r) => (r.checked = r.value === "all"));
      discRadios.forEach((r) => (r.checked = r.value === "0"));
      syncControls();
      renderCatalog();
    }

    catPills.forEach((pill) => {
      pill.addEventListener("click", () => {
        state.category = pill.dataset.catFilter;
        syncControls();
        renderCatalog();
      });
    });

    priceRadios.forEach((r) => {
      r.addEventListener("change", () => {
        state.priceRange = r.value;
        renderCatalog();
      });
    });

    discRadios.forEach((r) => {
      r.addEventListener("change", () => {
        state.minDiscount = Number(r.value || 0);
        renderCatalog();
      });
    });

    ratingButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const val = Number(btn.dataset.minRating);
        state.minRating = state.minRating === val ? 0 : val;
        syncControls();
        renderCatalog();
      });
    });

    if (primeFilter) {
      primeFilter.addEventListener("change", () => {
        state.primeOnly = primeFilter.checked;
        renderCatalog();
      });
    }

    if (sortEl) {
      sortEl.addEventListener("change", () => {
        state.sort = sortEl.value;
        renderCatalog();
      });
    }

    if (resetBtn) resetBtn.addEventListener("click", resetFilters);

    syncControls();
    renderCatalog();
  }

  /* -------------------- Page 3: SIGN IN & CREATE ACCOUNT (signin.html) -------------------- */

  function initSignInPage() {
    const modeTitle = document.getElementById("amz-auth-title");
    const form = document.getElementById("amz-auth-form");
    const nameGroup = document.getElementById("amz-auth-name-group");
    const nameInput = document.getElementById("amz-auth-name");
    const emailInput = document.getElementById("amz-auth-email");
    const passInput = document.getElementById("amz-auth-password");
    const submitBtn = document.getElementById("amz-auth-submit");
    const switchBtn = document.getElementById("amz-auth-switch");
    const switchPrompt = document.getElementById("amz-auth-divider-text");
    const errorBox = document.getElementById("amz-auth-error");
    const errorMsg = document.getElementById("amz-auth-error-msg");
    const helpToggle = document.getElementById("amz-need-help-toggle");
    const helpList = document.getElementById("amz-need-help-list");
    const passToggle = document.getElementById("amz-pass-toggle");
    const demoBtn = document.getElementById("amz-demo-signin");

    const params = new URLSearchParams(window.location.search);
    let isRegister = params.get("mode") === "register";
    const nextTarget = params.get("next") || "index.html";

    function applyMode() {
      if (errorBox) errorBox.classList.add("hidden");
      if (isRegister) {
        modeTitle.textContent = "Create account";
        nameGroup.classList.remove("hidden");
        nameInput.required = true;
        submitBtn.textContent = "Create your Amazon account";
        switchPrompt.textContent = "Already have an account?";
        switchBtn.textContent = "Sign in to existing account";
      } else {
        modeTitle.textContent = "Sign in";
        nameGroup.classList.add("hidden");
        nameInput.required = false;
        submitBtn.textContent = "Sign in";
        switchPrompt.textContent = "New to Amazon?";
        switchBtn.textContent = "Create your Amazon account";
      }
    }

    function showAuthError(msg) {
      if (!errorBox || !errorMsg) return;
      errorMsg.textContent = msg;
      errorBox.classList.remove("hidden");
    }

    if (switchBtn) {
      switchBtn.addEventListener("click", () => {
        isRegister = !isRegister;
        applyMode();
      });
    }

    if (helpToggle && helpList) {
      helpToggle.addEventListener("click", (e) => {
        e.preventDefault();
        helpList.classList.toggle("hidden");
      });
    }

    if (passToggle && passInput) {
      passToggle.addEventListener("click", () => {
        const hidden = passInput.type === "password";
        passInput.type = hidden ? "text" : "password";
        passToggle.textContent = hidden ? "Hide" : "Show";
      });
    }

    if (demoBtn) {
      demoBtn.addEventListener("click", () => {
        saveState(STORAGE_KEYS.USER, {
          name: "Surya Pratap Singh",
          email: "surya.pratap@amazon-demo.in",
          signedInAt: new Date().toISOString()
        });
        showToast("Signed in as Surya Pratap Singh");
        setTimeout(() => (window.location.href = nextTarget), 600);
      });
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const email = emailInput.value.trim();
        const pass = passInput.value;
        const nameVal = nameInput.value.trim();

        if (!email) return showAuthError("Enter your email or mobile phone number.");
        if (pass.length < 6) return showAuthError("Password must be at least 6 characters.");
        if (isRegister && nameVal.length < 2) return showAuthError("Enter your full name.");

        const derivedName =
          nameVal ||
          email
            .split("@")[0]
            .replace(/[._-]+/g, " ")
            .replace(/\b\w/g, (c) => c.toUpperCase());

        saveState(STORAGE_KEYS.USER, {
          name: derivedName,
          email,
          signedInAt: new Date().toISOString()
        });

        showToast(isRegister ? `Account created! Welcome, ${derivedName}` : `Welcome back, ${derivedName}`);
        setTimeout(() => (window.location.href = nextTarget), 650);
      });
    }

    applyMode();
  }

  /* -------------------- Page 4: CART & CHECKOUT (cart.html) -------------------- */

  function initCartPage() {
    const itemsWrap = document.getElementById("amz-cart-items-wrap");
    const savedWrap = document.getElementById("amz-saved-items-wrap");
    const summaryCount = document.getElementById("amz-summary-count");
    const summaryTotal = document.getElementById("amz-summary-total");
    const bottomSubtotal = document.getElementById("amz-bottom-subtotal");
    const freeDeliveryMsg = document.getElementById("amz-free-delivery-msg");
    const deselectAllBtn = document.getElementById("amz-deselect-all");
    const proceedBtn = document.getElementById("amz-proceed-checkout");
    const couponForm = document.getElementById("amz-coupon-form");
    const couponInput = document.getElementById("amz-coupon-input");
    const couponBadge = document.getElementById("amz-coupon-applied");

    let activeCoupon = null;

    function computeTotals(cart) {
      const selectedItems = cart.filter((c) => c.selected !== false);
      const count = selectedItems.reduce((sum, c) => sum + Number(c.qty || 1), 0);
      const subtotal = selectedItems.reduce((sum, c) => {
        const prod = getProductById(c.productId);
        return sum + prod.price * Number(c.qty || 1);
      }, 0);

      let discount = 0;
      if (activeCoupon === "AMAZON10") discount = Math.round(subtotal * 0.1);
      else if (activeCoupon === "PRIME50" && subtotal > 500) discount = 50;

      return { count, subtotal, discount, finalTotal: Math.max(0, subtotal - discount) };
    }

    function renderCart() {
      const cart = getCart();
      const saved = loadState(STORAGE_KEYS.SAVED, []);
      const totals = computeTotals(cart);

      if (summaryCount) summaryCount.textContent = totals.count;
      if (summaryTotal) summaryTotal.textContent = formatINR(totals.finalTotal);
      if (bottomSubtotal) {
        bottomSubtotal.innerHTML = `Subtotal (${totals.count} ${totals.count === 1 ? "item" : "items"}): <strong>${formatINR(totals.finalTotal)}</strong>`;
      }

      if (couponBadge) {
        if (activeCoupon && totals.discount > 0) {
          couponBadge.classList.remove("hidden");
          couponBadge.textContent = `Coupon ${activeCoupon} applied: -${formatINR(totals.discount)} off`;
        } else {
          couponBadge.classList.add("hidden");
        }
      }

      if (freeDeliveryMsg) {
        freeDeliveryMsg.innerHTML =
          totals.finalTotal >= 499 || totals.count === 0
            ? `<i class="fa-solid fa-circle-check"></i> <span><strong>Your order is eligible for FREE Delivery.</strong> Select this option at checkout.</span>`
            : `<i class="fa-solid fa-circle-info"></i> <span>Add <strong>${formatINR(499 - totals.finalTotal)}</strong> more of eligible items for FREE Delivery.</span>`;
      }

      if (proceedBtn) {
        proceedBtn.disabled = totals.count === 0;
      }

      if (!cart.length) {
        itemsWrap.innerHTML = `
          <div class="amz-cart-empty">
            <h3>Your Amazon Cart is empty.</h3>
            <p>Check your Saved for later items below or explore Today's Deals to add products.</p>
            <a href="deals.html" class="amz-btn-primary">Shop Today's Deals</a>
          </div>
        `;
      } else {
        itemsWrap.innerHTML = cart
          .map((item) => {
            const p = getProductById(item.productId);
            return `
              <div class="amz-cart-row" data-id="${escapeHtml(p.id)}">
                <div class="amz-cart-check">
                  <input type="checkbox" class="amz-item-select" data-id="${escapeHtml(p.id)}" ${item.selected !== false ? "checked" : ""}>
                </div>
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.shortTitle)}" class="amz-cart-img">
                <div class="amz-cart-details">
                  <a href="#" class="amz-cart-title" data-qv="${escapeHtml(p.id)}">${escapeHtml(p.title)}</a>
                  <div class="amz-stock-ok">In stock</div>
                  ${p.prime ? `<div class="amz-prime-row small"><span class="amz-prime-pill"><i class="fa-solid fa-check"></i> prime</span> <span>${escapeHtml(p.delivery)}</span></div>` : ""}
                  <label class="amz-gift-check">
                    <input type="checkbox" class="amz-item-gift" data-id="${escapeHtml(p.id)}" ${item.gift ? "checked" : ""}>
                    <span>This will be a gift</span>
                  </label>
                  <div class="amz-cart-controls">
                    <label>
                      Qty:
                      <select class="amz-qty-select" data-id="${escapeHtml(p.id)}">
                        <option value="0">0 (Delete)</option>
                        ${[1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
                          .map((n) => `<option value="${n}" ${Number(item.qty) === n ? "selected" : ""}>${n}</option>`)
                          .join("")}
                      </select>
                    </label>
                    <span class="amz-sep">|</span>
                    <button type="button" class="amz-link-btn" data-delete="${escapeHtml(p.id)}">Delete</button>
                    <span class="amz-sep">|</span>
                    <button type="button" class="amz-link-btn" data-save="${escapeHtml(p.id)}">Save for later</button>
                  </div>
                </div>
                <div class="amz-cart-price">
                  <strong>${formatINR(p.price * item.qty)}</strong>
                  ${item.qty > 1 ? `<div class="amz-muted small">${formatINR(p.price)} each</div>` : ""}
                </div>
              </div>
            `;
          })
          .join("");
      }

      // Saved for later
      if (savedWrap) {
        if (!saved.length) {
          savedWrap.innerHTML = `<p class="amz-muted">No items saved for later yet.</p>`;
        } else {
          savedWrap.innerHTML = saved
            .map((s) => {
              const p = getProductById(s.productId);
              return `
                <div class="amz-saved-card">
                  <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.shortTitle)}">
                  <div class="amz-saved-title">${escapeHtml(p.shortTitle)}</div>
                  <div class="amz-saved-price">${formatINR(p.price)}</div>
                  <button type="button" class="amz-btn-secondary amz-btn-full amz-btn-sm" data-move-cart="${escapeHtml(p.id)}">Move to Cart</button>
                  <button type="button" class="amz-link-btn small" data-remove-saved="${escapeHtml(p.id)}">Delete</button>
                </div>
              `;
            })
            .join("");
        }
      }

      bindCartEvents();
    }

    function bindCartEvents() {
      itemsWrap.querySelectorAll(".amz-item-select").forEach((cb) => {
        cb.addEventListener("change", () => {
          const cart = getCart();
          const item = cart.find((c) => c.productId === cb.dataset.id);
          if (item) item.selected = cb.checked;
          setCart(cart);
          renderCart();
        });
      });

      itemsWrap.querySelectorAll(".amz-item-gift").forEach((cb) => {
        cb.addEventListener("change", () => {
          const cart = getCart();
          const item = cart.find((c) => c.productId === cb.dataset.id);
          if (item) item.gift = cb.checked;
          setCart(cart);
        });
      });

      itemsWrap.querySelectorAll(".amz-qty-select").forEach((sel) => {
        sel.addEventListener("change", () => {
          const val = Number(sel.value);
          let cart = getCart();
          if (val === 0) {
            cart = cart.filter((c) => c.productId !== sel.dataset.id);
          } else {
            const item = cart.find((c) => c.productId === sel.dataset.id);
            if (item) item.qty = val;
          }
          setCart(cart);
          renderCart();
        });
      });

      itemsWrap.querySelectorAll("[data-delete]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const cart = getCart().filter((c) => c.productId !== btn.dataset.delete);
          setCart(cart);
          renderCart();
          showToast("Removed item from Cart");
        });
      });

      itemsWrap.querySelectorAll("[data-save]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.dataset.save;
          const cart = getCart().filter((c) => c.productId !== id);
          const saved = loadState(STORAGE_KEYS.SAVED, []);
          if (!saved.some((s) => s.productId === id)) saved.push({ productId: id });
          saveState(STORAGE_KEYS.SAVED, saved);
          setCart(cart);
          renderCart();
          showToast("Saved for later");
        });
      });

      itemsWrap.querySelectorAll("[data-qv]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          openProductModal(el.dataset.qv);
        });
      });

      if (savedWrap) {
        savedWrap.querySelectorAll("[data-move-cart]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const id = btn.dataset.moveCart;
            const saved = loadState(STORAGE_KEYS.SAVED, []).filter((s) => s.productId !== id);
            saveState(STORAGE_KEYS.SAVED, saved);
            addToCart(id, 1);
            renderCart();
          });
        });

        savedWrap.querySelectorAll("[data-remove-saved]").forEach((btn) => {
          btn.addEventListener("click", () => {
            const saved = loadState(STORAGE_KEYS.SAVED, []).filter((s) => s.productId !== btn.dataset.removeSaved);
            saveState(STORAGE_KEYS.SAVED, saved);
            renderCart();
          });
        });
      }
    }

    if (deselectAllBtn) {
      deselectAllBtn.addEventListener("click", () => {
        const cart = getCart();
        const allSelected = cart.every((c) => c.selected !== false);
        cart.forEach((c) => (c.selected = !allSelected));
        setCart(cart);
        deselectAllBtn.textContent = allSelected ? "Select all items" : "Deselect all items";
        renderCart();
      });
    }

    if (couponForm) {
      couponForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const code = couponInput.value.trim().toUpperCase();
        if (code === "AMAZON10" || code === "PRIME50") {
          activeCoupon = code;
          showToast(`Promo code ${code} applied!`);
          renderCart();
        } else {
          showToast("Invalid code. Try AMAZON10 or PRIME50");
        }
      });
    }

    if (proceedBtn) {
      proceedBtn.addEventListener("click", () => openCheckoutModal(computeTotals(getCart())));
    }

    function openCheckoutModal(totals) {
      const cart = getCart();
      const selectedItems = cart.filter((c) => c.selected !== false);
      if (!selectedItems.length) return;

      const user = getUser();
      const loc = loadState(STORAGE_KEYS.LOCATION, { city: "India", pincode: "462001" });
      closeAllModals();

      const modal = document.createElement("div");
      modal.className = "amz-modal-backdrop open";
      modal.innerHTML = `
        <div class="amz-modal amz-modal-lg" role="dialog" aria-modal="true">
          <div class="amz-modal-header">
            <h3>Amazon Secure Checkout (${totals.count} items)</h3>
            <button type="button" class="amz-modal-close" aria-label="Close">&times;</button>
          </div>
          <div class="amz-modal-body">
            <form id="amz-checkout-form" class="amz-checkout-grid">
              <div class="amz-checkout-left">
                <h4>1. Delivery Address</h4>
                <div class="amz-form-stack">
                  <label>Full Name
                    <input type="text" id="chk-name" value="${escapeHtml(user ? user.name : "Surya Pratap Singh")}" required>
                  </label>
                  <label>Mobile Number
                    <input type="tel" id="chk-phone" value="+91 98765 43210" required>
                  </label>
                  <label>Street Address / Flat / Hostel
                    <input type="text" id="chk-address" value="14 Lakeview Enclave, ${escapeHtml(loc.city)}" required>
                  </label>
                  <label>PIN Code
                    <input type="text" id="chk-pin" value="${escapeHtml(loc.pincode || "462001")}" required>
                  </label>
                </div>

                <h4 class="amz-mt-16">2. Payment Method</h4>
                <div class="amz-pay-options">
                  <label><input type="radio" name="chk-pay" value="Amazon Pay UPI" checked> Amazon Pay UPI (Instant Verification)</label>
                  <label><input type="radio" name="chk-pay" value="ICICI Amazon Pay Credit Card"> Amazon Pay ICICI Bank Card (5% Cashback)</label>
                  <label><input type="radio" name="chk-pay" value="Cash on Delivery"> Cash on Delivery / Pay on Delivery</label>
                </div>
              </div>

              <div class="amz-checkout-right">
                <div class="amz-checkout-summary">
                  <h4>Order Summary</h4>
                  <div class="amz-sum-line"><span>Items (${totals.count}):</span><span>${formatINR(totals.subtotal)}</span></div>
                  <div class="amz-sum-line"><span>Delivery:</span><span class="amz-stock-ok">FREE</span></div>
                  ${totals.discount ? `<div class="amz-sum-line"><span>Promo (${activeCoupon}):</span><span class="amz-deal-red">-${formatINR(totals.discount)}</span></div>` : ""}
                  <hr class="amz-hr">
                  <div class="amz-sum-total"><span>Order Total:</span><span>${formatINR(totals.finalTotal)}</span></div>
                  <button type="submit" class="amz-btn-primary amz-btn-full amz-mt-12">Place your order</button>
                  <p class="amz-muted small amz-mt-8">By placing your order, you agree to Amazon's privacy notice and conditions of use.</p>
                </div>
              </div>
            </form>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      modal.querySelector(".amz-modal-close").addEventListener("click", closeAllModals);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeAllModals();
      });

      modal.querySelector("#amz-checkout-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const recipient = modal.querySelector("#chk-name").value.trim();
        const address = `${modal.querySelector("#chk-address").value.trim()}, ${modal.querySelector("#chk-pin").value.trim()}`;
        const payment = modal.querySelector("input[name='chk-pay']:checked").value;
        const orderId = "ORD" + Math.floor(100000 + Math.random() * 900000);

        const newOrder = {
          id: orderId,
          date: "11 December 2026",
          status: "Not Yet Shipped",
          statusDetail: "Order confirmed — Preparing for dispatch today",
          recipient,
          address,
          payment,
          total: totals.finalTotal,
          items: selectedItems.map((c) => {
            const p = getProductById(c.productId);
            return {
              productId: p.id,
              title: p.title,
              color: p.color,
              qty: c.qty,
              price: p.price,
              image: p.image
            };
          }),
          trackingStep: 1
        };

        const orders = loadState(STORAGE_KEYS.ORDERS, []);
        orders.unshift(newOrder);
        saveState(STORAGE_KEYS.ORDERS, orders);

        const remainingCart = getCart().filter((c) => c.selected === false);
        setCart(remainingCart);

        modal.querySelector(".amz-modal-body").innerHTML = `
          <div class="amz-order-confirmed">
            <i class="fa-solid fa-circle-check"></i>
            <h2>Order placed, thank you!</h2>
            <p>Confirmation has been recorded for Order <strong>#${escapeHtml(orderId)}</strong>.</p>
            <p class="amz-muted">Shipping to ${escapeHtml(recipient)} (${escapeHtml(address)})</p>
            <div class="amz-confirmed-actions">
              <a href="order.html" class="amz-btn-primary">Review or Track Your Order</a>
              <a href="deals.html" class="amz-btn-secondary">Continue Shopping</a>
            </div>
          </div>
        `;
        renderCart();
      });
    }

    renderCart();
  }

  /* -------------------- Page 5: ORDERS (order.html) -------------------- */

  function initOrdersPage() {
    const listWrap = document.getElementById("amz-orders-list");
    const searchInput = document.getElementById("amz-order-search");
    const searchForm = document.getElementById("amz-order-search-form");
    const tabs = document.querySelectorAll("[data-order-tab]");
    const countBadge = document.getElementById("amz-order-count-badge");

    let activeTab = "all";
    let searchTerm = "";

    function renderOrders() {
      const orders = loadState(STORAGE_KEYS.ORDERS, []);
      const filtered = orders.filter((ord) => {
        if (activeTab === "delivered" && ord.status !== "Delivered") return false;
        if (activeTab === "pending" && (ord.status === "Delivered" || ord.status === "Cancelled")) return false;
        if (activeTab === "cancelled" && ord.status !== "Cancelled") return false;
        if (searchTerm) {
          const q = searchTerm.toLowerCase();
          const hitId = ord.id.toLowerCase().includes(q);
          const hitItem = ord.items.some((i) => i.title.toLowerCase().includes(q));
          if (!hitId && !hitItem) return false;
        }
        return true;
      });

      if (countBadge) countBadge.textContent = `${filtered.length} ${filtered.length === 1 ? "order" : "orders"}`;

      if (!filtered.length) {
        listWrap.innerHTML = `
          <div class="amz-empty-card">
            <i class="fa-solid fa-box-open"></i>
            <h3>No orders found in this view</h3>
            <p>Try switching tabs or placing a new order from your cart.</p>
            <a href="deals.html" class="amz-btn-primary">Continue Shopping</a>
          </div>
        `;
        return;
      }

      listWrap.innerHTML = filtered
        .map((ord) => {
          const statusClass =
            ord.status === "Delivered"
              ? "status-delivered"
              : ord.status === "Cancelled"
              ? "status-cancelled"
              : "status-transit";

          return `
            <article class="amz-order-card">
              <div class="amz-order-header">
                <div class="amz-order-meta">
                  <div>
                    <span class="amz-meta-label">ORDER PLACED</span>
                    <span class="amz-meta-val">${escapeHtml(ord.date)}</span>
                  </div>
                  <div>
                    <span class="amz-meta-label">TOTAL</span>
                    <span class="amz-meta-val">${formatINR(ord.total)}</span>
                  </div>
                  <div>
                    <span class="amz-meta-label">SHIP TO</span>
                    <span class="amz-meta-val amz-link-teal" title="${escapeHtml(ord.address)}">${escapeHtml(ord.recipient)}</span>
                  </div>
                </div>
                <div class="amz-order-id-col">
                  <span class="amz-meta-label">ORDER # ${escapeHtml(ord.id)}</span>
                  <div class="amz-order-header-links">
                    <button type="button" class="amz-link-btn" data-invoice="${escapeHtml(ord.id)}">View Invoice</button>
                    <span class="amz-sep">|</span>
                    <a href="complaint.html?orderId=${encodeURIComponent(ord.id)}" class="amz-link-teal">Report Issue</a>
                  </div>
                </div>
              </div>

              <div class="amz-order-body">
                <div class="amz-order-status-line ${statusClass}">
                  <i class="fa-solid ${ord.status === "Delivered" ? "fa-circle-check" : ord.status === "Cancelled" ? "fa-circle-xmark" : "fa-truck-fast"}"></i>
                  <span>${escapeHtml(ord.statusDetail)}</span>
                </div>

                <div class="amz-order-content-grid">
                  <div class="amz-order-items-col">
                    ${ord.items
                      .map(
                        (item) => `
                        <div class="amz-order-item">
                          <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}">
                          <div>
                            <a href="#" class="amz-order-item-title" data-qv="${escapeHtml(item.productId)}">${escapeHtml(item.title)}</a>
                            <p class="amz-muted small">Colour: ${escapeHtml(item.color)} • Qty: ${item.qty}</p>
                            <p class="amz-order-item-price">${formatINR(item.price)}</p>
                            <div class="amz-inline-actions">
                              <button type="button" class="amz-btn-primary amz-btn-sm" data-buy-again="${escapeHtml(item.productId)}">
                                <i class="fa-solid fa-rotate-right"></i> Buy it again
                              </button>
                              <button type="button" class="amz-btn-secondary amz-btn-sm" data-qv="${escapeHtml(item.productId)}">View your item</button>
                            </div>
                          </div>
                        </div>
                      `
                      )
                      .join("")}
                  </div>

                  <div class="amz-order-actions-col">
                    <button type="button" class="amz-btn-primary amz-btn-full" data-track="${escapeHtml(ord.id)}">Track package</button>
                    <a href="complaint.html?orderId=${encodeURIComponent(ord.id)}&category=Damaged+Product" class="amz-btn-secondary amz-btn-full">Return or replace items</a>
                    <a href="complaint.html?orderId=${encodeURIComponent(ord.id)}" class="amz-btn-secondary amz-btn-full">File a Complaint</a>
                    ${
                      ord.status !== "Delivered" && ord.status !== "Cancelled"
                        ? `<button type="button" class="amz-btn-secondary amz-btn-full amz-danger-text" data-cancel-order="${escapeHtml(ord.id)}">Cancel order</button>`
                        : ""
                    }
                  </div>
                </div>
              </div>
            </article>
          `;
        })
        .join("");

      bindOrderCardActions();
    }

    function bindOrderCardActions() {
      listWrap.querySelectorAll("[data-buy-again]").forEach((btn) => {
        btn.addEventListener("click", () => addToCart(btn.dataset.buyAgain, 1));
      });

      listWrap.querySelectorAll("[data-qv]").forEach((el) => {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          openProductModal(el.dataset.qv);
        });
      });

      listWrap.querySelectorAll("[data-track]").forEach((btn) => {
        btn.addEventListener("click", () => openTrackingModal(btn.dataset.track));
      });

      listWrap.querySelectorAll("[data-invoice]").forEach((btn) => {
        btn.addEventListener("click", () => openInvoiceModal(btn.dataset.invoice));
      });

      listWrap.querySelectorAll("[data-cancel-order]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const orders = loadState(STORAGE_KEYS.ORDERS, []);
          const ord = orders.find((o) => o.id === btn.dataset.cancelOrder);
          if (ord) {
            ord.status = "Cancelled";
            ord.statusDetail = "Cancelled on 11 December 2026 — Refund initiated to original payment method";
            ord.trackingStep = 0;
            saveState(STORAGE_KEYS.ORDERS, orders);
            showToast(`Order #${ord.id} has been cancelled`);
            renderOrders();
          }
        });
      });
    }

    function openTrackingModal(orderId) {
      const orders = loadState(STORAGE_KEYS.ORDERS, []);
      const ord = orders.find((o) => o.id === orderId);
      if (!ord) return;
      closeAllModals();

      const steps = [
        { label: "Ordered", sub: ord.date },
        { label: "Packed at Fulfillment Center", sub: "Quality checked" },
        { label: "Shipped", sub: "In transit via Amazon Logistics" },
        { label: "Out for Delivery", sub: "Carrier arriving shortly" },
        { label: "Delivered", sub: ord.address }
      ];

      const modal = document.createElement("div");
      modal.className = "amz-modal-backdrop open";
      modal.innerHTML = `
        <div class="amz-modal amz-modal-md" role="dialog" aria-modal="true">
          <div class="amz-modal-header">
            <h3>Track Package — #${escapeHtml(ord.id)}</h3>
            <button type="button" class="amz-modal-close" aria-label="Close">&times;</button>
          </div>
          <div class="amz-modal-body">
            <div class="amz-track-banner">
              <strong>${escapeHtml(ord.status)}</strong>
              <p>${escapeHtml(ord.statusDetail)}</p>
            </div>
            <div class="amz-track-timeline">
              ${steps
                .map((st, idx) => {
                  const done = ord.status !== "Cancelled" && idx <= (ord.trackingStep || 1);
                  return `
                    <div class="amz-track-step ${done ? "done" : ""}">
                      <div class="amz-track-dot">${done ? '<i class="fa-solid fa-check"></i>' : ""}</div>
                      <div>
                        <strong>${escapeHtml(st.label)}</strong>
                        <div class="amz-muted small">${escapeHtml(st.sub)}</div>
                      </div>
                    </div>
                  `;
                })
                .join("")}
            </div>
            <div class="amz-track-footer">
              <a href="complaint.html?orderId=${encodeURIComponent(ord.id)}" class="amz-btn-secondary">Having an issue with delivery?</a>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector(".amz-modal-close").addEventListener("click", closeAllModals);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeAllModals();
      });
    }

    function openInvoiceModal(orderId) {
      const orders = loadState(STORAGE_KEYS.ORDERS, []);
      const ord = orders.find((o) => o.id === orderId);
      if (!ord) return;
      closeAllModals();

      const modal = document.createElement("div");
      modal.className = "amz-modal-backdrop open";
      modal.innerHTML = `
        <div class="amz-modal amz-modal-md" role="dialog" aria-modal="true">
          <div class="amz-modal-header">
            <h3>Tax Invoice — Order #${escapeHtml(ord.id)}</h3>
            <button type="button" class="amz-modal-close" aria-label="Close">&times;</button>
          </div>
          <div class="amz-modal-body amz-invoice-body">
            <div class="amz-invoice-top">
              <div>
                <strong>Sold By:</strong> Amazon Retail India Pvt. Ltd.<br>
                <span class="amz-muted small">Order Date: ${escapeHtml(ord.date)}</span>
              </div>
              <div>
                <strong>Billing / Shipping:</strong><br>
                ${escapeHtml(ord.recipient)}<br>
                <span class="amz-muted small">${escapeHtml(ord.address)}</span>
              </div>
            </div>
            <table class="amz-invoice-table">
              <thead><tr><th>Item</th><th>Qty</th><th>Unit Price</th><th>Total</th></tr></thead>
              <tbody>
                ${ord.items
                  .map(
                    (i) => `
                  <tr>
                    <td>${escapeHtml(i.title)}</td>
                    <td>${i.qty}</td>
                    <td>${formatINR(i.price)}</td>
                    <td>${formatINR(i.price * i.qty)}</td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
            <div class="amz-invoice-total">
              <span>Payment Mode: ${escapeHtml(ord.payment)}</span>
              <strong>Grand Total: ${formatINR(ord.total)}</strong>
            </div>
            <button type="button" class="amz-btn-primary amz-mt-12" onclick="window.print()">Print Invoice</button>
          </div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.querySelector(".amz-modal-close").addEventListener("click", closeAllModals);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeAllModals();
      });
    }

    tabs.forEach((t) => {
      t.addEventListener("click", () => {
        tabs.forEach((btn) => btn.classList.remove("active"));
        t.classList.add("active");
        activeTab = t.dataset.orderTab;
        renderOrders();
      });
    });

    if (searchForm) {
      searchForm.addEventListener("submit", (e) => {
        e.preventDefault();
        searchTerm = searchInput.value.trim();
        renderOrders();
      });
    }

    renderOrders();
  }

  /* -------------------- Page 6: COMPLAINT & CUSTOMER SERVICE (complaint.html) -------------------- */

  function initComplaintPage() {
    const form = document.getElementById("amz-complaint-form");
    const orderSelect = document.getElementById("cmp-order");
    const categorySelect = document.getElementById("cmp-category");
    const prioritySelect = document.getElementById("cmp-priority");
    const subjectInput = document.getElementById("cmp-subject");
    const descInput = document.getElementById("cmp-desc");
    const resolutionSelect = document.getElementById("cmp-resolution");
    const fileInput = document.getElementById("cmp-file");
    const filePreview = document.getElementById("cmp-file-preview");
    const ticketsWrap = document.getElementById("amz-tickets-list");
    const statusFilterBtns = document.querySelectorAll("[data-ticket-filter]");
    const quickTopicCards = document.querySelectorAll("[data-topic-category]");
    const helpSearchInput = document.getElementById("amz-help-search");
    const faqItems = document.querySelectorAll(".amz-faq-item");

    let ticketFilter = "All";

    // Populate order dropdown dynamically
    const orders = loadState(STORAGE_KEYS.ORDERS, []);
    if (orderSelect) {
      const options = orders.map(
        (o) => `<option value="${escapeHtml(o.id)}">#${escapeHtml(o.id)} — ${escapeHtml(o.items[0]?.title.slice(0, 42) || "Order")} (${formatINR(o.total)})</option>`
      );
      options.push(`<option value="GENERAL">General Account / Non-Order Issue</option>`);
      orderSelect.innerHTML = options.join("");
    }

    // Apply URL query parameters if linked from Orders or Sign-In
    const params = new URLSearchParams(window.location.search);
    if (params.get("orderId") && orderSelect) {
      const targetOrder = params.get("orderId");
      if ([...orderSelect.options].some((o) => o.value === targetOrder)) {
        orderSelect.value = targetOrder;
      }
    }
    if (params.get("category") && categorySelect) {
      const targetCat = params.get("category");
      if ([...categorySelect.options].some((o) => o.value === targetCat)) {
        categorySelect.value = targetCat;
      }
    }

    quickTopicCards.forEach((card) => {
      card.addEventListener("click", () => {
        if (categorySelect && card.dataset.topicCategory) {
          categorySelect.value = card.dataset.topicCategory;
        }
        const formSection = document.getElementById("file-complaint");
        if (formSection) formSection.scrollIntoView({ behavior: "smooth" });
        if (subjectInput) subjectInput.focus();
      });
    });

    if (fileInput && filePreview) {
      fileInput.addEventListener("change", () => {
        const file = fileInput.files && fileInput.files[0];
        if (!file) {
          filePreview.innerHTML = "";
          return;
        }
        filePreview.innerHTML = `<span class="amz-file-chip"><i class="fa-solid fa-paperclip"></i> ${escapeHtml(file.name)} (${Math.round(file.size / 1024)} KB)</span>`;
      });
    }

    function renderTickets() {
      const tickets = loadState(STORAGE_KEYS.COMPLAINTS, []);
      const filtered = tickets.filter((t) => (ticketFilter === "All" ? true : t.status === ticketFilter));

      if (!filtered.length) {
        ticketsWrap.innerHTML = `
          <div class="amz-empty-card">
            <i class="fa-solid fa-headset"></i>
            <h3>No ${ticketFilter !== "All" ? ticketFilter.toLowerCase() + " " : ""}complaint tickets</h3>
            <p>Submit the form on the left and your live ticket tracker will appear here immediately.</p>
          </div>
        `;
        return;
      }

      ticketsWrap.innerHTML = filtered
        .map((t) => {
          const badgeCls =
            t.status === "Resolved" ? "ticket-resolved" : t.status === "In Review" ? "ticket-review" : "ticket-open";
          return `
            <article class="amz-ticket-card">
              <div class="amz-ticket-top">
                <div>
                  <span class="amz-ticket-id">${escapeHtml(t.id)}</span>
                  <span class="amz-muted small">• ${escapeHtml(t.date)}</span>
                </div>
                <span class="amz-ticket-status ${badgeCls}">${escapeHtml(t.status)}</span>
              </div>
              <h4>${escapeHtml(t.subject)}</h4>
              <div class="amz-ticket-tags">
                <span>Order: <strong>#${escapeHtml(t.orderId)}</strong></span>
                <span>Category: ${escapeHtml(t.category)}</span>
                <span>Priority: <strong>${escapeHtml(t.priority)}</strong></span>
              </div>
              <p class="amz-ticket-desc">${escapeHtml(t.description)}</p>
              <div class="amz-ticket-res">Requested Resolution: <strong>${escapeHtml(t.resolution)}</strong></div>
              ${
                t.notes && t.notes.length
                  ? `<div class="amz-ticket-notes">${t.notes.map((n) => `<div><i class="fa-solid fa-comment-dots"></i> ${escapeHtml(n)}</div>`).join("")}</div>`
                  : ""
              }
              <div class="amz-ticket-actions">
                <button type="button" class="amz-btn-secondary amz-btn-sm" data-add-note="${escapeHtml(t.id)}">Add Follow-up</button>
                ${
                  t.status !== "Resolved"
                    ? `<button type="button" class="amz-btn-primary amz-btn-sm" data-resolve="${escapeHtml(t.id)}">Mark Resolved</button>`
                    : `<button type="button" class="amz-btn-secondary amz-btn-sm" data-reopen="${escapeHtml(t.id)}">Reopen Ticket</button>`
                }
              </div>
            </article>
          `;
        })
        .join("");

      ticketsWrap.querySelectorAll("[data-resolve]").forEach((btn) => {
        btn.addEventListener("click", () => updateTicketStatus(btn.dataset.resolve, "Resolved"));
      });
      ticketsWrap.querySelectorAll("[data-reopen]").forEach((btn) => {
        btn.addEventListener("click", () => updateTicketStatus(btn.dataset.reopen, "Open"));
      });
      ticketsWrap.querySelectorAll("[data-add-note]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const note = prompt("Enter a follow-up update for Customer Service:");
          if (!note || !note.trim()) return;
          const tickets = loadState(STORAGE_KEYS.COMPLAINTS, []);
          const ticket = tickets.find((t) => t.id === btn.dataset.addNote);
          if (ticket) {
            ticket.notes = ticket.notes || [];
            ticket.notes.push(`You: ${note.trim()}`);
            if (ticket.status === "Open") ticket.status = "In Review";
            saveState(STORAGE_KEYS.COMPLAINTS, tickets);
            renderTickets();
            showToast(`Update added to ${ticket.id}`);
          }
        });
      });
    }

    function updateTicketStatus(id, newStatus) {
      const tickets = loadState(STORAGE_KEYS.COMPLAINTS, []);
      const ticket = tickets.find((t) => t.id === id);
      if (ticket) {
        ticket.status = newStatus;
        saveState(STORAGE_KEYS.COMPLAINTS, tickets);
        renderTickets();
        showToast(`Ticket ${id} marked as ${newStatus}`);
      }
    }

    if (form) {
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const ticketId = "CMP-2026-" + Math.floor(100 + Math.random() * 900);
        const newTicket = {
          id: ticketId,
          date: "11 Dec 2026",
          orderId: orderSelect ? orderSelect.value : "GENERAL",
          category: categorySelect ? categorySelect.value : "Other",
          priority: prioritySelect ? prioritySelect.value : "Normal",
          subject: subjectInput.value.trim(),
          description: descInput.value.trim(),
          resolution: resolutionSelect ? resolutionSelect.value : "Full Refund",
          status: "Open",
          notes: ["Amazon Support Bot: Complaint received. Assigned to specialist — expected response within 2 hours."]
        };

        const tickets = loadState(STORAGE_KEYS.COMPLAINTS, []);
        tickets.unshift(newTicket);
        saveState(STORAGE_KEYS.COMPLAINTS, tickets);

        form.reset();
        if (filePreview) filePreview.innerHTML = "";
        ticketFilter = "All";
        statusFilterBtns.forEach((b) => b.classList.toggle("active", b.dataset.ticketFilter === "All"));
        renderTickets();
        showToast(`Complaint submitted! Ticket ID: ${ticketId}`);
      });
    }

    statusFilterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        statusFilterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        ticketFilter = btn.dataset.ticketFilter;
        renderTickets();
      });
    });

    // FAQ Accordion & Live Help Filter
    faqItems.forEach((item) => {
      const qBtn = item.querySelector(".amz-faq-q");
      if (qBtn) {
        qBtn.addEventListener("click", () => item.classList.toggle("open"));
      }
    });

    if (helpSearchInput) {
      helpSearchInput.addEventListener("input", () => {
        const q = helpSearchInput.value.trim().toLowerCase();
        faqItems.forEach((item) => {
          const text = item.textContent.toLowerCase();
          item.style.display = !q || text.includes(q) ? "" : "none";
          if (q && text.includes(q)) item.classList.add("open");
        });
      });
    }

    renderTickets();
  }

  /* -------------------- Bootstrapper -------------------- */

  document.addEventListener("DOMContentLoaded", () => {
    initStore();
    hydrateGlobalShell();

    const page = document.body.dataset.page;
    if (page === "home") initHomePage();
    else if (page === "deals") initDealsPage();
    else if (page === "signin") initSignInPage();
    else if (page === "cart") initCartPage();
    else if (page === "orders") initOrdersPage();
    else if (page === "complaint") initComplaintPage();
  });
})();

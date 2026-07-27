/**
 * Local Business Digital Presence & Reputation Manager
 * 7-Star Michelin Luxury Hotel & Restaurant State Engine
 * Includes Excel (.CSV) and Notepad (.TXT) Export System
 */

// BroadcastChannel for Real-Time Instant Cross-Tab Sync
const syncChannel = typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel('lisha_biz_sync') : null;

// User Profiles Presets
const userPresets = {
  lisha: {
    name: "Lisha Naik",
    role: "Proprietor & Executive Director",
    email: "lisha@cafebistro.com",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80"
  },
  vikram: {
    name: "Vikram Mehta",
    role: "General Manager",
    email: "vikram@cafebistro.com",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80"
  },
  priya: {
    name: "Priya Patel",
    role: "Executive Sommelier & Master Barista",
    email: "priya@cafebistro.com",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80"
  }
};

// Initial Default State Snapshot
const defaultState = {
  activeTab: 'dashboard',
  theme: 'dark',
  accent: 'amber',
  borderRadius: 'rounded',
  ownerPhone: "+91 9880473075",
  user: userPresets.lisha,
  cart: [],
  orders: [
    {
      id: "ORD-9421",
      customerName: "Ananya Roy",
      type: "Dine-in (VIP Table 4)",
      items: [
        { name: "Wagyu & Black Truffle Sourdough Toast", qty: 1, price: 28.50 },
        { name: "24K Gold Leaf Artisanal Cappuccino", qty: 2, price: 12.50 }
      ],
      subtotal: 53.50,
      tax: 2.68,
      total: 56.18,
      status: "Preparing",
      time: "10 mins ago"
    },
    {
      id: "ORD-9420",
      customerName: "Lord Michael Chang",
      type: "Private Lounge Pick-up",
      items: [
        { name: "Smoked Salmon & Caviar Reserve Bagel", qty: 1, price: 34.00 },
        { name: "Royal Valrhona Dark Chocolate Soufflé", qty: 1, price: 18.00 }
      ],
      subtotal: 52.00,
      tax: 2.60,
      total: 54.60,
      status: "Ready for Pickup",
      time: "25 mins ago"
    }
  ],
  menuItems: [
    {
      id: 101,
      category: "Coffee & Drinks",
      name: "24K Gold Leaf Artisanal Cappuccino",
      price: 12.50,
      description: "Double shot Ethiopian Yirgacheffe espresso topped with steamed organic milk & 24K edible gold leaf.",
      dietary: "Vegetarian",
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 102,
      category: "Coffee & Drinks",
      name: "Draft Nitro Cold Brew Reserve",
      price: 9.50,
      description: "18-hour cold steeped single-origin beans, nitrogen infused for a velvet draught cascading cream finish.",
      dietary: "Vegan",
      img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 103,
      category: "Coffee & Drinks",
      name: "Madagascar Vanilla Bean Velvet Latte",
      price: 8.50,
      description: "Hand-extracted espresso blended with house-made Madagascar vanilla bean foam and cinnamon mist.",
      dietary: "Vegetarian",
      img: "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 201,
      category: "Bakery & Pastries",
      name: "Grand Truffle & Butter Croissant",
      price: 8.00,
      description: "French Echire butter layered croissant baked fresh, infused with subtle white truffle honey glaze.",
      dietary: "Vegetarian",
      img: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 202,
      category: "Bakery & Pastries",
      name: "Valrhona Chocolate & Almond Danish",
      price: 9.00,
      description: "Crisp layered pastry filled with 70% dark Valrhona Belgian chocolate and toasted sliced almonds.",
      dietary: "Vegetarian",
      img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 301,
      category: "Organic Brunch",
      name: "Wagyu & Black Truffle Sourdough Toast",
      price: 28.50,
      description: "A5 Wagyu beef shavings, poached organic farm egg, and black truffle drizzle on toasted sourdough.",
      dietary: "Chef Specialty",
      img: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 302,
      category: "Organic Brunch",
      name: "Smoked Salmon & Caviar Reserve Bagel",
      price: 34.00,
      description: "Wild-caught Alaskan salmon, Ossetra caviar, pickled shallots, and fresh dill cream cheese on artisan bagel.",
      dietary: "Pescatarian",
      img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80"
    },
    {
      id: 401,
      category: "Desserts & Shakes",
      name: "Royal Valrhona Dark Chocolate Soufflé",
      price: 18.00,
      description: "Warm molten dark chocolate soufflé served with Tahitian vanilla bean gelato and organic berries.",
      dietary: "Vegetarian",
      img: "https://images.unsplash.com/photo-1562376552-0d160a2f238d?w=600&auto=format&fit=crop&q=80"
    }
  ],
  business: {
    name: "Lisha's 7-Star Gourmet Bistro & Lounge",
    category: "7-Star Fine Dining & Artisanal Cafe",
    tagline: "⭐ 7-Star Michelin Luxury Dining & Artisanal Coffee ⭐",
    description: "Experience world-class culinary artistry, rare single-origin coffees, and fine dining crafted by master chefs.",
    foundedYear: 2021,
    phone: "+91 9880473075",
    email: "concierge@lishascafe.com",
    website: "https://lishascafe.com",
    address: "Royal Hotel Towers, 742 Evergreen Plaza",
    city: "San Francisco, CA 94107",
    logoUrl: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&auto=format&fit=crop&q=80",
    coverUrl: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=1200&auto=format&fit=crop&q=80",
    completenessScore: 92,
    operatingHours: [
      { day: "Monday", open: "08:00", close: "23:00", active: true },
      { day: "Tuesday", open: "08:00", close: "23:00", active: true },
      { day: "Wednesday", open: "08:00", close: "23:00", active: true },
      { day: "Thursday", open: "08:00", close: "23:00", active: true },
      { day: "Friday", open: "08:00", close: "01:00", active: true },
      { day: "Saturday", open: "08:00", close: "01:00", active: true },
      { day: "Sunday", open: "08:00", close: "22:00", active: true }
    ]
  },
  competitors: [
    { name: "Lisha's 7-Star Bistro (You)", rating: 4.9, reviewsCount: 185, responseRate: "98%", status: "7-Star Leader" },
    { name: "The Ritz Carlton Dining", rating: 4.6, reviewsCount: 140, responseRate: "85%", status: "Competitor" },
    { name: "Four Seasons Lounge", rating: 4.5, reviewsCount: 160, responseRate: "80%", status: "Competitor" }
  ],
  campaigns: [
    { id: 1, title: "7-Star Michelin Tasting Menu Night", platform: "Instagram & VIP Concierge", date: "Jul 30, 2026", status: "Scheduled", content: "Experience our 7-course truffle & caviar tasting menu with sommelier wine pairing. Reserve via Concierge. 🍷✨" }
  ],
  socials: [
    { platform: "Google Business", handle: "@lishas-7star-bistro", status: "Connected", icon: "fab fa-google", color: "#4285F4", rating: "4.9 ★ (185 reviews)" },
    { platform: "Instagram", handle: "@lishas_7star_dining", status: "Connected", icon: "fab fa-instagram", color: "#E4405F", followers: "12.8k followers" },
    { platform: "WhatsApp Concierge", handle: "+919880473075", status: "Connected", icon: "fab fa-whatsapp", color: "#25D366", chats: "VIP Active" }
  ],
  reviews: [
    {
      id: 1,
      reviewer: "Duchess Sophia Martinez",
      avatar: "SM",
      platform: "Google VIP",
      rating: 5,
      date: "2 hours ago",
      text: "The 24K Gold Cappuccino and Wagyu Truffle Toast are divine! Truly a 7-star hotel dining experience.",
      replied: true,
      replyText: "Your Grace, we are honored by your review. Looking forward to welcoming you back to Lisha's 7-Star Bistro!",
      sentiment: "Positive"
    },
    {
      id: 2,
      reviewer: "Sir David Chen",
      avatar: "DC",
      platform: "Yelp Luxe",
      rating: 5,
      date: "1 day ago",
      text: "Flawless concierge service, breathtaking ambiance, and world-class soufflé.",
      replied: false,
      replyText: "",
      sentiment: "Positive"
    }
  ],
  gallery: [
    { id: 1, category: "Interior", caption: "7-Star Grand Dining Lounge", url: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&auto=format&fit=crop&q=80" },
    { id: 2, category: "Products", caption: "24K Gold Leaf Cappuccino", url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=600&auto=format&fit=crop&q=80" },
    { id: 3, category: "Products", caption: "Smoked Salmon & Caviar Platter", url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&auto=format&fit=crop&q=80" },
    { id: 4, category: "Exterior", caption: "Hotel Entrance & Patio Lounge", url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&auto=format&fit=crop&q=80" }
  ],
  tasks: [
    { id: 1, title: "Prepare VIP Table reservation for Lord Michael", priority: "High", category: "VIP Service", status: "In Progress", dueDate: "Today" }
  ],
  notifications: [
    { id: 1, type: "review", title: "New 5-Star VIP Review!", detail: "Duchess Sophia left a 5-star review", time: "2h ago", unread: true }
  ]
};

// Load State from LocalStorage or Fallback
function loadState() {
  const saved = localStorage.getItem('lisha_biz_app_state');
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      if (parsed.user && parsed.user.name && parsed.user.name.includes("Sharma")) {
        parsed.user.name = "Lisha Naik";
      }
      if (!parsed.menuItems) parsed.menuItems = defaultState.menuItems;
      if (!parsed.orders) parsed.orders = defaultState.orders;
      if (!parsed.cart) parsed.cart = [];
      return parsed;
    } catch (e) {
      return defaultState;
    }
  }
  return defaultState;
}

const state = loadState();

function saveState() {
  localStorage.setItem('lisha_biz_app_state', JSON.stringify(state));
  updateOrderBadge();
  if (syncChannel) {
    syncChannel.postMessage({ type: 'STATE_UPDATED', timestamp: Date.now() });
  }
}

// Real-Time Cross-Window Synchronization Listeners
if (syncChannel) {
  syncChannel.onmessage = (event) => {
    if (event.data && event.data.type === 'STATE_UPDATED') {
      handleRealtimeDataSync();
    }
  };
}

window.addEventListener('storage', (e) => {
  if (e.key === 'lisha_biz_app_state') {
    handleRealtimeDataSync();
  }
});

function handleRealtimeDataSync() {
  const freshState = loadState();
  Object.assign(state, freshState);
  updateOrderBadge();
  renderApp();
  if (typeof renderStandalonePage === 'function') {
    renderStandalonePage();
  }
  showToast('⚡ Real-time Sync: Data updated live across windows!', 'info');
}

function updateOrderBadge() {
  const badge = document.getElementById('sidebar-order-badge');
  if (badge) {
    const activeOrders = state.orders.filter(o => o.status !== 'Completed').length;
    badge.innerText = activeOrders;
  }
}

/* ==========================================================================
   EXCEL (.CSV) & NOTEPAD (.TXT) EXPORT SYSTEM
   ========================================================================== */
function downloadFile(content, fileName, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function exportOrdersToExcel() {
  let csv = "Order ID,Customer Name,Order Type,Items Summary,Subtotal ($),Tax ($),Total ($),Status,Time\n";
  state.orders.forEach(o => {
    const itemNames = o.items.map(i => `${i.qty}x ${i.name}`).join('; ');
    csv += `"${o.id}","${o.customerName}","${o.type}","${itemNames}",${o.subtotal.toFixed(2)},${o.tax.toFixed(2)},${o.total.toFixed(2)},"${o.status}","${o.time}"\n`;
  });
  downloadFile(csv, "lisha_cafe_orders_excel.csv", "text/csv;charset=utf-8;");
  showToast("📊 Orders exported to Excel (.CSV) spreadsheet file!", "success");
}

function exportReviewsToExcel() {
  let csv = "Review ID,Reviewer Name,Platform,Rating (Stars),Date,Review Text,Replied,Reply Text,Sentiment\n";
  state.reviews.forEach(r => {
    const cleanText = (r.text || '').replace(/"/g, '""');
    const cleanReply = (r.replyText || '').replace(/"/g, '""');
    csv += `${r.id},"${r.reviewer}","${r.platform}",${r.rating},"${r.date}","${cleanText}",${r.replied},"${cleanReply}","${r.sentiment}"\n`;
  });
  downloadFile(csv, "lisha_cafe_reviews_excel.csv", "text/csv;charset=utf-8;");
  showToast("📊 Reviews exported to Excel (.CSV) spreadsheet file!", "success");
}

function exportToNotepadTXT() {
  let txt = `=====================================================\n`;
  txt += `  LISHA'S 7-STAR GOURMET BISTRO & LOUNGE - REPORT   \n`;
  txt += `  Generated: ${new Date().toLocaleString()}\n`;
  txt += `=====================================================\n\n`;
  
  txt += `--- BUSINESS PROFILE ---\n`;
  txt += `Name: ${state.business.name}\n`;
  txt += `Tagline: ${state.business.tagline}\n`;
  txt += `Address: ${state.business.address}\n`;
  txt += `Phone: ${state.ownerPhone}\n`;
  txt += `Email: ${state.business.email}\n\n`;

  txt += `--- REVENUE & KITCHEN ORDERS (${state.orders.length} total) ---\n`;
  state.orders.forEach(o => {
    txt += `Order #${o.id} | ${o.customerName} | ${o.type} | Total: $${o.total.toFixed(2)} | Status: ${o.status}\n`;
    o.items.forEach(i => txt += `   - ${i.qty}x ${i.name} ($${i.price.toFixed(2)})\n`);
  });
  txt += `\n`;

  txt += `--- CUSTOMER REVIEWS (${state.reviews.length} total) ---\n`;
  state.reviews.forEach(r => {
    txt += `[${'★'.repeat(r.rating)}] ${r.reviewer} (${r.platform}): "${r.text}"\n`;
    if (r.replied) txt += `   Owner Response: ${r.replyText}\n`;
  });
  txt += `\n`;

  txt += `--- OPERATIONAL TASKS ---\n`;
  state.tasks.forEach(t => {
    txt += `[${t.status}] ${t.title} (Priority: ${t.priority}, Due: ${t.dueDate})\n`;
  });

  downloadFile(txt, "lisha_cafe_report_notepad.txt", "text/plain;charset=utf-8;");
  showToast("📝 Business report saved to Notepad (.TXT) file!", "success");
}

function resetStateToDefault() {
  localStorage.removeItem('lisha_biz_app_state');
  Object.assign(state, JSON.parse(JSON.stringify(defaultState)));
  saveState();
  applyTheme(state.theme);
  setAccentTheme(state.accent);
  updateUserUI();
  showToast('7-Star Hotel state reset to default demo data!', 'success');
  renderApp();
}

// User Switcher Controller
function toggleUserSwitcherMenu() {
  const menu = document.getElementById('user-switcher-dropdown');
  if (menu) menu.classList.toggle('open');
}

function switchUserRole(roleKey) {
  if (userPresets[roleKey]) {
    state.user = userPresets[roleKey];
    saveState();
    updateUserUI();
    const menu = document.getElementById('user-switcher-dropdown');
    if (menu) menu.classList.remove('open');
    showToast(`Logged in as ${state.user.name} (${state.user.role})`, 'success');
    renderApp();
  }
}

function updateUserUI() {
  const nameEl = document.getElementById('current-user-name');
  const roleEl = document.getElementById('current-user-role');
  const avatarEl = document.getElementById('current-user-avatar');

  if (nameEl) nameEl.innerText = state.user.name;
  if (roleEl) roleEl.innerText = state.user.role;
  if (avatarEl) avatarEl.src = state.user.avatar;
}

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  applyTheme(state.theme);
  setAccentTheme(state.accent);
  setBorderRadius(state.borderRadius || 'rounded');
  updateUserUI();
  updateOrderBadge();
  setupEventListeners();
  renderApp();
});

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.setAttribute('data-theme', theme);
  saveState();
  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) {
    themeBtn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
  }
  const custThemeBtn = document.getElementById('cust-theme-toggle');
  if (custThemeBtn) {
    custThemeBtn.innerHTML = theme === 'dark' ? '<i class="fas fa-sun"></i> Royal Ivory Mode' : '<i class="fas fa-moon"></i> Night Obsidian Mode';
  }
}

function setAccentTheme(accent) {
  state.accent = accent;
  document.documentElement.setAttribute('data-accent', accent);
  saveState();
  showToast(`7-Star Accent set to ${accent.toUpperCase()}`, 'success');
}

function setBorderRadius(style) {
  state.borderRadius = style;
  if (style === 'crisp') {
    document.documentElement.style.setProperty('--radius-md', '4px');
    document.documentElement.style.setProperty('--radius-lg', '6px');
  } else if (style === 'soft') {
    document.documentElement.style.setProperty('--radius-md', '20px');
    document.documentElement.style.setProperty('--radius-lg', '28px');
  } else {
    document.documentElement.style.setProperty('--radius-md', '14px');
    document.documentElement.style.setProperty('--radius-lg', '22px');
  }
  saveState();
}

function toggleTheme() {
  const newTheme = state.theme === 'dark' ? 'light' : 'dark';
  applyTheme(newTheme);
  showToast(`Switched to ${newTheme === 'dark' ? 'Night Obsidian' : 'Royal Ivory'} mode`, 'success');
}

function toggleWhatsAppChat() {
  const box = document.getElementById('whatsapp-box');
  if (box) box.classList.toggle('open');
}

function setupEventListeners() {
  document.querySelectorAll('.nav-item').forEach(item => {
    item.addEventListener('click', (e) => {
      const tab = e.currentTarget.getAttribute('data-tab');
      if (tab) switchTab(tab);
    });
  });

  const themeBtn = document.getElementById('theme-toggle-btn');
  if (themeBtn) themeBtn.addEventListener('click', toggleTheme);

  const mobileToggle = document.getElementById('mobile-toggle');
  const sidebar = document.querySelector('.sidebar');
  if (mobileToggle && sidebar) {
    mobileToggle.addEventListener('click', () => sidebar.classList.toggle('open'));
  }
}

function switchTab(tabId) {
  state.activeTab = tabId;
  saveState();
  document.querySelectorAll('.nav-item').forEach(item => {
    if (item.getAttribute('data-tab') === tabId) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });

  const sidebar = document.querySelector('.sidebar');
  if (sidebar && sidebar.classList.contains('open')) sidebar.classList.remove('open');

  renderApp();
}

function renderApp() {
  const container = document.getElementById('view-container');
  if (!container) return;

  switch (state.activeTab) {
    case 'dashboard':
      container.innerHTML = renderDashboardView();
      setupDashboardInteractions();
      break;
    case 'profile':
      container.innerHTML = renderProfileView();
      setupProfileInteractions();
      break;
    case 'customermenu':
      container.innerHTML = renderCustomerMenuView();
      break;
    case 'kitchenorders':
      container.innerHTML = renderKitchenOrdersView();
      break;
    case 'customerportal':
      container.innerHTML = renderCustomerPortalView();
      break;
    case 'socials':
      container.innerHTML = renderSocialsView();
      setupSocialsInteractions();
      break;
    case 'reviews':
      container.innerHTML = renderReviewsView();
      setupReviewsInteractions();
      break;
    case 'kiosk':
      container.innerHTML = renderKioskView();
      break;
    case 'competitors':
      container.innerHTML = renderCompetitorsView();
      break;
    case 'campaigns':
      container.innerHTML = renderCampaignsView();
      break;
    case 'gallery':
      container.innerHTML = renderGalleryView();
      setupGalleryInteractions();
      break;
    case 'qr':
      container.innerHTML = renderQRView();
      setupQRInteractions();
      break;
    case 'analytics':
      container.innerHTML = renderAnalyticsView();
      setupAnalyticsCharts();
      break;
    case 'tasks':
      container.innerHTML = renderTasksView();
      setupTasksInteractions();
      break;
    case 'notifications':
      container.innerHTML = renderNotificationsView();
      setupNotificationsInteractions();
      break;
    case 'datamanager':
      container.innerHTML = renderDataManagerView();
      break;
    case 'settings':
      container.innerHTML = renderSettingsView();
      break;
    case 'auth':
      container.innerHTML = renderAuthView();
      setupAuthInteractions();
      break;
    default:
      container.innerHTML = renderDashboardView();
  }
}

/* ==========================================================================
   MODULE: 7-STAR DIGITAL MENU & DIRECT ORDERING SYSTEM
   ========================================================================== */
let activeMenuCategory = 'All';

function renderCustomerMenuView() {
  const categories = ['All', 'Coffee & Drinks', 'Bakery & Pastries', 'Organic Brunch', 'Desserts & Shakes'];
  const filteredItems = activeMenuCategory === 'All' 
    ? state.menuItems 
    : state.menuItems.filter(i => i.category === activeMenuCategory);

  const cartTotalItems = state.cart.reduce((acc, c) => acc + c.qty, 0);
  const cartSubtotal = state.cart.reduce((acc, c) => acc + (c.price * c.qty), 0);
  const cartTax = cartSubtotal * 0.05;
  const cartGrandTotal = cartSubtotal + cartTax;

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">7-Star Fine Dining Menu & Live Orders 🥂</h1>
        <p class="page-subtitle">Handcrafted by Michelin Star Chefs & Master Baristas.</p>
      </div>
      <button class="btn-primary" onclick="openModal('cart-drawer-modal')">
        <i class="fas fa-shopping-bag"></i> Order Selection (${cartTotalItems} items - $${cartGrandTotal.toFixed(2)})
      </button>
    </div>

    <div class="card" style="margin-bottom: 1.5rem;">
      <div style="display: flex; gap: 0.6rem; flex-wrap: wrap;">
        ${categories.map(cat => `
          <button class="${activeMenuCategory === cat ? 'btn-primary' : 'btn-secondary'} btn-sm" onclick="filterMenuCategory('${cat}')">
            ${cat}
          </button>
        `).join('')}
      </div>
    </div>

    <div class="menu-grid">
      ${filteredItems.map(item => `
        <div class="menu-card">
          <img src="${item.img}" class="menu-card-img" alt="${item.name}">
          <div class="menu-card-body">
            <div>
              <span class="menu-tag">${item.dietary}</span>
              <h3 style="font-weight: 800; font-size: 1rem; margin-bottom: 0.3rem; color: var(--text-primary);">${item.name}</h3>
              <p style="font-size: 0.8rem; color: var(--text-muted); margin-bottom: 0.85rem; line-clamp: 2;">${item.description}</p>
            </div>
            <div style="display: flex; align-items: center; justify-content: space-between; margin-top: 0.5rem;">
              <span style="font-weight: 800; font-size: 1.2rem; color: var(--primary); font-family:'Cinzel', serif;">$${item.price.toFixed(2)}</span>
              <button class="btn-primary btn-sm" onclick="addToCart(${item.id})">
                <i class="fas fa-plus"></i> Add to Order
              </button>
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="modal-overlay" id="cart-drawer-modal">
      <div class="modal-box" style="max-width: 560px;">
        <div class="modal-header">
          <h3 style="font-weight: 800;"><i class="fas fa-shopping-basket" style="color:var(--primary);"></i> VIP Order Selection</h3>
          <button style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem;" onclick="closeModal('cart-drawer-modal')">&times;</button>
        </div>
        <div class="modal-body">
          ${state.cart.length === 0 ? `
            <div style="text-align: center; padding: 2rem; color: var(--text-muted);">
              <i class="fas fa-shopping-bag" style="font-size: 3rem; margin-bottom: 1rem; opacity: 0.4;"></i>
              <p>Your order selection is empty.</p>
            </div>
          ` : `
            <div style="display: flex; flex-direction: column; gap: 0.85rem; margin-bottom: 1.5rem;">
              ${state.cart.map(c => `
                <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.75rem; background: var(--bg-tertiary); border-radius: var(--radius-md);">
                  <div>
                    <div style="font-weight: 700; font-size: 0.9rem;">${c.name}</div>
                    <div style="font-size: 0.78rem; color: var(--text-muted);">$${c.price.toFixed(2)} each</div>
                  </div>
                  <div style="display: flex; align-items: center; gap: 0.6rem;">
                    <button class="btn-secondary btn-sm" style="padding: 0.2rem 0.5rem;" onclick="updateCartQty(${c.id}, -1)">-</button>
                    <span style="font-weight: 800; font-size: 0.9rem;">${c.qty}</span>
                    <button class="btn-secondary btn-sm" style="padding: 0.2rem 0.5rem;" onclick="updateCartQty(${c.id}, 1)">+</button>
                    <span style="font-weight: 800; font-size: 0.95rem; margin-left: 0.5rem; color:var(--primary);">$${(c.price * c.qty).toFixed(2)}</span>
                  </div>
                </div>
              `).join('')}
            </div>

            <div class="card" style="margin-bottom: 1rem;">
              <div class="form-group">
                <label class="form-label">Guest / VIP Name</label>
                <input type="text" class="form-control" id="order-cust-name" value="${state.user.name}">
              </div>
              <div class="form-group">
                <label class="form-label">Order Type / Table</label>
                <select class="form-control" id="order-type-select">
                  <option value="Dine-in (VIP Table 4)">Dine-in (VIP Table 4)</option>
                  <option value="Private Lounge Pickup">Private Lounge Pickup</option>
                  <option value="Suite Delivery">Suite Delivery</option>
                </select>
              </div>
            </div>

            <div style="border-top: 1px dashed var(--border-color); padding-top: 1rem;">
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.3rem;">
                <span>Subtotal</span>
                <span>$${cartSubtotal.toFixed(2)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.6rem;">
                <span>Tax (5%)</span>
                <span>$${cartTax.toFixed(2)}</span>
              </div>
              <div style="display: flex; justify-content: space-between; font-size: 1.2rem; font-weight: 800; color: var(--primary); font-family:'Cinzel', serif;">
                <span>Grand Total</span>
                <span>$${cartGrandTotal.toFixed(2)}</span>
              </div>
            </div>
          `}
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" onclick="closeModal('cart-drawer-modal')">Continue Browsing</button>
          ${state.cart.length > 0 ? `
            <button class="btn-primary" onclick="placeCustomerOrder()"><i class="fas fa-check-circle"></i> Place Order Live</button>
          ` : ''}
        </div>
      </div>
    </div>
  `;
}

function filterMenuCategory(cat) {
  activeMenuCategory = cat;
  renderApp();
}

function addToCart(itemId) {
  const item = state.menuItems.find(i => i.id === itemId);
  if (!item) return;

  const existing = state.cart.find(c => c.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ id: item.id, name: item.name, price: item.price, qty: 1 });
  }

  saveState();
  showToast(`Added ${item.name} to order!`, 'success');
  renderApp();
}

function updateCartQty(itemId, delta) {
  const item = state.cart.find(c => c.id === itemId);
  if (item) {
    item.qty += delta;
    if (item.qty <= 0) {
      state.cart = state.cart.filter(c => c.id !== itemId);
    }
  }
  saveState();
  renderApp();
}

function placeCustomerOrder() {
  const name = document.getElementById('order-cust-name').value || 'VIP Guest';
  const type = document.getElementById('order-type-select').value || 'Dine-in';

  const subtotal = state.cart.reduce((acc, c) => acc + (c.price * c.qty), 0);
  const tax = subtotal * 0.05;
  const total = subtotal + tax;

  const orderId = `ORD-${Math.floor(1000 + Math.random() * 9000)}`;

  const newOrder = {
    id: orderId,
    customerName: name,
    type: type,
    items: [...state.cart],
    subtotal: subtotal,
    tax: tax,
    total: total,
    status: 'Received',
    time: 'Just now'
  };

  state.orders.unshift(newOrder);
  state.cart = [];
  saveState();
  closeModal('cart-drawer-modal');

  showToast(`🎉 VIP Order ${orderId} transmitted to Kitchen Display!`, 'success');
  switchTab('kitchenorders');
}

/* ==========================================================================
   MODULE: KITCHEN DISPLAY SYSTEM (KDS) & ORDER MANAGEMENT
   ========================================================================== */
function renderKitchenOrdersView() {
  const totalSales = state.orders.reduce((acc, o) => acc + o.total, 0);

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Kitchen Display System (KDS) 👨‍🍳</h1>
        <p class="page-subtitle">Live order queue from customer portal and digital dining menu.</p>
      </div>
      <div class="quick-actions-bar">
        <button class="btn-primary" onclick="exportOrdersToExcel()"><i class="fas fa-file-excel"></i> Export Orders to Excel (.CSV)</button>
        <button class="btn-secondary" onclick="exportToNotepadTXT()"><i class="fas fa-file-alt"></i> Export Summary (.TXT)</button>
        <button class="btn-secondary btn-sm">Total Revenue: $${totalSales.toFixed(2)}</button>
      </div>
    </div>

    <div class="grid-equal-2">
      ${state.orders.map(o => `
        <div class="card" style="border-left: 4px solid ${o.status === 'Completed' ? 'var(--success)' : o.status === 'Ready for Pickup' ? 'var(--secondary)' : 'var(--primary)'};">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
            <div>
              <h3 style="font-weight: 800; font-size: 1.1rem; color: var(--primary); font-family:'Cinzel', serif;">${o.id}</h3>
              <span style="font-size: 0.8rem; color: var(--text-muted);">${o.customerName} • <strong>${o.type}</strong></span>
            </div>
            <span class="nav-badge ${o.status === 'Completed' ? 'success' : o.status === 'Ready for Pickup' ? 'secondary' : 'warning'}">${o.status}</span>
          </div>

          <div style="background: var(--bg-tertiary); padding: 0.75rem; border-radius: var(--radius-md); margin-bottom: 1rem;">
            ${o.items.map(i => `
              <div style="display: flex; justify-content: space-between; font-size: 0.88rem; font-weight: 600; padding: 0.2rem 0;">
                <span>${i.qty}x ${i.name}</span>
                <span>$${(i.price * i.qty).toFixed(2)}</span>
              </div>
            `).join('')}
            <div style="border-top: 1px dashed var(--border-color); margin-top: 0.5rem; padding-top: 0.35rem; display: flex; justify-content: space-between; font-weight: 800; font-size: 0.95rem; color:var(--primary);">
              <span>Total Bill</span>
              <span>$${o.total.toFixed(2)}</span>
            </div>
          </div>

          <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
            <button class="btn-secondary btn-sm" onclick="updateOrderStatus('${o.id}', 'Preparing')">Preparing</button>
            <button class="btn-secondary btn-sm" onclick="updateOrderStatus('${o.id}', 'Ready for Pickup')">Ready</button>
            <button class="btn-primary btn-sm" onclick="updateOrderStatus('${o.id}', 'Completed')">Complete Order</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function updateOrderStatus(orderId, newStatus) {
  const order = state.orders.find(o => o.id === orderId);
  if (order) {
    order.status = newStatus;
    saveState();
    showToast(`Order ${orderId} updated to ${newStatus}`, 'info');
    renderApp();
  }
}

/* ==========================================================================
   MODULE 1: DASHBOARD VIEW
   ========================================================================== */
function renderDashboardView() {
  const avgRating = (state.reviews.reduce((acc, r) => acc + r.rating, 0) / (state.reviews.length || 1)).toFixed(1);
  const pendingTasks = state.tasks.filter(t => t.status !== 'Completed').length;
  const negativeReviews = state.reviews.filter(r => r.rating <= 2 && !r.replied);

  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Welcome back, ${state.user.name}! 👋</h1>
        <p class="page-subtitle">Logged in as <strong>${state.user.role}</strong> for ${state.business.name}.</p>
      </div>
      <div class="quick-actions-bar">
        <button class="btn-primary" onclick="exportOrdersToExcel()"><i class="fas fa-file-excel"></i> Export Excel (.CSV)</button>
        <button class="btn-secondary" onclick="exportToNotepadTXT()"><i class="fas fa-file-alt"></i> Export Notepad (.TXT)</button>
        <button class="btn-secondary" onclick="window.open('customer.html', '_blank')"><i class="fas fa-external-link-alt"></i> Customer Page ↗</button>
      </div>
    </div>

    ${negativeReviews.length > 0 ? `
      <div class="urgent-alert-banner">
        <div style="display: flex; align-items: center; gap: 1rem;">
          <i class="fas fa-exclamation-triangle" style="font-size: 1.8rem; color: var(--danger);"></i>
          <div>
            <h3 style="font-weight: 800; color: var(--danger);">⚠️ URGENT: ${negativeReviews.length} Low Rating Review Needs Response!</h3>
            <p style="font-size: 0.85rem; color: var(--text-primary); margin-top: 0.2rem;">
              "${negativeReviews[0].reviewer}" left a ${negativeReviews[0].rating}-star review on ${negativeReviews[0].platform}. SMS notification dispatched to <strong>${state.ownerPhone}</strong>.
            </p>
          </div>
        </div>
        <div style="display: flex; gap: 0.5rem;">
          <button class="btn-primary" style="background: var(--danger); border: none;" onclick="openAIReplyModal(${negativeReviews[0].id})">
            <i class="fas fa-reply"></i> Resolve & Reply
          </button>
          <button class="btn-secondary btn-sm" onclick="sendOwnerSMSAlert('${negativeReviews[0].reviewer}', '${state.ownerPhone}')">
            <i class="fas fa-sms"></i> Resend SMS Alert
          </button>
        </div>
      </div>
    ` : ''}

    <div class="completeness-widget">
      <div class="progress-circle-wrapper">
        <svg class="progress-ring" width="80" height="80">
          <circle class="progress-circle-bg" cx="40" cy="40" r="36"/>
          <circle class="progress-circle-fill" cx="40" cy="40" r="36"/>
        </svg>
        <div class="progress-text">${state.business.completenessScore}%</div>
      </div>
      <div style="flex: 1">
        <h3 style="font-weight: 800; margin-bottom: 0.2rem;">7-Star Michelin Standard: Excellent</h3>
        <p style="font-size: 0.85rem; color: var(--text-secondary);">Your profile completeness score is ${state.business.completenessScore}%. Update settings to reach 100%.</p>
      </div>
      <button class="btn-secondary btn-sm" onclick="switchTab('profile')">Complete Profile</button>
    </div>

    <div class="stats-grid">
      <div class="stat-card accent">
        <div>
          <div class="stat-label">Overall Rating</div>
          <div class="stat-value">${avgRating} <span style="color:#d4af37; font-size: 1.2rem;">★</span></div>
          <div class="stat-change up"><i class="fas fa-arrow-up"></i> Live Synced</div>
        </div>
        <div class="stat-icon-wrapper"><i class="fas fa-star"></i></div>
      </div>

      <div class="stat-card success">
        <div>
          <div class="stat-label">Total Reviews</div>
          <div class="stat-value">${state.reviews.length + 185}</div>
          <div class="stat-change up"><i class="fas fa-arrow-up"></i> Live Synced</div>
        </div>
        <div class="stat-icon-wrapper"><i class="fas fa-comments"></i></div>
      </div>

      <div class="stat-card secondary">
        <div>
          <div class="stat-label">Active Orders (KDS)</div>
          <div class="stat-value">${state.orders.length}</div>
          <div class="stat-change up"><i class="fas fa-concierge-bell"></i> Real-time Sync</div>
        </div>
        <div class="stat-icon-wrapper"><i class="fas fa-concierge-bell"></i></div>
      </div>

      <div class="stat-card warning">
        <div>
          <div class="stat-label">Pending Tasks</div>
          <div class="stat-value">${pendingTasks}</div>
          <div class="stat-change down"><i class="fas fa-clock"></i> Urgent</div>
        </div>
        <div class="stat-icon-wrapper"><i class="fas fa-tasks"></i></div>
      </div>
    </div>

    <div class="grid-2-cols">
      <div class="card">
        <div class="card-title">
          <span><i class="fas fa-stream" style="color: var(--primary); margin-right: 0.5rem;"></i> Live VIP Guest Reviews Stream</span>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn-secondary btn-sm" onclick="exportReviewsToExcel()"><i class="fas fa-file-excel"></i> Export Reviews</button>
            <button class="btn-secondary btn-sm" onclick="switchTab('reviews')">View All</button>
          </div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 1rem;">
          ${state.reviews.map(r => `
            <div style="display: flex; gap: 1rem; padding-bottom: 0.85rem; border-bottom: 1px solid var(--border-color);">
              <div class="reviewer-avatar">${r.avatar}</div>
              <div style="flex: 1;">
                <div style="display: flex; justify-content: space-between; align-items: center;">
                  <span style="font-weight: 700; font-size: 0.9rem;">${r.reviewer}</span>
                  <span style="font-size: 0.75rem; color: var(--text-muted);">${r.date}</span>
                </div>
                <div class="star-rating" style="margin: 0.2rem 0;">${'★'.repeat(r.rating)}</div>
                <p style="font-size: 0.85rem; color: var(--text-secondary); line-clamp: 2;">"${r.text}"</p>
              </div>
            </div>
          `).join('')}
        </div>
      </div>

      <div style="display: flex; flex-direction: column; gap: 1.5rem;">
        <div class="card">
          <div class="card-title">Connected Concierge Hubs</div>
          <div style="display: flex; flex-direction: column; gap: 0.75rem;">
            ${state.socials.slice(0, 3).map(s => `
              <div style="display: flex; align-items: center; justify-content: space-between; padding: 0.5rem; background: var(--bg-tertiary); border-radius: var(--radius-sm);">
                <div style="display: flex; align-items: center; gap: 0.65rem;">
                  <i class="${s.icon}" style="color: ${s.color}; font-size: 1.2rem;"></i>
                  <span style="font-size: 0.85rem; font-weight: 700;">${s.platform}</span>
                </div>
                <span class="nav-badge ${s.status === 'Connected' ? '' : 'warning'}">${s.status}</span>
              </div>
            `).join('')}
          </div>
        </div>

        <div class="card" style="background: var(--gold-gradient); color: #070709;">
          <h3 style="font-size: 1.1rem; font-weight: 900; margin-bottom: 0.4rem; font-family:'Cinzel', serif;">Save Data to System 💾</h3>
          <p style="font-size: 0.85rem; opacity: 0.9; margin-bottom: 1rem; font-weight:600;">Download all orders, reviews, and reports to your computer in Excel (.CSV) or Notepad (.TXT) formats!</p>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn-secondary btn-sm" style="background: #070709; color: var(--primary); border: none;" onclick="exportOrdersToExcel()"><i class="fas fa-file-excel"></i> Excel</button>
            <button class="btn-secondary btn-sm" style="background: #070709; color: white; border: none;" onclick="exportToNotepadTXT()"><i class="fas fa-file-alt"></i> Notepad</button>
          </div>
        </div>
      </div>
    </div>
  `;
}

function setupDashboardInteractions() {}

function sendOwnerSMSAlert(reviewerName, phone) {
  showToast(`📲 SMS Alert sent to ${phone}: "Low review alert from ${reviewerName}"`, 'success');
}

/* ==========================================================================
   MODULE: CUSTOMER-FACING WEB PORTAL (Reflects Live Data to Main Portal)
   ========================================================================== */
function renderCustomerPortalView() {
  const avgRating = (state.reviews.reduce((acc, r) => acc + r.rating, 0) / (state.reviews.length || 1)).toFixed(1);

  return `
    <div style="max-width: 760px; margin: 0 auto;">
      <div style="background: var(--gold-gradient); border-radius: 24px; padding: 2rem; color: #070709; margin-bottom: 1.5rem; text-align: center; box-shadow: var(--shadow-lg);">
        <div style="width: 80px; height: 80px; border-radius: 20px; border: 3px solid #070709; background: url('${state.business.logoUrl}') center/cover; margin: 0 auto 1rem auto; box-shadow: var(--shadow-md);"></div>
        <h1 style="font-size: 1.8rem; font-weight: 900; margin-bottom: 0.3rem; font-family:'Cinzel', serif;">${state.business.name}</h1>
        <p style="font-size: 0.95rem; font-weight: 700; opacity: 0.9; margin-bottom: 1rem;">${state.business.tagline}</p>
        
        <div style="display: inline-flex; align-items: center; gap: 0.5rem; background: rgba(7,7,9,0.15); padding: 0.4rem 1.25rem; border-radius: 99px; backdrop-filter: blur(8px);">
          <span style="font-weight: 900; font-size: 1.1rem; color: #070709;">${avgRating} ★★★★★</span>
          <span style="font-size: 0.85rem; font-weight:700;">(185 Verified Reviews)</span>
        </div>
      </div>

      <div class="grid-equal-2" style="margin-bottom: 1.5rem;">
        <!-- Left: Customer Review Form -->
        <div class="card">
          <div class="card-title">✍️ Submit Your Guest Review</div>
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.25rem;">Submitting here will reflect live on the business owner dashboard in real time!</p>
          
          <div class="form-group">
            <label class="form-label">Your Name</label>
            <input type="text" class="form-control" id="cp-reviewer-name" placeholder="e.g. Ananya Roy">
          </div>

          <div class="form-group">
            <label class="form-label">Your Star Rating</label>
            <select class="form-control" id="cp-reviewer-rating">
              <option value="5">5 Stars ★★★★★ (Loved it!)</option>
              <option value="4">4 Stars ★★★★☆ (Great experience)</option>
              <option value="3">3 Stars ★★★☆☆ (Average)</option>
              <option value="2">2 Stars ★★☆☆☆ (Needs Improvement)</option>
              <option value="1">1 Star ★☆☆☆☆ (Terrible)</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Platform Choice</label>
            <select class="form-control" id="cp-reviewer-platform">
              <option value="Google Maps">Google Maps</option>
              <option value="Yelp">Yelp</option>
              <option value="Direct Website">Direct Website</option>
            </select>
          </div>

          <div class="form-group">
            <label class="form-label">Your Review Message</label>
            <textarea class="form-control" id="cp-reviewer-text" placeholder="Tell us about your experience, food quality, or customer service..."></textarea>
          </div>

          <button class="btn-primary" style="width: 100%; justify-content: center;" onclick="submitCustomerPortalReview()">
            Publish Review Live
          </button>
        </div>

        <!-- Right: Business Info & Operating Hours -->
        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <div class="card">
            <div class="card-title">📍 Location & Contact</div>
            <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 0.5rem;"><i class="fas fa-map-marker-alt" style="color:var(--primary);"></i> ${state.business.address}</p>
            <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 0.5rem;"><i class="fas fa-phone" style="color:var(--primary);"></i> ${state.ownerPhone}</p>
            <p style="font-size: 0.88rem; color: var(--text-secondary);"><i class="fas fa-envelope" style="color:var(--primary);"></i> ${state.business.email}</p>
          </div>

          <div class="card">
            <div class="card-title">🕒 Operating Hours</div>
            <div style="display: flex; flex-direction: column; gap: 0.5rem; font-size: 0.85rem;">
              ${state.business.operatingHours.map(h => `
                <div style="display: flex; justify-content: space-between; padding: 0.35rem 0; border-bottom: 1px dashed var(--border-color);">
                  <span style="font-weight: 700;">${h.day}</span>
                  <span style="color: var(--text-muted);">${h.active ? h.open + ' - ' + h.close : 'Closed'}</span>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

function submitCustomerPortalReview() {
  const name = document.getElementById('cp-reviewer-name').value;
  const rating = parseInt(document.getElementById('cp-reviewer-rating').value);
  const platform = document.getElementById('cp-reviewer-platform').value;
  const text = document.getElementById('cp-reviewer-text').value;

  if (!name || !text) {
    showToast('Please enter your name and review text', 'warning');
    return;
  }

  const initials = name.split(' ').map(n => n[0]).join('').toUpperCase();
  const newRev = {
    id: Date.now(),
    reviewer: name,
    avatar: initials || 'CU',
    platform: platform,
    rating: rating,
    date: 'Just now (Customer Portal)',
    text: text,
    replied: false,
    replyText: '',
    sentiment: rating >= 4 ? 'Positive' : 'Negative'
  };

  state.reviews.unshift(newRev);
  saveState();

  if (rating <= 2) {
    sendOwnerSMSAlert(name, state.ownerPhone);
  }

  showToast('✨ Thank you! Your review is now published and synced live with the owner dashboard.', 'success');
  switchTab('dashboard');
}

/* ==========================================================================
   MODULE: DYNAMIC DATA INSPECTOR & LIVE EXPORT SYSTEM
   ========================================================================== */
function renderDataManagerView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Dynamic Data Inspector & System Saver 💾</h1>
        <p class="page-subtitle">Export all orders and reviews to Excel (.CSV) or Notepad (.TXT) files saved directly to your computer.</p>
      </div>
      <div style="display: flex; gap: 0.5rem; flex-wrap: wrap;">
        <button class="btn-primary" onclick="exportOrdersToExcel()"><i class="fas fa-file-excel"></i> Export Orders to Excel (.CSV)</button>
        <button class="btn-secondary" onclick="exportReviewsToExcel()"><i class="fas fa-table"></i> Export Reviews to Excel</button>
        <button class="btn-secondary" onclick="exportToNotepadTXT()"><i class="fas fa-file-alt"></i> Export Notepad Report (.TXT)</button>
        <button class="btn-secondary" onclick="exportDataJSON()"><i class="fas fa-download"></i> JSON Backup</button>
      </div>
    </div>

    <div class="card">
      <div class="card-title">
        <span>Raw Application JSON Database State</span>
        <button class="btn-primary btn-sm" onclick="saveRawJSONEditor()"><i class="fas fa-save"></i> Save & Re-render</button>
      </div>
      <div class="form-group">
        <textarea class="form-control" id="raw-json-editor" style="height: 350px; font-family: monospace; font-size: 0.85rem; line-height: 1.4; background: var(--bg-tertiary);">${JSON.stringify(state, null, 2)}</textarea>
      </div>
    </div>
  `;
}

function exportDataJSON() {
  const dataStr = JSON.stringify(state, null, 2);
  downloadFile(dataStr, "lisha_cafe_database_backup.json", "application/json");
  showToast('Database JSON backup saved to your system!', 'success');
}

function saveRawJSONEditor() {
  const textarea = document.getElementById('raw-json-editor');
  if (textarea) {
    try {
      const parsed = JSON.parse(textarea.value);
      Object.assign(state, parsed);
      saveState();
      applyTheme(state.theme);
      setAccentTheme(state.accent);
      updateUserUI();
      showToast('Dynamic database state updated and saved!', 'success');
      renderApp();
    } catch (e) {
      showToast('JSON Syntax Error! Please verify syntax.', 'danger');
    }
  }
}

/* ==========================================================================
   MODULE: PUBLIC CUSTOMER REVIEW KIOSK SIMULATOR
   ========================================================================== */
function renderKioskView() {
  return `
    <div style="max-width: 520px; margin: 1rem auto; text-align: center;">
      <div class="card" style="background: var(--bg-secondary); border-radius: 24px; padding: 2rem; box-shadow: var(--shadow-xl);">
        <div style="width: 70px; height: 70px; border-radius: 20px; background: url('${state.business.logoUrl}') center/cover; margin: 0 auto 1rem auto; box-shadow: var(--shadow-md);"></div>
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.2rem;">${state.business.name}</h2>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">How was your experience with us today?</p>

        <div style="display: flex; justify-content: center; gap: 0.75rem; font-size: 2.2rem; color: #d4af37; cursor: pointer; margin-bottom: 1.5rem;" id="kiosk-star-container">
          <span onclick="selectKioskRating(1)">★</span>
          <span onclick="selectKioskRating(2)">★</span>
          <span onclick="selectKioskRating(3)">★</span>
          <span onclick="selectKioskRating(4)">★</span>
          <span onclick="selectKioskRating(5)">★</span>
        </div>

        <div id="kiosk-feedback-section" style="display: none;">
          <div class="form-group" style="text-align: left;">
            <label class="form-label">Your Name</label>
            <input type="text" class="form-control" id="kiosk-name" placeholder="e.g. Alex Johnson">
          </div>
          <div class="form-group" style="text-align: left;">
            <label class="form-label">Tell us how we can improve</label>
            <textarea class="form-control" id="kiosk-comment" placeholder="Share your feedback directly with management..."></textarea>
          </div>
          <button class="btn-primary" style="width: 100%; justify-content: center;" onclick="submitKioskFeedback()">Submit Feedback</button>
        </div>
      </div>
    </div>
  `;
}

let selectedKioskStars = 5;

function selectKioskRating(rating) {
  selectedKioskStars = rating;
  const container = document.getElementById('kiosk-star-container');
  if (container) {
    const stars = container.querySelectorAll('span');
    stars.forEach((s, idx) => {
      s.style.opacity = idx < rating ? '1' : '0.3';
    });
  }

  const feedbackSection = document.getElementById('kiosk-feedback-section');
  if (feedbackSection) feedbackSection.style.display = 'block';

  if (rating >= 4) {
    showToast('High rating selected! Directing to public Google/Yelp reviews...', 'success');
  } else {
    showToast('Low rating selected! Capturing private feedback alert...', 'warning');
  }
}

function submitKioskFeedback() {
  const name = document.getElementById('kiosk-name').value || 'Anonymous Guest';
  const comment = document.getElementById('kiosk-comment').value || 'No detailed comment provided';

  const newRev = {
    id: Date.now(),
    reviewer: name,
    avatar: name.split(' ').map(n => n[0]).join('').toUpperCase(),
    platform: selectedKioskStars >= 4 ? 'Google (Kiosk)' : 'Direct Feedback (Kiosk)',
    rating: selectedKioskStars,
    date: 'Just now',
    text: comment,
    replied: false,
    replyText: '',
    sentiment: selectedKioskStars >= 4 ? 'Positive' : 'Negative'
  };

  state.reviews.unshift(newRev);
  saveState();

  if (selectedKioskStars <= 2) {
    sendOwnerSMSAlert(name, state.ownerPhone);
  }

  showToast('Thank you! Your feedback was recorded directly.', 'success');
  switchTab('dashboard');
}

/* ==========================================================================
   MODULE: UI CONFIG STUDIO & DYNAMIC SETTINGS
   ========================================================================== */
function renderSettingsView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">UI Config Studio & System Settings 🛠️</h1>
        <p class="page-subtitle">Customize application branding, phone alerts, border radiuses, and reset demo data.</p>
      </div>
      <button class="btn-danger" onclick="resetStateToDefault()"><i class="fas fa-undo"></i> Reset All Demo Data</button>
    </div>

    <div class="grid-equal-2">
      <div class="card">
        <div class="card-title">Aesthetics & UI Styling</div>
        
        <div class="form-group">
          <label class="form-label">Primary Color Accent</label>
          <div style="display: flex; gap: 0.75rem; margin-top: 0.5rem; flex-wrap: wrap;">
            <button class="btn-secondary btn-sm" onclick="setAccentTheme('amber')">7-Star Champagne Gold</button>
            <button class="btn-secondary btn-sm" onclick="setAccentTheme('emerald')">Emerald</button>
            <button class="btn-secondary btn-sm" onclick="setAccentTheme('violet')">Violet</button>
            <button class="btn-secondary btn-sm" onclick="setAccentTheme('rose')">Rose</button>
            <button class="btn-secondary btn-sm" onclick="setAccentTheme('cyan')">Cyan</button>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label">Theme Combination Mode</label>
          <div style="display: flex; gap: 0.75rem; margin-top: 0.5rem;">
            <button class="btn-secondary btn-sm" onclick="applyTheme('dark')">Night Obsidian (Dark)</button>
            <button class="btn-secondary btn-sm" onclick="applyTheme('light')">Royal Ivory (Light)</button>
          </div>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Notification & Owner Contact Controls</div>
        
        <div class="form-group">
          <label class="form-label">Owner Mobile Number (SMS Alert Recipient)</label>
          <input type="text" class="form-control" id="sys-owner-phone" value="${state.ownerPhone}">
        </div>

        <button class="btn-primary" onclick="saveSystemSettings()"><i class="fas fa-save"></i> Save Settings</button>
      </div>
    </div>
  `;
}

function saveSystemSettings() {
  state.ownerPhone = document.getElementById('sys-owner-phone').value;
  saveState();
  showToast('Settings & owner phone updated dynamically!', 'success');
  renderApp();
}

/* ==========================================================================
   MODULE: COMPETITOR BENCHMARK RADAR
   ========================================================================== */
function renderCompetitorsView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Local Competitor Benchmark Radar 🎯</h1>
        <p class="page-subtitle">Track rating performance, review volume, and customer response times against nearby luxury venues.</p>
      </div>
      <button class="btn-primary" onclick="showToast('Competitor data synced with Google Maps', 'info')"><i class="fas fa-sync"></i> Refresh Data</button>
    </div>

    <div class="card" style="margin-bottom: 1.5rem;">
      <div class="card-title">7-Star Fine Dining Leaderboard</div>
      <div style="display: flex; flex-direction: column; gap: 0.85rem;">
        ${state.competitors.map(c => `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); border-left: 4px solid ${c.status.includes('Leader') ? 'var(--primary)' : 'var(--border-color)'};">
            <div>
              <div style="font-weight: 800; font-size: 1rem; color: var(--text-primary);">${c.name}</div>
              <div style="font-size: 0.8rem; color: var(--text-muted);">${c.reviewsCount} Reviews • ${c.responseRate} Response Rate</div>
            </div>
            <div style="display: flex; align-items: center; gap: 1.5rem;">
              <div style="font-weight: 800; font-size: 1.2rem; color: #d4af37; font-family:'Cinzel', serif;">${c.rating} ★</div>
              <span class="nav-badge ${c.status.includes('Leader') ? '' : 'warning'}">${c.status}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

/* ==========================================================================
   MODULE: SOCIAL CAMPAIGN SCHEDULER
   ========================================================================== */
function renderCampaignsView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Social Marketing Campaigns 📢</h1>
        <p class="page-subtitle">Draft, schedule, and broadcast promotional deals.</p>
      </div>
      <button class="btn-primary" onclick="openModal('add-campaign-modal')"><i class="fas fa-plus"></i> Create Campaign</button>
    </div>

    <div class="grid-equal-2">
      ${state.campaigns.map(cp => `
        <div class="card">
          <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem;">
            <h3 style="font-weight: 800; font-size: 1.1rem; color: var(--text-primary);">${cp.title}</h3>
            <span class="nav-badge ${cp.status === 'Scheduled' ? '' : 'warning'}">${cp.status}</span>
          </div>
          <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1rem;">"${cp.content}"</p>
          <div style="font-size: 0.78rem; color: var(--text-muted);">Platform: ${cp.platform} • Date: ${cp.date}</div>
        </div>
      `).join('')}
    </div>

    <div class="modal-overlay" id="add-campaign-modal">
      <div class="modal-box">
        <div class="modal-header">
          <h3 style="font-weight: 800;">Draft New Promotional Post</h3>
          <button style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem;" onclick="closeModal('add-campaign-modal')">&times;</button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">Campaign Title</label>
            <input type="text" class="form-control" id="cp-title" placeholder="e.g. Summer Nitro Deal">
          </div>
          <div class="form-group">
            <label class="form-label">Target Platform</label>
            <select class="form-control" id="cp-platform">
              <option value="Instagram & Facebook">Instagram & Facebook</option>
              <option value="Google Business Posts">Google Business Posts</option>
            </select>
          </div>
          <div class="form-group">
            <label class="form-label">Post Content</label>
            <textarea class="form-control" id="cp-content" placeholder="Write promo message..."></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" onclick="closeModal('add-campaign-modal')">Cancel</button>
          <button class="btn-primary" onclick="submitNewCampaign()">Schedule Post</button>
        </div>
      </div>
    </div>
  `;
}

function submitNewCampaign() {
  const title = document.getElementById('cp-title').value;
  const platform = document.getElementById('cp-platform').value;
  const content = document.getElementById('cp-content').value;

  if (!title || !content) {
    showToast('Please fill in title and post content', 'warning');
    return;
  }

  state.campaigns.unshift({
    id: Date.now(),
    title,
    platform,
    content,
    status: 'Scheduled',
    date: 'Upcoming'
  });

  saveState();
  closeModal('add-campaign-modal');
  showToast('Campaign scheduled successfully!', 'success');
  renderApp();
}

/* ==========================================================================
   MODULE 2: BUSINESS PROFILE VIEW
   ========================================================================== */
function renderProfileView() {
  const b = state.business;
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Business Profile</h1>
        <p class="page-subtitle">Manage company details, contact information, hours, and branding.</p>
      </div>
      <button class="btn-primary" id="save-profile-btn"><i class="fas fa-save"></i> Save Changes</button>
    </div>

    <div class="card" style="margin-bottom: 1.5rem; padding: 0; overflow: hidden;">
      <div style="height: 180px; background: url('${b.coverUrl}') center/cover no-repeat; position: relative;">
        <button class="btn-secondary btn-sm" style="position: absolute; top: 1rem; right: 1rem; background: rgba(0,0,0,0.6); color: white; border: none;" onclick="showToast('Simulated cover image uploader active', 'info')">
          <i class="fas fa-camera"></i> Change Cover
        </button>
      </div>
      <div style="padding: 1.5rem; display: flex; align-items: flex-end; gap: 1.5rem; margin-top: -50px;">
        <div style="width: 100px; height: 100px; border-radius: var(--radius-lg); border: 3px solid var(--primary); background: url('${b.logoUrl}') center/cover; position: relative; box-shadow: var(--shadow-md);">
          <button style="position: absolute; bottom: -5px; right: -5px; width: 28px; height: 28px; border-radius: 50%; background: var(--primary); color: #070709; border: none; cursor: pointer; font-weight:800;" onclick="showToast('Simulated logo uploader active', 'info')">
            <i class="fas fa-pencil-alt" style="font-size: 0.75rem;"></i>
          </button>
        </div>
        <div>
          <h2 style="font-size: 1.4rem; font-weight: 800; color: var(--text-primary);">${b.name}</h2>
          <p style="color: var(--text-muted); font-size: 0.85rem;">${b.category} • ${b.city}</p>
        </div>
      </div>
    </div>

    <div class="grid-equal-2">
      <div class="card">
        <div class="card-title">Company Information</div>
        <div class="form-group">
          <label class="form-label">Business Name</label>
          <input type="text" class="form-control" id="prof-name" value="${b.name}">
        </div>
        <div class="form-group">
          <label class="form-label">Category</label>
          <input type="text" class="form-control" id="prof-category" value="${b.category}">
        </div>
        <div class="form-group">
          <label class="form-label">Tagline</label>
          <input type="text" class="form-control" id="prof-tagline" value="${b.tagline}">
        </div>
        <div class="form-group">
          <label class="form-label">Description</label>
          <textarea class="form-control" id="prof-desc">${b.description}</textarea>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Contact & Location</div>
        <div class="form-group">
          <label class="form-label">Owner Phone (SMS Alert Target)</label>
          <input type="text" class="form-control" id="prof-phone" value="${state.ownerPhone}">
        </div>
        <div class="form-group">
          <label class="form-label">Email Address</label>
          <input type="email" class="form-control" id="prof-email" value="${b.email}">
        </div>
        <div class="form-group">
          <label class="form-label">Website URL</label>
          <input type="url" class="form-control" id="prof-website" value="${b.website}">
        </div>
        <div class="form-group">
          <label class="form-label">Street Address</label>
          <input type="text" class="form-control" id="prof-address" value="${b.address}">
        </div>
      </div>
    </div>
  `;
}

function setupProfileInteractions() {
  const saveBtn = document.getElementById('save-profile-btn');
  if (saveBtn) {
    saveBtn.addEventListener('click', () => {
      state.business.name = document.getElementById('prof-name').value;
      state.business.category = document.getElementById('prof-category').value;
      state.ownerPhone = document.getElementById('prof-phone').value;
      state.business.email = document.getElementById('prof-email').value;
      saveState();
      showToast('Business profile updated successfully!', 'success');
      renderApp();
    });
  }
}

/* ==========================================================================
   MODULE 3: SOCIAL MEDIA HUBS & LINKS
   ========================================================================== */
function renderSocialsView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Social Media & Online Hub</h1>
        <p class="page-subtitle">Connect and sync your business across social networks.</p>
      </div>
      <button class="btn-primary" onclick="showToast('Social accounts refreshed', 'info')"><i class="fas fa-sync-alt"></i> Sync Accounts</button>
    </div>

    <div class="card" style="margin-bottom: 2rem; background: linear-gradient(135deg, rgba(212,175,55,0.12) 0%, rgba(211,84,0,0.12) 100%);">
      <div class="card-title">🚀 Review Request Share Generator</div>
      <p style="font-size: 0.88rem; color: var(--text-secondary); margin-bottom: 1rem;">Send a direct link to your VIP guests via WhatsApp (${state.ownerPhone}) or SMS.</p>
      <div style="display: flex; gap: 0.75rem;">
        <input type="text" class="form-control" readonly value="https://lishascafe.com/review-invite?src=qr" id="share-link-input">
        <button class="btn-primary" onclick="copyShareLink()"><i class="fas fa-copy"></i> Copy Link</button>
        <button class="btn-secondary" style="background:#25D366; color:white; border:none;" onclick="window.open('https://api.whatsapp.com/send?phone=919880473075&text=Hi!%20Thanks%20for%20visiting%20Lisha%27s%207-Star%20Bistro.%20Please%20leave%20us%20a%20review%3A%20https%3A%2F%2Flishascafe.com%2Freview-invite', '_blank')">
          <i class="fab fa-whatsapp"></i> Share WhatsApp
        </button>
      </div>
    </div>

    <div class="grid-3-cols">
      ${state.socials.map(s => `
        <div class="card">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 1rem;">
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <i class="${s.icon}" style="font-size: 2rem; color: ${s.color};"></i>
              <div>
                <h3 style="font-size: 1rem; font-weight: 700; color:var(--text-primary);">${s.platform}</h3>
                <span style="font-size: 0.78rem; color: var(--text-muted);">${s.rating || s.followers || s.chats || 'Not connected'}</span>
              </div>
            </div>
            <span class="nav-badge ${s.status === 'Connected' ? '' : 'warning'}">${s.status}</span>
          </div>
          <div class="form-group">
            <label class="form-label">Handle / URL</label>
            <input type="text" class="form-control" value="${s.handle}">
          </div>
          <button class="${s.status === 'Connected' ? 'btn-secondary' : 'btn-primary'}" style="width: 100%; justify-content: center;" onclick="toggleSocialConnect('${s.platform}')">
            ${s.status === 'Connected' ? 'Disconnect' : 'Connect Account'}
          </button>
        </div>
      `).join('')}
    </div>
  `;
}

function setupSocialsInteractions() {}

function copyShareLink() {
  const linkInput = document.getElementById('share-link-input');
  if (linkInput) {
    navigator.clipboard.writeText(linkInput.value);
    showToast('Review invite link copied to clipboard!', 'success');
  }
}

function toggleSocialConnect(platform) {
  const item = state.socials.find(s => s.platform === platform);
  if (item) {
    item.status = item.status === 'Connected' ? 'Not Connected' : 'Connected';
    saveState();
    showToast(`${platform} status updated to ${item.status}`, 'info');
    renderApp();
  }
}

/* ==========================================================================
   MODULE 4: REPUTATION & REVIEW MANAGEMENT
   ========================================================================== */
function renderReviewsView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Customer Reviews & Reputation</h1>
        <p class="page-subtitle">Monitor, filter, and reply to reviews across platforms with AI assistance.</p>
      </div>
      <div style="display:flex; gap:0.5rem;">
        <button class="btn-primary" onclick="exportReviewsToExcel()"><i class="fas fa-file-excel"></i> Export Reviews to Excel (.CSV)</button>
        <button class="btn-secondary" onclick="openModal('add-review-modal')"><i class="fas fa-plus"></i> Add Manual Review</button>
      </div>
    </div>

    <div class="stats-grid">
      <div class="stat-card accent">
        <div>
          <div class="stat-label">Overall Rating</div>
          <div class="stat-value">4.9 / 5.0</div>
          <div class="stat-change up">★★★★★ (185 total)</div>
        </div>
        <div class="stat-icon-wrapper"><i class="fas fa-star"></i></div>
      </div>
      <div class="stat-card success">
        <div>
          <div class="stat-label">Response Rate</div>
          <div class="stat-value">98%</div>
          <div class="stat-change up"><i class="fas fa-check-circle"></i> 7-Star Standard</div>
        </div>
        <div class="stat-icon-wrapper"><i class="fas fa-reply"></i></div>
      </div>
      <div class="stat-card secondary">
        <div>
          <div class="stat-label">Positive Sentiment</div>
          <div class="stat-value">94%</div>
          <div class="stat-change up"><i class="fas fa-smile"></i> High Satisfaction</div>
        </div>
        <div class="stat-icon-wrapper"><i class="fas fa-heart"></i></div>
      </div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 1rem;">
      ${state.reviews.map(r => `
        <div class="review-card">
          <div class="review-header">
            <div class="reviewer-meta">
              <div class="reviewer-avatar">${r.avatar}</div>
              <div>
                <div style="font-weight: 700; color:var(--text-primary);">${r.reviewer}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${r.date} • <span class="platform-tag">${r.platform}</span></div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <div class="star-rating">${'★'.repeat(r.rating)}</div>
              <button style="background:none; border:none; color:var(--text-muted); cursor:pointer;" onclick="deleteReview(${r.id})"><i class="fas fa-trash"></i></button>
            </div>
          </div>
          <p style="font-size: 0.9rem; color: var(--text-secondary); margin-bottom: 0.75rem;">"${r.text}"</p>
          
          ${r.replied ? `
            <div class="reply-box">
              <div style="font-weight: 700; font-size: 0.8rem; color: var(--primary); margin-bottom: 0.2rem;">Owner Response:</div>
              ${r.replyText}
            </div>
          ` : `
            <div style="display: flex; gap: 0.5rem; margin-top: 0.75rem;">
              <button class="btn-primary btn-sm" onclick="openAIReplyModal(${r.id})"><i class="fas fa-robot"></i> AI Concierge Reply</button>
              <button class="btn-secondary btn-sm" onclick="openAIReplyModal(${r.id})">Custom Reply</button>
            </div>
          `}
        </div>
      `).join('')}
    </div>

    <div class="modal-overlay" id="ai-reply-modal">
      <div class="modal-box">
        <div class="modal-header">
          <h3 style="font-weight: 800;">AI Review Concierge Assistant 🤖</h3>
          <button style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem;" onclick="closeModal('ai-reply-modal')">&times;</button>
        </div>
        <div class="modal-body">
          <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">Choose a generated tone response or edit before sending:</p>
          <div style="display: flex; gap: 0.5rem; margin-bottom: 1rem; flex-wrap: wrap;">
            <button class="btn-secondary btn-sm" onclick="generateTemplate('thankyou')">Warm Concierge Thank You</button>
            <button class="btn-secondary btn-sm" onclick="generateTemplate('apology')">Executive Resolution</button>
          </div>
          <div class="form-group">
            <label class="form-label">Response Text</label>
            <textarea class="form-control" id="ai-reply-input" style="height: 120px;"></textarea>
          </div>
        </div>
        <div class="modal-footer">
          <button class="btn-secondary" onclick="closeModal('ai-reply-modal')">Cancel</button>
          <button class="btn-primary" onclick="submitReply()">Publish Response</button>
        </div>
      </div>
    </div>
  `;
}

function setupReviewsInteractions() {}

let currentReplyingReviewId = null;

function openAIReplyModal(id) {
  currentReplyingReviewId = id;
  const review = state.reviews.find(r => r.id === id);
  if (review) {
    document.getElementById('ai-reply-input').value = `Dear ${review.reviewer}, thank you for your feedback! We appreciate your support for ${state.business.name}.`;
    openModal('ai-reply-modal');
  }
}

function deleteReview(id) {
  state.reviews = state.reviews.filter(r => r.id !== id);
  saveState();
  showToast('Review removed', 'info');
  renderApp();
}

function generateTemplate(type) {
  const review = state.reviews.find(r => r.id === currentReplyingReviewId);
  const name = review ? review.reviewer : 'Customer';
  const textarea = document.getElementById('ai-reply-input');
  
  if (type === 'thankyou') {
    textarea.value = `Dear ${name}, we are deeply honored by your glowing 5-star review! We look forward to providing you with another exceptional 7-star dining experience soon.`;
  } else if (type === 'apology') {
    textarea.value = `Dear ${name}, we offer our sincere apologies that your experience fell short of our 7-star Michelin standard. Please contact our Concierge team at ${state.ownerPhone} so we can arrange a complimentary dining experience.`;
  }
}

function submitReply() {
  const replyText = document.getElementById('ai-reply-input').value;
  const review = state.reviews.find(r => r.id === currentReplyingReviewId);
  if (review && replyText) {
    review.replied = true;
    review.replyText = replyText;
    saveState();
    closeModal('ai-reply-modal');
    showToast('Response published successfully!', 'success');
    renderApp();
  }
}

/* ==========================================================================
   MODULE 5: IMAGE GALLERY & MEDIA MANAGER
   ========================================================================== */
function renderGalleryView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">7-Star Photo Gallery & Media</h1>
        <p class="page-subtitle">Showcase your luxurious interior, dishes, and patio lounge.</p>
      </div>
      <button class="btn-primary" onclick="triggerImageUpload()"><i class="fas fa-upload"></i> Upload Image</button>
    </div>

    <div class="gallery-grid">
      ${state.gallery.map(img => `
        <div class="gallery-item">
          <img src="${img.url}" class="gallery-img" alt="${img.caption}">
          <div class="gallery-overlay">
            <button class="btn-primary btn-sm" onclick="openLightbox('${img.url}', '${img.caption}')"><i class="fas fa-eye"></i> View</button>
            <button class="btn-danger btn-sm" onclick="deleteGalleryItem(${img.id})"><i class="fas fa-trash"></i></button>
          </div>
        </div>
      `).join('')}
    </div>

    <div class="modal-overlay" id="lightbox-modal">
      <div class="modal-box" style="max-width: 700px; padding: 0; background: transparent; border: none;">
        <div style="position: relative; text-align: center;">
          <img id="lightbox-img" src="" style="width: 100%; max-height: 80vh; object-fit: contain; border-radius: var(--radius-lg);">
          <p id="lightbox-caption" style="color: white; margin-top: 0.75rem; font-weight: 700;"></p>
          <button style="position: absolute; top: -15px; right: -15px; background: white; color: black; border: none; border-radius: 50%; width: 36px; height: 36px; cursor: pointer; font-weight: 800;" onclick="closeModal('lightbox-modal')">&times;</button>
        </div>
      </div>
    </div>
  `;
}

function setupGalleryInteractions() {}

function triggerImageUpload() {
  const samples = [
    { url: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&auto=format&fit=crop&q=80", caption: "24K Gold Barista Station", category: "Products" }
  ];
  const item = samples[0];
  state.gallery.unshift({
    id: Date.now(),
    category: item.category,
    caption: item.caption,
    url: item.url
  });
  saveState();
  showToast('New photo uploaded to 7-star gallery!', 'success');
  renderApp();
}

function openLightbox(url, caption) {
  document.getElementById('lightbox-img').src = url;
  document.getElementById('lightbox-caption').innerText = caption;
  openModal('lightbox-modal');
}

function deleteGalleryItem(id) {
  state.gallery = state.gallery.filter(g => g.id !== id);
  saveState();
  showToast('Image removed', 'info');
  renderApp();
}

/* ==========================================================================
   MODULE 6: QR CODE GENERATOR
   ========================================================================== */
function renderQRView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Custom QR Studio & A5 Table Standee</h1>
        <p class="page-subtitle">Generate custom QR codes and print-ready A5 tabletop standees.</p>
      </div>
      <div style="display: flex; gap: 0.5rem;">
        <button class="btn-primary" onclick="openPrintStandeeModal()"><i class="fas fa-print"></i> Printable A5 Standee</button>
        <button class="btn-secondary" onclick="downloadQRCode()"><i class="fas fa-download"></i> Download PNG</button>
      </div>
    </div>

    <div class="grid-equal-2">
      <div class="card">
        <div class="card-title">QR Code Customizer</div>
        <div class="form-group">
          <label class="form-label">Destination URL</label>
          <input type="text" class="form-control" id="qr-content-input" value="https://g.page/r/lishas-cafe/review" oninput="updateQRCanvas()">
        </div>
        <div style="display: flex; gap: 1rem;">
          <div class="form-group" style="flex: 1;">
            <label class="form-label">Foreground Color</label>
            <input type="color" class="form-control" id="qr-fg-color" value="#d4af37" style="height: 42px;" onchange="updateQRCanvas()">
          </div>
          <div class="form-group" style="flex: 1;">
            <label class="form-label">Background Color</label>
            <input type="color" class="form-control" id="qr-bg-color" value="#ffffff" style="height: 42px;" onchange="updateQRCanvas()">
          </div>
        </div>
      </div>

      <div class="card" style="display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center;">
        <div style="background: white; padding: 1.5rem; border-radius: var(--radius-lg); box-shadow: var(--shadow-md); margin-bottom: 1rem;">
          <canvas id="qr-canvas" width="220" height="220"></canvas>
        </div>
        <h3 style="font-weight: 700; font-size: 1.1rem; color: var(--text-primary);" id="qr-preview-label">7-Star Review QR Code</h3>
      </div>
    </div>

    <div class="modal-overlay" id="standee-modal">
      <div class="modal-box" style="max-width: 580px; padding: 1rem; background: var(--bg-tertiary);">
        <div class="modal-header" style="border:none;">
          <h3 style="font-weight: 800;">7-Star Tabletop QR Standee Preview (A5)</h3>
          <button style="background:none; border:none; color:var(--text-muted); cursor:pointer; font-size:1.2rem;" onclick="closeModal('standee-modal')">&times;</button>
        </div>
        <div class="modal-body" style="padding: 0;">
          <div class="print-standee-container" id="printable-standee">
            <div style="width: 60px; height: 60px; border-radius: 16px; background: url('${state.business.logoUrl}') center/cover; margin: 0 auto 1rem auto;"></div>
            <h2 style="font-size: 1.6rem; font-weight: 800; color: #0f172a; margin-bottom: 0.3rem;">${state.business.name}</h2>
            <p style="font-size: 0.9rem; color: #64748b; font-weight: 600; margin-bottom: 1.5rem;">"Scan to leave a 5-Star Review & claim a complimentary dessert!"</p>

            <div style="background: #f8fafc; padding: 1.5rem; border-radius: 20px; display: inline-block; border: 2px dashed #cbd5e1; margin-bottom: 1.5rem;">
              <canvas id="standee-qr-canvas" width="180" height="180"></canvas>
            </div>

            <h4 style="font-weight: 800; font-size: 1rem; color: #0f172a;">Thank You For Visiting!</h4>
            <p style="font-size: 0.8rem; color: #94a3b8; margin-top: 0.2rem;">${state.business.address} • Phone: ${state.ownerPhone}</p>
          </div>
        </div>
        <div class="modal-footer" style="border:none; background:transparent;">
          <button class="btn-secondary" onclick="closeModal('standee-modal')">Close</button>
          <button class="btn-primary" onclick="window.print()"><i class="fas fa-print"></i> 1-Click Print / Save PDF</button>
        </div>
      </div>
    </div>
  `;
}

function setupQRInteractions() {
  setTimeout(updateQRCanvas, 100);
}

function updateQRCanvas() {
  const canvas = document.getElementById('qr-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const fg = document.getElementById('qr-fg-color').value;
  const bg = document.getElementById('qr-bg-color').value;
  const text = document.getElementById('qr-content-input').value;

  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 220, 220);

  ctx.fillStyle = fg;
  const size = 10;
  const grid = 22;

  drawQRSquare(ctx, 10, 10, fg, bg);
  drawQRSquare(ctx, 150, 10, fg, bg);
  drawQRSquare(ctx, 10, 150, fg, bg);

  let hash = 0;
  for (let i = 0; i < text.length; i++) hash += text.charCodeAt(i);

  for (let r = 0; r < grid; r++) {
    for (let c = 0; c < grid; c++) {
      if ((r < 7 && c < 7) || (r < 7 && c > 14) || (r > 14 && c < 7)) continue;
      if ((r * c + hash) % 3 === 0) {
        ctx.fillRect(c * size, r * size, size - 1, size - 1);
      }
    }
  }

  ctx.fillStyle = fg;
  ctx.fillRect(90, 90, 40, 40);
  ctx.fillStyle = bg;
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('⭐', 110, 110);
}

function drawQRSquare(ctx, x, y, fg, bg) {
  ctx.fillStyle = fg;
  ctx.fillRect(x, y, 60, 60);
  ctx.fillStyle = bg;
  ctx.fillRect(x + 10, y + 10, 40, 40);
  ctx.fillStyle = fg;
  ctx.fillRect(x + 20, y + 20, 20, 20);
}

function openPrintStandeeModal() {
  openModal('standee-modal');
  setTimeout(() => {
    const mainCanvas = document.getElementById('qr-canvas');
    const standeeCanvas = document.getElementById('standee-qr-canvas');
    if (mainCanvas && standeeCanvas) {
      const sCtx = standeeCanvas.getContext('2d');
      sCtx.drawImage(mainCanvas, 0, 0, 180, 180);
    }
  }, 100);
}

function downloadQRCode() {
  const canvas = document.getElementById('qr-canvas');
  if (canvas) {
    const link = document.createElement('a');
    link.download = 'lishas-7star-qr.png';
    link.href = canvas.toDataURL();
    link.click();
    showToast('7-Star QR Code saved to downloads!', 'success');
  }
}

/* ==========================================================================
   MODULE 7: ANALYTICS & INSIGHTS
   ========================================================================== */
function renderAnalyticsView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Analytics & Insights</h1>
        <p class="page-subtitle">Track profile traffic, rating distributions, and traffic channels.</p>
      </div>
      <div style="display:flex; gap:0.5rem;">
        <button class="btn-primary" onclick="exportOrdersToExcel()"><i class="fas fa-file-excel"></i> Export Orders Excel</button>
        <button class="btn-secondary" onclick="exportToNotepadTXT()"><i class="fas fa-file-alt"></i> Export Notepad TXT</button>
      </div>
    </div>

    <div class="grid-2-cols">
      <div class="card">
        <div class="card-title">VIP Visitor Traffic</div>
        <div style="height: 220px; position: relative;">
          <svg width="100%" height="100%" viewBox="0 0 500 200" preserveAspectRatio="none">
            <line x1="0" y1="50" x2="500" y2="50" stroke="var(--border-color)" stroke-dasharray="4"/>
            <line x1="0" y1="100" x2="500" y2="100" stroke="var(--border-color)" stroke-dasharray="4"/>
            <line x1="0" y1="150" x2="500" y2="150" stroke="var(--border-color)" stroke-dasharray="4"/>
            <path d="M 0,160 Q 100,60 200,110 T 400,40 T 500,80" fill="none" stroke="var(--primary)" stroke-width="4"/>
          </svg>
        </div>
      </div>

      <div class="card">
        <div class="card-title">Star Rating Distribution</div>
        <div style="display: flex; flex-direction: column; gap: 0.75rem; margin-top: 1rem;">
          ${[
            { stars: '5 Stars', pct: '92%', count: 170, color: '#d4af37' },
            { stars: '4 Stars', pct: '6%', count: 11, color: '#10b981' },
            { stars: '3 Stars', pct: '2%', count: 4, color: '#f59e0b' }
          ].map(item => `
            <div>
              <div style="display: flex; justify-content: space-between; font-size: 0.85rem; font-weight: 700; margin-bottom: 0.25rem;">
                <span>${item.stars}</span>
                <span>${item.count} (${item.pct})</span>
              </div>
              <div style="width: 100%; height: 8px; background: var(--bg-tertiary); border-radius: 99px; overflow: hidden;">
                <div style="width: ${item.pct}; height: 100%; background: ${item.color}; border-radius: 99px;"></div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
}

function setupAnalyticsCharts() {}

/* ==========================================================================
   MODULE 8: TASK MANAGER & REMINDERS
   ========================================================================== */
function renderTasksView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Tasks & Reminders</h1>
        <p class="page-subtitle">Track operational tasks, review responses, and VIP reservations.</p>
      </div>
      <button class="btn-primary" onclick="openModal('add-task-modal')"><i class="fas fa-plus"></i> Create Task</button>
    </div>

    <div class="card">
      <div style="display: flex; flex-direction: column; gap: 0.85rem;">
        ${state.tasks.map(t => `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 1rem; background: var(--bg-tertiary); border-radius: var(--radius-md); border-left: 4px solid ${t.priority === 'High' ? 'var(--danger)' : 'var(--warning)'}">
            <div style="display: flex; align-items: center; gap: 0.85rem;">
              <input type="checkbox" ${t.status === 'Completed' ? 'checked' : ''} onchange="toggleTaskComplete(${t.id})" style="width: 18px; height: 18px; cursor: pointer;">
              <div>
                <div style="font-weight: 700; font-size: 0.95rem; color:var(--text-primary); ${t.status === 'Completed' ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${t.title}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">${t.category} • Due: ${t.dueDate}</div>
              </div>
            </div>
            <div style="display: flex; align-items: center; gap: 0.75rem;">
              <span class="nav-badge ${t.priority === 'High' ? 'danger' : 'warning'}">${t.priority}</span>
              <button style="background:none; border:none; color:var(--text-muted); cursor:pointer;" onclick="deleteTask(${t.id})"><i class="fas fa-trash"></i></button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function setupTasksInteractions() {}

function toggleTaskComplete(id) {
  const task = state.tasks.find(t => t.id === id);
  if (task) {
    task.status = task.status === 'Completed' ? 'To Do' : 'Completed';
    saveState();
    showToast(`Task marked as ${task.status}`, 'info');
    renderApp();
  }
}

function deleteTask(id) {
  state.tasks = state.tasks.filter(t => t.id !== id);
  saveState();
  showToast('Task deleted', 'info');
  renderApp();
}

/* ==========================================================================
   MODULE 9: NOTIFICATIONS SYSTEM
   ========================================================================== */
function renderNotificationsView() {
  return `
    <div class="page-header">
      <div>
        <h1 class="page-title">Notifications Center</h1>
        <p class="page-subtitle">Stay updated on VIP customer reviews and active orders.</p>
      </div>
      <button class="btn-secondary" onclick="markAllNotificationsRead()"><i class="fas fa-check-double"></i> Mark All Read</button>
    </div>

    <div class="card">
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        ${state.notifications.map(n => `
          <div style="display: flex; align-items: center; justify-content: space-between; padding: 1rem; background: ${n.unread ? 'var(--primary-light)' : 'var(--bg-tertiary)'}; border-radius: var(--radius-md);">
            <div style="display: flex; align-items: center; gap: 1rem;">
              <div style="width: 40px; height: 40px; border-radius: 50%; background: var(--primary); color: #070709; display: flex; align-items: center; justify-content: center; font-weight:800;">
                <i class="fas fa-star"></i>
              </div>
              <div>
                <div style="font-weight: 700; font-size: 0.95rem; color:var(--text-primary);">${n.title}</div>
                <div style="font-size: 0.8rem; color: var(--text-muted);">${n.detail || ''} • ${n.time}</div>
              </div>
            </div>
            <button class="btn-secondary btn-sm" onclick="dismissNotification(${n.id})">Dismiss</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function setupNotificationsInteractions() {}

function markAllNotificationsRead() {
  state.notifications.forEach(n => n.unread = false);
  saveState();
  showToast('All notifications marked as read', 'success');
  renderApp();
}

function dismissNotification(id) {
  state.notifications = state.notifications.filter(n => n.id !== id);
  saveState();
  showToast('Notification dismissed', 'info');
  renderApp();
}

/* ==========================================================================
   MODULE 10: AUTHENTICATION UI
   ========================================================================== */
function renderAuthView() {
  return `
    <div style="max-width: 440px; margin: 3rem auto;">
      <div class="card" style="text-align: center;">
        <div class="brand-logo" style="margin: 0 auto 1rem auto; width: 50px; height: 50px; font-size: 1.5rem;">L</div>
        <h2 style="font-size: 1.5rem; font-weight: 800; margin-bottom: 0.4rem; color:var(--text-primary);">7-Star Concierge Portal</h2>
        <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1.5rem;">Sign in to manage your digital presence & reputation</p>
        
        <div class="form-group" style="text-align: left;">
          <label class="form-label">Select Executive Profile</label>
          <select class="form-control" onchange="switchUserRole(this.value)">
            <option value="lisha" ${state.user.name.includes('Lisha') ? 'selected' : ''}>Lisha Naik (Proprietor & Director)</option>
            <option value="vikram" ${state.user.name.includes('Vikram') ? 'selected' : ''}>Vikram Mehta (General Manager)</option>
            <option value="priya" ${state.user.name.includes('Priya') ? 'selected' : ''}>Priya Patel (Executive Sommelier)</option>
          </select>
        </div>

        <div class="form-group" style="text-align: left;">
          <label class="form-label">Email Address</label>
          <input type="email" class="form-control" value="${state.user.email}">
        </div>
        <div class="form-group" style="text-align: left;">
          <label class="form-label">Password</label>
          <input type="password" class="form-control" value="••••••••••••">
        </div>
        <button class="btn-primary" style="width: 100%; justify-content: center; margin-top: 0.5rem;" onclick="showToast('Signed in as ' + state.user.name, 'success'); switchTab('dashboard');">
          Sign In as ${state.user.name}
        </button>
      </div>
    </div>
  `;
}

function setupAuthInteractions() {}

/* ==========================================================================
   HELPER UTILITIES: MODALS & TOASTS
   ========================================================================== */
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.add('active');
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

function showToast(message, type = 'info') {
  let container = document.querySelector('.toast-container');
  if (!container) {
    container = document.createElement('div');
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `<i class="${type === 'success' ? 'fas fa-check-circle' : type === 'danger' ? 'fas fa-exclamation-circle' : 'fas fa-info-circle'}"></i> <span>${message}</span>`;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}

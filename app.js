/**
 * Shopping Cart Application
 * Retail Point-of-Sale System for Small Scale and Rural Stores
 * Mirrors Python mini_project.py with OOP Payment Architecture
 */

// --- 1. Product Catalog Data ---
const PRODUCTS = [
  {
    id: 1,
    name: "Laptop",
    price: 50000,
    category: "computers",
    icon: "💻",
    description: "High-performance laptop for store billing, school, and work."
  },
  {
    id: 2,
    name: "Mobile",
    price: 20000,
    category: "computers",
    icon: "📱",
    description: "Fast 4G/5G smartphone with long battery life & dual SIM."
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    category: "audio-video",
    icon: "🎧",
    description: "Noise-isolating over-ear headphones with built-in microphone."
  },
  {
    id: 4,
    name: "Keyboard",
    price: 1500,
    category: "peripherals",
    icon: "⌨️",
    description: "Durable ergonomic USB keyboard with tactile keys & spill resistance."
  },
  {
    id: 5,
    name: "Mouse",
    price: 500,
    category: "peripherals",
    icon: "🖱️",
    description: "High-precision optical USB mouse with smooth scroll wheel."
  },
  {
    id: 6,
    name: "Monitor",
    price: 12000,
    category: "computers",
    icon: "🖥️",
    description: "24-inch Full HD LED borderless display with eye-care mode."
  },
  {
    id: 7,
    name: "USB Drive",
    price: 800,
    category: "accessories",
    icon: "💾",
    description: "64GB High-speed USB 3.0 flash drive for instant file backups."
  },
  {
    id: 8,
    name: "Charger",
    price: 1000,
    category: "accessories",
    icon: "🔌",
    description: "Universal fast-charging adapter compatible with all phones."
  },
  {
    id: 9,
    name: "Webcam",
    price: 2500,
    category: "audio-video",
    icon: "📷",
    description: "1080p HD video conferencing camera with dual stereo microphones."
  },
  {
    id: 10,
    name: "Speaker",
    price: 3000,
    category: "audio-video",
    icon: "🔊",
    description: "Portable wireless Bluetooth speaker with deep bass output."
  }
];

// --- 2. OOP Payment Gateways (Ported from mini_project.py) ---
class PaymentGateway {
  pay(amount) {
    return {
      method: "Standard",
      originalAmount: amount,
      cashback: 0,
      finalAmount: amount,
      message: `Processing payment: ₹${amount.toLocaleString('en-IN')}`
    };
  }
}

class UPIPayment extends PaymentGateway {
  pay(amount) {
    const cashback = amount * 0.10;
    const finalAmount = amount - cashback;
    return {
      method: "UPI",
      originalAmount: amount,
      cashback: cashback,
      finalAmount: finalAmount,
      message: `Payment Method: UPI\n10% Cashback: ₹${cashback.toLocaleString('en-IN')}\nFinal Amount to Pay: ₹${finalAmount.toLocaleString('en-IN')}`
    };
  }
}

class CardPayment extends PaymentGateway {
  pay(amount) {
    return {
      method: "Card",
      originalAmount: amount,
      cashback: 0,
      finalAmount: amount,
      message: `Payment Method: Card\nFinal Amount to Pay: ₹${amount.toLocaleString('en-IN')}`
    };
  }
}

class CashPayment extends PaymentGateway {
  pay(amount, cashReceived = amount) {
    const change = Math.max(0, cashReceived - amount);
    return {
      method: "Cash",
      originalAmount: amount,
      cashback: 0,
      finalAmount: amount,
      cashReceived: cashReceived,
      change: change,
      message: `Payment Method: Cash\nAmount: ₹${amount.toLocaleString('en-IN')}\nCash Received: ₹${cashReceived.toLocaleString('en-IN')}\nChange: ₹${change.toLocaleString('en-IN')}`
    };
  }
}

// --- 3. Audio Synthesizer (Web Audio API) ---
class SoundEffects {
  constructor() {
    this.enabled = true;
    this.ctx = null;
  }

  init() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
  }

  playChime() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const now = this.ctx.currentTime;

    osc.type = "sine";
    osc.frequency.setValueAtTime(587.33, now); // D5
    osc.frequency.exponentialRampToValueAtTime(880, now + 0.12); // A5

    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + 0.3);
  }

  playSuccess() {
    if (!this.enabled) return;
    this.init();
    if (!this.ctx) return;

    const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime + idx * 0.08;

      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now);

      gain.gain.setValueAtTime(0.15, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);

      osc.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + 0.25);
    });
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }
}

// --- 4. Application Controller ---
class ShopCartApp {
  constructor() {
    this.cart = this.loadCart();
    this.currentCategory = "all";
    this.searchQuery = "";
    this.selectedPaymentMethod = "upi";
    this.sounds = new SoundEffects();

    this.initElements();
    this.initEvents();
    this.renderProducts();
    this.updateCartUI();
    this.applySavedTheme();
  }

  // Local Storage Cart Helper
  loadCart() {
    try {
      const saved = localStorage.getItem("mini_shop_cart");
      return saved ? JSON.parse(saved) : {};
    } catch (e) {
      return {};
    }
  }

  saveCart() {
    try {
      localStorage.setItem("mini_shop_cart", JSON.stringify(this.cart));
    } catch (e) {}
  }

  initElements() {
    this.catalogGrid = document.getElementById("product-catalog-grid");
    this.productCountLabel = document.getElementById("product-count-label");
    this.searchInput = document.getElementById("search-input");
    this.categoryTabs = document.getElementById("category-filter-tabs");

    // Drawer elements
    this.cartDrawer = document.getElementById("cart-drawer");
    this.drawerBackdrop = document.getElementById("cart-drawer-backdrop");
    this.cartCounter = document.getElementById("cart-counter");
    this.cartItemsBadge = document.getElementById("cart-items-total-badge");
    this.cartContainer = document.getElementById("cart-items-container");
    this.cartQtyTotal = document.getElementById("cart-qty-total");
    this.cartSubtotal = document.getElementById("cart-subtotal");
    this.cartCashbackSaving = document.getElementById("cart-cashback-saving");
    this.cartGrandTotal = document.getElementById("cart-grand-total");
    this.btnCheckout = document.getElementById("btn-proceed-checkout");

    // Payment Modal Elements
    this.paymentBackdrop = document.getElementById("payment-modal-backdrop");
    this.modalPayLabel = document.getElementById("modal-pay-label");
    this.modalCashbackNote = document.getElementById("modal-cashback-note");
    this.modalPayableAmount = document.getElementById("modal-payable-amount");
    this.btnSubmitPayment = document.getElementById("btn-submit-payment");
    this.inputCashReceived = document.getElementById("input-cash-received");
    this.cashChangeDue = document.getElementById("cash-change-due");

    // Receipt Modal
    this.receiptBackdrop = document.getElementById("receipt-modal-backdrop");
    this.receiptRows = document.getElementById("receipt-items-rows");
    this.receiptSubtotalVal = document.getElementById("receipt-subtotal-val");
    this.receiptMethodVal = document.getElementById("receipt-method-val");
    this.receiptCashbackVal = document.getElementById("receipt-cashback-val");
    this.receiptFinalVal = document.getElementById("receipt-final-val");
    this.receiptTimestamp = document.getElementById("receipt-timestamp");
    this.receiptInvoiceId = document.getElementById("receipt-invoice-id");

    // Python Modal
    this.pythonBackdrop = document.getElementById("python-modal-backdrop");
    this.toastContainer = document.getElementById("toast-container");
  }

  initEvents() {
    // Search & Filter
    this.searchInput.addEventListener("input", (e) => {
      this.searchQuery = e.target.value.toLowerCase().trim();
      this.renderProducts();
    });

    this.categoryTabs.addEventListener("click", (e) => {
      const tab = e.target.closest(".tab-btn");
      if (!tab) return;
      this.categoryTabs.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      tab.classList.add("active");
      this.currentCategory = tab.dataset.category;
      this.renderProducts();
    });

    // Cart Drawer Toggles
    document.getElementById("btn-open-cart").addEventListener("click", () => this.openCart());
    document.getElementById("btn-close-cart").addEventListener("click", () => this.closeCart());
    this.drawerBackdrop.addEventListener("click", () => this.closeCart());

    // Theme & Sound Buttons
    document.getElementById("btn-theme-toggle").addEventListener("click", () => this.toggleTheme());
    document.getElementById("btn-sound-toggle").addEventListener("click", (e) => {
      const isSoundOn = this.sounds.toggle();
      e.currentTarget.textContent = isSoundOn ? "🔊" : "🔇";
      this.showToast(isSoundOn ? "Sound enabled" : "Sound muted", "info");
    });

    // Python Code Modal Toggles
    document.getElementById("btn-view-python").addEventListener("click", () => {
      this.pythonBackdrop.classList.add("open");
    });
    document.getElementById("btn-close-python-modal").addEventListener("click", () => {
      this.pythonBackdrop.classList.remove("open");
    });
    this.pythonBackdrop.addEventListener("click", (e) => {
      if (e.target === this.pythonBackdrop) this.pythonBackdrop.classList.remove("open");
    });
    document.getElementById("btn-copy-python").addEventListener("click", () => {
      const code = document.getElementById("python-code-display").textContent;
      navigator.clipboard.writeText(code).then(() => {
        this.showToast("Python code copied to clipboard!", "success");
      });
    });

    // Checkout Flow
    this.btnCheckout.addEventListener("click", () => {
      this.closeCart();
      this.openPaymentModal();
    });

    document.getElementById("btn-close-payment").addEventListener("click", () => {
      this.paymentBackdrop.classList.remove("open");
    });
    this.paymentBackdrop.addEventListener("click", (e) => {
      if (e.target === this.paymentBackdrop) this.paymentBackdrop.classList.remove("open");
    });

    // Payment Method Chooser
    const methodCards = document.querySelectorAll(".method-card");
    methodCards.forEach(card => {
      card.addEventListener("click", () => {
        methodCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        this.selectedPaymentMethod = card.dataset.method;
        this.updatePaymentModalTabs();
      });
    });

    // Cash Received Calculation
    this.inputCashReceived.addEventListener("input", () => {
      this.calculateCashChange();
    });

    // Confirm Payment
    this.btnSubmitPayment.addEventListener("click", () => {
      this.processPayment();
    });

    // Receipt Close & Print
    document.getElementById("btn-close-receipt-modal").addEventListener("click", () => {
      this.receiptBackdrop.classList.remove("open");
    });
    document.getElementById("btn-print-bill").addEventListener("click", () => {
      window.print();
    });
  }

  // --- Rendering Catalog ---
  renderProducts() {
    const filtered = PRODUCTS.filter(prod => {
      const matchesCategory = this.currentCategory === "all" || prod.category === this.currentCategory;
      const matchesSearch = !this.searchQuery || 
        prod.name.toLowerCase().includes(this.searchQuery) ||
        prod.id.toString() === this.searchQuery;
      return matchesCategory && matchesSearch;
    });

    this.productCountLabel.textContent = `Showing ${filtered.length} item${filtered.length === 1 ? '' : 's'}`;

    if (filtered.length === 0) {
      this.catalogGrid.innerHTML = `
        <div style="grid-column: 1 / -1; text-align: center; padding: 3rem; color: var(--text-muted);">
          <div style="font-size: 3rem; margin-bottom: 0.5rem;">🔍</div>
          <h4>No products found</h4>
          <p style="font-size: 0.9rem;">Try searching for a different keyword or category.</p>
        </div>
      `;
      return;
    }

    this.catalogGrid.innerHTML = filtered.map(prod => {
      const upiDiscountPrice = prod.price - (prod.price * 0.10);
      return `
        <article class="product-card" data-id="${prod.id}">
          <div class="product-card-top">
            <span class="product-category-tag">${prod.category}</span>
            <span class="product-id-tag">#ITEM-${prod.id}</span>
          </div>

          <div class="product-visual">
            <span class="product-icon">${prod.icon}</span>
          </div>

          <div class="product-info">
            <h4 class="product-title">${prod.name}</h4>
            <p class="product-desc">${prod.description}</p>

            <div class="product-price-row">
              <div>
                <div class="product-price">₹${prod.price.toLocaleString('en-IN')}</div>
                <div class="upi-cashback-hint">UPI: ₹${upiDiscountPrice.toLocaleString('en-IN')} (10% off)</div>
              </div>
            </div>

            <div class="product-action">
              <div class="qty-control">
                <button class="qty-btn btn-dec" data-id="${prod.id}" aria-label="Decrease quantity">-</button>
                <input type="text" class="qty-input" id="qty-input-${prod.id}" value="1" readonly>
                <button class="qty-btn btn-inc" data-id="${prod.id}" aria-label="Increase quantity">+</button>
              </div>
              <button class="btn-add" data-id="${prod.id}">
                <span>+ Add to Cart</span>
              </button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    // Bind quantity increment/decrement & Add buttons
    this.catalogGrid.querySelectorAll(".btn-inc").forEach(btn => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(`qty-input-${btn.dataset.id}`);
        input.value = Math.min(99, parseInt(input.value || 1) + 1);
      });
    });

    this.catalogGrid.querySelectorAll(".btn-dec").forEach(btn => {
      btn.addEventListener("click", () => {
        const input = document.getElementById(`qty-input-${btn.dataset.id}`);
        input.value = Math.max(1, parseInt(input.value || 1) - 1);
      });
    });

    this.catalogGrid.querySelectorAll(".btn-add").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = parseInt(btn.dataset.id);
        const qtyInput = document.getElementById(`qty-input-${id}`);
        const qty = parseInt(qtyInput ? qtyInput.value : 1);
        this.addToCart(id, qty);
      });
    });
  }

  // --- Cart Operations ---
  addToCart(productId, qty = 1) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    if (!this.cart[productId]) {
      this.cart[productId] = 0;
    }
    this.cart[productId] += qty;
    this.saveCart();
    this.updateCartUI();

    // Trigger bounce animation & audio
    this.cartCounter.classList.add("bump");
    setTimeout(() => this.cartCounter.classList.remove("bump"), 300);
    this.sounds.playChime();
    this.showToast(`Added ${qty} × ${product.name} to cart`, "success");
  }

  updateQuantity(productId, delta) {
    if (!this.cart[productId]) return;
    this.cart[productId] += delta;
    if (this.cart[productId] <= 0) {
      delete this.cart[productId];
    }
    this.saveCart();
    this.updateCartUI();
  }

  removeFromCart(productId) {
    if (this.cart[productId]) {
      const prod = PRODUCTS.find(p => p.id === productId);
      delete this.cart[productId];
      this.saveCart();
      this.updateCartUI();
      if (prod) this.showToast(`Removed ${prod.name}`, "info");
    }
  }

  calculateTotals() {
    let totalItems = 0;
    let subtotal = 0;

    for (const [idStr, qty] of Object.entries(this.cart)) {
      const prod = PRODUCTS.find(p => p.id === parseInt(idStr));
      if (prod && qty > 0) {
        totalItems += qty;
        subtotal += prod.price * qty;
      }
    }

    const upiCashback = subtotal * 0.10;
    return {
      totalItems,
      subtotal,
      upiCashback,
      upiTotal: subtotal - upiCashback
    };
  }

  updateCartUI() {
    const { totalItems, subtotal, upiCashback } = this.calculateTotals();

    this.cartCounter.textContent = totalItems;
    this.cartItemsBadge.textContent = `(${totalItems})`;
    this.cartQtyTotal.textContent = `${totalItems} item${totalItems === 1 ? '' : 's'}`;
    this.cartSubtotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    this.cartCashbackSaving.textContent = `-₹${upiCashback.toLocaleString('en-IN')}`;
    this.cartGrandTotal.textContent = `₹${subtotal.toLocaleString('en-IN')}`;

    this.btnCheckout.disabled = totalItems === 0;

    const cartEntries = Object.entries(this.cart);
    if (cartEntries.length === 0) {
      this.cartContainer.innerHTML = `
        <div class="cart-empty-state">
          <div class="cart-empty-icon">🛒</div>
          <h4>Your cart is empty</h4>
          <p>Add electronics or computer items from the catalog to begin billing.</p>
        </div>
      `;
      return;
    }

    this.cartContainer.innerHTML = cartEntries.map(([idStr, qty]) => {
      const prod = PRODUCTS.find(p => p.id === parseInt(idStr));
      if (!prod) return "";
      const lineCost = prod.price * qty;
      return `
        <div class="cart-item-card" data-id="${prod.id}">
          <div class="cart-item-icon">${prod.icon}</div>
          <div class="cart-item-details">
            <div class="cart-item-title">${prod.name}</div>
            <div class="cart-item-unit-price">₹${prod.price.toLocaleString('en-IN')} each</div>
            <div class="cart-item-subtotal">₹${lineCost.toLocaleString('en-IN')}</div>
          </div>
          <div class="cart-item-actions">
            <div class="cart-stepper">
              <button class="cart-dec" data-id="${prod.id}">-</button>
              <span>${qty}</span>
              <button class="cart-inc" data-id="${prod.id}">+</button>
            </div>
            <button class="btn-remove-item" data-id="${prod.id}" title="Remove item" aria-label="Remove item">
              🗑️
            </button>
          </div>
        </div>
      `;
    }).join("");

    // Bind item steppers & remove
    this.cartContainer.querySelectorAll(".cart-inc").forEach(b => {
      b.addEventListener("click", () => this.updateQuantity(parseInt(b.dataset.id), 1));
    });
    this.cartContainer.querySelectorAll(".cart-dec").forEach(b => {
      b.addEventListener("click", () => this.updateQuantity(parseInt(b.dataset.id), -1));
    });
    this.cartContainer.querySelectorAll(".btn-remove-item").forEach(b => {
      b.addEventListener("click", () => this.removeFromCart(parseInt(b.dataset.id)));
    });
  }

  openCart() {
    this.cartDrawer.classList.add("open");
    this.drawerBackdrop.classList.add("open");
  }

  closeCart() {
    this.cartDrawer.classList.remove("open");
    this.drawerBackdrop.classList.remove("open");
  }

  // --- Payment Modal & Gateways ---
  openPaymentModal() {
    const { subtotal } = this.calculateTotals();
    if (subtotal <= 0) return;

    this.updatePaymentModalTabs();
    this.paymentBackdrop.classList.add("open");
  }

  updatePaymentModalTabs() {
    const { subtotal, upiCashback, upiTotal } = this.calculateTotals();

    // Toggle panels
    document.querySelectorAll(".payment-panel").forEach(p => p.classList.remove("active"));
    const currentPanel = document.getElementById(`panel-${this.selectedPaymentMethod}`);
    if (currentPanel) currentPanel.classList.add("active");

    if (this.selectedPaymentMethod === "upi") {
      this.modalPayLabel.textContent = "Final Amount (10% UPI Cashback Applied)";
      this.modalCashbackNote.textContent = `Instant Savings: ₹${upiCashback.toLocaleString('en-IN')}!`;
      this.modalPayableAmount.textContent = `₹${upiTotal.toLocaleString('en-IN')}`;
    } else {
      this.modalPayLabel.textContent = "Final Amount";
      this.modalCashbackNote.textContent = "Pay standard bill amount";
      this.modalPayableAmount.textContent = `₹${subtotal.toLocaleString('en-IN')}`;
    }

    if (this.selectedPaymentMethod === "cash") {
      this.calculateCashChange();
    }
  }

  calculateCashChange() {
    const { subtotal } = this.calculateTotals();
    const cashVal = parseFloat(this.inputCashReceived.value) || 0;
    const change = Math.max(0, cashVal - subtotal);
    this.cashChangeDue.textContent = `₹${change.toLocaleString('en-IN')}`;
  }

  processPayment() {
    const { subtotal } = this.calculateTotals();
    if (subtotal <= 0) return;

    let paymentInstance;
    let result;

    if (this.selectedPaymentMethod === "upi") {
      paymentInstance = new UPIPayment();
      result = paymentInstance.pay(subtotal);
    } else if (this.selectedPaymentMethod === "card") {
      paymentInstance = new CardPayment();
      result = paymentInstance.pay(subtotal);
    } else {
      paymentInstance = new CashPayment();
      const cashVal = parseFloat(this.inputCashReceived.value) || subtotal;
      result = paymentInstance.pay(subtotal, cashVal);
    }

    this.paymentBackdrop.classList.remove("open");
    this.sounds.playSuccess();
    this.generateReceipt(result);

    // Clear cart after checkout
    this.cart = {};
    this.saveCart();
    this.updateCartUI();
  }

  // --- Receipt Generation ---
  generateReceipt(paymentResult) {
    const now = new Date();
    this.receiptTimestamp.textContent = now.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit"
    });
    this.receiptInvoiceId.textContent = `INV-${Math.floor(100000 + Math.random() * 900000)}`;

    this.receiptRows.innerHTML = Object.entries(this.cart).map(([idStr, qty]) => {
      const prod = PRODUCTS.find(p => p.id === parseInt(idStr));
      if (!prod) return "";
      const lineCost = prod.price * qty;
      return `
        <tr>
          <td>${prod.name}</td>
          <td>${qty}</td>
          <td>₹${prod.price.toLocaleString('en-IN')}</td>
          <td>₹${lineCost.toLocaleString('en-IN')}</td>
        </tr>
      `;
    }).join("");

    this.receiptSubtotalVal.textContent = `₹${paymentResult.originalAmount.toLocaleString('en-IN')}`;
    this.receiptMethodVal.textContent = paymentResult.method === "UPI" ? "UPI (10% Cashback)" : paymentResult.method;
    this.receiptCashbackVal.textContent = `-₹${paymentResult.cashback.toLocaleString('en-IN')}`;
    this.receiptFinalVal.textContent = `₹${paymentResult.finalAmount.toLocaleString('en-IN')}`;

    const savingsRow = document.getElementById("receipt-savings-row");
    if (paymentResult.cashback > 0) {
      savingsRow.style.display = "flex";
    } else {
      savingsRow.style.display = "none";
    }

    this.receiptBackdrop.classList.add("open");
  }

  // --- Theme Controller ---
  applySavedTheme() {
    const saved = localStorage.getItem("mini_shop_theme") || "dark";
    document.documentElement.setAttribute("data-theme", saved);
  }

  toggleTheme() {
    const current = document.documentElement.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("mini_shop_theme", next);
    this.showToast(`Switched to ${next} theme`, "info");
  }

  // --- Toast Notifications ---
  showToast(message, type = "info") {
    const toast = document.createElement("div");
    toast.className = `toast ${type}`;
    toast.textContent = message;

    this.toastContainer.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(8px)";
      toast.style.transition = "all 200ms ease";
      setTimeout(() => toast.remove(), 250);
    }, 2800);
  }
}

// Instantiate on DOM load
document.addEventListener("DOMContentLoaded", () => {
  window.shopApp = new ShopCartApp();
});

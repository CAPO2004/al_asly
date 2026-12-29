/**
 * مطعم الأصلي - أصل المشوي
 * تطبيق الواجهة الأمامية بالـ JavaScript الخالص (Vanilla JS)
 */

(function () {
  'use strict';

  // حالة التطبيق (State)
  let state = {
    activeCategory: 'all',
    searchQuery: '',
    platterFilter: 'all',
    selectedProduct: null,
    selectedOption: null,
    modalQuantity: 1,
    cart: []
  };

  const CART_KEY = 'al_asly_cart_pure_v1';

  // ==========================================
  // دوال التهيئة والتشغيل الأساسية
  // ==========================================

  document.addEventListener('DOMContentLoaded', () => {
    loadCartFromStorage();
    renderCategoriesNav();
    renderPlatters();
    renderMenuItems();
    setupEventListeners();
    updateCartUI();
  });

  // ==========================================
  // سلة المشتريات (Cart Storage & Operations)
  // ==========================================

  function loadCartFromStorage() {
    try {
      const saved = localStorage.getItem(CART_KEY);
      if (!saved) return;
      const parsed = JSON.parse(saved);
      // التحقق من صحة الأسعار وتحديثها من القائمة المعتمدة
      const validItems = [];
      parsed.forEach(item => {
        const prod = PRODUCTS.find(p => p.id === item.productId && p.available);
        if (prod) {
          let verifiedUnitPrice = prod.price;
          let verifiedOption = null;
          if (item.selectedOptionId && prod.options) {
            verifiedOption = prod.options.find(o => o.id === item.selectedOptionId);
            if (verifiedOption) {
              verifiedUnitPrice = verifiedOption.price;
            }
          }
          validItems.push({
            cartItemId: item.cartItemId,
            productId: prod.id,
            productName: prod.name,
            selectedOptionId: verifiedOption ? verifiedOption.id : null,
            selectedOptionName: verifiedOption ? verifiedOption.name : null,
            customerNote: item.customerNote || '',
            unitPrice: verifiedUnitPrice,
            quantity: item.quantity,
            lineTotal: verifiedUnitPrice * item.quantity
          });
        }
      });
      state.cart = validItems;
    } catch (e) {
      console.error('Failed to parse cart', e);
      state.cart = [];
    }
  }

  function saveCartToStorage() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(state.cart));
    } catch (e) {
      console.error('Failed to save cart', e);
    }
  }

  function addToCart(product, quantity, option, note) {
    if (!product || !product.available) return;

    const unitPrice = option ? option.price : product.price;
    const optionId = option ? option.id : 'default';
    const cleanNote = (note || '').trim();
    const cartItemId = `${product.id}_${optionId}_${cleanNote}`;

    const existingIndex = state.cart.findIndex(i => i.cartItemId === cartItemId);
    if (existingIndex > -1) {
      state.cart[existingIndex].quantity += quantity;
      state.cart[existingIndex].lineTotal = state.cart[existingIndex].unitPrice * state.cart[existingIndex].quantity;
    } else {
      state.cart.push({
        cartItemId,
        productId: product.id,
        productName: product.name,
        selectedOptionId: option ? option.id : null,
        selectedOptionName: option ? option.name : null,
        customerNote: cleanNote,
        unitPrice,
        quantity,
        lineTotal: unitPrice * quantity
      });
    }

    saveCartToStorage();
    updateCartUI();
    openCartDrawer();
  }

  function updateItemQuantity(cartItemId, delta) {
    const item = state.cart.find(i => i.cartItemId === cartItemId);
    if (!item) return;

    item.quantity += delta;
    if (item.quantity <= 0) {
      state.cart = state.cart.filter(i => i.cartItemId !== cartItemId);
    } else {
      item.lineTotal = item.unitPrice * item.quantity;
    }

    saveCartToStorage();
    updateCartUI();
  }

  function removeItemFromCart(cartItemId) {
    state.cart = state.cart.filter(i => i.cartItemId !== cartItemId);
    saveCartToStorage();
    updateCartUI();
  }

  function clearCart() {
    state.cart = [];
    saveCartToStorage();
    updateCartUI();
  }

  function getCartSubtotal() {
    return state.cart.reduce((sum, item) => sum + item.lineTotal, 0);
  }

  function getCartTotalCount() {
    return state.cart.reduce((count, item) => count + item.quantity, 0);
  }

  function updateCartUI() {
    const totalCount = getCartTotalCount();
    const subtotal = getCartSubtotal();

    // تحديث الشارات في الهيدر والبار السفلي
    const badges = document.querySelectorAll('.cart-badge');
    badges.forEach(b => {
      b.textContent = totalCount;
      b.style.display = totalCount > 0 ? 'flex' : 'none';
    });

    const headerPriceEl = document.getElementById('header-cart-price');
    if (headerPriceEl) {
      headerPriceEl.textContent = subtotal > 0 ? `${subtotal} ج.م` : 'السلة';
    }

    const mobilePriceEl = document.getElementById('mobile-cart-price');
    if (mobilePriceEl) {
      mobilePriceEl.textContent = subtotal > 0 ? `${subtotal} ج.م` : 'السلة';
    }

    // تحديث عناصر درج السلة
    const cartContainer = document.getElementById('cart-items-list');
    const emptyState = document.getElementById('cart-empty-state');
    const footerSubtotal = document.getElementById('cart-footer-subtotal');
    const checkoutBtn = document.getElementById('cart-checkout-btn');

    if (!cartContainer) return;

    if (state.cart.length === 0) {
      cartContainer.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      if (checkoutBtn) checkoutBtn.disabled = true;
      if (footerSubtotal) footerSubtotal.textContent = '0 ج.م';
    } else {
      if (emptyState) emptyState.style.display = 'none';
      if (checkoutBtn) checkoutBtn.disabled = false;
      if (footerSubtotal) footerSubtotal.textContent = `${subtotal} ج.م`;

      cartContainer.innerHTML = state.cart.map(item => `
        <div class="cart-item-card">
          <div class="cart-item-top">
            <div>
              <div class="cart-item-title">${escapeHtml(item.productName)}</div>
              ${item.selectedOptionName ? `<span style="font-size:0.75rem; color:var(--primary); font-weight:700;">الحجم: ${escapeHtml(item.selectedOptionName)}</span>` : ''}
              ${item.customerNote ? `<div style="font-size:0.75rem; color:#71717A; font-style:italic; margin-top:2px;">ملاحظة: ${escapeHtml(item.customerNote)}</div>` : ''}
            </div>
            <button class="btn" style="padding:4px 8px; font-size:0.8rem; color:#EF4444; background:none;" onclick="window.alAslyApp.removeItem('${item.cartItemId}')" title="حذف">
              ✕
            </button>
          </div>
          <div class="cart-item-bottom">
            <div class="qty-control">
              <button class="qty-btn" onclick="window.alAslyApp.changeQty('${item.cartItemId}', -1)">-</button>
              <span class="qty-val">${item.quantity}</span>
              <button class="qty-btn" onclick="window.alAslyApp.changeQty('${item.cartItemId}', 1)">+</button>
            </div>
            <div style="font-family:var(--font-headline); font-weight:800; color:var(--primary); font-size:1.1rem;">
              ${item.lineTotal} <span style="font-size:0.75rem; color:#52525B;">ج.م</span>
            </div>
          </div>
        </div>
      `).join('');
    }
  }

  // ==========================================
  // العرض (Rendering Components)
  // ==========================================

  function renderCategoriesNav() {
    const navScroll = document.getElementById('category-nav-scroll');
    if (!navScroll) return;

    let html = `
      <button class="category-pill ${state.activeCategory === 'all' ? 'active' : ''}" onclick="window.alAslyApp.setCategory('all')">
        <span>كل الأصناف</span>
        <span class="pill-count">${PRODUCTS.length}</span>
      </button>
    `;

    CATEGORIES.forEach(cat => {
      const count = PRODUCTS.filter(p => p.category === cat.id).length;
      html += `
        <button class="category-pill ${state.activeCategory === cat.id ? 'active' : ''}" onclick="window.alAslyApp.setCategory('${cat.id}')">
          <span>${cat.name}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    });

    navScroll.innerHTML = html;
  }

  function renderPlatters() {
    const container = document.getElementById('platters-grid-container');
    if (!container) return;

    const allPlatters = PRODUCTS.filter(p => p.category === 'sewany');
    const filtered = allPlatters.filter(p => {
      if (state.platterFilter === 'named') {
        return !['platter-1', 'platter-2', 'platter-3', 'platter-4', 'platter-5', 'platter-6'].includes(p.id);
      }
      if (state.platterFilter === 'numbered') {
        return ['platter-1', 'platter-2', 'platter-3', 'platter-4', 'platter-5', 'platter-6'].includes(p.id);
      }
      return true;
    });

    container.innerHTML = filtered.map(platter => `
      <div class="platter-card" onclick="window.alAslyApp.openProductModal('${platter.id}')">
        <div class="platter-card-header">
          <div class="platter-top-meta">
            <div>
              <h3 class="platter-name">${escapeHtml(platter.name)}</h3>
              ${platter.servingCount ? `<div class="platter-serving-badge">👥 تكفي: ${escapeHtml(platter.servingCount)}</div>` : ''}
            </div>
            ${platter.badge ? `<span class="badge badge-primary">${escapeHtml(platter.badge)}</span>` : ''}
          </div>
          <p class="platter-desc">${escapeHtml(platter.description || '')}</p>
        </div>

        ${platter.contents ? `
          <div class="platter-contents">
            <span class="platter-contents-title">مكونات الصينية المعتمدة:</span>
            <ul class="platter-items-list">
              ${platter.contents.map(c => `<li>${escapeHtml(c)}</li>`).join('')}
            </ul>
          </div>
        ` : ''}

        <div class="platter-card-footer">
          <div class="price-box">
            <span class="price-label">السعر المعتمد</span>
            <div style="display:flex; align-items:baseline;">
              <span class="price-val">${platter.price}</span>
              <span class="price-currency">ج.م</span>
            </div>
          </div>
          <div style="display:flex; gap:0.5rem;">
            <button class="btn btn-secondary" style="padding:0.55rem;" onclick="event.stopPropagation(); window.alAslyApp.openProductModal('${platter.id}')" title="تفاصيل الصينية">
              🔍
            </button>
            <button class="btn btn-primary" onclick="event.stopPropagation(); window.alAslyApp.quickAdd('${platter.id}')">
              + أضف للسلة
            </button>
          </div>
        </div>
      </div>
    `).join('');
  }

  function normalizeArabic(text) {
    if (!text) return '';
    return text
      .toLowerCase()
      .replace(/[أإآ]/g, 'ا')
      .replace(/[ة]/g, 'ه')
      .replace(/[ى]/g, 'ي')
      .trim();
  }

  function renderMenuItems() {
    const container = document.getElementById('menu-grid-container');
    const emptyState = document.getElementById('menu-empty-state');
    if (!container) return;

    const normQuery = normalizeArabic(state.searchQuery);

    const filtered = PRODUCTS.filter(p => {
      const matchCat = state.activeCategory === 'all' || p.category === state.activeCategory;
      if (!matchCat) return false;

      if (!normQuery) return true;

      const normName = normalizeArabic(p.name);
      const normDesc = normalizeArabic(p.description || '');
      const normContents = normalizeArabic((p.contents || []).join(' '));

      return normName.includes(normQuery) || normDesc.includes(normQuery) || normContents.includes(normQuery);
    });

    if (filtered.length === 0) {
      container.innerHTML = '';
      if (emptyState) emptyState.style.display = 'block';
      return;
    }

    if (emptyState) emptyState.style.display = 'none';

    container.innerHTML = filtered.map(p => `
      <div class="product-card" onclick="window.alAslyApp.openProductModal('${p.id}')">
        <div class="product-card-top">
          <div class="product-card-meta">
            <h3 class="product-title">${escapeHtml(p.name)}</h3>
            ${p.badge ? `<span class="badge badge-primary">${escapeHtml(p.badge)}</span>` : ''}
          </div>
          ${p.description ? `<p class="product-card-desc">${escapeHtml(p.description)}</p>` : ''}
          ${p.options && p.options.length > 0 ? `
            <div class="product-options-hint">
              ⚖️ متوفر بـ ${p.options.length} أوزان وأحجام
            </div>
          ` : ''}
        </div>

        <div class="product-card-bottom">
          <div>
            <span style="font-size:0.7rem; color:#71717A; display:block;">${p.options ? 'يبدأ من' : 'السعر المعتمد'}</span>
            <div style="display:flex; align-items:baseline; gap:2px;">
              <span class="product-price-val">${p.price}</span>
              <span style="font-size:0.75rem; font-weight:700; color:#52525B;">ج.م</span>
            </div>
          </div>
          <button class="btn btn-primary" onclick="event.stopPropagation(); ${p.options ? `window.alAslyApp.openProductModal('${p.id}')` : `window.alAslyApp.quickAdd('${p.id}')`}">
            ${p.options ? 'اختر الحجم' : '+ أضف'}
          </button>
        </div>
      </div>
    `).join('');
  }

  // ==========================================
  // النوافذ المنبثقة (Modals & Lightbox)
  // ==========================================

  function openProductModal(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;

    state.selectedProduct = product;
    state.selectedOption = product.options && product.options.length > 0 ? product.options[0] : null;
    state.modalQuantity = 1;

    document.getElementById('modal-product-title').textContent = product.name;
    document.getElementById('modal-product-desc').textContent = product.description || '';
    
    const servingEl = document.getElementById('modal-product-serving');
    if (servingEl) {
      if (product.servingCount) {
        servingEl.textContent = `👥 حجم العزومة: تكفي ${product.servingCount}`;
        servingEl.style.display = 'block';
      } else {
        servingEl.style.display = 'none';
      }
    }

    const contentsBox = document.getElementById('modal-product-contents');
    if (contentsBox) {
      if (product.contents && product.contents.length > 0) {
        contentsBox.innerHTML = `
          <strong style="display:block; font-size:0.8rem; margin-bottom:0.35rem; color:#926E05;">مكونات الصينية المعتمدة:</strong>
          <ul style="list-style:none; padding:0; display:grid; grid-template-columns:1fr 1fr; gap:0.35rem; font-size:0.8rem;">
            ${product.contents.map(c => `<li>✔ ${escapeHtml(c)}</li>`).join('')}
          </ul>
        `;
        contentsBox.style.display = 'block';
      } else {
        contentsBox.style.display = 'none';
      }
    }

    // خيارات الأحجام
    const optionsWrapper = document.getElementById('modal-options-wrapper');
    const optionsContainer = document.getElementById('modal-options-container');
    if (optionsWrapper && optionsContainer) {
      if (product.options && product.options.length > 0) {
        optionsWrapper.style.display = 'block';
        optionsContainer.innerHTML = product.options.map(opt => `
          <button type="button" class="btn ${state.selectedOption && state.selectedOption.id === opt.id ? 'btn-primary' : 'btn-secondary'}" onclick="window.alAslyApp.selectModalOption('${opt.id}')" style="flex:1; padding:0.6rem;">
            <div style="font-size:0.85rem;">${escapeHtml(opt.name)}</div>
            <div style="font-size:0.95rem; font-weight:800; margin-top:2px;">${opt.price} ج.م</div>
          </button>
        `).join('');
      } else {
        optionsWrapper.style.display = 'none';
      }
    }

    document.getElementById('modal-qty-val').textContent = state.modalQuantity;
    const noteInput = document.getElementById('modal-customer-note');
    if (noteInput) noteInput.value = '';

    updateModalPrice();

    const backdrop = document.getElementById('product-modal-backdrop');
    if (backdrop) backdrop.classList.add('open');
  }

  function updateModalPrice() {
    if (!state.selectedProduct) return;
    const unitPrice = state.selectedOption ? state.selectedOption.price : state.selectedProduct.price;
    const total = unitPrice * state.modalQuantity;
    const priceEl = document.getElementById('modal-total-price');
    if (priceEl) priceEl.textContent = `${total} ج.م`;
  }

  function closeProductModal() {
    const backdrop = document.getElementById('product-modal-backdrop');
    if (backdrop) backdrop.classList.remove('open');
    state.selectedProduct = null;
  }

  function openCartDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    if (overlay) overlay.classList.add('open');
  }

  function closeCartDrawer() {
    const overlay = document.getElementById('cart-drawer-overlay');
    if (overlay) overlay.classList.remove('open');
  }

  function openCheckoutModal() {
    closeCartDrawer();
    const modal = document.getElementById('checkout-modal-backdrop');
    if (modal) modal.classList.add('open');
  }

  function closeCheckoutModal() {
    const modal = document.getElementById('checkout-modal-backdrop');
    if (modal) modal.classList.remove('open');
  }

  function openOriginalMenuLightbox(page) {
    const modal = document.getElementById('menu-lightbox-backdrop');
    const img = document.getElementById('lightbox-menu-img');
    const tab1 = document.getElementById('lightbox-tab-1');
    const tab2 = document.getElementById('lightbox-tab-2');

    if (page === 2) {
      if (img) img.src = 'assets/menu-2.jpg';
      if (tab1) tab1.classList.remove('active');
      if (tab2) tab2.classList.add('active');
    } else {
      if (img) img.src = 'assets/menu-1.jpg';
      if (tab1) tab1.classList.add('active');
      if (tab2) tab2.classList.remove('active');
    }

    if (modal) modal.classList.add('open');
  }

  function closeOriginalMenuLightbox() {
    const modal = document.getElementById('menu-lightbox-backdrop');
    if (modal) modal.classList.remove('open');
  }

  // ==========================================
  // معالجة طلب الواتساب المعتمد (WhatsApp Checkout)
  // ==========================================

  function handleCheckoutSubmit(e) {
    e.preventDefault();

    const name = document.getElementById('checkout-name').value.trim();
    const phone = document.getElementById('checkout-phone').value.trim();
    const orderType = document.querySelector('input[name="orderType"]:checked').value;
    const branchId = document.getElementById('checkout-branch').value;
    const address = document.getElementById('checkout-address').value.trim();
    const landmark = document.getElementById('checkout-landmark').value.trim();
    const notes = document.getElementById('checkout-notes').value.trim();

    if (!name) {
      alert('يرجى إدخال اسمك الكريم');
      return;
    }

    if (!phone || phone.length < 10) {
      alert('يرجى إدخال رقم هاتف صحيح');
      return;
    }

    if (orderType === 'delivery' && !address) {
      alert('يرجى إدخال عنوان التوصيل بالتفصيل');
      return;
    }

    const branch = RESTAURANT_CONFIG.branches.find(b => b.id === branchId) || RESTAURANT_CONFIG.branches[0];
    const subtotal = getCartSubtotal();
    const orderTypeText = orderType === 'delivery' ? 'توصيل للمنازل (دليفري)' : 'استلام من المطعم (تيك أواي)';

    // بناء الرسالة المنظمة طبقاً للمواصفات
    let msg = `السلام عليكم، أريد طلبًا من مطعم الأصلي – أصل المشوي.\n\n`;
    msg += `الاسم: ${name}\n`;
    msg += `رقم الهاتف: ${phone}\n`;
    msg += `نوع الطلب: ${orderTypeText}\n`;
    msg += `الفرع المختار: ${branch.name}\n`;

    if (orderType === 'delivery') {
      msg += `العنوان: ${address}\n`;
      if (landmark) msg += `علامة مميزة: ${landmark}\n`;
    }

    msg += `\nتفاصيل الطلب:\n\n`;

    state.cart.forEach((item, index) => {
      msg += `- ${item.productName} × ${item.quantity}\n`;
      if (item.selectedOptionName) {
        msg += `  الحجم/الوزن: ${item.selectedOptionName}\n`;
      }
      if (item.customerNote) {
        msg += `  ملاحظات الصنف: ${item.customerNote}\n`;
      }
      msg += `  السعر: ${item.lineTotal} ج.م\n\n`;
    });

    msg += `الإجمالي الفرعي: ${subtotal} ج.م\n`;
    msg += orderType === 'delivery'
      ? `رسوم التوصيل: (يتم التأكيد من المطعم)\n`
      : `رسوم التوصيل: 0 ج.م (استلام من الفرع)\n`;
    msg += `الإجمالي المبدئي: ${subtotal} ج.م\n`;

    if (notes) {
      msg += `\nملاحظات العميل: ${notes}\n`;
    }

    msg += `\nيرجى تأكيد توافر الأصناف والتكلفة النهائية وموعد الاستلام أو التوصيل.`;

    // توجيه للواتساب
    const targetNumber = branch.whatsapp || RESTAURANT_CONFIG.whatsappNumber;
    const cleanNumber = targetNumber.replace(/\D/g, '');
    const encoded = encodeURIComponent(msg);
    const whatsappUrl = `https://wa.me/${cleanNumber}?text=${encoded}`;

    window.open(whatsappUrl, '_blank');
  }

  function copyOrderMessageToClipboard() {
    const name = document.getElementById('checkout-name').value.trim() || 'عميل كريم';
    const phone = document.getElementById('checkout-phone').value.trim() || '---';
    const orderType = document.querySelector('input[name="orderType"]:checked').value;
    const branchId = document.getElementById('checkout-branch').value;
    const address = document.getElementById('checkout-address').value.trim();
    const notes = document.getElementById('checkout-notes').value.trim();

    const branch = RESTAURANT_CONFIG.branches.find(b => b.id === branchId) || RESTAURANT_CONFIG.branches[0];
    const subtotal = getCartSubtotal();
    const orderTypeText = orderType === 'delivery' ? 'توصيل للمنازل (دليفري)' : 'استلام من المطعم (تيك أواي)';

    let msg = `السلام عليكم، أريد طلبًا من مطعم الأصلي – أصل المشوي.\n\n`;
    msg += `الاسم: ${name}\n`;
    msg += `رقم الهاتف: ${phone}\n`;
    msg += `نوع الطلب: ${orderTypeText}\n`;
    msg += `الفرع المختار: ${branch.name}\n`;
    if (orderType === 'delivery') msg += `العنوان: ${address}\n`;

    msg += `\nتفاصيل الطلب:\n\n`;
    state.cart.forEach(item => {
      msg += `- ${item.productName} × ${item.quantity} (${item.lineTotal} ج.م)\n`;
      if (item.selectedOptionName) msg += `  الحجم: ${item.selectedOptionName}\n`;
    });

    msg += `\nالإجمالي الفرعي: ${subtotal} ج.م\n`;
    msg += `رسوم التوصيل: (يتم التأكيد من المطعم)\n`;
    if (notes) msg += `ملاحظات: ${notes}\n`;

    navigator.clipboard.writeText(msg).then(() => {
      const btn = document.getElementById('copy-msg-btn');
      if (btn) {
        btn.textContent = '✔ تم نسخ الرسالة بنجاح!';
        setTimeout(() => {
          btn.textContent = '📋 نسخ نص الطلب يدوياً';
        }, 2500);
      }
    });
  }

  // ==========================================
  // ربط الأحداث (Event Listeners)
  // ==========================================

  function setupEventListeners() {
    // بحث المنيو
    const searchInput = document.getElementById('menu-search-input');
    const clearBtn = document.getElementById('clear-search-btn');

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        state.searchQuery = e.target.value;
        if (clearBtn) clearBtn.style.display = state.searchQuery ? 'block' : 'none';
        renderMenuItems();
      });
    }

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        if (searchInput) searchInput.value = '';
        state.searchQuery = '';
        clearBtn.style.display = 'none';
        renderMenuItems();
      });
    }

    // أزرار زيادة وتقليل كمية الصنف في المودال
    const plusBtn = document.getElementById('modal-qty-plus');
    const minusBtn = document.getElementById('modal-qty-minus');

    if (plusBtn) {
      plusBtn.addEventListener('click', () => {
        state.modalQuantity++;
        document.getElementById('modal-qty-val').textContent = state.modalQuantity;
        updateModalPrice();
      });
    }

    if (minusBtn) {
      minusBtn.addEventListener('click', () => {
        if (state.modalQuantity > 1) {
          state.modalQuantity--;
          document.getElementById('modal-qty-val').textContent = state.modalQuantity;
          updateModalPrice();
        }
      });
    }

    // زر إضافة الصنف من المودال للسلة
    const addModalBtn = document.getElementById('modal-add-to-cart-btn');
    if (addModalBtn) {
      addModalBtn.addEventListener('click', () => {
        if (!state.selectedProduct) return;
        const note = (document.getElementById('modal-customer-note').value || '').trim();
        addToCart(state.selectedProduct, state.modalQuantity, state.selectedOption, note);
        closeProductModal();
      });
    }

    // نوع الطلب (توصيل / استلام) في فورم الشيك أوت
    const orderTypeRadios = document.querySelectorAll('input[name="orderType"]');
    orderTypeRadios.forEach(radio => {
      radio.addEventListener('change', (e) => {
        const addressGroup = document.getElementById('checkout-address-group');
        if (addressGroup) {
          addressGroup.style.display = e.target.value === 'delivery' ? 'block' : 'none';
        }
      });
    });

    // سابميت فورم الشيك أوت
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
      checkoutForm.addEventListener('submit', handleCheckoutSubmit);
    }

    // منيو الموبايل
    const mobileBtn = document.getElementById('mobile-menu-toggle');
    const mobilePanel = document.getElementById('mobile-nav-panel');
    if (mobileBtn && mobilePanel) {
      mobileBtn.addEventListener('click', () => {
        mobilePanel.classList.toggle('open');
      });
    }
  }

  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  // ==========================================
  // تعريض الدوال العامة للنطاق window
  // ==========================================

  window.alAslyApp = {
    setCategory: function (catId) {
      state.activeCategory = catId;
      renderCategoriesNav();
      renderMenuItems();
      const el = document.getElementById('menu-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    },
    setPlatterFilter: function (type) {
      state.platterFilter = type;
      document.querySelectorAll('.filter-tab-btn').forEach(b => {
        b.classList.toggle('active', b.dataset.filter === type);
      });
      renderPlatters();
    },
    quickAdd: function (productId) {
      const product = PRODUCTS.find(p => p.id === productId);
      if (product) addToCart(product, 1, null, '');
    },
    openProductModal: openProductModal,
    closeProductModal: closeProductModal,
    selectModalOption: function (optionId) {
      if (!state.selectedProduct || !state.selectedProduct.options) return;
      const opt = state.selectedProduct.options.find(o => o.id === optionId);
      if (opt) {
        state.selectedOption = opt;
        // إعادة تنشيط الزر
        const btns = document.querySelectorAll('#modal-options-container button');
        btns.forEach(b => {
          b.className = 'btn btn-secondary';
        });
        event.currentTarget.className = 'btn btn-primary';
        updateModalPrice();
      }
    },
    openCart: openCartDrawer,
    closeCart: closeCartDrawer,
    changeQty: updateItemQuantity,
    removeItem: removeItemFromCart,
    clearCart: clearCart,
    openCheckout: openCheckoutModal,
    closeCheckout: closeCheckoutModal,
    copyOrderMsg: copyOrderMessageToClipboard,
    openLightbox: openOriginalMenuLightbox,
    closeLightbox: closeOriginalMenuLightbox
  };

})();

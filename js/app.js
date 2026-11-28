(() => {
  "use strict";

  const CART_KEY = "eshop-cart-v2";
  const LEGACY_CART_KEY = "cart";
  const SHIPPING_FEE = 5;
  const TAX_RATE = 0.05;
  const $ = (selector) => document.querySelector(selector);
  let cart = loadCart();
  let toastTimeout;

  function loadCart() {
    // Support the original project's "cart" key while validating saved data.
    try {
      const raw = localStorage.getItem(CART_KEY) ?? localStorage.getItem(LEGACY_CART_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) return [];
      return parsed.map((item) => {
        const product = window.PRODUCTS.find((entry) => entry.id === Number(item.id));
        const quantity = Number(item.quantity);
        if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) return null;
        return { ...product, quantity };
      }).filter(Boolean);
    } catch (error) {
      console.warn("Saved cart could not be read; starting with an empty cart.", error);
      return [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
      localStorage.removeItem(LEGACY_CART_KEY);
    } catch (error) {
      showToast("Could not save your cart in this browser.");
      console.error("Cart persistence failed:", error);
    }
  }

  function money(value) {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(value);
  }

  function subtotal() {
    return cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  function totals() {
    const sub = subtotal();
    const shipping = sub > 0 ? SHIPPING_FEE : 0;
    const tax = sub * TAX_RATE;
    return { sub, shipping, tax, total: sub + shipping + tax };
  }

  function showToast(message) {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => toast.classList.remove("show"), 2200);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function renderProducts() {
    const query = $("#search-input").value.trim().toLowerCase();
    const category = $("#category-filter").value;
    const maxPrice = Number($("#price-filter").value);
    const sort = $("#sort-filter").value;
    let visible = window.PRODUCTS.filter((product) =>
      product.name.toLowerCase().includes(query) &&
      (category === "all" || product.category === category) &&
      product.price <= maxPrice
    );
    if (sort === "price-low") visible.sort((a, b) => a.price - b.price);
    if (sort === "price-high") visible.sort((a, b) => b.price - a.price);
    if (sort === "name") visible.sort((a, b) => a.name.localeCompare(b.name));

    const grid = $("#product-grid");
    grid.replaceChildren();
    visible.forEach((product) => {
      const card = createElement("article", "product-card");
      const imageWrap = createElement("div", "product-image-wrap");
      const image = document.createElement("img");
      image.src = product.image;
      image.alt = product.name;
      image.loading = "lazy";
      image.onerror = () => { image.onerror = null; image.src = "https://placehold.co/400x300?text=Image+unavailable"; };
      imageWrap.append(image);
      const info = createElement("div", "product-info");
      info.append(createElement("span", "product-category", product.category));
      info.append(createElement("h3", "", product.name));
      const bottom = createElement("div", "product-bottom");
      bottom.append(createElement("span", "product-price", money(product.price)));
      const add = createElement("button", "button", "Add to cart");
      add.type = "button";
      add.dataset.add = String(product.id);
      bottom.append(add);
      info.append(bottom);
      card.append(imageWrap, info);
      grid.append(card);
    });
    $("#results-count").textContent = `${visible.length} product${visible.length === 1 ? "" : "s"}`;
    $("#no-products").hidden = visible.length !== 0;
  }

  function renderCart() {
    $("#cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
    const container = $("#cart-content");
    container.replaceChildren();
    if (cart.length === 0) {
      const empty = createElement("div", "empty-cart");
      empty.append(createElement("h3", "", "Your cart is empty"));
      empty.append(createElement("p", "muted", "Add a few products and they will appear here."));
      const shop = createElement("button", "button", "Browse products");
      shop.type = "button";
      shop.dataset.view = "home";
      empty.append(shop);
      container.append(empty);
      return;
    }

    const layout = createElement("div", "cart-layout");
    const list = createElement("div", "cart-list");
    cart.forEach((item) => {
      const row = createElement("div", "cart-row");
      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.name;
      image.onerror = () => { image.onerror = null; image.src = "https://placehold.co/100x100?text=Image"; };
      const details = createElement("div");
      details.append(createElement("h3", "", item.name));
      details.append(createElement("p", "", money(item.price) + " each"));
      const quantity = createElement("div", "quantity-control");
      const minus = createElement("button", "", "−");
      minus.type = "button"; minus.dataset.quantity = String(item.id); minus.dataset.change = "-1";
      minus.setAttribute("aria-label", "Decrease " + item.name + " quantity");
      const count = createElement("span", "", String(item.quantity));
      const plus = createElement("button", "", "+");
      plus.type = "button"; plus.dataset.quantity = String(item.id); plus.dataset.change = "1";
      plus.setAttribute("aria-label", "Increase " + item.name + " quantity");
      quantity.append(minus, count, plus);
      const remove = createElement("button", "remove-button", "Remove");
      remove.type = "button"; remove.dataset.remove = String(item.id);
      row.append(image, details, quantity, remove);
      list.append(row);
    });
    const summary = createSummary(true);
    layout.append(list, summary);
    container.append(layout);
    const clear = createElement("button", "text-button clear-cart", "Clear cart");
    clear.type = "button"; clear.id = "clear-cart";
    container.append(clear);
  }

  function createSummary(withCheckout) {
    const values = totals();
    const card = createElement("aside", "summary-card");
    card.append(createElement("h3", "", "Order summary"));
    const lines = [
      ["Subtotal", money(values.sub)],
      ["Shipping", values.shipping === 0 ? "—" : money(values.shipping)],
      ["Estimated tax (5%)", money(values.tax)]
    ];
    lines.forEach(([label, value]) => {
      const line = createElement("div", "summary-line");
      line.append(createElement("span", "", label), createElement("span", "", value));
      card.append(line);
    });
    const total = createElement("div", "summary-line total");
    total.append(createElement("span", "", "Total"), createElement("span", "", money(values.total)));
    card.append(total);
    if (withCheckout) {
      const checkout = createElement("button", "button button-full", "Proceed to checkout");
      checkout.type = "button"; checkout.dataset.view = "checkout";
      card.append(checkout);
    }
    return card;
  }

  function renderCheckoutSummary() {
    const target = $("#checkout-summary");
    target.replaceChildren(createSummary(false));
    // createSummary returns an aside; nest its contents to preserve the checkout column.
    const nested = target.firstElementChild;
    target.replaceChildren(...nested.childNodes);
  }

  function setView(view) {
    $("#hero").hidden = view !== "home";
    document.querySelectorAll("[data-page]").forEach((section) => {
      section.hidden = section.dataset.page !== view;
    });
    if (view === "cart") renderCart();
    if (view === "checkout") {
      if (cart.length === 0) { setView("cart"); showToast("Your cart is empty."); return; }
      renderCheckoutSummary();
    }
    if (view === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    else window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function addToCart(id) {
    const product = window.PRODUCTS.find((item) => item.id === id);
    if (!product) return;
    const existing = cart.find((item) => item.id === id);
    if (existing) existing.quantity = Math.min(existing.quantity + 1, 99);
    else cart.push({ ...product, quantity: 1 });
    saveCart();
    renderCart();
    showToast(product.name + " added to cart.");
  }

  function changeQuantity(id, delta) {
    const item = cart.find((entry) => entry.id === id);
    if (!item) return;
    item.quantity += delta;
    if (item.quantity <= 0) cart = cart.filter((entry) => entry.id !== id);
    saveCart();
    renderCart();
  }

  function removeFromCart(id) {
    cart = cart.filter((item) => item.id !== id);
    saveCart();
    renderCart();
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (!event.currentTarget.reportValidity()) return;
    if (cart.length === 0) { setView("cart"); return; }
    const reference = "ESH-" + Date.now().toString().slice(-8);
    $("#order-reference").textContent = "Demo order reference: " + reference;
    cart = [];
    saveCart();
    renderCart();
    event.currentTarget.reset();
    setView("success");
  }

  document.addEventListener("click", (event) => {
    const viewButton = event.target.closest("[data-view]");
    if (viewButton) { event.preventDefault(); setView(viewButton.dataset.view); return; }
    const addButton = event.target.closest("[data-add]");
    if (addButton) { addToCart(Number(addButton.dataset.add)); return; }
    const quantityButton = event.target.closest("[data-quantity]");
    if (quantityButton) { changeQuantity(Number(quantityButton.dataset.quantity), Number(quantityButton.dataset.change)); return; }
    const removeButton = event.target.closest("[data-remove]");
    if (removeButton) { removeFromCart(Number(removeButton.dataset.remove)); return; }
    if (event.target.closest("#clear-cart")) { cart = []; saveCart(); renderCart(); }
  });

  $("#search-input").addEventListener("input", renderProducts);
  $("#category-filter").addEventListener("change", renderProducts);
  $("#sort-filter").addEventListener("change", renderProducts);
  $("#price-filter").addEventListener("input", (event) => {
    $("#price-value").textContent = money(Number(event.target.value));
    renderProducts();
  });
  $("#checkout-form").addEventListener("submit", handleSubmit);
  $("#continue-shopping").addEventListener("click", () => setView("home"));
  $("#year").textContent = new Date().getFullYear();
  $("#price-value").textContent = money(Number($("#price-filter").value));
  renderProducts();
  renderCart();
  setView("home");
})();

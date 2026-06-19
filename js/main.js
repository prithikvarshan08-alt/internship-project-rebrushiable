/* =========================================================
   RefurbHub - Main
   Page bootstrapping: render header/footer, products, cart, etc.
   ========================================================= */

/* ---------- Inject shared header & footer ---------- */
async function injectComponent(selector, file) {
  const host = document.querySelector(selector);
  if (!host) return;
  try {
    const res = await fetch(file);
    host.innerHTML = await res.text();
  } catch (e) {
    console.error("Failed to load component:", file, e);
  }
}

/* ---------- Render product card ---------- */
function productCardHTML(p) {
  const stockTag =
    p.stock_status === "low_stock"
      ? `<span class="badge-stock low">Low stock</span>`
      : p.stock_status === "out_of_stock"
        ? `<span class="badge-stock low">Sold out</span>`
        : `<span class="badge-stock">In stock</span>`;

  return `
    <article class="product-card">
      <a class="product-media" href="product.html?id=${p.id}" aria-label="${p.title}">
        <span class="badge badge-discount">-${p.discount_percent}%</span>
        ${stockTag}
        <img src="${p.featured_image}" alt="${p.title} – certified refurbished" loading="lazy"
             onerror="this.src='assets/images/placeholder.svg'">
      </a>
      <div class="product-info">
        <span class="product-category">${p.category}</span>
        <a href="product.html?id=${p.id}" class="product-title">${p.title}</a>
        <div class="price-row">
          <span class="price-sale">${formatPrice(p.sale_price)}</span>
          <span class="price-original">${formatPrice(p.original_price)}</span>
        </div>
        <span class="warranty">${p.warranty_months}-month warranty</span>
        <button class="add-cart-btn" data-add="${p.id}">Add to Cart</button>
      </div>
    </article>`;
}

/* ---------- Render category pills ---------- */
function renderPills(active = "All") {
  const host = document.querySelector("[data-pills]");
  if (!host) return;
  host.innerHTML = CATEGORIES.map(c =>
    `<button class="pill ${c === active ? "active" : ""}" data-cat="${c}">${c}</button>`
  ).join("");
  host.addEventListener("click", (e) => {
    const btn = e.target.closest(".pill");
    if (!btn) return;
    const cat = btn.dataset.cat;
    if (cat === "All") location.href = "index.html";
    else location.href = `index.html?category=${encodeURIComponent(cat)}`;
  });
}

/* ---------- Render product grid ---------- */
function renderGrid() {
  const host = document.querySelector("[data-grid]");
  if (!host) return;
  const cat  = getQuery("category");
  const sort = (document.querySelector("[data-sort]") || {}).value || "featured";
  let list = [...PRODUCTS];
  if (cat && cat !== "All") list = list.filter(p => p.category === cat);
  switch (sort) {
    case "price-asc":  list.sort((a,b) => a.sale_price - b.sale_price); break;
    case "price-desc": list.sort((a,b) => b.sale_price - a.sale_price); break;
    case "discount":   list.sort((a,b) => b.discount_percent - a.discount_percent); break;
  }
  host.innerHTML = list.length
    ? list.map(productCardHTML).join("")
    : `<p>No products in this category.</p>`;
  const title = document.querySelector("[data-grid-title]");
  if (title) title.textContent = cat && cat !== "All" ? cat : "All Products";
}

/* ---------- Product detail page ---------- */
function renderProductDetail() {
  const host = document.querySelector("[data-product-detail]");
  if (!host) return;
  const id = getQuery("id");
  const p = PRODUCTS.find(x => x.id === id);
  if (!p) { host.innerHTML = `<p>Product not found. <a href="index.html">Browse all</a></p>`; return; }
  document.title = `${p.title} – RefurbHub`;
  host.innerHTML = `
    <div class="product-detail">
      <div class="gallery">
        <img src="${p.featured_image}" alt="${p.title} – certified refurbished"
             onerror="this.src='assets/images/placeholder.svg'">
      </div>
      <div>
        <span class="product-category">${p.category}</span>
        <h1>${p.title}</h1>
        <div class="price-row" style="margin:12px 0 8px">
          <span class="price-sale" style="font-size:1.8rem">${formatPrice(p.sale_price)}</span>
          <span class="price-original">${formatPrice(p.original_price)}</span>
          <span class="badge badge-discount" style="position:static">-${p.discount_percent}%</span>
        </div>
        <p>${p.short_description}</p>
        <ul class="feature-list">
          <li>Certified refurbished, Grade A condition</li>
          <li>${p.warranty_months}-month limited warranty</li>
          <li>Free shipping &amp; 30-day returns</li>
          <li>Genuine accessories included</li>
        </ul>
        <button class="btn btn-primary" data-add="${p.id}" style="background:linear-gradient(135deg,var(--hero-from),var(--hero-to));color:#0a0f1e">
          Add to Cart
        </button>
      </div>
    </div>`;
}

/* ---------- Cart page ---------- */
function renderCart() {
  const host = document.querySelector("[data-cart]");
  if (!host) return;
  const items = getCart().map(i => ({ ...i, product: PRODUCTS.find(p => p.id === i.id) })).filter(i => i.product);
  if (!items.length) {
    host.innerHTML = `<p>Your cart is empty. <a href="index.html">Continue shopping</a>.</p>`;
    return;
  }
  const subtotal = items.reduce((s, i) => s + i.product.sale_price * i.qty, 0);
  const shipping = subtotal > 200 ? 0 : 15;
  const total = subtotal + shipping;
  host.innerHTML = `
    <div class="cart-list">
      ${items.map(i => `
        <div class="cart-item">
          <img src="${i.product.featured_image}" alt="${i.product.title}">
          <div>
            <div style="font-weight:600">${i.product.title}</div>
            <div class="warranty">${formatPrice(i.product.sale_price)} each</div>
          </div>
          <div class="qty">
            <button class="icon-btn" data-qty-dec="${i.id}">−</button>
            <span style="margin:0 10px">${i.qty}</span>
            <button class="icon-btn" data-qty-inc="${i.id}">+</button>
          </div>
          <button class="icon-btn remove" data-remove="${i.id}" aria-label="Remove">✕</button>
        </div>`).join("")}
    </div>
    <div class="cart-summary">
      <div class="row"><span>Subtotal</span><span>${formatPrice(subtotal)}</span></div>
      <div class="row"><span>Shipping</span><span>${shipping === 0 ? "Free" : formatPrice(shipping)}</span></div>
      <div class="row total"><span>Total</span><span>${formatPrice(total)}</span></div>
      <a href="checkout.html" class="btn btn-primary" style="width:100%;justify-content:center;margin-top:16px;background:linear-gradient(135deg,var(--hero-from),var(--hero-to));color:#0a0f1e">
        Proceed to Checkout
      </a>
    </div>`;
}

/* ---------- Global click handlers ---------- */
document.addEventListener("click", (e) => {
  const add = e.target.closest("[data-add]");
  if (add) { addToCart(add.dataset.add); return; }
  const rm = e.target.closest("[data-remove]");
  if (rm) { removeFromCart(rm.dataset.remove); renderCart(); return; }
  const inc = e.target.closest("[data-qty-inc]");
  if (inc) { const id = inc.dataset.qtyInc; setQty(id, (getCart().find(i=>i.id===id)?.qty||1)+1); renderCart(); return; }
  const dec = e.target.closest("[data-qty-dec]");
  if (dec) { const id = dec.dataset.qtyDec; setQty(id, (getCart().find(i=>i.id===id)?.qty||1)-1); renderCart(); return; }
});

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", async () => {
  // Determine path prefix for components/assets when in /pages/
  const inPages = location.pathname.includes("/pages/");
  const prefix = inPages ? "../" : "";
  await injectComponent("[data-include='header']", `${prefix}components/header.html`);
  await injectComponent("[data-include='footer']", `${prefix}components/footer.html`);

  // Fix component links if loaded from /pages/
  if (inPages) {
    document.querySelectorAll("[data-include] a[href]").forEach(a => {
      const href = a.getAttribute("href");
      if (!href.startsWith("http") && !href.startsWith("#") && !href.startsWith("../")) {
        a.setAttribute("href", `../${href}`);
      }
    });
  }

  // Mobile nav toggle
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-menu-toggle]")) {
      document.querySelector(".main-nav")?.classList.toggle("open");
    }
  });

  updateCartBadge();
  renderPills(getQuery("category") || "All");
  renderGrid();
  renderProductDetail();
  renderCart();

  document.querySelector("[data-sort]")?.addEventListener("change", renderGrid);
});

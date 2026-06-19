/* =========================================================
   RefurbHub - Utilities
   Cart persistence, formatting, product data
   ========================================================= */

/* --- Product catalog (mirrors src/data/products.ts) --- */
const img = (id, w = 800) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const CATEGORIES = [
  "All","Mobiles","Laptops","Tablets","Smart Watches",
  "Headphones","Cameras","TVs","Gaming Consoles","Home Appliances","Accessories"
];

const PRODUCTS = [
  { id:"p1",  title:"iPhone 14 Pro 256GB",        category:"Mobiles",          original_price:1099, sale_price:729,  discount_percent:34, warranty_months:6,  stock_status:"in_stock", short_description:"Certified refurbished, Grade A. Includes charger.", featured_image: img("1592286927505-1def25115558") },
  { id:"p2",  title:'MacBook Pro 14" M2',         category:"Laptops",          original_price:1999, sale_price:1499, discount_percent:25, warranty_months:12, stock_status:"in_stock", short_description:"M2 Pro chip, 16GB RAM, 512GB SSD.", featured_image: img("1517336714731-489689fd1ca8") },
  { id:"p3",  title:"iPad Air 5th Gen",           category:"Tablets",          original_price:749,  sale_price:519,  discount_percent:31, warranty_months:6,  stock_status:"in_stock", short_description:'10.9" Liquid Retina, M1 chip.', featured_image: img("1561154464-82e9adf32764") },
  { id:"p4",  title:"Apple Watch Series 8",       category:"Smart Watches",    original_price:499,  sale_price:299,  discount_percent:40, warranty_months:6,  stock_status:"low_stock", short_description:"GPS, 45mm, aluminum case.", featured_image: img("1546868871-7041f2a55e12") },
  { id:"p5",  title:"Sony WH-1000XM5",            category:"Headphones",       original_price:399,  sale_price:249,  discount_percent:38, warranty_months:6,  stock_status:"in_stock", short_description:"Industry-leading noise canceling.", featured_image: img("1583394838336-acd977736f90") },
  { id:"p6",  title:"Canon EOS R6 Mark II",       category:"Cameras",          original_price:2499, sale_price:1799, discount_percent:28, warranty_months:12, stock_status:"in_stock", short_description:"Full-frame mirrorless, 24MP.", featured_image: img("1502920917128-1aa500764cbd") },
  { id:"p7",  title:'Samsung 55" OLED 4K TV',     category:"TVs",              original_price:1799, sale_price:1099, discount_percent:39, warranty_months:12, stock_status:"in_stock", short_description:"S95B OLED, Quantum HDR.", featured_image: img("1593359677879-a4bb92f829d1") },
  { id:"p8",  title:"PlayStation 5 Console",      category:"Gaming Consoles",  original_price:549,  sale_price:399,  discount_percent:27, warranty_months:6,  stock_status:"low_stock", short_description:"Disc edition, controller included.", featured_image: img("1606144042614-b2417e99c4e3") },
  { id:"p9",  title:"Dyson V11 Cordless Vacuum",  category:"Home Appliances",  original_price:699,  sale_price:399,  discount_percent:43, warranty_months:12, stock_status:"in_stock", short_description:"60-min runtime, HEPA filtration.", featured_image: img("1558317374-067fb5f30001") },
  { id:"p10", title:"AirPods Pro 2nd Gen",        category:"Accessories",      original_price:249,  sale_price:169,  discount_percent:32, warranty_months:6,  stock_status:"in_stock", short_description:"Active noise cancellation, USB-C.", featured_image: img("1572569511254-d8f925fe2cbb") },
  { id:"p11", title:"Galaxy S23 Ultra 512GB",     category:"Mobiles",          original_price:1379, sale_price:899,  discount_percent:35, warranty_months:6,  stock_status:"in_stock", short_description:"200MP camera, S Pen included.", featured_image: img("1610945415295-d9bbf067e59c") },
  { id:"p12", title:"Dell XPS 15 Laptop",         category:"Laptops",          original_price:1899, sale_price:1199, discount_percent:37, warranty_months:12, stock_status:"in_stock", short_description:"i7, 16GB, 512GB, OLED.", featured_image: img("1496181133206-80ce9b88a853") },
  { id:"p13", title:"Samsung Galaxy Tab S8",      category:"Tablets",          original_price:699,  sale_price:449,  discount_percent:36, warranty_months:6,  stock_status:"in_stock", short_description:'11" 120Hz, S Pen included.', featured_image: img("1544244015-0df4b3ffc6b0") },
  { id:"p14", title:"Garmin Fenix 7",             category:"Smart Watches",    original_price:699,  sale_price:479,  discount_percent:31, warranty_months:6,  stock_status:"in_stock", short_description:"Multisport GPS, solar charging.", featured_image: img("1579586337278-3befd40fd17a") },
  { id:"p15", title:"Bose QuietComfort 45",       category:"Headphones",       original_price:329,  sale_price:199,  discount_percent:40, warranty_months:6,  stock_status:"in_stock", short_description:"World-class noise cancellation.", featured_image: img("1545127398-14699f92334b") },
  { id:"p16", title:"Sony A7 IV Mirrorless",      category:"Cameras",          original_price:2499, sale_price:1899, discount_percent:24, warranty_months:12, stock_status:"low_stock", short_description:"33MP full-frame, 4K60p.", featured_image: img("1606986628253-49eb04ea3b41") },
  { id:"p17", title:'LG 65" C2 OLED TV',          category:"TVs",              original_price:2299, sale_price:1499, discount_percent:35, warranty_months:12, stock_status:"in_stock", short_description:"Dolby Vision IQ, α9 Gen 5.", featured_image: img("1593784991095-a205069470b6") },
  { id:"p18", title:"Xbox Series X",              category:"Gaming Consoles",  original_price:499,  sale_price:369,  discount_percent:26, warranty_months:6,  stock_status:"in_stock", short_description:"1TB SSD, 4K 120Hz gaming.", featured_image: img("1621259182978-fbf93132d53d") },
  { id:"p19", title:"Nespresso Vertuo Plus",      category:"Home Appliances",  original_price:199,  sale_price:119,  discount_percent:40, warranty_months:12, stock_status:"in_stock", short_description:"Centrifusion brewing tech.", featured_image: img("1572119865084-43c285814d63") },
  { id:"p20", title:"Magic Keyboard for iPad",    category:"Accessories",      original_price:299,  sale_price:179,  discount_percent:40, warranty_months:6,  stock_status:"in_stock", short_description:"Floating design, trackpad.", featured_image: img("1587829741301-dc798b83add3") },
];

/* --- Formatting --- */
const formatPrice = (n) => `$${n.toLocaleString("en-US")}`;

/* --- Cart (localStorage) --- */
const CART_KEY = "refurbhub_cart";
function getCart() {
  try { return JSON.parse(localStorage.getItem(CART_KEY)) || []; }
  catch { return []; }
}
function saveCart(items) {
  localStorage.setItem(CART_KEY, JSON.stringify(items));
  updateCartBadge();
}
function addToCart(productId, qty = 1) {
  const cart = getCart();
  const existing = cart.find(i => i.id === productId);
  if (existing) existing.qty += qty;
  else cart.push({ id: productId, qty });
  saveCart(cart);
  toast(`Added to cart`);
}
function removeFromCart(productId) {
  saveCart(getCart().filter(i => i.id !== productId));
}
function setQty(productId, qty) {
  const cart = getCart();
  const item = cart.find(i => i.id === productId);
  if (!item) return;
  item.qty = Math.max(1, qty);
  saveCart(cart);
}
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function updateCartBadge() {
  const el = document.querySelector("[data-cart-count]");
  if (el) el.textContent = cartCount();
}

/* --- Query string helper --- */
function getQuery(name) {
  return new URLSearchParams(location.search).get(name);
}

/* --- Toast notification --- */
function toast(msg) {
  let host = document.getElementById("toast-host");
  if (!host) {
    host = document.createElement("div");
    host.id = "toast-host";
    Object.assign(host.style, {
      position: "fixed", bottom: "24px", right: "24px",
      display: "flex", flexDirection: "column", gap: "8px", zIndex: "1000"
    });
    document.body.appendChild(host);
  }
  const t = document.createElement("div");
  t.textContent = msg;
  Object.assign(t.style, {
    background: "#182241", color: "#e6ebf5", padding: "12px 18px",
    border: "1px solid #243056", borderRadius: "10px",
    boxShadow: "0 8px 24px rgba(0,0,0,.4)", opacity: "0",
    transform: "translateY(8px)", transition: "all .25s"
  });
  host.appendChild(t);
  requestAnimationFrame(() => { t.style.opacity = "1"; t.style.transform = "translateY(0)"; });
  setTimeout(() => { t.style.opacity = "0"; setTimeout(() => t.remove(), 250); }, 2000);
}

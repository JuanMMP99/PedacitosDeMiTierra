/* =============================================
   CASA TILCAJETE — main.js
   ============================================= */

const WHATSAPP_NUM = "529512345678";

let cart = [];
let currentProduct = null;
let currentLang = "es";
let locales = {};

// Cargar idiomas
function loadLocales() {
  if (typeof LOCALE_ES !== 'undefined') locales.es = LOCALE_ES;
  if (typeof LOCALE_EN !== 'undefined') locales.en = LOCALE_EN;
}

function t(key) {
  const keys = key.split('.');
  let value = locales[currentLang];
  for (const k of keys) {
    if (value === undefined) return key;
    value = value[k];
  }
  return value !== undefined ? value : key;
}

function setLanguage(lang) {
  if (!locales[lang]) return;
  currentLang = lang;
  localStorage.setItem("preferredLang", lang);

  // Actualizar elementos estáticos
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const translation = t(key);
    if (translation && translation !== key) {
      if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") {
        if (el.hasAttribute("placeholder")) {
          el.placeholder = translation;
        }
      } else {
        el.textContent = translation;
      }
    }
  });

  // Actualizar placeholders
  const placeholders = {
    visitName: t("visit.form.name"),
    visitMessage: t("visit.form.placeholder"),
    buyName: t("buyModal.namePlaceholder"),
    buyEmail: t("buyModal.emailPlaceholder"),
    buyCity: t("buyModal.cityPlaceholder"),
    buyNote: t("buyModal.notePlaceholder"),
    buyPhone: t("buyModal.phonePlaceholder")
  };
  for (const [id, placeholder] of Object.entries(placeholders)) {
    const el = document.getElementById(id);
    if (el && placeholder && placeholder !== id) {
      el.placeholder = placeholder;
    }
  }

  // Actualizar select options
  const shippingNo = document.querySelector('#buyShipping option[value="no"]');
  const shippingYes = document.querySelector('#buyShipping option[value="si"]');
  if (shippingNo) shippingNo.textContent = t("buyModal.shippingNo");
  if (shippingYes) shippingYes.textContent = t("buyModal.shippingYes");

  // Recargar elementos dinámicos
  renderCatalog();
  renderGallery();
  updateCartUI();

  // Actualizar título
  document.title = `Casa Tilcajete — ${t("nav.logo")}`;
}

// NAV scroll
const nav = document.getElementById("nav");
window.addEventListener("scroll", () => {
  nav.classList.toggle("scrolled", window.scrollY > 40);
});

// Burger menu
const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");
if (burger) {
  burger.addEventListener("click", () => navLinks.classList.toggle("open"));
  navLinks.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => navLinks.classList.remove("open"))
  );
}

function formatPrice(n) {
  return "$" + n.toLocaleString("es-MX") + " MXN";
}

function renderCatalog() {
  const grid = document.getElementById("catalogGrid");
  if (!grid) return;

  grid.innerHTML = ALEBRIJES.map(
    (p) => `
    <article class="card ${!p.disponible ? "card--agotado" : ""}" data-id="${p.id}">
      <div class="card__img-wrap">
        <img src="${p.imagen}" alt="${p.nombre}" loading="lazy" />
        <span class="card__badge ${!p.disponible ? "card__badge--agotado" : ""}">${p.disponible ? p.categoria : t("catalog.outOfStock")}</span>
      </div>
      <div class="card__body">
        <p class="card__artesano">${p.artesano}</p>
        <h3 class="card__name">${p.nombre}</h3>
        <p class="card__desc">${p.descripcion}</p>
        <div class="card__footer">
          <div class="card__price">${formatPrice(p.precio)}<span> MXN</span></div>
          <div class="card__btns">
            ${
              p.disponible
                ? `
              <button class="btn-add" onclick="addToCart(${p.id})" title="${t("catalog.btnCart")}">🛒 ${t("catalog.btnCart")}</button>
              <button class="btn-buy" onclick="openBuyModal(${p.id})">${t("catalog.btnBuy")}</button>
            `
                : `<span style="color:#999;font-size:.85rem;font-style:italic">${t("catalog.unavailable")}</span>`
            }
          </div>
        </div>
      </div>
    </article>
  `).join("");
}

function renderGallery() {
  const grid = document.getElementById("galleryGrid");
  if (!grid) return;

  const titlesList = [
    t("galleryItems.tallado"),
    t("galleryItems.colores"),
    t("galleryItems.madera"),
    t("galleryItems.pintura"),
    t("galleryItems.taller"),
    t("galleryItems.detalle"),
  ];

  grid.innerHTML = GALERIA.map(
    (img, i) => `
    <div class="gallery-item" onclick="openLightbox(${i})">
      <img src="${img.src}" alt="${img.alt}" loading="lazy" />
      <div class="gallery-item__overlay">
        <span>${titlesList[i] || img.titulo}</span>
      </div>
    </div>
  `).join("");
}

// Lightbox
let lightbox;
function openLightbox(idx) {
  if (!lightbox) {
    lightbox = document.createElement("div");
    lightbox.className = "lightbox";
    lightbox.innerHTML = `
      <button class="lightbox__close" onclick="closeLightbox()">✕</button>
      <img id="lightboxImg" src="" alt="" />
    `;
    lightbox.addEventListener("click", (e) => {
      if (e.target === lightbox) closeLightbox();
    });
    document.body.appendChild(lightbox);
  }
  document.getElementById("lightboxImg").src = GALERIA[idx].src;
  document.getElementById("lightboxImg").alt = GALERIA[idx].alt;
  lightbox.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeLightbox() {
  if (lightbox) lightbox.classList.remove("active");
  document.body.style.overflow = "";
}

// Carrito
function addToCart(id) {
  const product = ALEBRIJES.find((p) => p.id === id);
  if (!product || !product.disponible) return;
  const existing = cart.find((i) => i.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ ...product, qty: 1 });
  }
  updateCartUI();
  showToast(`"${product.nombre}" ${t("toast.added")}`);
}

function removeFromCart(id) {
  cart = cart.filter((i) => i.id !== id);
  updateCartUI();
}

function changeQty(id, delta) {
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.qty = Math.max(1, item.qty + delta);
  updateCartUI();
}

function updateCartUI() {
  const count = cart.reduce((s, i) => s + i.qty, 0);
  const cartCount = document.getElementById("cartCount");
  if (cartCount) cartCount.textContent = count;

  const itemsEl = document.getElementById("cartItems");
  const footer = document.getElementById("cartFooter");

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = `<p class="cart-empty">${t("cart.empty")}</p>`;
    if (footer) footer.style.display = "none";
    return;
  }

  if (footer) footer.style.display = "block";
  itemsEl.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-item">
      <img src="${item.imagen}" alt="${item.nombre}" />
      <div class="cart-item__info">
        <div class="cart-item__name">${item.nombre}</div>
        <div class="cart-item__price">${formatPrice(item.precio)}</div>
        <div class="cart-item__qty">
          <button class="qty-btn" onclick="changeQty(${item.id}, -1)">−</button>
          <span>${item.qty}</span>
          <button class="qty-btn" onclick="changeQty(${item.id}, +1)">+</button>
        </div>
      </div>
      <button class="cart-item__remove" onclick="removeFromCart(${item.id})" title="${t("buttons.remove")}">🗑</button>
    </div>
  `)
    .join("");

  const total = cart.reduce((s, i) => s + i.precio * i.qty, 0);
  const cartTotal = document.getElementById("cartTotal");
  if (cartTotal) cartTotal.textContent = formatPrice(total);
}

// Carrito drawer
const cartBtn = document.getElementById("cartBtn");
const cartOverlay = document.getElementById("cartOverlay");
const closeCart = document.getElementById("closeCart");

if (cartBtn && cartOverlay) {
  cartBtn.addEventListener("click", () => {
    cartOverlay.classList.add("active");
    document.body.style.overflow = "hidden";
  });
}
if (closeCart) {
  closeCart.addEventListener("click", closeCartDrawer);
}
if (cartOverlay) {
  cartOverlay.addEventListener("click", (e) => {
    if (e.target === cartOverlay) closeCartDrawer();
  });
}

function closeCartDrawer() {
  if (cartOverlay) cartOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

// Checkout
const checkoutBtn = document.getElementById("checkoutBtn");
if (checkoutBtn) {
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) return;
    const lines = cart
      .map((i) => `• ${i.nombre} x${i.qty} — ${formatPrice(i.precio * i.qty)}`)
      .join("\n");
    const total = cart.reduce((s, i) => s + i.precio * i.qty, 0);
    const msg = encodeURIComponent(
      `${t("whatsapp.cartMessage")}\n\n${lines}\n\n*${t("cart.total")}: ${formatPrice(total)}*\n\n${t("whatsapp.availability")}`
    );
    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${msg}`, "_blank");
  });
}

// Modal compra
const buyModal = document.getElementById("buyModal");
const closeModal = document.getElementById("closeModal");

function openBuyModal(id) {
  currentProduct = ALEBRIJES.find((p) => p.id === id);
  if (!currentProduct) return;
  const modalProductName = document.getElementById("modalProductName");
  if (modalProductName) {
    modalProductName.textContent = `${currentProduct.nombre} — ${formatPrice(currentProduct.precio)}`;
  }
  if (buyModal) buyModal.classList.add("active");
  document.body.style.overflow = "hidden";
}

if (closeModal) {
  closeModal.addEventListener("click", closeBuyModal);
}
if (buyModal) {
  buyModal.addEventListener("click", (e) => {
    if (e.target === buyModal) closeBuyModal();
  });
}

function closeBuyModal() {
  if (buyModal) buyModal.classList.remove("active");
  document.body.style.overflow = "";
  currentProduct = null;
}

const buyForm = document.getElementById("buyForm");
if (buyForm) {
  buyForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!currentProduct) return;

    const name = document.getElementById("buyName")?.value.trim() || "";
    const phone = document.getElementById("buyPhone")?.value.trim() || "";
    const email = document.getElementById("buyEmail")?.value.trim() || "";
    const city = document.getElementById("buyCity")?.value.trim() || "";
    const ship = document.getElementById("buyShipping")?.value || "no";
    const note = document.getElementById("buyNote")?.value.trim() || "";

    const shipText = ship === "si" ? t("buyModal.shippingYes") : t("buyModal.shippingNo");

    const msg = encodeURIComponent(
      `${t("whatsapp.buyMessage")}\n\n` +
        `*${t("catalog.title")}:* ${currentProduct.nombre}\n` +
        `*Artesano:* ${currentProduct.artesano}\n` +
        `*${t("cart.total")}:* ${formatPrice(currentProduct.precio)}\n\n` +
        `*${t("buyModal.name")}:* ${name}\n` +
        `*${t("buyModal.phone")}:* ${phone}\n` +
        (email ? `*${t("buyModal.email")}:* ${email}\n` : "") +
        (city ? `*${t("buyModal.city")}:* ${city}\n` : "") +
        `*${t("buyModal.shipping")}:* ${shipText}\n` +
        (note ? `*${t("buyModal.note")}:* ${note}\n` : "") +
        `\n${t("whatsapp.paymentQuery")}`
    );

    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${msg}`, "_blank");
    closeBuyModal();
    buyForm.reset();
    showToast(t("toast.whatsappOpening"));
  });
}

// Formulario visita
const visitForm = document.getElementById("visitForm");
if (visitForm) {
  visitForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("visitName")?.value.trim() || "";
    const phone = document.getElementById("visitPhone")?.value.trim() || "";
    const date = document.getElementById("visitDate")?.value || "";
    const people = document.getElementById("visitPeople")?.value || "1";
    const message = document.getElementById("visitMessage")?.value.trim() || "";

    const dateStr = date
      ? new Date(date + "T12:00:00").toLocaleDateString("es-MX", {
          weekday: "long",
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Por confirmar";

    const msg = encodeURIComponent(
      `${t("whatsapp.visitMessage")}\n\n` +
        `*${t("visit.form.name")}:* ${name}\n` +
        `*${t("visit.form.phone")}:* ${phone}\n` +
        `*${t("visit.form.date")}:* ${dateStr}\n` +
        `*${t("visit.form.people")}:* ${people}\n` +
        (message ? `*${t("visit.form.message")}:* ${message}\n` : "") +
        `\n${t("whatsapp.availabilityQuery")}`
    );

    window.open(`https://wa.me/${WHATSAPP_NUM}?text=${msg}`, "_blank");
    visitForm.reset();
    showToast(t("toast.visitSent"));
  });
}

// Toast
let toastTimer;
function showToast(msg) {
  let toast = document.querySelector(".toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.className = "toast";
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

// Animaciones
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  },
  { threshold: 0.1 }
);

function observeElements() {
  document.querySelectorAll(".card, .gallery-item, .contact-card, .about__visual").forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(24px)";
    el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
    observer.observe(el);
  });
}

// Inicializar idiomas y UI
function init() {
  loadLocales();
  
  const savedLang = localStorage.getItem("preferredLang");
  if (savedLang && (savedLang === "es" || savedLang === "en")) {
    currentLang = savedLang;
  }
  
  setLanguage(currentLang);
  
  // Activar botón correspondiente
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    const lang = btn.getAttribute("data-lang");
    if (lang === currentLang) {
      btn.classList.add("active");
    }
    btn.addEventListener("click", () => {
      document.querySelectorAll(".lang-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      setLanguage(lang);
    });
  });
  
  renderCatalog();
  renderGallery();
  observeElements();
}

// Esperar a que los locales estén cargados
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
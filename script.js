const defaultProducts = [
  { id: 1, name: { ar: "عطر العود الملكي", en: "Royal Oud" }, category: { ar: "رجالي", en: "For Him" }, notes: { ar: "عود · خشب الصندل · تبغ", en: "Oud · Sandalwood · Tobacco" }, price: 295, badge: { ar: "الأكثر مبيعًا", en: "Bestseller" }, bottle: "#744a2b", bg: "#e7ded0" },
  { id: 2, name: { ar: "ورد الدوحة", en: "Doha Rose" }, category: { ar: "نسائي", en: "For Her" }, notes: { ar: "ورد بلدي · مسك · فانيليا", en: "Damask Rose · Musk · Vanilla" }, price: 265, badge: { ar: "جديد", en: "New" }, bottle: "#b58b82", bg: "#eadfdc" },
  { id: 3, name: { ar: "مسك العود", en: "Musk Oud" }, category: { ar: "للجنسين", en: "Unisex" }, notes: { ar: "مسك أبيض · عود · العنبر", en: "White Musk · Oud · Amber" }, price: 325, bottle: "#7c6954", bg: "#e5dfd4" },
  { id: 4, name: { ar: "عنبر اللؤلؤ", en: "Amber Pearl" }, category: { ar: "نسائي", en: "For Her" }, notes: { ar: "عنبر · الفواكه · المسك", en: "Amber · Fruity Notes · Musk" }, price: 285, badge: { ar: "حصري", en: "Exclusive" }, bottle: "#bc9262", bg: "#eee4d3" },
  { id: 5, name: { ar: "ليل البخور", en: "Incense Night" }, category: { ar: "رجالي", en: "For Him" }, notes: { ar: "بخور · لبادنوم · جلد", en: "Incense · Labdanum · Leather" }, price: 310, bottle: "#3f352f", bg: "#ddd7ce" },
  { id: 6, name: { ar: "زهر الصحراء", en: "Desert Blossom" }, category: { ar: "للجنسين", en: "Unisex" }, notes: { ar: "الياسمين · الصنوبر · الصندل", en: "Jasmine · Pine · Sandalwood" }, price: 275, bottle: "#b6a272", bg: "#e8e3d6" },
  { id: 7, name: { ar: "فضة المساء", en: "Silver Evening" }, category: { ar: "رجالي", en: "For Him" }, notes: { ar: "البرغموت · الفلفل · المسك", en: "Bergamot · Pepper · Musk" }, price: 340, bottle: "#737a7b", bg: "#dde1df" },
  { id: 8, name: { ar: "سحر الزعفران", en: "Saffron Spell" }, category: { ar: "نسائي", en: "For Her" }, notes: { ar: "زعفران · خشب · الفانيليا", en: "Saffron · Woods · Vanilla" }, price: 355, bottle: "#9b643d", bg: "#e7ddd2" }
];

let products = JSON.parse(localStorage.getItem("spectra_products") || "null") || defaultProducts;

const visitorKey = "spectra_visitors";
const visitSessionKey = "spectra_visit_session";
if (!sessionStorage.getItem(visitSessionKey)) {
  localStorage.setItem(visitorKey, String(Number(localStorage.getItem(visitorKey) || 0) + 1));
  sessionStorage.setItem(visitSessionKey, "1");
}

let cart = [];
const grid = document.getElementById("productsGrid");
let currentLang = "ar";
let currentFilter = "الكل";

const translations = {
  ar: {
    announcement: "شحن مجاني للطلبات فوق 300 ر.ق · توصيل سريع داخل الدوحة",
    nav: ["الرئيسية", "العطور", "رجالي", "نسائي", "قصتنا"],
    eyebrow: "مجموعة قطر الخاصة",
    heroTitle: "حضور يترك أثرًا",
    heroDescription: "عطور مختارة بعناية، تحكي شخصيتك وترافقك في كل لحظة.",
    primary: "اكتشف المجموعة",
    trust: [["تغليف فاخر", "جاهز للإهداء"], ["توصيل سريع", "خلال 24–48 ساعة"], ["جودة مضمونة", "أصالة ومصدر موثوق"]],
    collectionEyebrow: "مختاراتنا",
    collectionTitle: "مجموعة العطور",
    filters: ["الكل", "رجالي", "نسائي", "للجنسين"],
    storyEyebrow: "روح الشرق",
    storyTitle: "اختيارات تعكس ذوقًا لا ينسى",
    storyText: "نقدم عطورًا استثنائية تجمع دفء العود والورد والوردية العربية مع لمسات حديثة تناسب أسلوب حياتك في قطر.",
    storyLink: "تعرّف على الروائح",
    searchLabel: "ابحث عن عطرك",
    searchPlaceholder: "مثال: عود، ورد، مسك...",
    cartTitle: "سلة التسوق",
    cartEmpty: "سلتك فارغة حاليًا",
    total: "الإجمالي",
    checkout: "إتمام الطلب عبر واتساب",
    add: "أضف للسلة",
    added: "تمت الإضافة",
    ml: "مل",
    footer: "عطور مختارة للحضور الذي لا يُنسى.",
    copyright: "© 2026 سبكترا للعطور — قطر"
  },
  en: {
    announcement: "Free shipping on orders over 300 QAR · Fast delivery in Doha",
    nav: ["Home", "Perfumes", "For Him", "For Her", "Our Story"],
    eyebrow: "The Qatar Collection",
    heroTitle: "A presence that leaves an impression",
    heroDescription: "Thoughtfully chosen fragrances that tell your story and follow you through every moment.",
    primary: "Explore Collection",
    trust: [["Luxury packaging", "Ready to gift"], ["Fast delivery", "Within 24–48 hours"], ["Guaranteed quality", "Authentic, trusted sources"]],
    collectionEyebrow: "Our Selection",
    collectionTitle: "The Perfume Collection",
    filters: ["All", "For Him", "For Her", "Unisex"],
    storyEyebrow: "The Spirit of the East",
    storyTitle: "Choices that reveal unforgettable taste",
    storyText: "We offer exceptional fragrances where oud, rose and Arabian warmth meet a modern touch for life in Qatar.",
    storyLink: "Discover the Notes",
    searchLabel: "Find your fragrance",
    searchPlaceholder: "Try oud, rose or musk...",
    cartTitle: "Shopping Bag",
    cartEmpty: "Your bag is empty",
    total: "Total",
    checkout: "Complete Order via WhatsApp",
    add: "Add to Bag",
    added: "Added",
    ml: "ml",
    footer: "Perfumes chosen for a presence you never forget.",
    copyright: "© 2026 Spectra Perfumes — Qatar"
  }
};

function renderProducts(filter = "الكل", search = "") {
  const allLabel = currentLang === "ar" ? "الكل" : "All";
  const items = products.filter(product => {
    if (product.available === false) return false;
    const category = product.category[currentLang];
    const matchesCategory = filter === "الكل" || filter === allLabel || category === filter;
    const haystack = `${product.name[currentLang]} ${product.notes[currentLang]} ${category}`.toLowerCase();
    return matchesCategory && (!search || haystack.includes(search.toLowerCase()));
  });

  grid.innerHTML = items.map(product => `
    <article class="product-card">
      <div class="product-image" style="--card-bg:${product.bg}">
        ${product.badge ? `<span class="product-badge">${product.badge[currentLang]}</span>` : ""}
        <button class="wish" aria-label="إضافة للمفضلة" data-wish="${product.id}">♡</button>
        ${product.image ? `<img class="product-photo" src="${product.image}" alt="${product.name[currentLang]}">` : `<div class="mini-bottle" style="--bottle:${product.bottle}">
          <div class="cap"></div><div class="neck"></div>
          <div class="glass"><div class="label"><div><strong>SPĒCTRA</strong><small>EAU DE PARFUM</small></div></div></div>
        </div>`}
      </div>
      <div class="product-info">
        <div class="product-category">${product.category[currentLang]} · 100 ${translations[currentLang].ml}</div>
        <h3>${product.name[currentLang]}</h3>
        <p class="product-notes">${product.notes[currentLang]}</p>
        <div class="product-bottom">
          <button class="add-button" data-add="${product.id}">${translations[currentLang].add}</button>
          <strong class="product-price">${product.price} ر.ق</strong>
        </div>
      </div>
    </article>
  `).join("");
}

function updateCart() {
  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("cartTotal").textContent =
    `${cart.reduce((sum, item) => sum + item.price, 0)} ر.ق`;

  const container = document.getElementById("cartItems");
  if (!cart.length) {
    container.innerHTML = `<p class="cart-empty">${translations[currentLang].cartEmpty}</p>`;
    return;
  }
  container.innerHTML = cart.map((item, index) => `
    <div class="cart-item">
      <div class="cart-thumb" style="--bottle:${item.bottle}"><div></div></div>
      <div><h4>${item.name[currentLang]}</h4><p>${item.price} ر.ق</p></div>
      <button class="remove-item" data-remove="${index}" aria-label="حذف">×</button>
    </div>
  `).join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  const t = translations[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.getElementById("langButton").textContent = lang === "ar" ? "EN" : "ع";
  document.getElementById("langButton").setAttribute("aria-label", lang === "ar" ? "Switch to English" : "التبديل للعربية");
  document.querySelector(".announcement").textContent = t.announcement;
  document.querySelectorAll(".nav a").forEach((link, index) => { link.textContent = t.nav[index]; });
  document.querySelector(".hero .eyebrow").textContent = t.eyebrow;
  document.querySelector(".hero h1").textContent = t.heroTitle;
  document.querySelector(".hero-description").textContent = t.heroDescription;
  document.querySelector(".primary-button").childNodes[0].textContent = t.primary + " ";
  document.querySelectorAll(".trust-strip > div").forEach((item, index) => {
    item.querySelector("strong").textContent = t.trust[index][0];
    item.querySelector("small").textContent = t.trust[index][1];
  });
  document.querySelector(".section-heading .eyebrow").textContent = t.collectionEyebrow;
  document.querySelector(".section-heading h2").textContent = t.collectionTitle;
  document.querySelectorAll(".filter").forEach((button, index) => {
    button.textContent = t.filters[index];
    button.dataset.filter = t.filters[index];
  });
  document.querySelectorAll("[data-filter-link]").forEach((link, index) => {
    link.dataset.filterLink = t.filters[index === 0 ? 1 : 2];
  });
  document.querySelector(".story-copy .eyebrow").textContent = t.storyEyebrow;
  document.querySelector(".story-copy h2").textContent = t.storyTitle;
  document.querySelector(".story-copy > p:not(.eyebrow)").textContent = t.storyText;
  document.querySelector(".text-link").childNodes[0].textContent = t.storyLink + " ";
  document.querySelector(".search-box label").textContent = t.searchLabel;
  document.getElementById("searchInput").placeholder = t.searchPlaceholder;
  document.querySelector(".cart-header h2").textContent = t.cartTitle;
  document.querySelector(".cart-footer > div span").textContent = t.total;
  document.querySelector(".checkout-button").textContent = t.checkout;
  document.querySelector("footer p").textContent = t.footer;
  document.querySelector("footer > small").textContent = t.copyright;
  currentFilter = t.filters[0];
  document.querySelectorAll(".filter").forEach((button, index) =>
    button.classList.toggle("active", index === 0));
  renderProducts(currentFilter);
  updateCart();
}

document.getElementById("langButton").addEventListener("click", () => {
  applyLanguage(currentLang === "ar" ? "en" : "ar");
});

renderProducts();
updateCart();

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

document.querySelectorAll("[data-filter-link]").forEach(link => {
  link.addEventListener("click", () => {
    const filter = link.dataset.filterLink;
    document.querySelectorAll(".filter").forEach(item =>
      item.classList.toggle("active", item.dataset.filter === filter));
    renderProducts(filter);
  });
});

grid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  const wishButton = event.target.closest("[data-wish]");
  if (addButton) {
    const product = products.find(item => item.id === Number(addButton.dataset.add));
    cart.push(product);
    updateCart();
    addButton.textContent = "تمت الإضافة";
    setTimeout(() => { addButton.textContent = "أضف للسلة"; }, 900);
  }
  if (wishButton) {
    wishButton.classList.toggle("active");
    wishButton.textContent = wishButton.classList.contains("active") ? "♥" : "♡";
  }
});

document.getElementById("cartItems").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (button) {
    cart.splice(Number(button.dataset.remove), 1);
    updateCart();
  }
});

const cartDrawer = document.getElementById("cartDrawer");
const backdrop = document.getElementById("backdrop");
function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  backdrop.classList.add("open");
}
function closeOverlays() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  backdrop.classList.remove("open");
  document.getElementById("searchOverlay").classList.remove("open");
  document.getElementById("mainNav").classList.remove("open");
}
document.getElementById("cartButton").addEventListener("click", openCart);
document.getElementById("closeCart").addEventListener("click", closeOverlays);
backdrop.addEventListener("click", closeOverlays);

const searchOverlay = document.getElementById("searchOverlay");
document.getElementById("searchButton").addEventListener("click", () => {
  searchOverlay.classList.add("open");
  searchOverlay.setAttribute("aria-hidden", "false");
  setTimeout(() => document.getElementById("searchInput").focus(), 250);
});
document.getElementById("closeSearch").addEventListener("click", closeOverlays);
document.getElementById("searchInput").addEventListener("input", event => {
  renderProducts("الكل", event.target.value.trim());
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("mainNav").classList.toggle("open");
});

document.querySelector(".checkout-button").addEventListener("click", () => {
  if (!cart.length) return;
  const heading = currentLang === "ar"
    ? "مرحبًا، أريد طلب المنتجات التالية:"
    : "Hello, I would like to order:";
  const message = encodeURIComponent(
    `${heading}\n${cart.map(item => `• ${item.name[currentLang]} — ${item.price} QAR`).join("\n")}`
  );
  const store = JSON.parse(localStorage.getItem("spectra_store") || "null");
  const whatsappNumber = store?.whatsapp?.replace(/\D/g, "") || "";
  const orders = JSON.parse(localStorage.getItem("spectra_orders") || "[]");
  orders.unshift({
    id: `SP-${String(Date.now()).slice(-6)}`,
    items: cart.map(item => ({ id: item.id, name: item.name, price: item.price })),
    total: cart.reduce((sum, item) => sum + item.price, 0),
    date: new Date().toISOString(),
    status: "جديد"
  });
  localStorage.setItem("spectra_orders", JSON.stringify(orders.slice(0, 100)));
  window.open(`https://wa.me/${whatsappNumber}?text=${message}`, "_blank");
});

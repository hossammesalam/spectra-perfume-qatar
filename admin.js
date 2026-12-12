const defaultCategories = [
  { id: "him", nameAr: "رجالي", nameEn: "For Him" },
  { id: "her", nameAr: "نسائي", nameEn: "For Her" },
  { id: "unisex", nameAr: "للجنسين", nameEn: "Unisex" }
];

let categories = JSON.parse(localStorage.getItem("spectra_categories") || "null") || defaultCategories;
let storeProducts = JSON.parse(localStorage.getItem("spectra_products") || "null");
if (!storeProducts) {
  storeProducts = Array.from(document.querySelectorAll ? [] : []);
}
let products = storeProducts;

const productsTable = document.getElementById("productsTable");
const productModal = document.getElementById("productModal");
const productForm = document.getElementById("productForm");

function save() {
  localStorage.setItem("spectra_categories", JSON.stringify(categories));
  localStorage.setItem("spectra_products", JSON.stringify(products));
}

function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function categoryName(categoryId, lang = "ar") {
  const category = categories.find(item => item.id === categoryId);
  if (!category) return categoryId;
  return lang === "ar" ? category.nameAr : category.nameEn;
}

function fillCategoryControls() {
  const filter = document.getElementById("adminCategoryFilter");
  const selectedFilter = filter.value;
  filter.innerHTML = `<option value="">كل الفئات</option>` + categories.map(category =>
    `<option value="${category.id}">${escapeHtml(category.nameAr)}</option>`
  ).join("");
  filter.value = selectedFilter;

  const select = document.getElementById("productCategory");
  select.innerHTML = categories.map(category =>
    `<option value="${category.id}">${escapeHtml(category.nameAr)} / ${escapeHtml(category.nameEn)}</option>`
  ).join("");
}

function renderProducts() {
  const search = document.getElementById("adminSearch").value.trim().toLowerCase();
  const categoryFilter = document.getElementById("adminCategoryFilter").value;
  const visible = products.filter(product => {
    const text = `${product.name?.ar || ""} ${product.name?.en || ""}`.toLowerCase();
    return (!search || text.includes(search)) &&
      (!categoryFilter || product.categoryId === categoryFilter);
  });

  productsTable.innerHTML = visible.length ? visible.map(product => `
    <tr>
      <td><div class="table-product">
        ${product.image ? `<img class="table-image" src="${escapeHtml(product.image)}" alt="">` : `<div class="table-thumb">SP</div>`}
        <span>${escapeHtml(product.name?.ar || product.name || "")}</span>
      </div></td>
      <td>${escapeHtml(categoryName(product.categoryId))}</td>
      <td dir="ltr">${Number(product.price || 0)} QAR</td>
      <td><span class="availability ${product.available === false ? "off" : ""}"><i></i>${product.available === false ? "غير متوفر" : "متوفر"}</span></td>
      <td><div class="row-actions">
        <button type="button" data-edit="${product.id}">تعديل</button>
        <button type="button" class="delete" data-delete="${product.id}">حذف</button>
      </div></td>
    </tr>
  `).join("") : `<tr><td colspan="5" style="text-align:center;color:#81776d">لا توجد منتجات مطابقة</td></tr>`;
}

function renderCategories() {
  document.getElementById("categoryList").innerHTML = categories.map(category => `
    <div class="category-row">
      <strong>${escapeHtml(category.nameAr)} <span style="color:#81776d">/ ${escapeHtml(category.nameEn)}</span></strong>
      <button type="button" data-delete-category="${category.id}">حذف</button>
    </div>
  `).join("");
}

document.querySelectorAll(".side-link[data-section]").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".side-link").forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    document.querySelectorAll(".admin-section").forEach(section => section.classList.remove("active"));
    document.getElementById(`${button.dataset.section}Section`).classList.add("active");
    document.getElementById("sectionTitle").textContent = button.textContent;
  });
});

document.getElementById("openProductModal").addEventListener("click", () => openProductModal());
document.getElementById("closeProductModal").addEventListener("click", closeProductModal);
document.getElementById("cancelProductModal").addEventListener("click", closeProductModal);
productModal.addEventListener("click", event => {
  if (event.target === productModal) closeProductModal();
});

function openProductModal(product = null) {
  fillCategoryControls();
  document.getElementById("productModalTitle").textContent = product ? "تعديل المنتج" : "إضافة منتج";
  productForm.reset();
  productForm.elements.available.checked = true;
  if (product) {
    productForm.elements.id.value = product.id;
    productForm.elements.nameAr.value = product.name?.ar || "";
    productForm.elements.nameEn.value = product.name?.en || "";
    productForm.elements.category.value = product.categoryId || "";
    productForm.elements.price.value = product.price || 0;
    productForm.elements.notesAr.value = product.notes?.ar || "";
    productForm.elements.notesEn.value = product.notes?.en || "";
    productForm.elements.imageUrl.value = product.image || "";
    productForm.elements.available.checked = product.available !== false;
  } else {
    productForm.elements.id.value = "";
  }
  productModal.classList.add("open");
  productModal.setAttribute("aria-hidden", "false");
}

function closeProductModal() {
  productModal.classList.remove("open");
  productModal.setAttribute("aria-hidden", "true");
}

function readUploadedImage(file) {
  return new Promise(resolve => {
    if (!file) return resolve("");
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.readAsDataURL(file);
  });
}

productForm.addEventListener("submit", async event => {
  event.preventDefault();
  const data = new FormData(productForm);
  const id = data.get("id");
  const uploadedImage = await readUploadedImage(data.get("imageFile"));
  const categoryId = data.get("category");
  const product = {
    id: id ? Number(id) : Date.now(),
    name: { ar: data.get("nameAr").trim(), en: data.get("nameEn").trim() },
    categoryId,
    category: {
      ar: categoryName(categoryId, "ar"),
      en: categoryName(categoryId, "en")
    },
    price: Number(data.get("price")),
    notes: { ar: data.get("notesAr").trim(), en: data.get("notesEn").trim() },
    image: uploadedImage || data.get("imageUrl").trim(),
    bottle: "#744a2b",
    bg: "#e7ded0",
    available: data.get("available") === "on"
  };
  if (id) {
    const index = products.findIndex(item => String(item.id) === String(id));
    if (index >= 0) products[index] = product;
  } else {
    products.unshift(product);
  }
  save();
  closeProductModal();
  renderProducts();
});

productsTable.addEventListener("click", event => {
  const editButton = event.target.closest("[data-edit]");
  const deleteButton = event.target.closest("[data-delete]");
  if (editButton) {
    const product = products.find(item => String(item.id) === editButton.dataset.edit);
    if (product) openProductModal(product);
  }
  if (deleteButton) {
    if (!confirm("هل تريد حذف هذا المنتج؟")) return;
    products = products.filter(item => String(item.id) !== deleteButton.dataset.delete);
    save();
    renderProducts();
  }
});

document.getElementById("adminSearch").addEventListener("input", renderProducts);
document.getElementById("adminCategoryFilter").addEventListener("change", renderProducts);

document.getElementById("categoryForm").addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  categories.push({
    id: `cat-${Date.now()}`,
    nameAr: data.get("nameAr").trim(),
    nameEn: data.get("nameEn").trim()
  });
  save();
  event.currentTarget.reset();
  renderCategories();
  fillCategoryControls();
  renderProducts();
});

document.getElementById("categoryList").addEventListener("click", event => {
  const button = event.target.closest("[data-delete-category]");
  if (!button) return;
  if (!confirm("هل تريد حذف هذه الفئة؟")) return;
  categories = categories.filter(category => category.id !== button.dataset.deleteCategory);
  save();
  renderCategories();
  fillCategoryControls();
  renderProducts();
});

const storeForm = document.getElementById("storeForm");
const savedStore = JSON.parse(localStorage.getItem("spectra_store") || "null");
if (savedStore) {
  storeForm.elements.storeNameEn.value = savedStore.storeNameEn || "";
  storeForm.elements.storeNameAr.value = savedStore.storeNameAr || "";
  storeForm.elements.whatsapp.value = savedStore.whatsapp || "";
}
storeForm.addEventListener("submit", event => {
  event.preventDefault();
  const data = new FormData(storeForm);
  localStorage.setItem("spectra_store", JSON.stringify({
    storeNameEn: data.get("storeNameEn").trim(),
    storeNameAr: data.get("storeNameAr").trim(),
    whatsapp: data.get("whatsapp").trim()
  }));
  alert("تم حفظ إعدادات المتجر");
});

if (!storeProducts) {
  products = [
    { id: 1, name: { ar: "عطر العود الملكي", en: "Royal Oud" }, categoryId: "him", category: { ar: "رجالي", en: "For Him" }, notes: { ar: "عود · خشب الصندل · تبغ", en: "Oud · Sandalwood · Tobacco" }, price: 295, bottle: "#744a2b", bg: "#e7ded0", available: true },
    { id: 2, name: { ar: "ورد الدوحة", en: "Doha Rose" }, categoryId: "her", category: { ar: "نسائي", en: "For Her" }, notes: { ar: "ورد بلدي · مسك · فانيليا", en: "Damask Rose · Musk · Vanilla" }, price: 265, bottle: "#b58b82", bg: "#eadfdc", available: true },
    { id: 3, name: { ar: "مسك العود", en: "Musk Oud" }, categoryId: "unisex", category: { ar: "للجنسين", en: "Unisex" }, notes: { ar: "مسك أبيض · عود · العنبر", en: "White Musk · Oud · Amber" }, price: 325, bottle: "#7c6954", bg: "#e5dfd4", available: true }
  ];
  save();
}

fillCategoryControls();
renderCategories();
renderProducts();

function renderDashboard() {
  const orders = JSON.parse(localStorage.getItem("spectra_orders") || "[]");
  const visitors = Number(localStorage.getItem("spectra_visitors") || 0);
  const totalSales = orders.reduce((sum, order) => sum + Number(order.total || 0), 0);
  document.getElementById("visitorCount").textContent = visitors.toLocaleString("ar-QA");
  document.getElementById("orderCount").textContent = orders.length.toLocaleString("ar-QA");
  document.getElementById("salesValue").textContent = `${totalSales.toLocaleString("ar-QA")} ر.ق`;

  document.getElementById("ordersTable").innerHTML = orders.length ? orders.slice(0, 8).map(order => `
    <tr>
      <td>${escapeHtml(order.id)}</td>
      <td>${escapeHtml(order.items.map(item => item.name?.ar || item.name).join("، "))}</td>
      <td dir="ltr">${Number(order.total || 0)} ر.ق</td>
      <td>${new Date(order.date).toLocaleDateString("ar-QA")}</td>
      <td><span class="availability"><i></i>${escapeHtml(order.status || "جديد")}</span></td>
    </tr>
  `).join("") : `<tr><td colspan="5" style="text-align:center;color:#81776d">لا توجد طلبات بعد</td></tr>`;

  const buckets = Array.from({ length: 7 }, (_, index) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - index));
    const key = date.toISOString().slice(0, 10);
    const value = orders.filter(order => String(order.date).slice(0, 10) === key)
      .reduce((sum, order) => sum + Number(order.total || 0), 0);
    return { label: date.toLocaleDateString("ar-QA", { weekday: "short" }), value };
  });
  const maxSales = Math.max(...buckets.map(item => item.value), 1);
  document.getElementById("salesChart").innerHTML = buckets.map(bucket => `
    <div class="chart-bar" style="height:${Math.max(8, bucket.value / maxSales * 112)}px" title="${bucket.value} ر.ق">
      <span>${escapeHtml(bucket.label)}</span>
    </div>
  `).join("");

  const counts = {};
  orders.forEach(order => order.items.forEach(item => {
    const name = item.name?.ar || item.name || "منتج";
    counts[name] = (counts[name] || 0) + 1;
  }));
  const top = Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 5);
  document.getElementById("topProducts").innerHTML = top.length ? top.map(([name, count]) => `
    <div class="top-row"><strong>${escapeHtml(name)}</strong><span>${count} طلب</span></div>
  `).join("") : `<p style="color:#81776d;font-size:11px;margin-top:30px;text-align:center">سيظهر تحليل الطلبات هنا</p>`;
}

renderDashboard();

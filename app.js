const products = [
  { id: "myo", name: "Myo-Inositol", price: 310000, image: "myo-inositol.jpg" },
  { id: "carnitine", name: "L-Carnitine (1000 mg)", price: 385000, image: "l-carnitine.jpg" },
  { id: "d3", name: "Vitamin D-3 (50 000 IU)", price: 255000, image: "vitamin-d3.jpg" },
  { id: "fish", name: "Omega-3 Fish Oil (Sports Research)", price: 450000, image: "omega-3-fish-oil.jpg" },
  { id: "k2", name: "Vitamin D3 + K2 (Sports Research)", price: 355000, image: "vitamin-d3-k2.jpg" },
  { id: "super", name: "Super Omega 3 (1 200 mg Omega-3s + 30 Soft Gels Free)", price: 395000, image: "super-omega-3.jpg" },
  { id: "amino", name: "Tri Amino", price: 240000, image: "tri-amino.jpg" },
  { id: "digest", name: "Digest Basic", price: 260000, image: "digest-basic.jpg" },
  { id: "selenium", name: "Selenium (100 mcg)", price: 120000, image: "selenium.jpg" },
  { id: "collagen-peptides", name: "Collagen Peptides", price: 600000, image: "collagen-peptides.jpg" },
  { id: "marine-collagen", name: "Marine Collagen", price: 650000, image: "marine-collagen.jpg" },
];

const copy = {
  ru: {
    title: "🌿 Витамины для здоровья", subtitle: "Выберите товары и добавьте их в корзину",
    sum: "сум", cart: "🛒 Корзина", empty: "Корзина пока пуста", back: "← Каталог",
    total: "Итого", pay: "💳 Перейти к оплате", choosePayment: "Выберите способ оплаты",
    selected: "Вы выбрали", help: "Чтобы завершить оплату, напишите менеджеру", contact: "💬 Написать менеджеру",
  },
  en: {
    title: "🌿 Vitamins for health", subtitle: "Select products and add them to your cart",
    sum: "UZS", cart: "🛒 Cart", empty: "Your cart is empty", back: "← Catalog",
    total: "Total", pay: "💳 Proceed to payment", choosePayment: "Choose payment method",
    selected: "You selected", help: "To complete payment, contact the manager", contact: "💬 Contact manager",
  },
  uz: {
    title: "🌿 Sog‘liq uchun vitaminlar", subtitle: "Mahsulotlarni tanlang va savatga qo‘shing",
    sum: "so‘m", cart: "🛒 Savat", empty: "Savatingiz hozircha bo‘sh", back: "← Katalog",
    total: "Jami", pay: "💳 To‘lovga o‘tish", choosePayment: "To‘lov usulini tanlang",
    selected: "Siz tanladingiz", help: "To‘lovni yakunlash uchun menejerga yozing", contact: "💬 Menejerga yozish",
  },
};

let language = "ru";
let view = "catalog";
const cart = {};
const telegram = window.Telegram?.WebApp;
telegram?.ready();
telegram?.expand();

const formatPrice = (price) => price.toLocaleString("ru-RU").replace(/,/g, " ");
const countItems = () => Object.values(cart).reduce((total, count) => total + count, 0);
const totalPrice = () => products.reduce((total, product) => total + product.price * (cart[product.id] || 0), 0);

function changeQuantity(id, amount) {
  cart[id] = Math.max(0, (cart[id] || 0) + amount);
  if (cart[id] === 0) delete cart[id];
  render();
}

function renderCatalog(text) {
  return products.map((product) => {
    const quantity = cart[product.id] || 0;
    const picture = product.image
      ? `<img class="product-image" src="${product.image}" alt="${product.name}">`
      : `<div class="product-image product-placeholder">🌿<br><span>Фото скоро</span></div>`;
    return `<article class="product">
      <div class="image-wrap">${picture}<span class="badge">NEW</span></div>
      <h2>${product.name}</h2>
      <p class="price">${formatPrice(product.price)} ${text.sum}</p>
      <div class="quantity">
        <span>🛒</span>
        <div class="counter">
          <button data-action="minus" data-id="${product.id}">−</button>
          <strong>${quantity}</strong>
          <button data-action="plus" data-id="${product.id}">+</button>
        </div>
      </div>
    </article>`;
  }).join("");
}

function renderCart(text) {
  const lines = products.filter((product) => cart[product.id]).map((product) => `
    <div class="cart-line">
      <div><p><strong>${product.name}</strong></p><p>${formatPrice(product.price)} ${text.sum}</p></div>
      <div class="counter">
        <button data-action="minus" data-id="${product.id}">−</button>
        <strong>${cart[product.id]}</strong>
        <button data-action="plus" data-id="${product.id}">+</button>
      </div>
    </div>`).join("");
  return `<div class="cart-header"><h2>${text.cart}</h2><button class="back" data-view="catalog">${text.back}</button></div>
    ${lines || `<p>${text.empty}</p>`}
    ${lines ? `<div class="total"><span>${text.total}</span><span>${formatPrice(totalPrice())} ${text.sum}</span></div><button class="buy" data-view="payment">${text.pay}</button>` : ""}`;
}

function renderPayment(text) {
  return `<div class="cart-header"><h2>💳 ${text.choosePayment}</h2><button class="back" data-view="cart">${text.back}</button></div>
    <button class="payment-method" data-payment="Click">🟢 Click</button>
    <button class="payment-method" data-payment="Payme">🔵 Payme</button>
    <button class="payment-method" data-payment="Visa">💳 Visa</button>
    <div id="paymentInfo"></div>`;
}

function render() {
  const text = copy[language];
  document.documentElement.lang = language;
  document.querySelector("#title").textContent = text.title;
  document.querySelector("#subtitle").textContent = text.subtitle;
  const content = document.querySelector("#products");
  content.innerHTML = view === "catalog" ? renderCatalog(text) : view === "cart" ? renderCart(text) : renderPayment(text);

  const cartButton = document.querySelector("#cartButton");
  const items = countItems();
  cartButton.classList.toggle("hidden", view !== "catalog" || !items);
  cartButton.textContent = `${text.cart} (${items}) — ${formatPrice(totalPrice())} ${text.sum}`;

  content.querySelectorAll("[data-action]").forEach((button) => button.addEventListener("click", () => changeQuantity(button.dataset.id, button.dataset.action === "plus" ? 1 : -1)));
  content.querySelectorAll("[data-view]").forEach((button) => button.addEventListener("click", () => { view = button.dataset.view; render(); }));
  content.querySelectorAll("[data-payment]").forEach((button) => button.addEventListener("click", () => showPayment(text, button.dataset.payment)));
}

function showPayment(text, payment) {
  document.querySelector("#paymentInfo").innerHTML = `<div class="payment-info">${text.selected}: <strong>${payment}</strong>.<br>${text.help}: @foltin<br><a class="contact" href="https://t.me/foltin">${text.contact}</a></div>`;
}

document.querySelector("#cartButton").addEventListener("click", () => { view = "cart"; render(); });
document.querySelectorAll(".language").forEach((button) => button.addEventListener("click", () => {
  language = button.dataset.lang;
  document.querySelectorAll(".language").forEach((item) => item.classList.remove("active"));
  button.classList.add("active");
  render();
}));

render();

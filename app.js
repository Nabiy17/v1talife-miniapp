const products = [
  ["🧘 Myo-Inositol", "310 000"],
  ["⚡ L-Carnitine (1000 mg)", "385 000"],
  ["☀️ Vitamin D-3 (50 000 IU)", "235 000"],
  ["🐟 Omega-3 Fish Oil (Sports Research)", "450 000"],
  ["🦴 Vitamin D3 + K2 (Sports Research)", "355 000"],
  ["💙 Super Omega 3 (1 200 mg Omega-3s + 30 Soft Gels Free)", "395 000"],
  ["💪 Tri Amino", "240 000"],
  ["🌿 Digest Basic", "260 000"],
  ["🛡️ Selenium (100 mcg)", "120 000"],
];

const copy = {
  ru: { title: "🌿 Витамины для здоровья", subtitle: "Выберите товар и оформите заказ", buy: "🛒 Заказать", price: "сум" },
  en: { title: "🌿 Vitamins for health", subtitle: "Choose a product and place your order", buy: "🛒 Order", price: "UZS" },
  uz: { title: "🌿 Sog‘liq uchun vitaminlar", subtitle: "Mahsulotni tanlang va buyurtma bering", buy: "🛒 Buyurtma berish", price: "so‘m" },
};

let language = "ru";
const telegram = window.Telegram?.WebApp;
telegram?.ready();
telegram?.expand();

function render() {
  const text = copy[language];
  document.documentElement.lang = language;
  document.querySelector("#title").textContent = text.title;
  document.querySelector("#subtitle").textContent = text.subtitle;
  document.querySelector("#products").innerHTML = products.map(([name, price]) => `
    <article class="product">
      <h2>${name}</h2>
      <p class="price">${price} ${text.price}</p>
      <button class="buy" data-product="${name}">${text.buy}</button>
    </article>
  `).join("");

  document.querySelectorAll(".buy").forEach((button) => {
    button.addEventListener("click", () => {
      const message = `${text.buy}: ${button.dataset.product}`;
      if (telegram) telegram.openTelegramLink("https://t.me/foltin");
      else window.open("https://t.me/foltin", "_blank");
    });
  });
}

document.querySelectorAll(".language").forEach((button) => {
  button.addEventListener("click", () => {
    language = button.dataset.lang;
    document.querySelectorAll(".language").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    render();
  });
});

render();

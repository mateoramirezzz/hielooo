// FREEZY - versión estática compatible con GitHub Pages.
// IMPORTANTE: reemplaza el número por tu WhatsApp con código de país,
// sin espacios, signos ni guiones. Ejemplo Bolivia: 5917XXXXXXX.
const WHATSAPP_NUMBER = "591XXXXXXXXX";

const products = [
  { id: 1, name: "Hielo en cubos", description: "Ideal para bebidas, eventos y uso diario.", price: 15, unit: "bolsa de 3 kg", image: "🧊" },
  { id: 2, name: "Hielo triturado", description: "Perfecto para conservar productos y preparar bebidas.", price: 18, unit: "bolsa de 3 kg", image: "❄️" },
  { id: 3, name: "Hielo premium", description: "Cubos cristalinos para restaurantes y celebraciones.", price: 25, unit: "bolsa de 5 kg", image: "💎" }
];

const cart = new Map();
const money = value => `Bs ${Number(value).toFixed(2)}`;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  }[char]));
}

function loadProducts() {
  const grid = document.getElementById("productGrid");
  grid.innerHTML = products.map(p => `
    <article class="product-card">
      <div class="product-art">${p.image}</div>
      <div class="product-info">
        <h3>${escapeHtml(p.name)}</h3>
        <p>${escapeHtml(p.description)}</p>
        <div class="product-bottom">
          <span class="price">${money(p.price)} <small>/ ${escapeHtml(p.unit)}</small></span>
          <button class="add-btn" data-add="${p.id}" type="button">+ Agregar</button>
        </div>
      </div>
    </article>`).join("");
}

function renderCart() {
  const container = document.getElementById("cartItems");
  const entries = [...cart.entries()];
  if (!entries.length) {
    container.textContent = "Aún no agregaste productos.";
  } else {
    container.innerHTML = entries.map(([id, quantity]) => {
      const p = products.find(item => item.id === id);
      return `<div class="cart-row"><span>${escapeHtml(p.name)} × ${quantity}</span><span>${money(p.price * quantity)} <button type="button" data-remove="${id}" aria-label="Quitar producto">×</button></span></div>`;
    }).join("");
  }
  const total = entries.reduce((sum, [id, qty]) =>
    sum + products.find(p => p.id === id).price * qty, 0);
  document.getElementById("cartTotal").textContent = money(total);
}

document.addEventListener("click", event => {
  const add = event.target.closest("[data-add]");
  const remove = event.target.closest("[data-remove]");
  if (add) {
    const id = Number(add.dataset.add);
    cart.set(id, (cart.get(id) || 0) + 1);
    renderCart();
    document.getElementById("pedido").scrollIntoView({ behavior: "smooth", block: "start" });
  }
  if (remove) {
    const id = Number(remove.dataset.remove);
    const quantity = cart.get(id) || 0;
    if (quantity <= 1) cart.delete(id);
    else cart.set(id, quantity - 1);
    renderCart();
  }
});

document.getElementById("orderForm").addEventListener("submit", event => {
  event.preventDefault();
  const message = document.getElementById("formMessage");
  const form = new FormData(event.currentTarget);
  const entries = [...cart.entries()];
  if (!entries.length) {
    message.textContent = "Agrega al menos un producto antes de enviar.";
    return;
  }
  if (!/^\d{8,15}$/.test(WHATSAPP_NUMBER) || WHATSAPP_NUMBER.includes("X")) {
    message.textContent = "La tienda aún no tiene configurado su número de WhatsApp. Contacta al administrador.";
    return;
  }

  const name = String(form.get("name") || "").trim();
  const phone = String(form.get("phone") || "").trim();
  const address = String(form.get("address") || "").trim();
  const notes = String(form.get("notes") || "").trim();
  const total = entries.reduce((sum, [id, qty]) =>
    sum + products.find(p => p.id === id).price * qty, 0);

  const lines = entries.map(([id, qty]) => {
    const p = products.find(item => item.id === id);
    return `• ${p.name} x ${qty} — ${money(p.price * qty)}`;
  });
  const text = [
    "¡Hola FREEZY! Quiero realizar el siguiente pedido:",
    "",
    `Nombre: ${name}`,
    `Teléfono: ${phone}`,
    `Dirección: ${address}`,
    "",
    "Pedido:",
    ...lines,
    "",
    `Total estimado: ${money(total)}`,
    notes ? `Nota: ${notes}` : "",
    "",
    "Por favor, confirmen disponibilidad y entrega."
  ].filter(Boolean).join("\n");

  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  message.textContent = "Se abrió WhatsApp con tu pedido preparado. Envíalo desde WhatsApp para confirmar.";
});

document.getElementById("menuToggle").addEventListener("click", () =>
  document.getElementById("nav").classList.toggle("open"));
document.querySelectorAll(".nav-link, .nav-cta").forEach(link =>
  link.addEventListener("click", () => document.getElementById("nav").classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

loadProducts();
renderCart();

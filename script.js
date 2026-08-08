"use strict";

// CONFIGURAÇÃO DA LOJA — altere o número abaixo incluindo país e DDD, somente dígitos.
const STORE_WHATSAPP = "5551999999999";
const DELIVERY_FEE = 6;
const STORAGE_KEY = "acai-do-ponto-cart-v1";

const categoryNames = {
  all: "Todos os produtos",
  acai: "Açaís",
  bowls: "Bowls especiais",
  combos: "Combos",
  smoothies: "Smoothies",
  drinks: "Bebidas"
};

const images = {
  cup1: "https://instadelivery-public.nyc3.cdn.digitaloceanspaces.com/itens/ncgBRSBE14QfVtn48dgj9XfhPAGhW0fjtoLPc5S6.jpg",
  cup2: "https://2.bp.blogspot.com/-JJfuNHKonn8/Wes_2HKDhiI/AAAAAAAAAC8/heAV_KUXb8QeUTI1HfNgfIiJWStItomaQCEwYBhgL/s1600/copo%2BKiwi.jpg",
  cup3: "https://images.squarespace-cdn.com/content/v1/64f5a316a88bff696ea62959/0723eca6-8568-41ea-9237-ef8a4e80c31c/_DSC7660.jpg",
  cup4: "https://world-diary.jica.go.jp/matsudaayumi/IMG_2942.jpeg",
  acai1: "https://images.unsplash.com/photo-1771371000586-33abd2ce9e23?auto=format&fit=crop&w=900&q=82",
  acai2: "https://images.unsplash.com/photo-1672959202028-51e3b71255bd?auto=format&fit=crop&w=900&q=82",
  acai3: "https://images.pexels.com/photos/5232938/pexels-photo-5232938.jpeg?auto=compress&fit=crop&w=900&q=82",
  acai4: "https://images.pexels.com/photos/6708439/pexels-photo-6708439.jpeg?auto=compress&fit=crop&w=900&q=82",
  fruit: "https://images.unsplash.com/photo-1619566636858-adf3ef46400b?auto=format&fit=crop&w=900&q=82",
  smoothie: "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=900&q=82",
  juice: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?auto=format&fit=crop&w=900&q=82",
  water: "https://images.unsplash.com/photo-1559839914-17aae19cec71?auto=format&fit=crop&w=900&q=82"
};

// Produtos ficam centralizados neste array para facilitar futuras alterações.
const products = [
  { id: 1, category: "acai", name: "Açaí 300 ml", description: "Açaí cremoso com até 3 complementos inclusos para você escolher.", price: 17.9, image: images.cup1, tag: "MAIS PEDIDO", ingredients: ["Banana", "Granola", "Leite em pó"] },
  { id: 2, category: "acai", name: "Açaí 500 ml", description: "A dose certa de energia, com até 4 complementos inclusos.", price: 24.9, image: images.cup2, tag: "FAVORITO", ingredients: ["Banana", "Morango", "Granola", "Leite em pó"] },
  { id: 3, category: "acai", name: "Açaí 700 ml", description: "Para matar a vontade de verdade: muito açaí e até 5 complementos.", price: 31.9, image: images.cup3, tag: "TAMANHO FAMÍLIA", ingredients: ["Banana", "Morango", "Granola", "Leite em pó", "Leite condensado"] },
  { id: 4, category: "acai", name: "Açaí Zero 400 ml", description: "Açaí zero adição de açúcar com banana, morango e chia.", price: 23.9, image: images.cup4, tag: "SEM AÇÚCAR", ingredients: ["Banana", "Morango", "Chia"] },
  { id: 5, category: "bowls", name: "Bowl Tropical", description: "Açaí, banana, morango, kiwi, manga, granola e coco em lascas.", price: 28.9, image: images.acai4, tag: "FRESQUINHO", ingredients: ["Banana", "Morango", "Kiwi", "Manga", "Granola", "Coco em lascas"] },
  { id: 6, category: "bowls", name: "Bowl Paçoca Power", description: "Açaí, banana, paçoca, leite em pó, creme de amendoim e granola.", price: 29.9, image: images.acai1, tag: "ENERGIA EXTRA", ingredients: ["Banana", "Paçoca", "Leite em pó", "Creme de amendoim", "Granola"] },
  { id: 7, category: "bowls", name: "Bowl Frutas Vermelhas", description: "Açaí, morango, mirtilo, amora, granola e mel.", price: 31.9, image: images.acai3, ingredients: ["Morango", "Mirtilo", "Amora", "Granola", "Mel"] },
  { id: 8, category: "bowls", name: "Bowl Crocante", description: "Açaí, banana, granola, castanha, nibs de cacau e creme de avelã.", price: 30.9, image: images.acai2, tag: "CROCANTE", ingredients: ["Banana", "Granola", "Castanha", "Nibs de cacau", "Creme de avelã"] },
  { id: 9, category: "combos", name: "Combo Dupla Perfeita", description: "Dois açaís de 300 ml com 3 complementos em cada.", price: 32.9, image: images.acai3, tag: "PARA DOIS", ingredients: ["2 açaís de 300 ml", "Banana", "Granola", "Leite em pó"] },
  { id: 10, category: "combos", name: "Combo Família", description: "Dois açaís de 500 ml e dois smoothies de 300 ml.", price: 67.9, image: images.acai2, tag: "ECONOMIZE", ingredients: ["2 açaís de 500 ml", "2 smoothies de 300 ml"] },
  { id: 11, category: "combos", name: "Combo Pós-Treino", description: "Açaí de 500 ml com whey, banana, pasta de amendoim e água de coco.", price: 35.9, image: images.acai1, tag: "PROTEICO", ingredients: ["Whey protein", "Banana", "Pasta de amendoim", "Água de coco 300 ml"] },
  { id: 12, category: "smoothies", name: "Smoothie Açaí + Banana", description: "Açaí batido com banana e água de coco. Copo de 400 ml.", price: 18.9, image: images.smoothie, tag: "REFRESCANTE", ingredients: ["Açaí", "Banana", "Água de coco"] },
  { id: 13, category: "smoothies", name: "Smoothie Morango", description: "Morango, banana e iogurte natural batidos na hora. 400 ml.", price: 19.9, image: images.smoothie, ingredients: ["Morango", "Banana", "Iogurte natural"] },
  { id: 14, category: "smoothies", name: "Smoothie Tropical", description: "Manga, maracujá, laranja e água de coco. Copo de 400 ml.", price: 19.9, image: images.juice, tag: "NOVO", ingredients: ["Manga", "Maracujá", "Laranja", "Água de coco"] },
  { id: 15, category: "drinks", name: "Suco Natural", description: "Laranja, abacaxi com hortelã ou maracujá. Copo de 400 ml.", price: 10.9, image: images.juice, ingredients: ["Fruta fresca", "Água", "Gelo"] },
  { id: 16, category: "drinks", name: "Água de Coco", description: "Água de coco geladinha. Garrafa de 300 ml.", price: 7.5, image: images.fruit, ingredients: ["Gelada"] },
  { id: 17, category: "drinks", name: "Água Mineral", description: "Água mineral com ou sem gás. Garrafa de 500 ml.", price: 5, image: images.water, ingredients: ["Gelada"] }
];

const extras = [
  { name: "Banana", price: 2.5 },
  { name: "Morango", price: 4 },
  { name: "Granola", price: 2.5 },
  { name: "Leite em pó", price: 3 },
  { name: "Paçoca", price: 3 },
  { name: "Leite condensado", price: 3 },
  { name: "Creme de avelã", price: 5.5 },
  { name: "Pasta de amendoim", price: 4.5 },
  { name: "Whey protein", price: 6 }
];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const money = (value) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
const escapeHTML = (value = "") => String(value).replace(/[&<>'"]/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[char]));

let cart = loadCart();
let activeProduct = null;
let modalQuantity = 1;
let toastTimer;

function loadCart() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(stored) ? stored : [];
  } catch {
    return [];
  }
}

function saveCart() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
  renderCart();
}

function renderProducts(category = "all") {
  const visible = category === "all" ? products : products.filter(product => product.category === category);
  $("#categoryTitle").textContent = categoryNames[category];
  $("#productCount").textContent = `${visible.length} ${visible.length === 1 ? "item" : "itens"}`;
  $("#productGrid").innerHTML = visible.map((product, index) => `
    <article class="product-card" style="animation-delay:${Math.min(index * 35, 250)}ms">
      <div class="product-image">
        <img src="${product.image}" alt="${escapeHTML(product.name)}" loading="lazy">
        ${product.tag ? `<span class="product-tag">${product.tag}</span>` : ""}
      </div>
      <div class="product-body">
        <h4>${escapeHTML(product.name)}</h4>
        <p>${escapeHTML(product.description)}</p>
        <div class="product-footer">
          <span class="price">${money(product.price)}</span>
          <button class="add-btn" type="button" data-product-id="${product.id}" aria-label="Adicionar ${escapeHTML(product.name)} à sacola">+</button>
        </div>
      </div>
    </article>
  `).join("");
}

function openProductModal(productId) {
  activeProduct = products.find(product => product.id === productId);
  if (!activeProduct) return;
  modalQuantity = 1;
  $("#modalProductImage").src = activeProduct.image;
  $("#modalProductImage").alt = activeProduct.name;
  $("#modalProductCategory").textContent = categoryNames[activeProduct.category];
  $("#modalProductName").textContent = activeProduct.name;
  $("#modalProductDescription").textContent = activeProduct.description;
  $("#itemNote").value = "";
  $("#ingredientOptions").innerHTML = activeProduct.ingredients.map((ingredient, index) => `
    <label class="option"><input type="checkbox" name="ingredient" value="${escapeHTML(ingredient)}" checked><span>${escapeHTML(ingredient)}</span></label>
  `).join("");
  $("#ingredientsSection").hidden = activeProduct.ingredients.length === 0;
  $("#extraOptions").innerHTML = extras.map((extra, index) => `
    <label class="option"><input type="checkbox" name="extra" value="${index}"><span>${escapeHTML(extra.name)}</span><small>+ ${money(extra.price)}</small></label>
  `).join("");
  updateModalTotal();
  showLayer("product");
  setTimeout(() => $("#closeProductModal").focus(), 80);
}

function updateModalTotal() {
  if (!activeProduct) return;
  const extrasTotal = $$("#extraOptions input:checked").reduce((sum, input) => sum + extras[Number(input.value)].price, 0);
  $("#modalQty").textContent = modalQuantity;
  $("#modalTotal").textContent = money((activeProduct.price + extrasTotal) * modalQuantity);
}

function addActiveProductToCart() {
  if (!activeProduct) return;
  const selectedIngredients = $$("#ingredientOptions input:checked").map(input => input.value);
  const removedIngredients = activeProduct.ingredients.filter(item => !selectedIngredients.includes(item));
  const selectedExtras = $$("#extraOptions input:checked").map(input => extras[Number(input.value)]);
  const unitPrice = activeProduct.price + selectedExtras.reduce((sum, extra) => sum + extra.price, 0);
  const cartItem = {
    uid: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    productId: activeProduct.id,
    name: activeProduct.name,
    image: activeProduct.image,
    quantity: modalQuantity,
    basePrice: activeProduct.price,
    unitPrice,
    extras: selectedExtras,
    removedIngredients,
    note: $("#itemNote").value.trim()
  };
  cart.push(cartItem);
  saveCart();
  closeLayers();
  showToast(`${activeProduct.name} adicionado à sacola!`);
}

function cartSubtotal() {
  return cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
}

function getOrderType() {
  return document.querySelector('input[name="orderType"]:checked')?.value || "delivery";
}

function renderCart() {
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cartSubtotal();
  const fee = cart.length && getOrderType() === "delivery" ? DELIVERY_FEE : 0;
  const total = subtotal + fee;
  $("#headerCartCount").textContent = itemCount;
  $("#mobileCartCount").textContent = itemCount;
  $("#mobileCartTotal").textContent = money(total);
  $("#mobileCartBtn").classList.toggle("empty", itemCount === 0);
  $("#emptyCart").hidden = cart.length > 0;
  $("#cartContent").hidden = cart.length === 0;
  $("#cartSubtotal").textContent = money(subtotal);
  $("#deliveryFeeText").textContent = fee ? money(fee) : "Grátis";
  $("#cartTotal").textContent = money(total);

  $("#cartItems").innerHTML = cart.map(item => {
    const details = [
      item.extras.length ? `Adicionais: ${item.extras.map(extra => escapeHTML(extra.name)).join(", ")}` : "",
      item.removedIngredients.length ? `Sem: ${item.removedIngredients.map(escapeHTML).join(", ")}` : "",
      item.note ? `Obs.: ${escapeHTML(item.note)}` : ""
    ].filter(Boolean).join("<br>");
    return `
      <article class="cart-item">
        <img src="${item.image}" alt="" loading="lazy">
        <div>
          <div class="cart-item-header"><h4>${escapeHTML(item.name)}</h4><button class="remove-item" type="button" data-remove="${item.uid}" aria-label="Excluir ${escapeHTML(item.name)}">×</button></div>
          ${details ? `<p class="cart-detail">${details}</p>` : ""}
          <div class="cart-item-bottom">
            <div class="mini-qty"><button type="button" data-decrease="${item.uid}" aria-label="Diminuir">−</button><span>${item.quantity}</span><button type="button" data-increase="${item.uid}" aria-label="Aumentar">+</button></div>
            <strong class="cart-item-price">${money(item.unitPrice * item.quantity)}</strong>
          </div>
        </div>
      </article>`;
  }).join("");
}

function changeCartQuantity(uid, amount) {
  const item = cart.find(entry => entry.uid === uid);
  if (!item) return;
  item.quantity += amount;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.uid !== uid);
  saveCart();
}

function showLayer(type) {
  $("#modalOverlay").classList.add("active");
  document.body.classList.add("locked");
  if (type === "product") {
    $("#productModal").hidden = false;
    requestAnimationFrame(() => $("#productModal").classList.add("active"));
  } else {
    $("#cartDrawer").classList.add("active");
    $("#cartDrawer").setAttribute("aria-hidden", "false");
  }
}

function openCart() {
  closeLayers(false);
  renderCart();
  showLayer("cart");
  setTimeout(() => $("#closeCartBtn").focus(), 80);
}

function closeLayers(removeOverlay = true) {
  $("#productModal").classList.remove("active");
  $("#cartDrawer").classList.remove("active");
  $("#cartDrawer").setAttribute("aria-hidden", "true");
  if (removeOverlay) {
    $("#modalOverlay").classList.remove("active");
    document.body.classList.remove("locked");
  }
  setTimeout(() => {
    if (!$("#productModal").classList.contains("active")) $("#productModal").hidden = true;
  }, 260);
}

function showToast(message) {
  $("#toast").textContent = message;
  $("#toast").classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $("#toast").classList.remove("show"), 2600);
}

function updateDeliveryFields() {
  const isDelivery = getOrderType() === "delivery";
  $("#addressFields").hidden = !isDelivery;
  $$("#addressFields input").forEach(input => {
    input.required = isDelivery && ["street", "addressNumber", "district"].includes(input.id);
    if (!isDelivery) input.classList.remove("invalid");
  });
  renderCart();
}

function updatePaymentFields() {
  const payment = document.querySelector('input[name="payment"]:checked')?.value;
  const cash = payment === "Dinheiro";
  $("#changeField").hidden = !cash;
  $("#changeFor").required = cash;
  if (!cash) {
    $("#changeFor").value = "";
    $("#changeFor").classList.remove("invalid");
  }
}

function validateCheckout() {
  const requiredFields = $$("#checkoutForm [required]").filter(field => !field.closest("[hidden]"));
  requiredFields.forEach(field => field.classList.remove("invalid"));
  const missing = requiredFields.filter(field => {
    if (field.type === "radio") return !document.querySelector(`input[name="${field.name}"]:checked`);
    return !field.value.trim();
  });
  missing.forEach(field => field.classList.add("invalid"));

  const phoneDigits = $("#customerPhone").value.replace(/\D/g, "");
  if ($("#customerPhone").value && phoneDigits.length < 10) missing.push($("#customerPhone"));
  $("#customerPhone").classList.toggle("invalid", phoneDigits.length < 10);

  const payment = document.querySelector('input[name="payment"]:checked');
  if (!payment) {
    $("#formError").textContent = "Escolha uma forma de pagamento.";
    return false;
  }
  if (missing.length) {
    $("#formError").textContent = "Preencha corretamente todos os campos obrigatórios.";
    missing[0]?.focus();
    return false;
  }
  $("#formError").textContent = "";
  return true;
}

function buildWhatsAppMessage() {
  const type = getOrderType();
  const subtotal = cartSubtotal();
  const fee = type === "delivery" ? DELIVERY_FEE : 0;
  const payment = document.querySelector('input[name="payment"]:checked').value;
  const lines = [
    "💜 *NOVO PEDIDO — AÇAÍ DO PONTO*",
    "",
    `👤 *Cliente:* ${$("#customerName").value.trim()}`,
    `📞 *Telefone:* ${$("#customerPhone").value.trim()}`,
    `📦 *Tipo:* ${type === "delivery" ? "Entrega" : "Retirada no local"}`
  ];

  if (type === "delivery") {
    lines.push("", "📍 *ENDEREÇO:*", `${$("#street").value.trim()}, ${$("#addressNumber").value.trim()}`, `Bairro: ${$("#district").value.trim()}`);
    if ($("#complement").value.trim()) lines.push(`Complemento: ${$("#complement").value.trim()}`);
    if ($("#reference").value.trim()) lines.push(`Referência: ${$("#reference").value.trim()}`);
  }

  lines.push("", "🛍️ *PEDIDO:*", "");
  cart.forEach(item => {
    lines.push(`*${item.quantity}x ${item.name}* — ${money(item.unitPrice)} cada`);
    if (item.extras.length) lines.push(`Adicionais: ${item.extras.map(extra => extra.name).join(", ")}`);
    if (item.removedIngredients.length) lines.push(`Remover: ${item.removedIngredients.join(", ")}`);
    if (item.note) lines.push(`Observação: ${item.note}`);
    lines.push("");
  });

  lines.push(`Subtotal: ${money(subtotal)}`, `Taxa de entrega: ${fee ? money(fee) : "Grátis"}`, `*TOTAL: ${money(subtotal + fee)}*`, "", `💳 *Pagamento:* ${payment}`);
  if (payment === "Dinheiro") lines.push(`Troco para: R$ ${$("#changeFor").value.trim().replace(/^R\$\s?/, "")}`);
  if ($("#generalNote").value.trim()) lines.push("", `📝 *Observações gerais:* ${$("#generalNote").value.trim()}`);
  return lines.join("\n");
}

function updateStoreStatus() {
  const now = new Date();
  const hour = now.getHours() + now.getMinutes() / 60;
  const open = hour >= 11 && hour < 22.5;
  $("#storeStatus").classList.toggle("closed", !open);
  $("#statusText").textContent = open ? "Aberto agora" : "Fechado agora";
}

function maskPhone(event) {
  const digits = event.target.value.replace(/\D/g, "").slice(0, 11);
  if (digits.length <= 2) event.target.value = digits;
  else if (digits.length <= 6) event.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  else if (digits.length <= 10) event.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  else event.target.value = `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

function initialize() {
  renderProducts();
  renderCart();
  updateStoreStatus();
  const contactUrl = `https://wa.me/${STORE_WHATSAPP}`;
  $("#headerWhatsApp").href = contactUrl;
  $("#footerWhatsApp").href = contactUrl;

  $("#productGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-product-id]");
    if (button) openProductModal(Number(button.dataset.productId));
  });

  $$(".category-btn").forEach(button => button.addEventListener("click", () => {
    $$(".category-btn").forEach(item => { item.classList.remove("active"); item.setAttribute("aria-selected", "false"); });
    button.classList.add("active");
    button.setAttribute("aria-selected", "true");
    renderProducts(button.dataset.category);
  }));

  $("#extraOptions").addEventListener("change", updateModalTotal);
  $("#decreaseModalQty").addEventListener("click", () => { modalQuantity = Math.max(1, modalQuantity - 1); updateModalTotal(); });
  $("#increaseModalQty").addEventListener("click", () => { modalQuantity = Math.min(20, modalQuantity + 1); updateModalTotal(); });
  $("#confirmAddBtn").addEventListener("click", addActiveProductToCart);
  $("#closeProductModal").addEventListener("click", () => closeLayers());
  $("#modalOverlay").addEventListener("click", () => closeLayers());
  $("#closeCartBtn").addEventListener("click", () => closeLayers());
  $("#openCartBtn").addEventListener("click", openCart);
  $("#mobileCartBtn").addEventListener("click", openCart);
  $("#goToMenuBtn").addEventListener("click", () => { closeLayers(); $("#cardapio").scrollIntoView({ behavior: "smooth" }); });

  $("#cartItems").addEventListener("click", event => {
    const remove = event.target.closest("[data-remove]");
    const increase = event.target.closest("[data-increase]");
    const decrease = event.target.closest("[data-decrease]");
    if (remove) { cart = cart.filter(item => item.uid !== remove.dataset.remove); saveCart(); }
    if (increase) changeCartQuantity(increase.dataset.increase, 1);
    if (decrease) changeCartQuantity(decrease.dataset.decrease, -1);
  });

  $("#clearCartBtn").addEventListener("click", () => {
    if (window.confirm("Deseja remover todos os itens da sacola?")) { cart = []; saveCart(); }
  });

  $$('input[name="orderType"]').forEach(input => input.addEventListener("change", updateDeliveryFields));
  $$('input[name="payment"]').forEach(input => input.addEventListener("change", updatePaymentFields));
  $("#customerPhone").addEventListener("input", maskPhone);

  $("#checkoutForm").addEventListener("input", event => {
    event.target.classList.remove("invalid");
    $("#formError").textContent = "";
  });

  $("#checkoutForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!cart.length) return showToast("Adicione pelo menos um item à sacola.");
    if (!validateCheckout()) return;
    const url = `https://wa.me/${STORE_WHATSAPP}?text=${encodeURIComponent(buildWhatsAppMessage())}`;
    window.open(url, "_blank", "noopener");
  });

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeLayers();
  });
}

initialize();

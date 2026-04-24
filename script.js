const products = [
  {
    id: "salmon",
    name: "Atlantic Salmon",
    category: "Best seller",
    description: "Rich, buttery fillets ideal for roasting, sushi, or weekday meal prep.",
    price: 24,
    unit: "kg",
  },
  {
    id: "tuna",
    name: "Yellowfin Tuna",
    category: "Sashimi grade",
    description: "Lean texture with clean flavor, selected for premium cuts and steaks.",
    price: 31,
    unit: "kg",
  },
  {
    id: "sea-bass",
    name: "Sea Bass",
    category: "Chef choice",
    description: "Mild, flaky fish that works well baked whole or served with citrus.",
    price: 22,
    unit: "kg",
  },
  {
    id: "trout",
    name: "Rainbow Trout",
    category: "Freshwater",
    description: "Delicate flesh with a clean finish, excellent for pan-searing.",
    price: 18,
    unit: "kg",
  },
  {
    id: "snapper",
    name: "Red Snapper",
    category: "Weekend special",
    description: "Firm and slightly sweet, popular for grilling and family dinners.",
    price: 27,
    unit: "kg",
  },
  {
    id: "mackerel",
    name: "Mackerel",
    category: "Omega-rich",
    description: "Bold flavor and excellent oil content for smoking, grilling, or curing.",
    price: 16,
    unit: "kg",
  },
];

const testimonials = [
  {
    quote:
      "Blue Harbor made online seafood ordering feel dependable. The fish arrived cold, clean, and exactly on time.",
    name: "Maria Chen",
    role: "Home chef and repeat customer",
  },
  {
    quote:
      "We use them for restaurant supply because the communication is fast and the product quality stays consistent.",
    name: "Daniel Ortiz",
    role: "Owner, Dock Table Bistro",
  },
  {
    quote:
      "The site makes it easy to review options, ask for quantities, and get a real response without friction.",
    name: "Nadia Brooks",
    role: "Event catering manager",
  },
];

const cart = new Map();

const productGrid = document.getElementById("product-grid");
const cartItems = document.getElementById("cart-items");
const cartCount = document.getElementById("cart-count");
const cartTotal = document.getElementById("cart-total");
const orderForm = document.getElementById("order-form");
const formMessage = document.getElementById("form-message");
const testimonialQuote = document.getElementById("testimonial-quote");
const testimonialName = document.getElementById("testimonial-name");
const testimonialRole = document.getElementById("testimonial-role");
const prevTestimonial = document.getElementById("prev-testimonial");
const nextTestimonial = document.getElementById("next-testimonial");
const sliderDots = document.getElementById("slider-dots");

let currentTestimonialIndex = 0;
let testimonialTimer;

function money(value) {
  return `$${value.toFixed(2)}`;
}

function renderProducts() {
  productGrid.innerHTML = products
    .map(
      (product) => `
        <article class="product-card">
          <div class="product-top">
            <div>
              <div class="tag">${product.category}</div>
              <h3>${product.name}</h3>
            </div>
          </div>
          <p>${product.description}</p>
          <div class="product-meta">
            <div>
              <div class="product-price">${money(product.price)}</div>
              <span>per ${product.unit}</span>
            </div>
            <button class="btn btn-primary add-to-cart" data-id="${product.id}">Add to cart</button>
          </div>
        </article>
      `
    )
    .join("");

  document.querySelectorAll(".add-to-cart").forEach((button) => {
    button.addEventListener("click", () => addToCart(button.dataset.id));
  });
}

function addToCart(productId) {
  const product = products.find((item) => item.id === productId);

  if (!product) {
    return;
  }

  const currentQty = cart.get(productId)?.quantity || 0;
  cart.set(productId, { product, quantity: currentQty + 1 });
  renderCart();
}

function renderCart() {
  const entries = Array.from(cart.values());
  const itemCount = entries.reduce((sum, entry) => sum + entry.quantity, 0);
  const total = entries.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0);

  cartCount.textContent = `${itemCount} ${itemCount === 1 ? "item" : "items"}`;
  cartTotal.textContent = money(total);

  if (!entries.length) {
    cartItems.innerHTML = '<p class="empty-state">No fish added yet.</p>';
    return;
  }

  cartItems.innerHTML = entries
    .map(
      ({ product, quantity }) => `
        <div class="cart-row">
          <div>
            <strong>${product.name}</strong>
            <span>${quantity} x ${money(product.price)}</span>
          </div>
          <strong>${money(product.price * quantity)}</strong>
        </div>
      `
    )
    .join("");
}

function renderDots() {
  sliderDots.innerHTML = testimonials
    .map(
      (_, index) => `
        <button
          class="slider-dot ${index === currentTestimonialIndex ? "active" : ""}"
          data-index="${index}"
          aria-label="Show testimonial ${index + 1}"
        ></button>
      `
    )
    .join("");

  document.querySelectorAll(".slider-dot").forEach((dot) => {
    dot.addEventListener("click", () => {
      currentTestimonialIndex = Number(dot.dataset.index);
      renderTestimonial();
      restartSlider();
    });
  });
}

function renderTestimonial() {
  const testimonial = testimonials[currentTestimonialIndex];
  testimonialQuote.textContent = testimonial.quote;
  testimonialName.textContent = testimonial.name;
  testimonialRole.textContent = testimonial.role;
  renderDots();
}

function moveTestimonial(direction) {
  currentTestimonialIndex =
    (currentTestimonialIndex + direction + testimonials.length) % testimonials.length;
  renderTestimonial();
  restartSlider();
}

function startSlider() {
  testimonialTimer = window.setInterval(() => {
    currentTestimonialIndex = (currentTestimonialIndex + 1) % testimonials.length;
    renderTestimonial();
  }, 5000);
}

function restartSlider() {
  window.clearInterval(testimonialTimer);
  startSlider();
}

orderForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(orderForm);
  const name = formData.get("name");
  const company = formData.get("company");
  const itemCount = Array.from(cart.values()).reduce((sum, entry) => sum + entry.quantity, 0);

  formMessage.textContent = itemCount
    ? `Inquiry received, ${name}. We will contact ${company} shortly with pricing and delivery confirmation for ${itemCount} selected item${itemCount === 1 ? "" : "s"}.`
    : `Inquiry received, ${name}. We will contact ${company} shortly with pricing and availability details.`;

  orderForm.reset();
  cart.clear();
  renderCart();
});

prevTestimonial.addEventListener("click", () => moveTestimonial(-1));
nextTestimonial.addEventListener("click", () => moveTestimonial(1));

renderProducts();
renderCart();
renderTestimonial();
startSlider();

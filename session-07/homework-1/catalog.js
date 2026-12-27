const ACTIVE_PRODUCT = Object.freeze({
  id: "prod-701",
  title: "Aura Studio Wireless Headphones",
  category: "Audiophile Hardware",
  description: "Precision-engineered 40mm beryllium drivers with adaptive active noise cancellation and 45-hour playback time.",
  originalPrice: 299.99,
  discountPercent: 20,
  stockCount: 4,
  isFeatured: true,
});

function calculateFinalPrice(basePrice, discountPercent = 0) {
  if (discountPercent <= 0) return basePrice;

  const finalPrice = basePrice * (1 - discountPercent / 100);
  return Number(finalPrice.toFixed(2));
}

function formatCurrency(amount) {
  return `$${amount.toFixed(2)}`;
}

function getStockLabel(stock) {
  if (stock <= 0) return "Out of Stock";
  if (stock <= 5) return `Only ${stock} left in stock - order soon!`;
  return `In Stock (${stock} units available)`;
}

function renderProductToDOM(product) {
  if (!product) return;

  const cardEl = document.querySelector("#hero-product-card");
  if (!cardEl) {
    console.error("Failed to render product: #hero-product-card was not found in the DOM.");
    return;
  }

  const titleEl = cardEl.querySelector("#product-title");
  const categoryEl = cardEl.querySelector("#product-category");
  const descriptionEl = cardEl.querySelector("#product-description");
  const currentPriceEl = cardEl.querySelector("#current-price");
  const originalPriceEl = cardEl.querySelector("#original-price");
  const badgeEl = cardEl.querySelector("#product-badge");
  const inventoryEl = cardEl.querySelector("#inventory-status");

  const finalPrice = calculateFinalPrice(product.originalPrice, product.discountPercent);
  const formattedFinal = formatCurrency(finalPrice);
  const formattedOriginal = formatCurrency(product.originalPrice);
  const stockText = getStockLabel(product.stockCount);
  const isDiscounted = product.discountPercent > 0;

  if (titleEl) titleEl.textContent = product.title;
  if (categoryEl) categoryEl.textContent = product.category;
  if (descriptionEl) descriptionEl.textContent = product.description;
  if (currentPriceEl) currentPriceEl.textContent = formattedFinal;

  if (originalPriceEl) {
    if (isDiscounted) {
      originalPriceEl.textContent = formattedOriginal;
      originalPriceEl.classList.add("is-discounted");
    } else {
      originalPriceEl.classList.remove("is-discounted");
    }
  }

  if (badgeEl) {
    if (product.stockCount <= 0) {
      badgeEl.textContent = "Sold Out";
      badgeEl.classList.add("badge-out-of-stock");
      badgeEl.classList.remove("badge-sale");
    } else if (isDiscounted) {
      badgeEl.textContent = `${product.discountPercent}% OFF`;
      badgeEl.classList.add("badge-sale");
      badgeEl.classList.remove("badge-out-of-stock");
    } else {
      badgeEl.classList.remove("badge-sale");
      badgeEl.classList.remove("badge-out-of-stock");
    }
  }

  if (inventoryEl) {
    inventoryEl.textContent = stockText;
    inventoryEl.classList.toggle(
      "low-stock",
      product.stockCount > 0 && product.stockCount <= 5
    );
  }

  cardEl.classList.toggle("card-highlight", Boolean(product.isFeatured));
}

renderProductToDOM(ACTIVE_PRODUCT);

console.log("--- 🧪 Session 07 Homework 01 Verification Suite ---");
console.assert(
  calculateFinalPrice(100, 20) === 80,
  "Assertion failed: calculateFinalPrice(100, 20) should equal 80"
);
console.assert(
  calculateFinalPrice(50, 0) === 50,
  "Assertion failed: calculateFinalPrice(50, 0) should equal 50"
);
console.assert(
  calculateFinalPrice(50) === 50,
  "Assertion failed: calculateFinalPrice(50) default discount should equal 50"
);
console.assert(
  formatCurrency(24.5) === "$24.50",
  'Assertion failed: formatCurrency(24.5) should equal "$24.50"'
);
console.assert(
  getStockLabel(0) === "Out of Stock",
  'Assertion failed: getStockLabel(0) should equal "Out of Stock"'
);
console.assert(
  getStockLabel(3).includes("Only 3 left"),
  'Assertion failed: getStockLabel(3) should include "Only 3 left"'
);
console.log("✅ All helper assertions passed successfully!");
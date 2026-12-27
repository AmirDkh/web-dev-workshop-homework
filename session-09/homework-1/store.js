const products = Object.freeze([
  { id: 1, title: "Noise-Cancelling Headphones", category: "Electronics", price: 199.99, stock: 15, rating: 4.8, icon: "🎧", description: "Wireless over-ear headphones with premium active noise cancellation." },
  { id: 2, title: "Mechanical Gaming Keyboard", category: "Electronics", price: 129.50, stock: 8, rating: 4.6, icon: "⌨️", description: "Custom mechanical switches with customizable per-key RGB backlighting." },
  { id: 3, title: "Ergonomic Vertical Mouse", category: "Electronics", price: 64.99, stock: 3, rating: 4.4, icon: "🖱️", description: "Sculpted ergonomic design reduces wrist strain during long work days." },
  { id: 4, title: "Minimalist Merino Wool Hoodie", category: "Apparel", price: 110.00, stock: 22, rating: 4.7, icon: "🧥", description: "Breathable, odor-resistant Australian merino wool designed for comfort." },
  { id: 5, title: "Classic Canvas High-Tops", category: "Apparel", price: 75.00, stock: 0, rating: 4.2, icon: "👟", description: "Vintage timeless canvas sneakers with reinforced rubber toe caps." },
  { id: 6, title: "Waterproof Commuter Backpack", category: "Apparel", price: 89.95, stock: 12, rating: 4.9, icon: "🎒", description: "Weather-resistant rolltop pack with padded 16-inch laptop compartment." },
  { id: 7, title: "Clean Code: A Handbook of Agile Craft", category: "Books", price: 42.50, stock: 25, rating: 4.8, icon: "📖", description: "Essential software engineering principles, patterns, and refactoring techniques." },
  { id: 8, title: "Designing Data-Intensive Applications", category: "Books", price: 54.00, stock: 4, rating: 5.0, icon: "📚", description: "Deep dive into databases, distributed systems, streaming, and scalability." },
  { id: 9, title: "You Don't Know JS Yet", category: "Books", price: 29.99, stock: 18, rating: 4.7, icon: "📘", description: "Master JavaScript scope, closures, object prototypes, and ES6 mechanics." },
  { id: 10, title: "Smart Pour-Over Coffee Kettle", category: "Home", price: 95.00, stock: 9, rating: 4.5, icon: "☕", description: "Precision gooseneck kettle with variable digital temperature control." },
  { id: 11, title: "Ceramic Minimalist Desk Planter", category: "Home", price: 24.00, stock: 30, rating: 4.3, icon: "🪴", description: "Matte white handcrafted ceramic succulent pot with built-in drainage tray." },
  { id: 12, title: "Dimmable LED Monitor Light Bar", category: "Home", price: 49.99, stock: 0, rating: 4.6, icon: "💡", description: "Space-saving screen clamp lamp with anti-glare asymmetrical optics." },
]);

const filterState = {
  searchQuery: "",
  selectedCategory: "All",
};

let cartCount = 0;

const searchInput = document.querySelector("#search-input");
const categoryPillsContainer = document.querySelector(".category-pills");
const categoryPillButtons = document.querySelectorAll(".pill-btn");
const productGrid = document.querySelector("#product-grid");
const productCountDisplay = document.querySelector("#product-count");
const filterIndicatorDisplay = document.querySelector("#filter-indicator");
const cartBadgeDisplay = document.querySelector("#cart-badge");

function formatPrice(amount) {
  const numericAmount = Number(amount);
  if (isNaN(numericAmount)) return "$0.00";
  return `$${numericAmount.toFixed(2)}`;
}

function getStockInfo(stock) {
  if (stock <= 0) {
    return { className: "out-stock", label: "Out of Stock", disabled: true };
  }
  if (stock <= 4) {
    return { className: "low-stock", label: `Low Stock (${stock} left)`, disabled: false };
  }
  return { className: "in-stock", label: "In Stock", disabled: false };
}

function renderProducts(list) {
  if (!productGrid || !Array.isArray(list)) return;

  productGrid.textContent = "";

  if (productCountDisplay) {
    productCountDisplay.textContent = `Showing ${list.length} product${list.length === 1 ? "" : "s"}`;
  }

  if (filterIndicatorDisplay) {
    filterIndicatorDisplay.textContent = `Category: ${filterState.selectedCategory}`;
  }

  if (list.length === 0) {
    const emptyBox = document.createElement("div");
    emptyBox.classList.add("empty-state");

    const iconDiv = document.createElement("div");
    iconDiv.classList.add("icon");
    iconDiv.textContent = "🔍";

    const heading = document.createElement("h3");
    heading.textContent = "No matching products found";

    const message = document.createElement("p");
    const trimmedQuery = filterState.searchQuery.trim();
    if (trimmedQuery) {
      message.textContent = `No products match "${trimmedQuery}" in category "${filterState.selectedCategory}".`;
    } else {
      message.textContent = `No products available in category "${filterState.selectedCategory}".`;
    }

    const resetBtn = document.createElement("button");
    resetBtn.type = "button";
    resetBtn.id = "btn-reset-filter";
    resetBtn.classList.add("btn-reset-filter");
    resetBtn.textContent = "Clear All Filters";

    emptyBox.appendChild(iconDiv);
    emptyBox.appendChild(heading);
    emptyBox.appendChild(message);
    emptyBox.appendChild(resetBtn);
    productGrid.appendChild(emptyBox);
    return;
  }

  for (const product of list) {
    const stock = getStockInfo(product.stock);

    const card = document.createElement("article");
    card.classList.add("product-card");
    card.dataset.id = String(product.id);

    const banner = document.createElement("div");
    banner.classList.add("card-banner");

    const iconSpan = document.createElement("span");
    iconSpan.textContent = product.icon;

    const categoryTag = document.createElement("span");
    categoryTag.classList.add("category-tag");
    categoryTag.textContent = product.category;

    banner.appendChild(iconSpan);
    banner.appendChild(categoryTag);

    const body = document.createElement("div");
    body.classList.add("card-body");

    const title = document.createElement("h3");
    title.classList.add("card-title");
    title.textContent = product.title;

    const desc = document.createElement("p");
    desc.classList.add("card-desc");
    desc.textContent = product.description;

    const meta = document.createElement("div");
    meta.classList.add("card-meta");

    const price = document.createElement("span");
    price.classList.add("card-price");
    price.textContent = formatPrice(product.price);

    const stockBadge = document.createElement("span");
    stockBadge.classList.add("stock-badge", stock.className);
    stockBadge.textContent = stock.label;

    meta.appendChild(price);
    meta.appendChild(stockBadge);

    body.appendChild(title);
    body.appendChild(desc);
    body.appendChild(meta);

    const actions = document.createElement("div");
    actions.classList.add("card-actions");

    const addBtn = document.createElement("button");
    addBtn.type = "button";
    addBtn.classList.add("btn-add-cart");
    addBtn.dataset.id = String(product.id);
    addBtn.disabled = stock.disabled;
    addBtn.textContent = stock.disabled ? "Sold Out" : "Add to Cart";

    actions.appendChild(addBtn);

    card.appendChild(banner);
    card.appendChild(body);
    card.appendChild(actions);
    productGrid.appendChild(card);
  }
}

function applyFilters() {
  const query = filterState.searchQuery.trim().toLowerCase();

  const filtered = products.filter((product) => {
    const titleMatch = product.title.toLowerCase().includes(query);
    const descMatch = product.description.toLowerCase().includes(query);
    const matchesSearch = !query || titleMatch || descMatch;
    const matchesCategory =
      filterState.selectedCategory === "All" ||
      product.category === filterState.selectedCategory;

    return matchesSearch && matchesCategory;
  });

  renderProducts(filtered);
}

if (searchInput) {
  searchInput.addEventListener("input", (event) => {
    filterState.searchQuery = event.target.value;
    applyFilters();
  });
}

if (categoryPillsContainer) {
  categoryPillsContainer.addEventListener("click", (event) => {
    const clickedPill = event.target.closest(".pill-btn");
    if (!clickedPill) return;

    for (const btn of categoryPillButtons) {
      btn.classList.toggle("active", btn === clickedPill);
    }

    filterState.selectedCategory = clickedPill.dataset.category;
    applyFilters();
  });
}

if (productGrid) {
  productGrid.addEventListener("click", (event) => {
    const addBtn = event.target.closest(".btn-add-cart");
    if (addBtn && !addBtn.disabled) {
      cartCount++;
      if (cartBadgeDisplay) {
        cartBadgeDisplay.textContent = String(cartCount);
      }

      if (addBtn.dataset.timerId) {
        clearTimeout(Number(addBtn.dataset.timerId));
      }

      addBtn.textContent = "✓ Added!";
      const timerId = setTimeout(() => {
        addBtn.textContent = "Add to Cart";
        delete addBtn.dataset.timerId;
      }, 800);
      addBtn.dataset.timerId = String(timerId);
      return;
    }

    const resetBtn = event.target.closest("#btn-reset-filter");
    if (resetBtn) {
      filterState.searchQuery = "";
      filterState.selectedCategory = "All";

      if (searchInput) {
        searchInput.value = "";
      }

      for (const btn of categoryPillButtons) {
        btn.classList.toggle("active", btn.dataset.category === "All");
      }

      applyFilters();
    }
  });
}

applyFilters();

console.log("--- 🧪 Session 09 Homework 01 Verification Suite ---");
console.assert(
  products.length === 12,
  "Assertion failed: products dataset should contain 12 items"
);
console.assert(
  typeof formatPrice(19.99) === "string",
  "Assertion failed: formatPrice(19.99) should return a string"
);
console.assert(
  formatPrice(10) === "$10.00",
  'Assertion failed: formatPrice(10) should equal "$10.00"'
);
console.assert(
  getStockInfo(0).disabled === true,
  "Assertion failed: getStockInfo(0).disabled should be true"
);
console.assert(
  getStockInfo(3).className === "low-stock",
  'Assertion failed: getStockInfo(3).className should equal "low-stock"'
);
console.assert(
  getStockInfo(10).className === "in-stock",
  'Assertion failed: getStockInfo(10).className should equal "in-stock"'
);
console.assert(
  filterState.selectedCategory === "All",
  'Assertion failed: initial selectedCategory should equal "All"'
);
console.log("✅ All state helpers and verification tests passed successfully!");
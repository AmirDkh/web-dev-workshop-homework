/**
 * Session 06 - Homework 01: Safe E-Commerce Cart & Discount Processor
 * File: cart.js
 */

// ─── Step 1: Master Product Catalog (Source of Truth in Heap) ─────────────────
const MASTER_CATALOG = Object.freeze([
  { id: 101, title: "Studio Headphones", price: 250, inStock: true },
  { id: 102, title: "Mechanical Keyboard", price: 140, inStock: true },
  { id: 103, title: "USB-C Charging Hub", price: 50, inStock: true },
  { id: 104, title: "Wireless Gaming Mouse", price: 80, inStock: false },
]);

// ─── Step 2: Build a Safe Cart (Zero Reference Leakage) ───────────────────────
const cart = [];

for (const product of MASTER_CATALOG) {
  if (!product.inStock) continue;

  if (product.id === 101) {
    cart.push({ ...product, quantity: 2 });
  } else if (product.id === 103) {
    cart.push({ ...product, quantity: 1 });
  }
}

// ─── Step 3: Calculate Subtotal with for...of Loop ────────────────────────────
let subtotal = 0;

for (const item of cart) {
  if (item.price < 0 || item.quantity <= 0) continue;

  subtotal += item.price * item.quantity;
}

// ─── Step 4: Apply Discount & Shipping Rules with Conditionals ────────────────
const couponCode = "SAVE10";
const isVipMember = true;
let discountAmount = 0;

if (cart.length === 0 || subtotal <= 0) {
  discountAmount = 0;
} else if (couponCode === "SAVE10") {
  discountAmount = subtotal * 0.10;
} else if (couponCode === "VIP20" && isVipMember) {
  discountAmount = subtotal * 0.20;
} else {
  discountAmount = 0;
}

const shippingFee = isVipMember ? 0 : 15;
const finalTotal = (subtotal - discountAmount) + shippingFee;

// ─── Step 5: Print Checkout Receipt ───────────────────────────────────────────
console.log("=== CHECKOUT RECEIPT ===");
console.log(`Subtotal: $${subtotal}`);
console.log(`Discount: -$${discountAmount}`);
console.log(`Shipping: $${shippingFee}`);
console.log(`Final Total: $${finalTotal}\n`);

// ─── Automated Verification Suite ─────────────────────────────────────────────
console.log("🧪 Running Verification Tests for cart.js...\n");

// Test 1: Verify master catalog was NOT mutated
const originalPrice = MASTER_CATALOG[0].price;
if (cart.length > 0) {
  cart[0].price = 1;
}
const catalogUnmutated = MASTER_CATALOG[0].price === originalPrice;
console.log(
  catalogUnmutated
    ? "✅ Test 1 Passed: Master catalog memory isolated against mutations."
    : "❌ Test 1 FAILED: Master catalog was mutated in the Heap!"
);

// Test 2: Verify subtotal calculation
console.log(
  subtotal === 550
    ? "✅ Test 2 Passed: Subtotal calculated accurately ($550)."
    : `❌ Test 2 FAILED: Expected 550, got ${subtotal}`
);

// Test 3: Verify discount and shipping
console.log(
  discountAmount === 55 && shippingFee === 0 && finalTotal === 495
    ? "✅ Test 3 Passed: Discounts and shipping calculated correctly."
    : "❌ Test 3 FAILED: Final total calculation incorrect."
);

console.log("\n🎉 Verification complete!");
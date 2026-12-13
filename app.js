// LocalShop front-end demo interactions only.
// Real authentication, database, uploads and orders will be connected later.
const readCart = () => {
  try { return JSON.parse(localStorage.getItem("localshop_cart") || "[]"); }
  catch { return []; }
};
const saveCart = cart => localStorage.setItem("localshop_cart", JSON.stringify(cart));
const money = n => "৳" + Number(n).toLocaleString("bn-BD");

function updateCartBadge() {
  const count = readCart().reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll("#cartCount").forEach(el => el.textContent = count);
}
updateCartBadge();

document.querySelectorAll(".add-cart").forEach(button => {
  button.addEventListener("click", () => {
    const cart = readCart();
    const name = button.dataset.name;
    const price = Number(button.dataset.price);
    const existing = cart.find(item => item.name === name);
    if (existing) existing.qty += 1;
    else cart.push({name, price, qty: 1, shop: "সবুজ স্টোর"});
    saveCart(cart); updateCartBadge();
    const old = button.textContent;
    button.textContent = "যোগ হয়েছে ✓";
    setTimeout(() => button.textContent = old, 1100);
  });
});

const cartList = document.getElementById("cartList");
if (cartList) {
  const cart = readCart();
  const empty = document.getElementById("emptyCart");
  if (cart.length) {
    empty.style.display = "none";
    document.getElementById("cartItemsLabel").textContent = cart.length + " ধরনের পণ্য";
    cartList.innerHTML = cart.map((item, i) => `
      <div class="cart-item">
        <div class="cart-product-icon">🛍️</div>
        <div class="cart-product-text"><b>${item.name}</b><small>${item.shop}</small><strong>${money(item.price)}</strong></div>
        <div class="qty-control"><button data-qty="${i}" data-change="-1">−</button><span>${item.qty}</span><button data-qty="${i}" data-change="1">+</button></div>
        <button class="remove-item" data-remove="${i}" aria-label="মুছুন">×</button>
      </div>`).join("");
    const total = cart.reduce((s, x) => s + x.price * x.qty, 0);
    document.getElementById("subtotal").textContent = money(total);
    document.getElementById("total").textContent = money(total);
    cartList.addEventListener("click", e => {
      const q = e.target.closest("[data-qty]");
      const r = e.target.closest("[data-remove]");
      const updated = readCart();
      if (q) {
        const i = Number(q.dataset.qty);
        updated[i].qty += Number(q.dataset.change);
        if (updated[i].qty <= 0) updated.splice(i, 1);
      }
      if (r) updated.splice(Number(r.dataset.remove), 1);
      saveCart(updated); location.reload();
    });
  }
}

document.querySelectorAll("[data-shop-filter]").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll("[data-shop-filter]").forEach(x => x.classList.remove("active"));
    btn.classList.add("active");
    document.querySelectorAll(".shop-card").forEach(card => {
      card.style.display = btn.dataset.shopFilter === "all" || card.dataset.category === btn.dataset.shopFilter ? "" : "none";
    });
  });
});
document.querySelectorAll("[data-filter]").forEach(tile => {
  tile.addEventListener("click", () => {
    const filter = tile.dataset.filter;
    document.querySelectorAll("[data-shop-filter]").forEach(btn => {
      if (btn.dataset.shopFilter === filter || (filter === "other" && btn.dataset.shopFilter === "all")) btn.click();
    });
  });
});
const searchBtn = document.getElementById("homeSearchBtn");
if (searchBtn) searchBtn.addEventListener("click", () => {
  const q = document.getElementById("homeSearch").value.trim().toLowerCase();
  document.getElementById("shops").scrollIntoView({behavior:"smooth"});
  document.querySelectorAll(".shop-card").forEach(card => {
    card.style.display = !q || card.dataset.search.includes(q) ? "" : "none";
  });
});
const homeSearch = document.getElementById("homeSearch");
if (homeSearch) homeSearch.addEventListener("keydown", e => { if (e.key === "Enter") searchBtn.click(); });

let selectedRole = "customer";
document.querySelectorAll("[data-role]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-role]").forEach(x => x.classList.remove("active"));
  btn.classList.add("active"); selectedRole = btn.dataset.role;
}));
const loginForm = document.getElementById("loginForm");
if (loginForm) loginForm.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("loginMessage").textContent = "এটি ডেমো। বাস্তব লগইন ব্যবস্থা এখনো সংযুক্ত হয়নি।";
});
const forgot = document.getElementById("forgotLink");
if (forgot) forgot.addEventListener("click", e => { e.preventDefault(); alert("পাসওয়ার্ড পুনরুদ্ধার ব্যবস্থা পরে যুক্ত হবে।"); });

let registerRole = "customer";
document.querySelectorAll("[data-register-role]").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll("[data-register-role]").forEach(x => x.classList.remove("active"));
  btn.classList.add("active"); registerRole = btn.dataset.registerRole;
  document.getElementById("sellerFields").classList.toggle("hidden", registerRole !== "seller");
  document.querySelectorAll("#sellerFields input, #sellerFields select, #sellerFields textarea").forEach(el => {
    el.required = registerRole === "seller";
  });
  const sellerCode = document.getElementById("sellerAccessCode");
  if (sellerCode) sellerCode.required = registerRole === "seller";
}));
const registerForm = document.getElementById("registerForm");
if (registerForm) registerForm.addEventListener("submit", e => {
  e.preventDefault();
  const codeField = document.getElementById("sellerAccessCode");
  if (registerRole === "seller" && (!codeField || !codeField.value.trim())) {
    document.getElementById("registerMessage").textContent = "দোকানদার নিবন্ধনের জন্য অ্যাডমিনের দেওয়া কোড প্রয়োজন।";
    codeField?.focus();
    return;
  }
  document.getElementById("registerMessage").textContent = registerRole === "seller" ? "কোডের ডিজাইন ধাপ সম্পন্ন। আসল কোড সার্ভারে যাচাই না হওয়া পর্যন্ত অ্যাকাউন্ট তৈরি হবে না।" : "এটি ডেমো। কাস্টমার অ্যাকাউন্ট তৈরি backend যুক্ত হলে চালু হবে।";
});

const checkout = document.getElementById("checkoutForm");
if (checkout) checkout.addEventListener("submit", e => {
  e.preventDefault();
  if (!readCart().length) {
    document.getElementById("checkoutMessage").textContent = "আপনার কার্ট খালি। আগে পণ্য যোগ করুন।";
    return;
  }
  document.getElementById("checkoutMessage").textContent = "এটি ডেমো। বাস্তব অর্ডার সার্ভারে জমা হয়নি।";
});
const productForm = document.getElementById("productForm");
const showProductForm = document.getElementById("showProductForm");
if (showProductForm && productForm) showProductForm.addEventListener("click", () => productForm.classList.toggle("hidden"));
if (productForm) productForm.addEventListener("submit", e => {
  e.preventDefault();
  document.getElementById("productMessage").textContent = "ডেমো ফর্ম। Firebase Storage ও Database যুক্ত হলে পণ্য সংরক্ষণ হবে।";
});


// Additional LocalShop design-demo controls (not production security).
const deliveryForm = document.getElementById("deliveryForm");
if (deliveryForm) deliveryForm.addEventListener("submit", e => { e.preventDefault(); document.getElementById("deliveryMessage").textContent = "ডেমো: ডেলিভারি চার্জের সেটিংস দেখানো হলো। স্থায়ী সংরক্ষণ backend যুক্ত হলে হবে।"; });
const copyRecovery = document.getElementById("copyRecovery");
if (copyRecovery) copyRecovery.addEventListener("click", async () => { const code = document.getElementById("recoveryCode").textContent; try { await navigator.clipboard.writeText(code); copyRecovery.textContent = "কপি হয়েছে"; } catch { copyRecovery.textContent = code; } });
const codeForm = document.getElementById("codeForm");
if (codeForm) codeForm.addEventListener("submit", e => { e.preventDefault(); const months = document.getElementById("codePlan").value; const count = Math.min(100, Math.max(1, Number(document.getElementById("codeQuantity").value || 1))); const codes = Array.from({length:count}, () => "LS-DEMO-" + Math.random().toString(36).slice(2,8).toUpperCase()); document.getElementById("codeMessage").textContent = "ডেমো " + months + " মাসের কোড: " + codes.join(", ") + " (এগুলো বাস্তব কোড নয়)"; });

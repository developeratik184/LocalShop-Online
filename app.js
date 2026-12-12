
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAYUYthynhfKFoon74XtAbEnqAg0VqRV5g",
  authDomain: "localshop-42f6f.firebaseapp.com",
  projectId: "localshop-42f6f",
  storageBucket: "localshop-42f6f.firebasestorage.app",
  messagingSenderId: "1075699287979",
  appId: "1:1075699287979:web:f462e42d98faddf14a34ee",
  measurementId: "G-523EGFRP7G"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

console.log("LocalShop Firebase connected!");

// Category and shop search
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const categories = document.querySelectorAll(".category");
const shops = document.querySelectorAll(".shop-card");
const noResults = document.getElementById("noResults");

let selectedCategory = "all";

function filterShops() {
  const searchText = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  shops.forEach(shop => {
    const categoryMatch =
      selectedCategory === "all" ||
      shop.dataset.category === selectedCategory;

    const searchMatch =
      shop.innerText.toLowerCase().includes(searchText);

    if (categoryMatch && searchMatch) {
      shop.style.display = "";
      visibleCount++;
    } else {
      shop.style.display = "none";
    }
  });

  noResults.hidden = visibleCount !== 0;
}

categories.forEach(button => {
  button.addEventListener("click", () => {
    categories.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    selectedCategory = button.dataset.category;
    filterShops();
  });
});

searchBtn.addEventListener("click", filterShops);
searchInput.addEventListener("input", filterShops);

searchInput.addEventListener("keydown", event => {
  if (event.key === "Enter") filterShops();
});

document.querySelector(".login-btn").addEventListener("click", () => {
  alert("Login system is being prepared.");
});

document.querySelector(".seller-btn").addEventListener("click", () => {
  alert("Shop registration is being prepared.");
});

document.querySelector(".location-btn").addEventListener("click", () => {
  alert("Location system is being prepared.");
});

document.getElementById("languageBtn").addEventListener("click", () => {
  alert("English version will be added soon.");
});

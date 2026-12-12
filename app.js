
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
    const category = shop.dataset.category;
    const text = shop.innerText.toLowerCase();

    const categoryMatch =
      selectedCategory === "all" ||
      category === selectedCategory;

    const searchMatch = text.includes(searchText);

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
  if (event.key === "Enter") {
    filterShops();
  }
});

// Language button demo
const languageBtn = document.getElementById("languageBtn");

languageBtn.addEventListener("click", () => {
  alert("English version will be added in a future update.");
});

// Demo buttons
document.querySelector(".login-btn").addEventListener("click", () => {
  alert("Login system will be added soon.");
});

document.querySelector(".seller-btn").addEventListener("click", () => {
  alert("Shop registration system will be added soon.");
});

document.querySelector(".location-btn").addEventListener("click", () => {
  alert("Location selection system will be added soon.");
});

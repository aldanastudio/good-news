const filtersContainer = document.getElementById("filters");
const resultsContainer = document.getElementById("results");
const searchInput = document.getElementById("search");

const sortedArticles = [...articles].sort(function (a, b) {
  return new Date(b.date) - new Date(a.date);
});

const allCategories = ["All", ...categories];

const params = new URLSearchParams(window.location.search);
let selectedCategory = params.get("category") || "All";
let searchText = "";

if (!allCategories.includes(selectedCategory)) {
  selectedCategory = "All";
}

function normalizeText(text) {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function renderFilters() {
  filtersContainer.innerHTML = allCategories.map(function (category) {
    const activeClass = category === selectedCategory ? "active" : "";
    return `<button class="filter ${activeClass}" data-category="${category}">${category}</button>`;
  }).join("");
}

function renderResults() {
  const filtered = sortedArticles.filter(function (article) {
        const matchesCategory =
      selectedCategory === "All" || article.categories.includes(selectedCategory);

    const text = normalizeText(article.title + " " + article.excerpt);
    const matchesSearch = text.includes(searchText);

    return matchesCategory && matchesSearch;
  });

  if (filtered.length === 0) {
    resultsContainer.innerHTML = `<p class="empty">No stories found.</p>`;
    return;
  }

  resultsContainer.innerHTML = filtered.map(createCard).join("");
}

filtersContainer.addEventListener("click", function (event) {
  const button = event.target.closest("button");
  if (!button) return;

  selectedCategory = button.dataset.category;
  renderFilters();
  renderResults();
});

searchInput.addEventListener("input", function () {
  searchText = normalizeText(searchInput.value.trim());
  renderResults();
});

renderFilters();
renderResults();
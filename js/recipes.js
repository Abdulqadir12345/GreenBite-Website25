// Recipe data
const allRecipes = [
  {
    id: 1,
    name: "Avocado Toast with Eggs",
    meal: "Breakfast",
    diet: "High-Protein",
    image: "./assets/images/avocado-toast.jpg",
    summary: "Crispy toast with mashed avocado and eggs.",
    ingredients: ["2 slices bread", "1 avocado", "2 eggs", "Salt & pepper"],
    steps: ["Toast bread", "Mash avocado", "Cook eggs", "Assemble and season"]
  },
  {
    id: 2,
    name: "Quinoa Salad",
    meal: "Lunch",
    diet: "Vegetarian",
    image: "./assets/images/quinoa-bowl.jpg",
    summary: "Nutritious quinoa with roasted veggies.",
    ingredients: ["1 cup quinoa", "Mixed vegetables", "Olive oil"],
    steps: ["Cook quinoa", "Roast veggies", "Mix and serve"]
  },
  {
    id: 3,
    name: "Yogurt Parfait",
    meal: "Snack",
    diet: "Vegetarian",
    image: "./assets/images/yogurt-parfait.jpg",
    summary: "Layers of yogurt, granola and fresh fruit.",
    ingredients: ["1 cup yogurt", "Granola", "Mixed fruit"],
    steps: ["Spoon yogurt", "Add granola", "Top with fruit"]
  },
  {
    id: 4,
    name: "Grilled Chicken Salad",
    meal: "Dinner",
    diet: "High-Protein",
    image: "./assets/images/chicken-salad.jpg",
    summary: "Light salad topped with grilled chicken.",
    ingredients: ["Mixed greens", "Chicken breast", "Tomatoes", "Cucumber"],
    steps: ["Grill chicken", "Prepare salad", "Combine and serve"]
  }
];

const recipeCards = document.getElementById("recipe-cards");
const searchInput = document.getElementById("search");
const mealFilter = document.getElementById("meal-filter");
const dietFilter = document.getElementById("diet-filter");
const modal = document.getElementById("recipe-modal");
const modalBody = modal.querySelector(".modal-body");
const modalClose = modal.querySelector(".close");

function renderRecipes(recipes) {
  recipeCards.innerHTML = "";
  recipes.forEach(r => {
    const card = document.createElement("div");
    card.className = "card recipe";
    card.innerHTML = `
      <img src="${r.image}" alt="${r.name}">
      <h3>${r.name}</h3>
      <p>${r.summary}</p>
      <button class="btn btn-primary view-btn" data-id="${r.id}">View</button>
    `;
    recipeCards.appendChild(card);
  });
}

function openModal(id) {
  const r = allRecipes.find(x => x.id == id);
  if (!r) return;
  modalBody.innerHTML = `
    <h2>${r.name}</h2>
    <p><strong>Meal:</strong> ${r.meal} | <strong>Diet:</strong> ${r.diet}</p>
    <h3>Ingredients</h3>
    <ul>${r.ingredients.map(i => `<li>${i}</li>`).join("")}</ul>
    <h3>Steps</h3>
    <ol>${r.steps.map(s => `<li>${s}</li>`).join("")}</ol>
  `;
  modal.classList.remove("hidden");
}

modalClose.addEventListener("click", () => modal.classList.add("hidden"));
window.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });

function applyFilters() {
  let results = allRecipes;
  const term = searchInput.value.toLowerCase();
  if (term) results = results.filter(r => r.name.toLowerCase().includes(term));
  if (mealFilter.value) results = results.filter(r => r.meal === mealFilter.value);
  if (dietFilter.value) results = results.filter(r => r.diet === dietFilter.value);
  renderRecipes(results);
}

searchInput.addEventListener("input", applyFilters);
mealFilter.addEventListener("change", applyFilters);
dietFilter.addEventListener("change", applyFilters);
recipeCards.addEventListener("click", e => {
  if (e.target.classList.contains("view-btn")) {
    openModal(e.target.dataset.id);
  }
});

// Initial render
renderRecipes(allRecipes);

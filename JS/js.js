// A small pool of recipes. "Try Another Recipe" swaps between them at random.
const recipes = [
  {
    title: "Caprese Sandwich",
    desc: "Fresh Italian sandwich with mozzarella, tomato, and basil",
    level: "Easy",
    cuisine: "Italian",
    rating: "4.5",
    reviews: "(189 Reviews)",
    prep: "10 min",
    cook: "5 min",
    servings: "2 people",
    image:
      "https://images.unsplash.com/photo-1592417817098-8fd3d9eb14a5?q=80&w=800",
    ingredients: [
      "1 ciabatta bread",
      "200g fresh mozzarella, sliced",
      "2 large tomatoes, sliced",
      "Fresh basil leaves",
      "3 tablespoons pesto",
      "2 tablespoons balsamic glaze",
      "Olive oil",
      "Salt and pepper",
    ],
    instructions: [
      "Slice the ciabatta bread in half and lightly toast both sides.",
      "Spread pesto evenly over each half of the bread.",
      "Layer the mozzarella, tomato slices, and basil leaves.",
      "Drizzle with olive oil and balsamic glaze, season, then close the sandwich.",
    ],
    nutrition: [
      { label: "Calories", value: "410" },
      { label: "Protein", value: "22g" },
      { label: "Carbs", value: "38g" },
      { label: "Fat", value: "19g" },
    ],
    tips: [
      "Let the mozzarella sit at room temperature for 15 minutes before assembling — it slices cleaner and tastes creamier.",
      "Toast the ciabatta lightly so it holds up against wet ingredients.",
      "Drizzle a little extra virgin olive oil after assembling for shine and flavor.",
    ],
  },
  {
    title: "Lasagna Bolognese",
    desc: "Layers of traditional Italian lasagna sheets with rich meat sauce and creamy melted bechamel",
    level: "Medium",
    cuisine: "Italian",
    rating: "4.9",
    reviews: "(473 Reviews)",
    prep: "30 min",
    cook: "90 min",
    servings: "4 people",
    image:
      "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?q=80&w=800",
    ingredients: [
      "12 lasagna sheets",
      "500g ground beef",
      "1 onion, finely chopped",
      "2 garlic cloves, minced",
      "2 cups tomato sauce",
      "2 cups bechamel sauce",
      "1 cup grated parmesan",
      "Salt and pepper",
    ],
    instructions: [
      "Cook the ground beef with onion and garlic until browned, then add tomato paste and seasoning; simmer for 20 minutes.",
      "Boil the lasagna sheets according to the package instructions, then drain and set aside.",
      "Preheat the oven to 180°C.",
      "Layer sheets, meat sauce, and bechamel in a baking dish, top with parmesan, and bake for 40 minutes.",
    ],
    nutrition: [
      { label: "Calories", value: "480" },
      { label: "Protein", value: "42g" },
      { label: "Carbs", value: "58g" },
      { label: "Fat", value: "16g" },
    ],
    tips: [
      "Let the lasagna rest for a full 15 minutes after coming out of the oven before slicing — it keeps the layers from sliding apart.",
      "Brown the beef well for deeper flavor before adding the tomato sauce.",
      "Assemble the lasagna the day before and refrigerate for cleaner slices when baking.",
    ],
  },
  {
    title: "Classic Margherita Pizza",
    desc: "Thin crust pizza topped with tomato sauce, mozzarella, and fresh basil",
    level: "Easy",
    cuisine: "Italian",
    rating: "4.7",
    reviews: "(312 Reviews)",
    prep: "20 min",
    cook: "12 min",
    servings: "3 people",
    image:
      "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?q=80&w=800",
    ingredients: [
      "1 pizza dough ball",
      "1/2 cup tomato sauce",
      "150g fresh mozzarella",
      "Fresh basil leaves",
      "2 tablespoons olive oil",
      "Salt to taste",
    ],
    instructions: [
      "Preheat the oven to its highest setting with a pizza stone if available.",
      "Stretch the dough into a thin round base.",
      "Spread tomato sauce, then top with torn mozzarella pieces.",
      "Bake until the crust is golden and blistered, then finish with basil and olive oil.",
    ],
    nutrition: [
      { label: "Calories", value: "520" },
      { label: "Protein", value: "24g" },
      { label: "Carbs", value: "61g" },
      { label: "Fat", value: "20g" },
    ],
    tips: [
      "A very hot oven is the whole trick — the shorter the bake, the softer and chewier the crust stays.",
      "Use a pizza stone or steel preheated to the oven's highest setting for best blistering.",
      "Finish with fresh basil and a drizzle of olive oil right after baking.",
    ],
  },
];

let currentIndex = 0;

function renderRecipe(recipe) {
  document.getElementById("recipe-img").src = recipe.image;
  document.getElementById("recipe-rating").textContent = recipe.rating;
  document.getElementById("recipe-reviews").textContent = recipe.reviews;
  document.getElementById("prep-time").textContent = recipe.prep;
  document.getElementById("cook-time").textContent = recipe.cook;
  document.getElementById("servings").textContent = recipe.servings;
  document.getElementById("recipe-level").textContent = recipe.level;
  document.getElementById("recipe-cuisine").textContent = recipe.cuisine;
  document.getElementById("recipe-title").textContent = recipe.title;
  document.getElementById("recipe-desc").textContent = recipe.desc;

  const ingList = document.getElementById("ingredients-list");
  ingList.innerHTML = recipe.ingredients
    .map(
      (ing, i) => `
            <div class="d-flex align-items-center gap-3 ing-row">
                <span class="ing-number">${i + 1}</span> <span>${ing}</span>
            </div>
        `,
    )
    .join("");

  const stepsList = document.getElementById("instructions-list");
  stepsList.innerHTML = recipe.instructions
    .map(
      (step, i) => `
            <div class="d-flex gap-3 align-items-start">
                <span class="step-number mt-1">${i + 1}</span>
                <p class="mb-0 text-secondary">${step}</p>
            </div>
        `,
    )
    .join("");

  const nutritionList = document.getElementById("nutrition-list");
  nutritionList.innerHTML = recipe.nutrition
    .map(
      (n) => `
            <div class="col-6 col-md-3">
                <div class="nutrition-box">
                    <h5 class="fw-bold mb-1" style="color: var(--brand)">${n.value}</h5>
                    <small class="text-muted">${n.label}</small>
                </div>
            </div>
        `,
    )
    .join("");

  // render tips as a list (supports recipe.tips array or single recipe.tip string)
  const tipsArr = recipe.tips || (recipe.tip ? [recipe.tip] : []);
  document.getElementById("tips-text").innerHTML = `
        <div class="tips-list">
          ${tipsArr
            .map(
              (t) => `
            <div class="tip-item">
              <div class="tip-icon">✓</div>
              <div class="tip-text small">${t}</div>
            </div>
          `,
            )
            .join("")}
        </div>
    `;
}

// --- Random recipe picking, using the JS Math object ---
// Math.random() returns a float between 0 (inclusive) and 1 (exclusive).
// Multiplying by recipes.length spreads that float across our array's index range,
// and Math.floor() rounds it down to a whole number we can safely use as an index.
function pickRandomRecipeIndex(excludeIndex) {
  let nextIndex;
  do {
    nextIndex = Math.floor(Math.random() * recipes.length);
  } while (nextIndex === excludeIndex && recipes.length > 1);
  return nextIndex;
}

document.getElementById("try-another-btn").addEventListener("click", () => {
  currentIndex = pickRandomRecipeIndex(currentIndex);
  renderRecipe(recipes[currentIndex]);
  // reset back to the Ingredients tab on every new recipe
  new bootstrap.Tab(document.getElementById("ingredients-tab")).show();
});

// Initial render
renderRecipe(recipes[currentIndex]);

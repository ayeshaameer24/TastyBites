const contactForm = document.getElementById("contactForm");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    if (
      !name.value.trim() ||
      !email.value.includes("@") ||
      !message.value.trim()
    ) {
      alert("Please fill all fields correctly");
      return;
    }

    alert("✅ Message has been delivered!");
    contactForm.reset();
  });
}

const recipes = [
  {
    id: 1,
    name: "Chicken Biryani",
    category: "Pakistani",
    image: "assets/images/biryani.jpg",
    ingredients: ["Chicken", "Basmati Rice", "Yogurt", "Onion", "Spices"],
    steps: ["Marinate chicken", "Boil rice", "Layer & dum cook"],
    nutrition: { Calories: "450 kcal", Protein: "30g", Fat: "18g" },
  },
  {
    id: 2,
    name: "Beef Karahi",
    category: "Pakistani",
    image: "assets/images/karahi.jpg",
    ingredients: ["Beef", "Tomatoes", "Green Chilies"],
    steps: ["Cook beef", "Add tomatoes", "Finish with spices"],
    nutrition: { Calories: "500 kcal", Protein: "35g", Fat: "22g" },
  },
  {
    id: 3,
    name: "Pasta Alfredo",
    category: "Italian",
    image: "assets/images/pasta.jpg",
    ingredients: ["Pasta", "Cream", "Garlic", "Cheese"],
    steps: ["Boil pasta", "Prepare sauce", "Mix together"],
    nutrition: { Calories: "420 kcal", Protein: "15g", Fat: "20g" },
  },
  {
    id: 4,
    name: "Margherita Pizza",
    category: "Italian",
    image: "assets/images/pizza.jpg",
    ingredients: ["Dough", "Tomato Sauce", "Cheese"],
    steps: ["Prepare dough", "Add toppings", "Bake"],
    nutrition: { Calories: "480 kcal", Protein: "20g", Fat: "18g" },
  },
  {
    id: 5,
    name: "Zinger Burger",
    category: "Fast Food",
    image: "assets/images/burger.jpg",
    ingredients: ["Chicken Fillet", "Buns", "Mayo"],
    steps: ["Fry chicken", "Toast buns", "Assemble"],
    nutrition: { Calories: "550 kcal", Protein: "28g", Fat: "30g" },
  },
  {
    id: 6,
    name: "Club Sandwich",
    category: "Fast Food",
    image: "assets/images/sandwich.jpg",
    ingredients: ["Bread", "Chicken", "Egg", "Lettuce"],
    steps: ["Toast bread", "Cook filling", "Assemble"],
    nutrition: { Calories: "400 kcal", Protein: "22g", Fat: "15g" },
  },
  {
    id: 7,
    name: "Chicken Shawarma",
    category: "Middle Eastern",
    image: "assets/images/shawarma.jpg",
    ingredients: ["Chicken", "Wrap", "Garlic Sauce"],
    steps: ["Marinate", "Grill", "Wrap"],
    nutrition: { Calories: "430 kcal", Protein: "26g", Fat: "16g" },
  },
  {
    id: 8,
    name: "Fried Rice",
    category: "Chinese",
    image: "assets/images/friedrice.jpg",
    ingredients: ["Rice", "Vegetables", "Soy Sauce"],
    steps: ["Cook rice", "Stir fry", "Mix"],
    nutrition: { Calories: "350 kcal", Protein: "10g", Fat: "8g" },
  },
  {
    id: 9,
    name: "Chicken Manchurian",
    category: "Chinese",
    image: "assets/images/manchurian.jpg",
    ingredients: ["Chicken", "Soy Sauce", "Cornflour"],
    steps: ["Fry chicken", "Prepare sauce", "Combine"],
    nutrition: { Calories: "390 kcal", Protein: "24g", Fat: "14g" },
  },
  {
    id: 10,
    name: "French Fries",
    category: "Fast Food",
    image: "assets/images/fries.jpg",
    ingredients: ["Potatoes", "Salt", "Oil"],
    steps: ["Cut", "Fry", "Season"],
    nutrition: { Calories: "320 kcal", Protein: "4g", Fat: "15g" },
  },
  {
    id: 11,
    name: "Chicken Tikka",
    category: "BBQ",
    image: "assets/images/tikka.jpg",
    ingredients: ["Chicken", "Yogurt", "Spices"],
    steps: ["Marinate", "Grill"],
    nutrition: { Calories: "280 kcal", Protein: "27g", Fat: "10g" },
  },
  {
    id: 12,
    name: "Seekh Kebab",
    category: "BBQ",
    image: "assets/images/kebab.jpg",
    ingredients: ["Minced Meat", "Onion", "Spices"],
    steps: ["Prepare", "Skewer", "Grill"],
    nutrition: { Calories: "300 kcal", Protein: "25g", Fat: "18g" },
  },
  {
    id: 13,
    name: "Chicken Nuggets",
    category: "Fast Food",
    image: "assets/images/nuggets.jpg",
    ingredients: ["Chicken", "Breadcrumbs"],
    steps: ["Coat", "Fry"],
    nutrition: { Calories: "360 kcal", Protein: "20g", Fat: "18g" },
  },
  {
    id: 14,
    name: "Chocolate Cake",
    category: "Dessert",
    image: "assets/images/cake.jpg",
    ingredients: ["Flour", "Cocoa", "Sugar", "Eggs"],
    steps: ["Prepare batter", "Bake"],
    nutrition: { Calories: "450 kcal", Protein: "6g", Fat: "22g" },
  },
  {
    id: 15,
    name: "Fruit Salad",
    category: "Healthy",
    image: "assets/images/fruitsalad.jpg",
    ingredients: ["Apple", "Banana", "Orange", "Honey"],
    steps: ["Chop fruits", "Mix", "Serve"],
    nutrition: { Calories: "180 kcal", Protein: "3g", Fat: "1g" },
  },
];

const recipeContainer = document.getElementById("recipeContainer");
const featuredContainer = document.getElementById("featuredRecipes");
const searchInput = document.getElementById("searchInput");

function displayRecipes(data) {
  if (!recipeContainer) {
    return;
  }
  recipeContainer.innerHTML = "";

  data.forEach((recipe) => {
    recipeContainer.innerHTML += `
      <div class="recipe-card">
        <img src="${recipe.image}" alt="${recipe.name}">
        <div class="content">
          <h3>${recipe.name}</h3>
          <p>${recipe.category}</p>
          <button onclick="showRecipeDetails(${recipe.id})">View Recipe</button>
        </div>
      </div>
    `;
  });
}

function showRecipeDetails(id) {
  const recipe = recipes.find((r) => r.id === id);

  recipeContainer.innerHTML = `
    <div class="recipe-detail">
      <img src="${recipe.image}">
      <h2>${recipe.name}</h2>
      <p class="category">${recipe.category}</p>

      <div class="detail-sections">
        <div>
          <h3>Ingredients</h3>
          <ul>${recipe.ingredients.map((i) => `<li>${i}</li>`).join("")}</ul>
        </div>
        <div>
          <h3>Steps</h3>
          <ol>${recipe.steps.map((s) => `<li>${s}</li>`).join("")}</ol>
        </div>
      </div>

      <button class="back-btn" onclick="displayRecipes(recipes)">
        ← Back to Recipes
      </button>
    </div>
  `;
}

if (searchInput) {
  searchInput.addEventListener("input", () => {
    const value = searchInput.value.toLowerCase();
    displayRecipes(
      recipes.filter(
        (r) =>
          r.name.toLowerCase().includes(value) ||
          r.category.toLowerCase().includes(value),
      ),
    );
  });
}

if (featuredContainer) {
  recipes.slice(0, 3).forEach((r) => {
    featuredContainer.innerHTML += `
      <div class="recipe-card" onclick="showRecipeDetails(${r.id})">
        <img src="${r.image}">
        <div class="content">
          <h3>${r.name}</h3>
        </div>
      </div>
    `;
  });
}

displayRecipes(recipes);

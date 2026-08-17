import {
  createMealCard,
  createCategoryCard,
  createAreaButton,
  createMealListCard,
  createMealDetails,
  createNutritionFacts,
  createLogMealModal,
  createFoodLogTodaySection,
  createWeeklyOverview,
  createProductCategory,
  createProductCard,
  createProductDetailsModal,
} from "./ui/components.js";

import {
  getMeals,
  getCategories,
  getAreas,
  getMealsByCategory,
  getMealsByArea,
  searchMeals,
  getMealDetails,
  analyzeNutrition,
  getProductCategories,
  getProductsByCategory,
  searchProducts,
  getProductByBarcode,
} from "./api/mealdb.js";

import { Product, FoodLogManager } from "./model/product.js";

let recipesGrid = document.getElementById("recipes-grid");
let recipesCount = document.getElementById("recipes-count");
let categoriesGrid = document.getElementById("categories-grid");
let buttonsAreas = document.getElementById("buttons-areas");
let gridViewBtn = document.getElementById("grid-view-btn");
let searchInput = document.getElementById("search-input");
let listViewBtn = document.getElementById("list-view-btn");
let mealDetails = document.getElementById("meal-details");
let navLinks = document.querySelectorAll(".nav-link");
let foodlogContainer = document.getElementById("foodlog-today-container");
let weeklyContainer = document.getElementById("weekly-overview-container");
let productCategoriesContainer = document.getElementById("product-categories");

let currentMeal = null;
let currentNutrition = null;
let weeklyElements = {};
let currentMeals = [];
let currentProducts = [];
let foodlogElements = {};
let currentView = "grid";

document.addEventListener("click", function (event) {
  let sidebar = document.getElementById("sidebar");
  let overlay = document.getElementById("sidebar-overlay");

  if (!sidebar || !overlay) return;
  if (event.target.closest("#header-menu-btn")) {
    sidebar.classList.add("active");
    overlay.classList.add("active");

    return;
  }
  if (event.target.closest("#sidebar-close-btn")) {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");

    return;
  }
  if (event.target === overlay) {
    sidebar.classList.remove("active");
    overlay.classList.remove("active");

    return;
  }
  if (event.target.closest("#sidebar .nav-link")) {
    if (window.innerWidth < 1024) {
      sidebar.classList.remove("active");
      overlay.classList.remove("active");
    }

    return;
  }
});

function showLoading() {
  recipesGrid.innerHTML = `
    <div class="loading-state">
      <div
        class="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-600"
      ></div>
    </div>
  `;
}
function hideAppLoader() {
  let loader = document.getElementById("app-loading-overlay");
  if (!loader) return;
  loader.classList.add("opacity-0");
  setTimeout(() => {
    loader.remove();
  }, 500);
}

async function loadMeals() {
  try {
    showLoading();
    let meals = await getMeals();
    displayMeals(meals);
  } catch (error) {
    console.error("Meals Error:", error);
  }
}
function displayMeals(meals, filterName = "") {
  currentMeals = meals;

  if (filterName.startsWith('for "')) {
    recipesCount.textContent = `Showing ${meals.length} recipes ${filterName}`;
  } else {
    recipesCount.textContent = filterName
      ? `Showing ${Math.min(meals.length, 20)} ${filterName} recipes`
      : `Showing ${Math.min(meals.length, 20)} recipes`;
  }

  if (!meals || meals.length === 0) {
    recipesGrid.innerHTML = `
      <div class="flex flex-col load items-center justify-center py-12 text-center">

        <div
          class="w-16 h-16 bg-gray-100 rounded-full
          flex items-center justify-center mb-4"
        >
          <i class="fa-solid fa-search text-gray-400 text-2xl"></i>
        </div>

        <p class="text-gray-500 text-lg">
          No recipes found
        </p>

        <p class="text-gray-400 text-sm mt-2">
          Try searching for something else
        </p>

      </div>
    `;
    return;
  }

  renderMeals();
}
function renderMeals() {
  let meals = currentMeals.slice(0, 20);

  if (currentView === "grid") {
    recipesGrid.className = "grid grid-cols-4 gap-5";
    recipesGrid.innerHTML = meals.map((meal) => createMealCard(meal)).join("");
  } else {
    recipesGrid.className = "grid grid-cols-2 gap-5";
    recipesGrid.innerHTML = meals
      .map((meal) => createMealListCard(meal))
      .join("");
  }
}

async function loadCategories() {
  try {
    let categories = await getCategories();
    categoriesGrid.innerHTML = categories
      .slice(0, 12)
      .map((category) => createCategoryCard(category.name))
      .join("");
  } catch (error) {
    console.error("Categories Error:", error);
  }
}

categoriesGrid.addEventListener("click", async function (event) {
  let card = event.target.closest(".category-card");

  if (!card) return;
  let category = card.dataset.category;

  try {
    showLoading();
    let meals = await getMealsByCategory(category);

    displayMeals(meals, category);
  } catch (error) {
    console.error("Category Error:", error);
  }
});

async function loadAreas() {
  try {
    let areas = await getAreas();
    buttonsAreas.innerHTML =
      `
        <button
          class="area-btn px-4 py-2 bg-emerald-600 text-white
          rounded-full font-medium text-sm whitespace-nowrap"
          data-area="all"
        >
          All Recipes
        </button>
      ` +
      areas
        .slice(0, 10)
        .map((area) => createAreaButton(area.name))
        .join("");
  } catch (error) {
    console.error("Areas Error:", error);
  }
}

buttonsAreas.addEventListener("click", async function (event) {
  let button = event.target.closest(".area-btn");

  if (!button) return;
  let area = button.dataset.area;

  document.querySelectorAll(".area-btn").forEach((btn) => {
    btn.classList.remove("bg-emerald-600", "text-white");
    btn.classList.add("bg-gray-100", "text-gray-700");
  });
  button.classList.remove("bg-gray-100", "text-gray-700");
  button.classList.add("bg-emerald-600", "text-white");

  try {
    if (area === "all") {
      loadMeals();
      return;
    }

    showLoading();
    let meals = await getMealsByArea(area);

    displayMeals(meals, area);
  } catch (error) {
    console.error("Area Error:", error);
  }
});

let searchTimeout;

searchInput.addEventListener("input", function () {
  const searchValue = this.value.trim();

  clearTimeout(searchTimeout);

  if (!searchValue) {
    loadMeals();
    return;
  }
  searchTimeout = setTimeout(async () => {
    try {
      showLoading();

      const meals = await searchMeals(searchValue);

      displayMeals(meals, `for "${searchValue}"`);
    } catch (error) {
      console.error("Search Error:", error);
    }
  }, 300);
});

gridViewBtn.addEventListener("click", function () {
  currentView = "grid";

  gridViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");

  listViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");

  renderMeals();
});

listViewBtn.addEventListener("click", function () {
  currentView = "list";

  listViewBtn.classList.add("bg-white", "rounded-md", "shadow-sm");
  gridViewBtn.classList.remove("bg-white", "rounded-md", "shadow-sm");

  renderMeals();
});

recipesGrid.addEventListener("click", function (event) {
  const card = event.target.closest(".recipe-card, .meal-list-card");

  if (!card) return;
  const mealId = card.dataset.mealId;

  loadMealDetails(mealId);
});

async function loadMealDetails(mealId) {
  try {
    const meal = await getMealDetails(mealId);

    if (!meal) {
      console.error("Meal not found");
      return;
    }

    currentMeal = meal;

    currentNutrition = null;

    mealDetails.innerHTML = createMealDetails(meal);
    history.pushState(
      {
        page: "meal-details",
        mealId: mealId,
      },
      "",
      `#meal-details/${mealId}`,
    );
    showPage("meal-details");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    loadNutrition(meal);
  } catch (error) {
    console.error("Meal Details Error:", error);
  }
}

async function loadNutrition(meal) {
  const nutritionContainer = document.getElementById(
    "nutrition-facts-container",
  );

  if (!nutritionContainer) {
    console.error("Nutrition container not found");
    return;
  }

  try {
    nutritionContainer.innerHTML = `
      <div
        class="flex flex-col items-center justify-center
        py-10 text-center"
      >

        <div
          class="w-16 h-16 rounded-full bg-emerald-100
          flex items-center justify-center mb-6"
        >
          <i
            class="fa-solid fa-calculator
            text-emerald-500 text-2xl"
          ></i>
        </div>

        <h2
          class="text-lg font-semibold text-slate-600 mb-2"
        >
          Calculating Nutrition
        </h2>

        <p class="text-sm text-slate-500 mb-6">
          Analyzing ingredients...
        </p>

        <div class="flex gap-2">
          <span
            class="w-2 h-2 bg-emerald-500
            rounded-full animate-bounce"
          ></span>

          <span
            class="w-2 h-2 bg-emerald-500
            rounded-full animate-bounce
            [animation-delay:150ms]"
          ></span>

          <span
            class="w-2 h-2 bg-emerald-500
            rounded-full animate-bounce
            [animation-delay:300ms]"
          ></span>
        </div>

      </div>
    `;

    const nutrition = await analyzeNutrition(meal);
    currentNutrition = nutrition;

    nutritionContainer.innerHTML = createNutritionFacts(nutrition);
  } catch (error) {
    console.error("Nutrition Error:", error);

    currentNutrition = null;

    nutritionContainer.innerHTML = `
      <div class="text-center py-8">

        <i
          class="fa-solid fa-circle-exclamation
          text-red-400 text-2xl mb-3"
        ></i>

        <p class="text-sm text-gray-500">
          Failed to calculate nutrition
        </p>

      </div>
    `;
  }
}

mealDetails.addEventListener("click", function (event) {
  const logButton = event.target.closest("#log-meal-btn");
  if (logButton) {
    openLogMealModal();
    return;
  }
  const backButton = event.target.closest("#back-to-meals-btn");

  if (backButton) {
    changeURL("meals");
    showPage("meals");
  }
});

const foodLogManager = new FoodLogManager();
function openLogMealModal() {
  if (!currentMeal) {
    console.error("Meal data is not available");
    return;
  }
  const modal = createLogMealModal(currentMeal, currentNutrition);

  document.body.insertAdjacentHTML("beforeend", modal);
}
function closeNutritionModal() {
  const modal = document.getElementById("nutrition-waiting-modal");

  if (modal) {
    modal.remove();
  }
}

function saveLoggedMeal() {
  const servingsElement = document.getElementById("servings-count");
  if (!servingsElement) {
    console.error("Servings element not found");
    return;
  }
  const servings = parseFloat(servingsElement.textContent) || 1;

  const nutritionData = currentNutrition?.perServing;

  if (!currentMeal || !nutritionData) {
    console.error("Meal or nutrition data is not available");
    return;
  }

  const loggedMeal = {
    id: Date.now(),
    name: currentMeal.name,
    thumbnail: currentMeal.thumbnail,
    servings: servings,
    calories: nutritionData.calories * servings,
    protein: nutritionData.protein * servings,
    carbs: nutritionData.carbs * servings,
    fat: nutritionData.fat * servings,
    loggedAt: new Date().toISOString(),
  };

  foodLogManager.addMeal(loggedMeal);

  const modal = document.getElementById("log-meal-modal");

  if (modal) {
    modal.remove();
  }

  Swal.fire({
    icon: "success",
    title: "Meal Logged!",
    text: `${currentMeal.name} (${servings.toFixed(
      1,
    )} serving) has been added to your daily log.`,
    showConfirmButton: false,
    timer: 2000,
  });

  loadFoodLog();
}

function loadFoodLog() {
  const foodlogContainer = document.getElementById("foodlog-today-container");
  if (!foodlogContainer) {
    console.error("Food log container not found");
    return;
  }
  foodlogContainer.innerHTML = createFoodLogTodaySection();

  const foodlogElements = {
    caloriesCurrent: document.getElementById("foodlog-calories-current"),
    caloriesPercent: document.getElementById("foodlog-calories-percent"),
    caloriesProgress: document.getElementById("foodlog-calories-progress"),

    proteinCurrent: document.getElementById("foodlog-protein-current"),
    proteinPercent: document.getElementById("foodlog-protein-percent"),
    proteinProgress: document.getElementById("foodlog-protein-progress"),

    carbsCurrent: document.getElementById("foodlog-carbs-current"),
    carbsPercent: document.getElementById("foodlog-carbs-percent"),
    carbsProgress: document.getElementById("foodlog-carbs-progress"),

    fatCurrent: document.getElementById("foodlog-fat-current"),
    fatPercent: document.getElementById("foodlog-fat-percent"),
    fatProgress: document.getElementById("foodlog-fat-progress"),

    itemsCount: document.getElementById("foodlog-items-count"),
    loggedItems: document.getElementById("logged-items-list"),
    clearButton: document.getElementById("clear-foodlog"),
  };

  const todayMeals = foodLogManager.getTodayMeals();

  updateFoodLogSummary(todayMeals, foodlogElements);

  displayLoggedMeals(todayMeals, foodlogElements);
}

function updateFoodLogSummary(meals, elements) {
  const totals = meals.reduce(
    (acc, meal) => {
      acc.calories += Number(meal.calories) || 0;
      acc.protein += Number(meal.protein) || 0;
      acc.carbs += Number(meal.carbs) || 0;
      acc.fat += Number(meal.fat) || 0;

      return acc;
    },
    {
      calories: 0,
      protein: 0,
      carbs: 0,
      fat: 0,
    },
  );

  const caloriesPercent = Math.min((totals.calories / 2000) * 100, 100);
  elements.caloriesCurrent.textContent = `${Math.round(totals.calories)} kcal`;
  elements.caloriesPercent.textContent = `${Math.round(caloriesPercent)}%`;
  elements.caloriesProgress.style.width = `${caloriesPercent}%`;

  const proteinPercent = Math.min((totals.protein / 50) * 100, 100);
  elements.proteinCurrent.textContent = `${Math.round(totals.protein)} g`;
  elements.proteinPercent.textContent = `${Math.round(proteinPercent)}%`;
  elements.proteinProgress.style.width = `${proteinPercent}%`;

  const carbsPercent = Math.min((totals.carbs / 250) * 100, 100);
  elements.carbsCurrent.textContent = `${Math.round(totals.carbs)} g`;
  elements.carbsPercent.textContent = `${Math.round(carbsPercent)}%`;
  elements.carbsProgress.style.width = `${carbsPercent}%`;

  const fatPercent = Math.min((totals.fat / 65) * 100, 100);
  elements.fatCurrent.textContent = `${Math.round(totals.fat)} g`;
  elements.fatPercent.textContent = `${Math.round(fatPercent)}%`;
  elements.fatProgress.style.width = `${fatPercent}%`;
}
function displayLoggedMeals(meals, elements) {
  let container = elements.loggedItems;

  let countText = elements.itemsCount;

  let clearButton = elements.clearButton;

  countText.textContent = `Logged Items (${meals.length})`;

  if (meals.length === 0) {
    clearButton.style.display = "none";

    container.innerHTML = `<div class="empty-state">
      <!-- Icon -->
      <div
        class="icon-circle"
      >
        <i class="fa-solid fa-utensils text-4xl text-gray-300"></i>
      </div>

      <!-- Text -->
      <p class="title">No food logged today</p>

      <p class="description">
        Start tracking your nutrition by logging meals or scanning products
      </p>

      <!-- Buttons -->
      <div class="buttons">
        <button
          id="browse-recipes-btn"
          class="btn btn-green"
        >
          <i class="fa-solid fa-plus"></i>
          Browse Recipes
        </button>

        <button
          id="scan-product-btn"
          class="btn btn-blue"
        >
          <i class="fa-solid fa-barcode"></i>
          Scan Product
        </button>
      </div>
    </div>
  `;

    return;
  }

  clearButton.style.display = "block";

  container.innerHTML = meals
    .map(
      (meal) => `
      <div
        class="flex items-center justify-between
               bg-gray-50 rounded-xl p-4
               hover:bg-gray-100 transition"
      >

        <!-- Left Side -->
        <div class="flex items-center gap-4">

          <!-- Meal Image -->
          ${
            meal.thumbnail
              ? `
      <img
        src="${meal.thumbnail}"
        alt="${meal.name}"
        class="w-14 h-14 object-cover"
        onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
      />
    `
              : ""
          }

<div
  class="w-14 h-14 bg-gray-100 rounded-xl bg-gray-100 flex items-center justify-center text-gray-400"
  style="display: ${meal.thumbnail ? "none" : "flex"};"
>
  <i class="fa-solid fa-box text-3xl"></i>
</div>

          <!-- Meal Info -->
          <div>

            <h5 class="font-semibold text-gray-900 text-md">
              ${meal.name}
            </h5>

            <div class="flex items-center gap-2 text-sm text-gray-500 mt-0">

              <span>
                ${Number(meal.servings).toFixed(1)} serving
              </span>

              <span>•</span>

              <span class="text-emerald-600 font-sm">
                Recipe
              </span>

            </div>

            <p class="text-xs text-gray-400 mt-1">
              ${new Date(meal.loggedAt).toLocaleTimeString("en-US", {
                hour: "numeric",
                minute: "2-digit",
              })}
            </p>

          </div>

        </div>


        <!-- Right Side -->
        <div class="flex items-center gap-4">

          <!-- Calories -->
          <div class="text-right">

            <p class="text-lg font-bold text-emerald-600">
              ${Math.round(meal.calories)}
            </p>

            <p class="text-xs text-gray-500">
              kcal
            </p>

          </div>


          <!-- Protein -->
          <span
            class="px-2 py-1
                   bg-blue-50
                   text-gray-500
                   rounded-lg
                   text-xs
                   font-medium"
          >
            ${Math.round(meal.protein)}g P
          </span>


          <!-- Carbs -->
          <span
            class="px-2 py-1
                   bg-amber-50
                   text-gray-500
                   rounded-lg
                   text-xs
                   font-medium"
          >
            ${Math.round(meal.carbs)}g C
          </span>


          <!-- Fat -->
          <span
            class="px-2 py-1
                   bg-purple-50
                   text-gray-500
                   rounded-lg
                   text-xs
                   font-medium"
          >
            ${Math.round(meal.fat)}g F
          </span>


          <!-- Delete -->
          <button
  class="delete-foodlog-meal text-gray-400 hover:text-red-500 transition text-xl"
  data-id="${meal.id}"
  title="Delete meal"
>
  <i class="fa-solid fa-trash-can"></i>
</button>

        </div>

      </div>
    `,
    )
    .join("");
}
function deleteFoodLogMeal(id) {
  foodLogManager.deleteMeal(id);

  loadFoodLog();
  loadWeeklyOverview();
}
function showClearFoodLogAlert() {
  Swal.fire({
    icon: "warning",
    title: "Clear Today's Log?",
    text: "This will remove all logged food items for today.",
    showCancelButton: true,
    confirmButtonText: "Yes, clear it!",
    cancelButtonText: "Cancel",
    confirmButtonColor: "#ff4b4b",
    cancelButtonColor: "#6b7280",
  }).then((result) => {
    if (result.isConfirmed) {
      clearTodayFoodLog();
    }
  });
}
function clearTodayFoodLog() {
  foodLogManager.clearToday();

  loadFoodLog();

  Swal.fire({
    icon: "success",
    title: "Cleared!",
    text: "Today's food log has been cleared.",
    showConfirmButton: false,
    timer: 1500,
  });

  loadWeeklyOverview();
}
function updateFoodLogDate() {
  const dateElement = document.getElementById("foodlog-date");

  if (!dateElement) return;
  const today = new Date();
  dateElement.textContent = today.toLocaleDateString("en-US", {
    weekday: "long",
    month: "short",
    day: "numeric",
  });
}
function loadWeeklyOverview() {
  let foodLog = foodLogManager.getAll();
  let today = new Date();
  let day = today.getDay();
  let diff = day === 0 ? -6 : 1 - day;
  let monday = new Date(today);
  monday.setDate(today.getDate() + diff);
  monday.setHours(0, 0, 0, 0);
  let weekDays = [];
  for (let i = 0; i < 7; i++) {
    let date = new Date(monday);
    date.setDate(monday.getDate() + i);
    let dateString = date.toDateString();
    let dayMeals = foodLog.filter((meal) => {
      return new Date(meal.loggedAt).toDateString() === dateString;
    });
    let calories = dayMeals.reduce(
      (total, meal) => total + (Number(meal.calories) || 0),
      0,
    );

    weekDays.push({
      date,
      calories,
      meals: dayMeals.length,
    });
  }

  displayWeeklyDays(weekDays);
  updateWeeklyStats(weekDays);
}
function displayWeeklyDays(weekDays) {
  const daysContainer = document.getElementById("weekly-days");

  if (!daysContainer) return;
  daysContainer.innerHTML = weekDays
    .map((day) => {
      let dayName = day.date.toLocaleDateString("en-US", {
        weekday: "short",
      });
      let dayNumber = day.date.getDate();
      let isToday = day.date.toDateString() === new Date().toDateString();

      return `
        <div
          class="
            text-center
            rounded-xl
            p-0
            transition
            ${isToday ? "bg-indigo-100" : ""}
          "
        >

          <p class="text-xs text-gray-500">
            ${dayName}
          </p>

          <p
            class="
              text-sm
              font-semibold
              text-gray-900
              mt-1
            "
          >
            ${dayNumber}
          </p>

          <p
            class="
              text-lg
              font-bold
              mt-2
              ${day.calories > 0 ? "text-emerald-600" : "text-gray-300"}
            "
          >
            ${Math.round(day.calories)}
          </p>

          <p class="text-xs text-gray-400">
            kcal
          </p>

          ${
            day.meals > 0
              ? `
                <p
                  class="
                    text-xs
                    text-gray-400
                    mt-2
                  "
                >
                  ${day.meals}
                  ${day.meals === 1 ? "item" : "items"}
                </p>
              `
              : ""
          }

        </div>
      `;
    })
    .join("");
}
function updateWeeklyStats(weekDays) {
  let totalCalories = weekDays.reduce(
    (total, day) => total + day.calories,
    0,
  );

  let totalItems = weekDays.reduce((total, day) => total + day.meals, 0);

  let weeklyAverage = totalCalories / 7;
  let calorieGoal = 2000;

  let daysOnGoal = weekDays.filter((day) => {
    return day.calories >= calorieGoal * 0.8 && day.calories <= calorieGoal;
  }).length;
  let average = document.getElementById("weekly-average");
  let totalItemsElement = document.getElementById("weekly-total-items");
  let daysGoal = document.getElementById("weekly-days-goal");
  if (average) {
    average.textContent = `${Math.round(weeklyAverage)} kcal`;
  }
  if (totalItemsElement) {
    totalItemsElement.textContent = `${totalItems} ${
      totalItems === 1 ? "item" : "items"
    }`;
  }
  if (daysGoal) {
    daysGoal.textContent = `${daysOnGoal} / 7`;
  }
}

async function loadProductCategories() {
  try {
    let categories = await getProductCategories();
    productCategoriesContainer.innerHTML = categories
      .slice(0, 10)
      .map((category) => createProductCategory(category))
      .join("");
  } catch (error) {
    console.error("Failed to load product categories:", error);
  }
}
async function loadProductsByCategory(category) {
  try {
    let products = await getProductsByCategory(category);

    currentProducts = products.map((product) => new Product(product));
    let productsGrid = document.getElementById("products-grid");

    if (!productsGrid) return;

    productsGrid.innerHTML = products
      .map((product) => createProductCard(product))
      .join("");
    console.log("Products:", products);
  } catch (error) {
    console.error("Products Error:", error);
  }
}
function logProduct(product) {
  let foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  let newFood = {
    id: Date.now(),
    name: product.name,
    thumbnail: product.image,
    servings: 1,
    calories: product.getCalories(),
    protein: product.getProtein(),
    carbs: product.getCarbs(),
    fat: product.getFat(),
    loggedAt: new Date().toISOString(),
    type: "product",
  };
  foodLog.push(newFood);
  localStorage.setItem("foodLog", JSON.stringify(foodLog));
}
async function loadProductsBySearch(query) {
  if (!query.trim()) return;

  try {
    let products = await searchProducts(query);

    currentProducts = products.map((product) => new Product(product));
    let productsGrid = document.getElementById("products-grid");

    if (!productsGrid) return;

    productsGrid.innerHTML = products
      .map((product) => createProductCard(product))
      .join("");
  } catch (error) {
    console.error("Product Search Error:", error);
  }
}
async function loadProductByBarcode(code) {
  if (!code.trim()) return;

  try {
    let product = await getProductByBarcode(code);

    if (!product) {
      console.log("Product not found");
      return;
    }

    currentProducts = [new Product(product)];
    let productsGrid = document.getElementById("products-grid");

    if (!productsGrid) return;

    productsGrid.innerHTML = createProductCard(product);
  } catch (error) {
    console.error("Barcode Error:", error);
  }
}
document.addEventListener("click", function (event) {
  if (event.target.closest("#close-nutrition-modal")) {
    closeNutritionModal();
    return;
  }

  if (event.target.closest("#cancel-log-meal")) {
    let modal = document.getElementById("log-meal-modal");
    if (modal) {
      modal.remove();
    }
    return;
  }

  if (event.target.closest("#confirm-log-meal")) {
    saveLoggedMeal();
    return;
  }

  let logMealModal = document.getElementById("log-meal-modal");
  if (logMealModal && event.target === logMealModal) {
    logMealModal.remove();
    return;
  }

  if (event.target.closest("#increase-serving")) {
    let servingsElement = document.getElementById("servings-count");
    let servings = Number(servingsElement.textContent);
    if (servings < 10) {
      servings += 0.5;
    }
    servingsElement.textContent = servings.toFixed(1);
    return;
  }

  if (event.target.closest("#decrease-serving")) {
    let servingsElement = document.getElementById("servings-count");
    let servings = Number(servingsElement.textContent);
    if (servings > 0.5) {
      servings -= 0.5;
    }
    servingsElement.textContent = servings.toFixed(1);
    return;
  }

  if (event.target.closest("#browse-recipes-btn")) {
    changeURL("meals");
    showPage("meals");
    return;
  }

  if (event.target.closest("#scan-product-btn")) {
    changeURL("scanner");
    showPage("scanner");
    return;
  }

  if (event.target.closest(".delete-foodlog-meal")) {
    let button = event.target.closest(".delete-foodlog-meal");
    let id = Number(button.dataset.id);
    deleteFoodLogMeal(id);
    return;
  }

  if (event.target.closest("#clear-foodlog")) {
    showClearFoodLogAlert();
    return;
  }

  if (event.target.closest(".product-category-btn")) {
    let button = event.target.closest(".product-category-btn");
    let category = button.dataset.category;
    loadProductsByCategory(category);
    return;
  }

  if (event.target.closest(".product-card")) {
    let productCard = event.target.closest(".product-card");
    let barcode = productCard.dataset.barcode;
    let product = currentProducts.find((item) => item.barcode === barcode);
    if (!product) return;
    document.body.insertAdjacentHTML(
      "beforeend",
      createProductDetailsModal(product),
    );
    window.selectedProduct = product;
    return;
  }

  if (event.target.closest("#log-product-btn")) {
    if (!window.selectedProduct) return;
    logProduct(window.selectedProduct);
    loadFoodLog();
    loadWeeklyOverview();
    let modal = document.getElementById("product-details-modal");
    if (modal) {
      modal.remove();
    }
    window.selectedProduct = null;
    return;
  }

  if (
    event.target.closest("#close-product-details") ||
    event.target.closest("#close-product-details-bottom")
  ) {
    document.getElementById("product-details-modal")?.remove();
    window.selectedProduct = null;
    return;
  }

  const productModal = document.getElementById("product-details-modal");
  if (productModal && event.target === productModal) {
    productModal.remove();
    window.selectedProduct = null;
    return;
  }

  if (event.target.closest("#search-product-btn")) {
    let input = document.getElementById("product-search-input");
    let query = input.value.trim();
    if (!query) return;
    loadProductsBySearch(query);
    return;
  }

  if (event.target.closest("#lookup-barcode-btn")) {
    let input = document.getElementById("barcode-input");
    let barcode = input.value.trim();
    if (!barcode) return;
    loadProductByBarcode(barcode);
    return;
  }
});
document
  .getElementById("product-search-input")
  ?.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      let query = this.value.trim();
      if (!query) return;
      loadProductsBySearch(query);
    }
  });
document
  .getElementById("barcode-input")
  ?.addEventListener("keydown", function (event) {
    if (event.key === "Enter") {
      let barcode = this.value.trim();
      if (!barcode) return;
      loadProductByBarcode(barcode);
    }
  });

function changeURL(page) {
  history.pushState({ page }, "", `#${page}`);
}
function getCurrentPage() {
  let hash = window.location.hash.replace("#", "");
  if (hash === "scanner") {
    return "scanner";
  }
  if (hash === "foodlog") {
    return "foodlog";
  }
  if (hash.startsWith("meal-details/")) {
    return "meals";
  }

  return "meals";
}
function showPage(page) {
  let sections = document.querySelectorAll(".app-section");
  sections.forEach((section) => {
    section.classList.add("hidden");
  });
  let selectedSection = document.getElementById(`${page}-section`);
  if (selectedSection) {
    selectedSection.classList.remove("hidden");
  }
  updateActiveLink(page);

  if (page === "foodlog") {
    let foodlogContainer = document.getElementById("foodlog-today-container");
    if (foodlogContainer && !foodlogContainer.dataset.loaded) {
      foodlogContainer.innerHTML = createFoodLogTodaySection();
      foodlogContainer.dataset.loaded = "true";
    }
    let weeklyContainer = document.getElementById(
      "weekly-overview-container",
    );
    if (weeklyContainer) {
      weeklyContainer.innerHTML = createWeeklyOverview();
      weeklyElements = {
        days: document.getElementById("weekly-days"),

        average: document.getElementById("weekly-average"),

        totalItems: document.getElementById("weekly-total-items"),

        daysGoal: document.getElementById("weekly-days-goal"),
      };
      loadWeeklyOverview();
    }
    loadFoodLog();
  }
}
function updateActiveLink(page) {
  let activePage = page === "meal-details" ? "meals" : page;
  navLinks.forEach((link) => {
    link.classList.remove("bg-emerald-50", "text-emerald-700");
    link.classList.add("text-gray-600");
    if (link.dataset.page === activePage) {
      link.classList.remove("text-gray-600");
      link.classList.add("bg-emerald-50", "text-emerald-700");
    }
  });
}
navLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    let page = this.dataset.page;
    changeURL(page);
    showPage(page);
  });
});
window.addEventListener("hashchange", function () {
  showPage(getCurrentPage());
});

async function initializeApp() {
  try {
    await Promise.all([
      loadMeals(),
      loadCategories(),
      loadAreas(),
      loadProductCategories(),
    ]);
    updateFoodLogDate();
    showPage(getCurrentPage());
  } catch (error) {
    console.error("App initialization error:", error);
  } finally {
    hideAppLoader();
  }
}
initializeApp();

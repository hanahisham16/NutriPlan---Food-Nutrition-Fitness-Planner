export function createMealCard(meal) {
  return `<div
              class="recipe-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
              data-meal-id="${meal.id}"
            >
              <div class="relative h-48 overflow-hidden">
                <img
                  class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  src="${meal.thumbnail}"
                  alt="${meal.name}"
                  loading="lazy"
                />
                <div class="absolute bottom-3 left-3 flex gap-2">
                  <span
                    class="px-2 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-black"
                  ><i class="fa-solid fa-tag text-emerald-600"></i>
                    ${meal.category}
                  </span>
                  ${
                    meal.area
                      ? `
                  <span
                    class="px-2 py-1 bg-white/90 text-xs font-semibold rounded-full text-black"
                  ><i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                     ${meal.area}
                  </span> `
                      : ""
                  }
                </div>
              </div>
              <div class="p-4">
                <h3
                  class="text-base font-bold text-gray-900 mb-1 group-hover:text-emerald-600 transition-colors line-clamp-1"
                >
                  ${meal.name}
                </h3>
                <p class="text-xs text-gray-600 mb-3 line-clamp-2">
                  ${meal.instructions}
                </p>
                <div class="flex items-center justify-between text-xs">
                  <span class="font-semibold text-gray-900">
                    <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
                    ${meal.category}
                  </span>
                  <span class="font-semibold text-gray-500">
                    <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
                    ${meal.area || " International"}
                  </span>
                </div>
              </div>
            </div>`;
}
export function createMealListCard(meal) {
  return `
    <div
      class="recipe-card meal-list-card bg-white rounded-xl overflow-hidden shadow-sm transition-all cursor-pointer"
      data-meal-id="${meal.id}"
    >

      <img
        src="${meal.thumbnail}"
        alt="${meal.name}"
        class="meal-list-image"
      />

      <div class="p-5 flex flex-col flex-1 min-w-0">

        <h3 class="text-md font-bold text-gray-900 mb-2">
          ${meal.name}
        </h3>

        <p class="text-xs text-gray-600 line-clamp-2 mb-4">
          ${meal.instructions}
        </p>

        <div class="flex items-center justify-between mt-auto">

          <span class="font-semibold text-xs text-gray-900">
            <i class="fa-solid fa-utensils text-emerald-600 mr-1"></i>
            ${meal.category}
          </span>

          <span class="font-semibold text-xs text-gray-500">
            <i class="fa-solid fa-globe text-blue-500 mr-1"></i>
            ${meal.area || "International"}
          </span>

        </div>

      </div>
    </div>
  `;
}
export function createCategoryCard(category) {
  let categoryStyle = {
    Beef: {
      icon: "fa-drumstick-bite",
      box: "category-icon-beef",
      border: "border-red-200",
      hover: "hover:border-red-400",
      bg: "from-red-50 to-red-50",
    },

    Chicken: {
      icon: "fa-drumstick-bite",
      box: "category-icon-Chicken",
      border: "border-orange-200",
      hover: "hover:border-orange-400",
      bg: "from-orange-50 to-orange-50",
    },

    Dessert: {
      icon: "fa-cake-candles",
      box: "category-icon-Dessert",
      border: "border-pink-200",
      hover: "hover:border-pink-400",
      bg: "from-pink-50 to-pink-50",
    },

    Lamb: {
      icon: "fa-drumstick-bite",
      box: "category-icon-Lamb",
      border: "border-orange-200",
      hover: "hover:border-orange-400",
      bg: "from-orange-50 to-orange-50",
    },

    Miscellaneous: {
      icon: "fa-bowl-food",
      box: "category-icon-miscellaneous",
      border: "border-gray-200",
      hover: "hover:border-gray-400",
      bg: "from-gray-50 to-gray-50",
    },

    Pasta: {
      icon: "fa-bowl-food",
      box: "category-icon-Pasta",
      border: "border-amber-200",
      hover: "hover:border-amber-400",
      bg: "from-amber-50 to-amber-50",
    },

    Pork: {
      icon: "fa-bacon",
      box: "category-icon-beef",
      border: "border-red-200",
      hover: "hover:border-red-400",
      bg: "from-red-50 to-red-50",
    },

    Seafood: {
      icon: "fa-fish",
      box: "category-icon-Seafood",
      border: "border-blue-200",
      hover: "hover:border-blue-400",
      bg: "from-blue-50 to-blue-50",
    },

    Side: {
      icon: "fa-bowl-food",
      box: "category-icon-Vegan",
      border: "border-emerald-200",
      hover: "hover:border-emerald-400",
      bg: "from-emerald-50 to-emerald-50",
    },

    Starter: {
      icon: "fa-utensils",
      box: "category-icon-starter",
      border: "border-teal-200",
      hover: "hover:border-teal-400",
      bg: "from-teal-50 to-teal-50",
    },

    Vegan: {
      icon: "fa-leaf",
      box: "category-icon-Vegan",
      border: "border-green-200",
      hover: "hover:border-green-400",
      bg: "from-green-50 to-green-50",
    },

    Vegetarian: {
      icon: "fa-seedling",
      box: "category-icon-Vegetarian",
      border: "border-lime-200",
      hover: "hover:border-lime-400",
      bg: "from-lime-50 to-lime-50",
    },
  };

  let style = categoryStyle[category];
  return `<div
              class="category-card bg-gradient-to-br ${style.bg} rounded-xl p-3 border ${style.border} ${style.hover} hover:shadow-md cursor-pointer transition-all group"
              data-category="${category}"
            >
              <div class="flex items-center gap-2.5">
                <div
                  class="text-white w-9 h-9 bg-gradient-to-br ${style.box} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-sm"
                >
                  <i class="fa-solid ${style.icon}"></i>
                </div>
                <div>
                  <h3 class="text-sm font-bold text-gray-900">${category}</h3>
                </div>
              </div>
            </div>`;
}
export function createAreaButton(area) {
  return `<button
              class="area-btn px-4 py-2 bg-gray-100 text-gray-700 rounded-full font-medium text-sm whitespace-nowrap hover:bg-gray-200 transition-all"  data-area="${area}"
            >
             ${area}
            </button>
            `;
}
export function createMealDetails(meal) {
  const videoId = meal.youtube.split("v=")[1];

  const embedUrl = `https://www.youtube.com/embed/${videoId}`;
  return `<header
          id="header"
          class="bg-white border-b border-gray-200 sticky top-0 z-30"
        >
          <div class="px-8 py-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-4 flex-1">
                <button id="header-menu-btn" aria-label="Toggle menu">
                  <i class="fa-solid fa-bars"></i>
                </button>
                <div>
                  <h2 class="text-2xl font-bold text-gray-900">
                    Recipe Details
                  </h2>
                  <p class="text-sm text-gray-500 mt-1">
                     View full recipe information and nutrition facts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </header>
  <div class="px-8 py-8 bg-gray-50 max-w-7xl mx-auto">
          <!-- Back Button -->
          <button
            id="back-to-meals-btn"
            class="flex items-center gap-2 text-gray-600 hover:text-emerald-600 font-medium mb-6 transition-colors"
          >
            <i class="fa-solid fa-arrow-left"></i>
            <span>Back to Recipes</span>
          </button>

          <!-- Hero Section -->
          <div class="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
            <div class="relative h-80 md:h-96">
              <img
                src="${meal.thumbnail}"
                alt="${meal.name}"
                class="w-full h-full object-cover"
              />
              <div
                class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
              ></div>
              <div class="absolute bottom-0 left-0 right-0 p-8">
                <div class="flex items-center gap-3 mb-3">
                  <span
                    class="px-3 py-1 bg-emerald-500 text-white text-sm font-semibold rounded-full"
                    >${meal.category}</span
                  > 
                  ${
                    meal.area
                      ? `
                  <span
                    class="px-3 py-1 bg-blue-500 text-white text-sm font-semibold rounded-full"
                    >${meal.area}</span>`
                      : ""
                  }
                </div>
                <h1 class="text-3xl md:text-4xl font-bold text-white mb-2">
                  ${meal.name}
                </h1>
                <div class="flex items-center gap-6 text-white/90">
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-clock"></i>
                    <span>30 min</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-utensils"></i>
                    <span id="hero-servings">4 servings</span>
                  </span>
                  <span class="flex items-center gap-2">
                    <i class="fa-solid fa-fire"></i>
                    <span id="hero-calories">485 cal/serving</span>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <!-- Action Buttons -->
          <div class="flex flex-wrap gap-3 mb-8">
            <button
              id="log-meal-btn"
              class="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-all"
              data-meal-id="${meal.id}"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              <span>Log This Meal</span>
            </button>
          </div>

          <!-- Main Content Grid -->
          <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <!-- Left Column - Ingredients & Instructions -->
            <div class="lg:col-span-2 space-y-8">
              <!-- Ingredients -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-list-check text-emerald-600"></i>
                  Ingredients
                  <span class="text-sm font-normal text-gray-500 ml-auto"
                    >${meal.ingredients.length} items</span
                  >
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
  ${meal.ingredients
    .map(
      (item) => `
      <div class="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-emerald-50 transition-colors">
        <input
          type="checkbox"
          class="ingredient-checkbox w-5 h-5 text-emerald-600 rounded border-gray-300"
        />
        <span class="text-gray-700">
          <span class="font-medium text-gray-900">${item.measure}</span>
          ${item.ingredient}
        </span>
      </div>
    `,
    )
    .join("")}
                  
                </div>
              </div>

              <!-- Instructions -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-shoe-prints text-emerald-600"></i>
                  Instructions
                </h2>
                <div class="space-y-4">
                  ${meal.instructions
                    .map(
                      (step, index) => `
      <div class="flex gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors">
        <div
          class="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0"
        >
          ${index + 1}
        </div>
        <p class="text-gray-700 leading-relaxed pt-2">
          ${step}
        </p>
      </div>
    `,
                    )
                    .join("")}
                  
                </div>
              </div>

              <!-- Video Section -->
              <div class="bg-white rounded-2xl shadow-lg p-6">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-video text-red-500"></i>
                  Video Tutorial
                </h2>
                <div
                  class="relative aspect-video rounded-xl overflow-hidden bg-gray-100"
                >
                  <iframe
                    src="${embedUrl}"
                    class="absolute inset-0 w-full h-full"
                    frameborder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowfullscreen
                  >
                  </iframe>
                </div>
              </div>
            </div>

            <!-- Right Column - Nutrition -->
            <div class="space-y-6">
              <!-- Nutrition Facts -->
              <div class="bg-white rounded-2xl shadow-lg p-6 sticky top-24">
                <h2
                  class="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2"
                >
                  <i class="fa-solid fa-chart-pie text-emerald-600"></i>
                  Nutrition Facts
                </h2>
                <div id="nutrition-facts-container">
                 
                </div>
              </div>
            </div>
          </div>
        </div>
  `;
}
export function createNutritionFacts(nutrition) {
  const perServing = nutrition.perServing;

  return `
    <p class="text-sm text-gray-500 mb-4">Per serving</p>

                  <div
                    class="text-center py-4 mb-4 bg-linear-to-br from-emerald-50 to-teal-50 rounded-xl"
                  >
                    <p class="text-sm text-gray-600">Calories per serving</p>
                    <p class="text-4xl font-bold text-emerald-600">${nutrition.perServing.calories}</p>
                    <p class="text-xs text-gray-500 mt-1">Total: ${nutrition.totals.calories} cal</p>
                  </div>

                  <div class="space-y-4">
                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-emerald-500"></div>
                        <span class="text-gray-700">Protein</span>
                      </div>
                      <span class="font-bold text-gray-900"> ${nutrition.perServing.protein}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-emerald-500 h-2 rounded-full"
                        style="width: ${Math.min(nutrition.perServing.protein, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-blue-500"></div>
                        <span class="text-gray-700">Carbs</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.carbs}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-blue-500 h-2 rounded-full"
                        style="width: ${Math.min(nutrition.perServing.carbs, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-purple-500"></div>
                        <span class="text-gray-700">Fat</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.fat}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-purple-500 h-2 rounded-full"
                        style="width:${Math.min(nutrition.perServing.fat, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-orange-500"></div>
                        <span class="text-gray-700">Fiber</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.fiber}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-orange-500 h-2 rounded-full"
                        style="width: ${Math.min(nutrition.perServing.fiber, 100)}%"
                      ></div>
                    </div>

                    <div class="flex items-center justify-between">
                      <div class="flex items-center gap-2">
                        <div class="w-3 h-3 rounded-full bg-pink-500"></div>
                        <span class="text-gray-700">Sugar</span>
                      </div>
                      <span class="font-bold text-gray-900">${nutrition.perServing.sugar}g</span>
                    </div>
                    <div class="w-full bg-gray-100 rounded-full h-2">
                      <div
                        class="bg-pink-500 h-2 rounded-full"
                        style="width: ${Math.min(nutrition.perServing.sugar, 100)}%"
                      ></div>
                    </div>
                  </div>

                  <div class="mt-6 pt-6 border-t border-gray-100">
  <h3 class="text-sm font-semibold text-gray-900 mb-3">
    Other 
  </h3>

  <div class="space-y-3 text-sm">

    <div class="flex items-center  justify-between">
      <span class="text-gray-600">Cholesterol</span>

      <span class="font-bold text-gray-900">
        ${nutrition.perServing.cholesterol}mg
      </span>
    </div>

    <div class="flex items-center justify-between">
      <span class="text-gray-600">Sodium</span>

      <span class="font-bold text-gray-900">
        ${nutrition.perServing.sodium}mg
      </span>
    </div>

  </div>
</div>
  `;
}
export function createLogMealModal(meal, nutrition) {
  const nutritionData = nutrition?.perServing;

  if (!meal || !nutritionData) {
    return `
    <div
      id="nutrition-waiting-modal"
      class="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4"
    >
      <div
        class="bg-white rounded-2xl w-full p-6 shadow-2xl text-center"
        style="max-width: 420px;"
      >

        <div
          class="w-14 h-14 mx-auto mb-4 rounded-full bg-emerald-100
                 flex items-center justify-center"
        >
          <i class="fa-solid fa-calculator text-emerald-600 text-xl"></i>
        </div>

        <h2 class="text-lg font-bold text-gray-900 mb-2">
          Nutrition is still calculating
        </h2>

        <p class="text-sm text-gray-500 mb-5">
          Please wait until the nutrition information is ready.
        </p>

        <button
          id="close-nutrition-modal"
          class="w-full py-2.5 bg-gray-100 text-gray-700
                 rounded-xl font-semibold hover:bg-gray-200 transition"
        >
          Close
        </button>

      </div>
    </div>
  `;
  }

  return `
    <div
      id="log-meal-modal"
      class="fixed inset-0 bg-black/50 z-[100]
             flex items-center justify-center p-4"
    >

      <!-- Modal -->
      <div
        class="bg-white rounded-2xl shadow-2xl overflow-hidden"
        style="width: min(100%, 520px);"
      >

        <!-- Header -->
        <div class="p-6 pb-4">

          <div class="flex items-center gap-4">

            <img
              src="${meal.thumbnail}"
              alt="${meal.name}"
              class="w-16 h-16 rounded-xl object-cover shrink-0"
            />

            <div class="min-w-0">

              <h2 class="text-xl font-bold text-gray-900">
                Log This Meal
              </h2>

              <p class="text-sm text-gray-500 mt-1 truncate">
                ${meal.name}
              </p>

            </div>

          </div>

        </div>


        <!-- Content -->
        <div class="px-6 pb-6">

          <!-- Servings -->
          <div class="mb-5">

            <h3 class="text-sm font-semibold text-gray-700 mb-3">
              Number of Servings
            </h3>

            <div class="flex items-center gap-3">

              <button
                id="decrease-serving"
                class="w-10 h-10 rounded-lg bg-gray-100
                       text-gray-700 text-xl font-medium
                       hover:bg-gray-200 transition"
              >
                −
              </button>

              <span
                id="servings-count"
                class="w-16 h-10 flex items-center justify-center
                       border border-gray-200 rounded-lg
                       text-lg font-semibold text-gray-900"
              >
                1.0
              </span>

              <button
                id="increase-serving"
                class="w-10 h-10 rounded-lg bg-gray-100
                       text-gray-700 text-xl font-medium
                       hover:bg-gray-200 transition"
              >
                +
              </button>

            </div>

          </div>


          <!-- Nutrition -->
          <div
            class="bg-emerald-50 marg-card rounded-xl p-4 mb-5"
          >

            <p class="text-sm text-gray-600 mb-4">
              Estimated nutrition per serving:
            </p>

            <div class="grid grid-cols-4 gap-2">

              <!-- Calories -->
              <div class="text-center">

                <p
                  id="log-calories"
                  class="text-xl font-bold text-emerald-600"
                >
                  ${nutritionData.calories}
                </p>

                <p class="text-xs text-gray-500 mt-1">
                  Calories
                </p>

              </div>


              <!-- Protein -->
              <div class="text-center">

                <p
                  id="log-protein"
                  class="text-xl font-bold text-blue-500"
                >
                  ${nutritionData.protein}g
                </p>

                <p class="text-xs text-gray-500 mt-1">
                  Protein
                </p>

              </div>


              <!-- Carbs -->
              <div class="text-center">

                <p
                  id="log-carbs"
                  class="text-xl font-bold text-orange-500"
                >
                  ${nutritionData.carbs}g
                </p>

                <p class="text-xs text-gray-500 mt-1">
                  Carbs
                </p>

              </div>


              <!-- Fat -->
              <div class="text-center">

                <p
                  id="log-fat"
                  class="text-xl font-bold text-purple-500"
                >
                  ${nutritionData.fat}g
                </p>

                <p class="text-xs text-gray-500 mt-1">
                  Fat
                </p>

              </div>

            </div>

          </div>


          <!-- Buttons -->
          <div class="flex marg-btn gap-3">

            <button
              id="cancel-log-meal"
              class="flex-1 py-2.5
                     bg-gray-100 text-gray-700
                     rounded-xl font-semibold
                     hover:bg-gray-200 transition"
            >
              Cancel
            </button>

            <button
              id="confirm-log-meal"
              class="flex-1 py-2.5
                     bg-blue-600 text-white
                     rounded-xl font-semibold
                     hover:bg-blue-700
                     transition flex items-center justify-center gap-2"
            >
              <i class="fa-solid fa-clipboard-list"></i>
              Log Meal
            </button>

          </div>

        </div>

      </div>

    </div>
  `;
}
export function createFoodLogTodaySection() {
  return `
    <div
      id="foodlog-today-section"
    >

      <!-- Title -->
      <h3 class="text-lg font-bold text-gray-900 mb-4">
        <i class="fa-solid fa-fire text-orange-500 mr-2"></i>
        Today's Nutrition
      </h3>


      <!-- Nutrition Cards -->
      <div
        class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6"
      >

        <!-- Calories -->
        <div class="bg-gray-50 rounded-xl p-4">

          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-gray-700">
              Calories
            </span>

            <span
              id="foodlog-calories-percent"
              class="text-xs text-emerald-500"
            >
              0%
            </span>
          </div>

          <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div
              id="foodlog-calories-progress"
              class="bg-emerald-500 h-2.5 rounded-full transition-all duration-500"
              style="width: 0%"
            ></div>
          </div>

          <div class="flex items-center justify-between mt-2">
            <span
              id="foodlog-calories-current"
              class="text-xs font-semibold text-emerald-600"
            >
              0 kcal
            </span>

            <span class="text-xs text-gray-400">
              / 2000 kcal
            </span>
          </div>

        </div>


        <!-- Protein -->
        <div class="bg-gray-50 rounded-xl p-4">

          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-gray-700">
              Protein
            </span>

            <span
              id="foodlog-protein-percent"
              class="text-xs text-blue-500"
            >
              0%
            </span>
          </div>

          <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div
              id="foodlog-protein-progress"
              class="bg-blue-500 h-2.5 rounded-full transition-all duration-500"
              style="width: 0%"
            ></div>
          </div>

          <div class="flex items-center justify-between mt-2">
            <span
              id="foodlog-protein-current"
              class="text-xs font-semibold text-blue-500"
            >
              0 g
            </span>

            <span class="text-xs text-gray-400">
              / 50 g
            </span>
          </div>

        </div>


        <!-- Carbs -->
        <div class="bg-gray-50 rounded-xl p-4">

          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-gray-700">
              Carbs
            </span>

            <span
              id="foodlog-carbs-percent"
              class="text-xs text-amber-500"
            >
              0%
            </span>
          </div>

          <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div
              id="foodlog-carbs-progress"
              class="bg-amber-500 h-2.5 rounded-full transition-all duration-500"
              style="width: 0%"
            ></div>
          </div>

          <div class="flex items-center justify-between mt-2">
            <span
              id="foodlog-carbs-current"
              class="text-xs font-semibold text-amber-600"
            >
              0 g
            </span>

            <span class="text-xs text-gray-400">
              / 250 g
            </span>
          </div>

        </div>


        <!-- Fat -->
        <div class="bg-gray-50 rounded-xl p-4">

          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-semibold text-gray-700">
              Fat
            </span>

            <span
              id="foodlog-fat-percent"
              class="text-xs text-purple-500"
            >
              0%
            </span>
          </div>

          <div class="w-full bg-gray-200 rounded-full h-2.5">
            <div
              id="foodlog-fat-progress"
              class="bg-purple-500 h-2.5 rounded-full transition-all duration-500"
              style="width: 0%"
            ></div>
          </div>

          <div class="flex items-center justify-between mt-2">
            <span
              id="foodlog-fat-current"
              class="text-xs font-semibold text-purple-600"
            >
              0 g
            </span>

            <span class="text-xs text-gray-400">
              / 65 g
            </span>
          </div>

        </div>

      </div>


      <!-- Logged Items -->
      <div class="border-t border-gray-200 pt-4">

        <div class="flex items-center justify-between mb-3">

          <h4
            id="foodlog-items-count"
            class="text-sm font-semibold text-gray-700"
          >
            Logged Items (0)
          </h4>

          <button
            id="clear-foodlog"
            class="text-red-500 hover:text-red-600
                   text-sm font-medium"
            style="display: none"
          >
            <i class="fa-solid fa-trash mr-1"></i>
            Clear All
          </button>

        </div>


        <div
  id="logged-items-list"
  class="space-y-2 max-h-80 overflow-y-auto"
>
</div>

      </div>

    </div>
  `;
}
export function createWeeklyOverview() {
  return `    <div class="bg-white rounded-2xl p-6 mb-6 border-2 border-gray-200">
      <!-- Header -->
      <h3 class="text-lg font-bold text-gray-900 mb-2">
        <i class="fa-solid fa-calendar text-indigo-500 mr-2"></i>
        Weekly Overview
      </h3>

      <!-- Days -->
      <div id="weekly-days" class="grid grid-cols-7 gap-2"></div>
    </div>

    <!-- Weekly Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-5">
      <!-- Weekly Average -->
      <div class="bg-white rounded-2xl p-5 border-2 border-gray-200">
        <div class="flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center"
          >
            <i class="fa-solid fa-chart-line text-2xl text-emerald-600"></i>
          </div>

          <div>
            <p class="text-gray-500 text-sm">Weekly Average</p>

            <p id="weekly-average" class="text-xl font-bold text-gray-900">
              0 kcal
            </p>
          </div>
        </div>
      </div>

      <!-- Total Items -->
      <div class="bg-white rounded-2xl p-5 border-2 border-gray-200">
        <div class="flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center"
          >
            <i class="fa-solid fa-utensils text-xl text-blue-600"></i>
          </div>

          <div>
            <p class="text-gray-500 text-sm">Total Items This Week</p>

            <p id="weekly-total-items" class="text-xl font-bold text-gray-900">
              0 items
            </p>
          </div>
        </div>
      </div>

      <!-- Days On Goal -->
      <div class="bg-white rounded-2xl p-5 border-2 border-gray-200">
        <div class="flex items-center gap-4">
          <div
            class="w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center"
          >
            <i class="fa-solid fa-bullseye text-xl text-purple-600"></i>
          </div>

          <div>
            <p class="text-gray-500 text-sm">Days On Goal</p>

            <p id="weekly-days-goal" class="text-xl font-bold text-gray-900">
              0 / 7
            </p>
          </div>
        </div>
      </div>
    </div>
  `;
}
export function createProductCategory(category) {
  const icons = {
    "breakfast-cereals": "fa-wheat-awn",
    beverages: "fa-bottle-water",
    snacks: "fa-cookie-bite",
    dairies: "fa-cheese",
    cheeses: "fa-cheese",
    yogurts: "fa-bowl-food",
    chocolates: "fa-cookie",
    biscuits: "fa-cookie-bite",
    "ice-creams": "fa-ice-cream",
    fruits: "fa-apple-whole",
    vegetables: "fa-carrot",
    breads: "fa-bread-slice",
  };

  const colors = {
    "breakfast-cereals": "breakfast-cereals",
    beverages: "category-beverages",
    snacks: "category-snacks",
    dairies: "category-yogurts",
    cheeses: "category-breads",
    yogurts: "category-yogurts",
    chocolates: "category-chocolates",
    biscuits: "category-biscuits",
    "ice-creams": "category-snacks",
    fruits: "category-fruits",
    vegetables: "category-vegetables",
    breads: "category-breads",
  };

  return `
    <button
      class="product-category-btn
             ${colors[category.id] || "bg-gray-500"}
             text-white
             px-6 py-3
             rounded-2xl
             font-semibold
             text-base
             whitespace-nowrap
             flex items-center gap-3
             transition-all duration-200
             hover:scale-105
             hover:shadow-lg"
      data-category="${category.id}"
    >
      <i class="fa-solid ${icons[category.id] || "fa-utensils"}"></i>

      <span>${category.name}</span>
    </button>
  `;
}
export function createProductCard(product) {
  const nutrition = product.nutrients;
  return `<div
                class="product-card bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all cursor-pointer group"
                data-barcode="${product.barcode}"
              >
                <div
                  class="relative h-40 bg-gray-100 flex items-center justify-center overflow-hidden"
                >
                  ${
    product.image
      ? `
        <img
          class="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-300"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        />
      `
      : ""
  }

  <div
    class="w-full h-full items-center justify-center text-gray-400 text-4xl"
    style="display: ${product.image ? "none" : "flex"};"
  >
    <i class="fa-solid fa-box"></i>
  </div>

                  <!-- Nutri-Score Badge -->
                  <div
                    class="absolute top-2 left-2 bg-green-500 text-white text-xs font-bold px-2 py-1 rounded uppercase"
                  >
                    ${product.nutritionGrade || "unknown"}
                  </div>

                  <!-- NOVA Badge -->
                  <div
                    class="absolute top-2 right-2 bg-lime-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center"
                    title="NOVA 2"
                  >
                   ${product.novaGroup || 0}
                  </div>
                </div>

                <div class="p-4">
                  <p
                    class="text-xs text-emerald-600 font-semibold mb-1 truncate"
                  >
                   ${product.brand}
                  </p>
                  <h3
                    class="font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-emerald-600 transition-colors"
                  >
                   ${product.name}
                  </h3>

                  <div
                    class="flex items-center gap-3 text-xs text-gray-500 mb-3"
                  >
                    <span
                      ><i class="fa-solid fa-fire mr-1"></i>${Math.round(nutrition.calories)} kcal/100g</span
                    >
                  </div>

                  <!-- Mini Nutrition -->
                  <div class="grid grid-cols-4 gap-1 text-center">
                    <div class="bg-emerald-50 rounded p-1.5">
                      <p class="text-xs font-bold text-emerald-700">${nutrition.protein} g</p>
                      <p class="text-[10px] text-gray-500">Protein</p>
                    </div>
                    <div class="bg-blue-50 rounded p-1.5">
                      <p class="text-xs font-bold text-blue-700">${nutrition.carbs} g</p>
                      <p class="text-[10px] text-gray-500">Carbs</p>
                    </div>
                    <div class="bg-purple-50 rounded p-1.5">
                      <p class="text-xs font-bold text-purple-700">${nutrition.fat} g</p>
                      <p class="text-[10px] text-gray-500">Fat</p>
                    </div>
                    <div class="bg-orange-50 rounded p-1.5">
                      <p class="text-xs font-bold text-orange-700">${nutrition.sugar} g</p>
                      <p class="text-[10px] text-gray-500">Sugar</p>
                    </div>
                  </div>
                </div>
              </div>`;
}
export function createProductDetailsModal(product) {
  const nutrition = product.nutrients;

  const grade = product.nutritionGrade
    ? product.nutritionGrade.toUpperCase()
    : "N/A";

  return `
    <div
      id="product-details-modal"
      class="fixed inset-0 z-50 bg-black/50
             flex items-center justify-center p-4"
    >

      <div
        class="bg-white w-full max-w-2xl max-h-[90vh]
               overflow-y-auto rounded-2xl shadow-2xl"
      >

        <!-- Header -->
        <div class="flex items-start gap-5 p-6">

          ${
    product.image
      ? `
        <img
          class="w-32 h-32 object-contain group-hover:scale-110 transition-transform duration-300"
          src="${product.image}"
          alt="${product.name}"
          loading="lazy"
          onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
        />
      `
      : ""
  }

  <div
    class="w-32 h-32 bg-gray-100 rounded-xl overflow-hidden items-center justify-center text-gray-400 text-4xl"
    style="display: ${product.image ? "none" : "flex"};"
  >
    <i class="fa-solid fa-box"></i>
  </div>
          <div class="flex-1">

            <p class="text-emerald-600 text-sm font-semibold mb-1">
              ${product.brand || "Unknown Brand"}
            </p>

            <h2 class="text-2xl font-bold text-gray-900">
              ${product.name}
            </h2>

            <p class="text-gray-500 text-sm mt-2">
              Barcode: ${product.barcode}
            </p>

            <!-- Badges -->
            <div class="flex flex-wrap gap-3 mt-4">

              <div
                class="flex items-center gap-2
                        text-red-600
                       px-3 py-2 rounded-lg"
              >
                <span
                  class="w-8 h-8 flex items-center justify-center
                         text-white text-xs rounded-md
                         font-bold" style="background-color: #99A1AF;"
                >
                  ${grade}
                </span>

                <div>
                  <p class="font-semibold text-xs" style="color: #99A1AF;">
                    Nutri-Score
                  </p>

                  <p class="text-xs" style="color: #99a1afb9;">
                    Nutrition Grade
                  </p>
                </div>
              </div>

              <div
                class="flex items-center gap-2
                       bg-red-50 text-orange-600
                       px-3 py-2 rounded-lg"
              >
                <span
                  class="w-8 h-8 flex items-center justify-center
                         bg-red-500 text-white rounded-full
                         font-bold"
                >
                  ${product.novaGroup || "N/A"}
                </span>

                <div>
                  <p class="font-bold text-red-500 text-xs">
                    NOVA
                  </p>

                  <p class="text-xs" style="color: #99a1afb9;">
                    Food Processing
                  </p>
                </div>
              </div>

            </div>

          </div>

          <!-- Close -->
          <button
            id="close-product-details"
            class="text-gray-400 hover:text-gray-700
                   text-2xl transition"
          >
            <i class="fa-solid fa-xmark"></i>
          </button>

        </div>

<div class="p-6">
        <!-- Nutrition -->
        <div
          class="mx-6 mb-6
                 bg-emerald-50
                 border border-emerald-200
                 rounded-2xl p-6"
        >

          <div class="flex items-center gap-2 mb-5">

            <i class="fa-solid fa-chart-pie
                      text-emerald-600 text-md"></i>

            <h3 class="text-md font-bold text-gray-900">
              Nutrition Facts
            </h3>

            <span class="text-gray-500 text-sm">
              (per 100g)
            </span>

          </div>


          <!-- Calories -->
          <div class="text-center Calories  border-b border-emerald-200">

            <p
              class="text-4xl font-bold
                     text-gray-900"
            >
              ${Math.round(nutrition.calories || 0)}
            </p>

            <p class="text-gray-500  text-sm mt-1">
              Calories
            </p>

          </div>


          <!-- Main Nutrients -->
          <div
            class="grid grid-cols-3 md:grid-cols-4
                   gap-4 py-5"
          >

            <!-- Protein -->
            <div class="text-center">

              <div
                class="h-2 bg-blue-100
                       rounded-full mb-3"
              >
                <div
                  class="h-2 bg-blue-500 rounded-full"
                  style="width: ${Math.min(nutrition.protein , 100)}%"
                ></div>
              </div>

              <p class="text-xl font-bold text-blue-600">
                ${nutrition.protein || 0}g
              </p>

              <p class="text-sm text-gray-500">
                Protein
              </p>

            </div>


            <!-- Carbs -->
            <div class="text-center">

              <div
                class="h-2 bg-blue-100
                       rounded-full mb-3"
              >
                <div
                  class="h-2 bg-blue-500 rounded-full"
                  style="width: ${Math.min(nutrition.carbs , 100)}%"
                ></div>
              </div>

              <p class="text-xl font-bold text-blue-600">
                ${nutrition.carbs || 0}g
              </p>

              <p class="text-sm text-gray-500">
                Carbs
              </p>

            </div>


            <!-- Fat -->
            <div class="text-center">

              <div
                class="h-2 bg-purple-100
                       rounded-full mb-3"
              >
                <div
                  class="h-2 bg-purple-500 rounded-full"
                  style="width:  ${Math.min(nutrition.fat , 100)}%"
                ></div>
              </div>

              <p class="text-xl font-bold text-purple-600">
                ${nutrition.fat || 0}g
              </p>

              <p class="text-sm text-gray-500">
                Fat
              </p>

            </div>


            <!-- Sugar -->
            <div class="text-center Other">

              <div
                class="h-2 bg-orange-100
                       rounded-full mb-3"
              >
                <div
                  class="h-2 bg-orange-500 rounded-full"
                  style="width:  ${Math.min(nutrition.sugar , 100)}%"
                ></div>
              </div>

              <p class="text-xl font-bold text-orange-600">
                ${nutrition.sugar || 0}g
              </p>

              <p class="text-sm text-gray-500">
                Sugar
              </p>

            </div>

          </div>


          <!-- Other Nutrients -->
          <div
            class="grid grid-cols-3
                   gap-4
                   border-t Other-Nutrients border-emerald-200
                   text-center"
          >

            <div>
              <p class="font-semibold text-gray-900">
                ${nutrition.fiber || 0}g
              </p>

              <p class="text-sm text-gray-500">
                Fiber
              </p>
            </div>

            <div>
              <p class="font-semibold text-gray-900">
                ${nutrition.sodium || 0}g
              </p>

              <p class="text-sm text-gray-500">
                Sodium
              </p>
            </div>

            <div>
              <p class="font-semibold text-gray-900">
                ${nutrition.fat || 0}g
              </p>

              <p class="text-sm text-gray-500">
                Fat
              </p>
            </div>

          </div>

        </div>


        <!-- Ingredients -->
        <div
          class="mx-6 mb-6
                 bg-gray-50 rounded-2xl p-6"
        >

          <div class="flex items-center gap-2 mb-3">

            <i class="fa-solid fa-list
                      text-gray-600"></i>

            <h3 class="text-xl font-bold text-gray-900">
              Ingredients
            </h3>

          </div>

          <p class="text-gray-600">
            Ingredients information is not available
            for this product.
          </p>

        </div>


        <!-- Footer -->
        <div
          class="flex gap-3 p-6
                 border-t border-gray-200"
        >

          <button
            id="log-product-btn"
            class="flex-1
                   bg-emerald-500
                   hover:bg-emerald-600
                   text-white
                   py-3 rounded-xl
                   font-semibold
                   transition"
          >
            <i class="fa-solid fa-plus mr-2"></i>
            Log This Food
          </button>

          <button
            id="close-product-details-bottom"
            class="flex-1
                   bg-gray-100
                   hover:bg-gray-200
                   text-gray-700
                   py-3 rounded-xl
                   font-semibold
                   transition"
          >
            Close
          </button>

        </div>

      </div>
      </div>

    </div>
  `;
}


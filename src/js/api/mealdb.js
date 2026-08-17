class API {
  constructor(baseURL) {
    this.baseURL = baseURL;
  }
  async get(endpoint) {
    const response = await fetch(`${this.baseURL}${endpoint}`);
    if (!response.ok) {
      throw new Error("Failed to fetch data");
    }
    return await response.json();
  }
}

const api = new API("https://nutriplan-api.vercel.app/api");

export async function getMeals() {
  const data = await api.get("/meals/search?q=chicken");

  const meals = data.results.map(function (meal) {
    return {
      ...meal,
      category: "Chicken"
    };
  });

  return meals;
}
export async function getCategories() {
  const data = await api.get("/meals/categories");

  return data.results;
}
export async function getAreas() {
  const data = await api.get("/meals/areas");
  return data.results;
}
export async function getMealsByCategory(category) {
  const data = await api.get(
    `/meals/filter?category=${encodeURIComponent(category)}`
  );

  return data.results;
}
export async function getMealsByArea(area) {
  const data = await api.get(
    `/meals/filter?area=${encodeURIComponent(area)}`
  );

  return data.results;
}
export async function searchMeals(query) {
  const data = await api.get(
    `/meals/search?q=${encodeURIComponent(query)}`
  );

  return data.results;
}
export async function getMealDetails(id) {
  const data = await api.get(`/meals/${id}`);

  return data.result;
}

const USDA_API_KEY = "ejlHVJEfzhBASuEEp4QuKgG1yUNuPnNFsRr3ZCj7";
export async function analyzeNutrition(meal) {
  try {
    const response = await fetch(
      "https://nutriplan-api.vercel.app/api/nutrition/analyze",
      {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
          "x-api-key": USDA_API_KEY,
        },

        body: JSON.stringify({
          recipeName: meal.name,

          ingredients: meal.ingredients.map(
            (item) => `${item.measure} ${item.ingredient}`
          ),
        }),
      }
    );

    if (!response.ok) {
      throw new Error("Failed to analyze nutrition");
    }

    const data = await response.json();

    return data.data;
  } catch (error) {
    console.error("Nutrition Error:", error);
    throw error;
  }
}
export async function getProductsByCategory(category) {
  const data = await api.get(
    `/products/category/${encodeURIComponent(category)}`
  );

  return data.results;
}
export async function searchProducts(query) {
  const data = await api.get(
    `/products/search?q=${encodeURIComponent(query)}`
  );

  return data.results;
}
export async function getProductByBarcode(code) {
  const data = await api.get(
    `/products/barcode/${encodeURIComponent(code)}`
  );

  return data.result;
}
export async function getProductCategories() {
  const data = await api.get("/products/categories");

  return data.results;
}
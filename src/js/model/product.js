export class Product {
  constructor(data) {
    this.barcode = data.barcode;
    this.name = data.name;
    this.brand = data.brand;
    this.image = data.image;
    this.nutritionGrade = data.nutritionGrade;
    this.novaGroup = data.novaGroup;
    this.nutrients = data.nutrients;
  }
  getCalories() {
    return Number(this.nutrients?.calories) || 0;
  }
  getProtein() {
    return Number(this.nutrients?.protein) || 0;
  }
  getCarbs() {
    return Number(this.nutrients?.carbs) || 0;
  }
  getFat() {
    return Number(this.nutrients?.fat) || 0;
  }
}

export class FoodLogManager {
  constructor() {
    this.foodLog = JSON.parse(localStorage.getItem("foodLog")) || [];
  }
  save() {
    localStorage.setItem("foodLog", JSON.stringify(this.foodLog));
  }
  addMeal(meal) {
    this.foodLog.push(meal);
    this.save();
  }
  getAll() {
    return this.foodLog;
  }
  getTodayMeals() {
    let today = new Date().toDateString();

    return this.foodLog.filter(
      (meal) => new Date(meal.loggedAt).toDateString() === today
    );
  }
  deleteMeal(id) {
    this.foodLog = this.foodLog.filter((meal) => meal.id !== id);
    this.save();
  }
  clearToday() {
    let today = new Date().toDateString();
    this.foodLog = this.foodLog.filter(
      (meal) => new Date(meal.loggedAt).toDateString() !== today
    );

    this.save();
  }
}


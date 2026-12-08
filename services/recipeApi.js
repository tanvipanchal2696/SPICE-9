// Individual images for each food item
const dishImages = {
  "Kaju Curry":
    "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=700",

  "Veg. Kofta":
    "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=700",

  "Butter Rice":
    "https://images.unsplash.com/photo-1516684732162-798a0062be99?w=700",

  "Veg. Pulao":
    "https://plus.unsplash.com/premium_photo-1695029502961-f57f307bd0c0?w=1000",

  "Dal Makhani":
    "https://images.unsplash.com/photo-1708782340380-536df8cf6784?w=1000",

  "Chapati Roti (Butter)":
    "https://plus.unsplash.com/premium_photo-1675382377431-d0e28a0e87da?w=1000",

  "Tandoori Plain Roti":
    "https://images.unsplash.com/photo-1655979284091-eea0e93405ee?w=1000",

  "Plain Naan":
    "https://images.unsplash.com/photo-1690915475862-336b65f571a3?w=1000",

  "Cold Coffee":
    "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=700",

  "Cold Coffee with Ice Cream":
    "https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=700",

  "Chocolate cake":
    "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=700",

  "Margherita Pizza":
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=700",

  "French Fries":
    "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=700",

  "Veg. Sandwich":
    "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=700",

  "Masala Butter Milk":
    "https://images.unsplash.com/photo-1630409346699-79481a79db52?w=1000",

  "Cream of Tomato Soup":
    "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=700",

  "Hot & Sour Veg. Soup":
    "https://images.unsplash.com/photo-1665594051407-7385d281ad76?w=1000",

  "Roasted Papad":
    "https://images.unsplash.com/photo-1757774551171-91143e145b0a?w=1000",

  "Mix Fruit Raita":
    "https://plus.unsplash.com/premium_photo-1784986561283-37ad1cb669e3?w=1000",

  "Spaghetti":
    "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?w=700",

  "Paneer Tikka Dry":
    "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=700",

  "Paneer Chilly Dry / Gravy":
    "https://images.unsplash.com/photo-1680991172715-4074203a40d3?w=1000",

  "Veg. Manchurian Dry / Gravy":
    "https://images.unsplash.com/photo-1676976196632-d0f4be7af574?w=1000",

  "Veg. Hakka Noodles":
    "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=700",

  "Veg. Manchurian Noodles":
    "https://plus.unsplash.com/premium_photo-1694670234085-4f38b261ce5b?w=1000",

  "Paneer Butter Masala":
    "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=700",

  "Paneer Tikka Masala":
    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=700",

  "Paneer Bhurji":
    "https://images.unsplash.com/photo-1708782340383-eae3335143b4?w=1000",

  "Dum Aloo (Punjabi/Kashmiri)":
    "https://images.unsplash.com/photo-1606222651797-dc3116801261?w=1000",

  "Aloo Aap Ki Pasand":
    "https://plus.unsplash.com/premium_photo-1707227861789-475326479c2b?w=1000",

  "Sev Tomato":
    "https://thumbs.dreamstime.com/b/sev-tomato-22953018.jpg?w=768"
};

// Create menu items
const createItems = (category, image, items) =>
  items.map(([name, price], index) => {
    const cleanName = name.trim();

    return {
      idMeal: `${category}-${index}-${cleanName}`
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-"),

      strMeal: cleanName,
      strCategory: category,

      // Get individual image according to food name
      strMealThumb:
        dishImages[cleanName] ||
        foodImages[image] ||
        foodImages.curry,

      strPrice: price,

      strInstructions:
        `${cleanName} is available at Spice 9. Price: ₹${price}.`,

      description: `${cleanName} from Spice 9.`,
      strArea: "Recipe Finder"
    };
  });

// Complete restaurant menu
const menuItems = [
  ...createItems("Kaju Main Course", "curry", [
    ["Kaju Curry", 235]
  ]),

  ...createItems("Kofta Main Course", "curry", [
    ["Veg. Kofta", 190]
  ]),

  ...createItems("Basmati Rice", "rice", [
    ["Butter Rice", 135],
    ["Veg. Pulao", 145]
  ]),

  ...createItems("Dal", "curry", [
    ["Dal Makhani", 180]
  ]),

  ...createItems("Indian Bread", "bread", [
    ["Chapati Roti (Butter)", 22],
    ["Tandoori Plain Roti", 23],
    ["Plain Naan", 50]
  ]),

  ...createItems("Refreshments", "drink", [
    ["Cold Coffee", 120],
    ["Cold Coffee with Ice Cream", 140]
  ]),

  ...createItems("Dessert", "dessert", [
    ["Chocolate cake", 60]
  ]),

  ...createItems("Snacks", "starter", [
    ["Margherita Pizza", 140],
    ["French Fries", 110],
    ["Veg. Sandwich", 50]
  ]),

  ...createItems("Beverages", "drink", [
    ["Masala Butter Milk", 45]
  ]),

  ...createItems("Soup", "soup", [
    ["Cream of Tomato Soup", 110],
    ["Hot & Sour Veg. Soup", 120]
  ]),

  ...createItems("Papad", "starter", [
    ["Roasted Papad", 22]
  ]),

  ...createItems("Raita", "salad", [
    ["Mix Fruit Raita", 100]
  ]),

  ...createItems("Baked Dish", "baked", [
    ["Spaghetti", 210]
  ]),

  ...createItems("Great Barbecue", "barbecue", [
    ["Paneer Tikka Dry", 230]
  ]),

  ...createItems("Chinese Starter", "chinese", [
    ["Paneer Chilly Dry / Gravy", 235],
    ["Veg. Manchurian Dry / Gravy", 205]
  ]),

  ...createItems("Chinese Noodles & Rice", "chinese", [
    ["Veg. Hakka Noodles", 200],
    ["Veg. Manchurian Noodles", 200]
  ]),

  ...createItems("Paneer Main Course", "paneer", [
    ["Paneer Butter Masala", 235],
    ["Paneer Tikka Masala", 210],
    ["Paneer Bhurji", 225]
  ]),

  ...createItems("Veg. Main Course", "curry", [
    ["Dum Aloo (Punjabi/Kashmiri)", 185],
    ["Aloo Aap Ki Pasand", 175],
    ["Sev Tomato", 175]
  ])
];

// Search menu items by name
export async function searchRecipes(name = "") {
  const searchText = name.trim().toLowerCase();

  const meals = menuItems.filter((item) =>
    item.strMeal.toLowerCase().includes(searchText)
  );

  return { meals };
}

// Get all categories
export async function getCategories() {
  const categories = [
    ...new Set(menuItems.map((item) => item.strCategory))
  ].map((name) => ({
    strCategory: name
  }));

  return { categories };
}

// Filter by category
export async function filterByCategory(category) {
  const meals = menuItems.filter(
    (item) => item.strCategory === category
  );

  return { meals };
}

// Get food details
export async function getRecipeDetails(id) {
  const meal = menuItems.find(
    (item) => item.idMeal === id
  );

  return {
    meals: meal ? [meal] : []
  };
}

// Get random food item
export async function getRandomRecipe() {
  const randomIndex = Math.floor(
    Math.random() * menuItems.length
  );

  return {
    meals: [menuItems[randomIndex]]
  };
}

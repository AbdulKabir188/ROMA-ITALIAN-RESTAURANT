import hero from "@/assets/hero.jpg";
import pasta from "@/assets/pasta.jpg";
import appetizer from "@/assets/appetizer.jpg";
import dessert from "@/assets/dessert.jpg";
import drink from "@/assets/drink.jpg";
import interior from "@/assets/interior.jpg";
import chef from "@/assets/chef.jpg";
import pizza from "@/assets/pizza.jpg";

export const IMAGES = { hero, pasta, appetizer, dessert, drink, interior, chef, pizza };

export const NAV = [
  { label: "About", to: "/about" },
  { label: "Menu", to: "/menu" },
  { label: "Reviews", to: "/reviews" },
  { label: "Gallery", to: "/gallery" },
  { label: "Reserve", to: "/reserve" },
  { label: "Contact", to: "/contact" },
] as const;

export const MENU = {
  Appetizers: {
    image: appetizer,
    items: [
      { name: "Bruschetta", desc: "Toasted ciabatta, vine tomato, basil, extra-virgin olive oil.", price: "$9" },
      { name: "Garlic Bread", desc: "House-baked focaccia, roasted garlic butter, parmigiano.", price: "$7" },
      { name: "Calamari Fritti", desc: "Lightly fried calamari, lemon, marinara, fresh herbs.", price: "$14" },
      { name: "Caprese", desc: "Buffalo mozzarella, heirloom tomato, basil, aged balsamic.", price: "$13" },
      { name: "Antipasto Misto", desc: "Cured meats, marinated olives, artisanal cheeses, grilled veg.", price: "$18" },
    ],
  },
  Pasta: {
    image: pasta,
    items: [
      { name: "Chicken Marsala", desc: "Pan-seared chicken, mushrooms, Marsala wine reduction.", price: "$22" },
      { name: "Carbonara", desc: "Guanciale, pecorino romano, egg yolk, cracked black pepper.", price: "$19" },
      { name: "Beef Risotto", desc: "Slow-braised beef, carnaroli rice, parmigiano, gremolata.", price: "$24" },
      { name: "Fettuccine Alfredo", desc: "Handmade fettuccine, butter, aged parmigiano cream.", price: "$18" },
      { name: "Lasagna Bolognese", desc: "Layered ragù, béchamel, fresh pasta, slow baked.", price: "$21" },
      { name: "Spaghetti Pomodoro", desc: "San Marzano tomato, basil, extra-virgin olive oil.", price: "$16" },
    ],
  },
  Pizza: {
    image: pizza,
    items: [
      { name: "Margherita", desc: "San Marzano, fior di latte, fresh basil, olive oil.", price: "$16" },
      { name: "Diavola", desc: "Spicy salami, mozzarella, chili oil, oregano.", price: "$19" },
      { name: "Quattro Formaggi", desc: "Mozzarella, gorgonzola, fontina, parmigiano.", price: "$20" },
      { name: "Prosciutto e Rucola", desc: "Prosciutto di Parma, arugula, shaved parmigiano.", price: "$22" },
    ],
  },
  Desserts: {
    image: dessert,
    items: [
      { name: "Tiramisu", desc: "Espresso-soaked ladyfingers, mascarpone, dark cocoa.", price: "$10" },
      { name: "Crème Brûlée", desc: "Tahitian vanilla custard, caramelized sugar crust.", price: "$10" },
      { name: "Gelato", desc: "Selection of pistachio, stracciatella, and lemon sorbetto.", price: "$8" },
      { name: "Cannoli", desc: "Crisp shells, sweet ricotta, pistachio, chocolate chips.", price: "$9" },
    ],
  },
  Drinks: {
    image: drink,
    items: [
      { name: "Espresso", desc: "Single-origin Italian roast, perfectly pulled.", price: "$4" },
      { name: "Italian Sodas", desc: "Blood orange, raspberry, or limonata.", price: "$5" },
      { name: "House Beverages", desc: "Sparkling water, iced tea, fresh lemonade.", price: "$4" },
      { name: "House Wine", desc: "Chianti, Pinot Grigio, Prosecco — by the glass.", price: "$9" },
    ],
  },
} as const;

export type MenuCategory = keyof typeof MENU;

export const REVIEWS = [
  { name: "Sarah M.", rating: 5, text: "The wait staff was outstanding and the carbonara was the best I've had outside of Rome. Truly a hidden gem in Clarksville." },
  { name: "James R.", rating: 5, text: "Amazing service from the moment we walked in. The atmosphere is warm and elegant — perfect for date night." },
  { name: "Olivia C.", rating: 5, text: "Friendly staff, generous portions, and unbelievably delicious food. The tiramisu is a must!" },
  { name: "Marcus T.", rating: 5, text: "Authentic Italian flavor with first-class hospitality. We'll keep coming back." },
  { name: "Priya D.", rating: 5, text: "Family-friendly without losing the upscale feel. The risotto was perfection." },
  { name: "Daniel K.", rating: 5, text: "Best Italian in Clarksville, hands down. The lasagna reminded me of my nonna's kitchen." },
  { name: "Emily W.", rating: 5, text: "Charming interior, warm lighting, and food that tastes like Italy. We'll be back soon." },
];

export const GALLERY = [pasta, interior, dessert, chef, pizza, appetizer, drink, hero];

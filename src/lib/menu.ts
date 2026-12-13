export type MenuItem = {
  id: string;
  category: string;
  name: string;
  price: number | null;
  description: string;
  inStock: boolean;
  from?: boolean;
  image?: string;
  featured?: boolean;
  badge?: string;
};

const item = (
  id: string,
  category: string,
  name: string,
  price: number,
  description: string,
  extra: Partial<MenuItem> = {},
): MenuItem => ({ id, category, name, price, description, inStock: true, ...extra });

// Edit menu prices (in cents), descriptions, images, and availability here.
export const menu: MenuItem[] = [
  item("mexicana-burger", "Burgers", "Mexicana Burger", 1455, "Grilled jalapeno, corn, American cheese, Prime Sauce, crushed Cheetos, and nacho cheese on a brioche bun topped with Cheetos.", { featured: true, image: "/photos/mexicana-burger.jpg" }),
  item("steak-bbq-burger", "Burgers", "Steak BBQ Burger", 1455, "Grilled steak, grilled mushrooms, bacon, onion rings, lettuce, BBQ sauce, and mozzarella cheese on a pretzel bun.", { image: "/menu/steak-bbq-burger.jpg" }),
  item("prime-burger", "Burgers", "Prime Burger", 1545, "Coleslaw, mozzarella sticks, turkey bacon, onion ring, fried egg, and Prime Sauce on a pretzel bun.", { image: "/menu/prime-burger.jpg" }),
  item("classic-burger", "Burgers", "Classic Burger", 1000, "Lettuce, pickles, American cheese, ketchup, and mayo on a brioche bun.", { image: "/menu/classic-burger.jpg" }),
  item("smash-burger", "Burgers", "Smash Burger", 910, "Smashed patty, American cheese, ketchup, and mayo on a brioche bun.", { image: "/menu/smash-burger.jpg" }),
  item("nacho-burger", "Burgers", "Nacho Burger", 1455, "Grilled jalapeno, corn, American cheese, Prime Sauce, mayo, lettuce, crushed Nacho Doritos, and nacho cheese on a brioche bun topped with Doritos.", { image: "/menu/nacho-burger.jpg" }),
  item("prime-rice-bowl", "Bowls", "Prime Rice Bowl", 1545, "Grilled or crispy chicken, rice, lettuce, tomato, Prime Sauce, and homemade ranch.", { featured: true, badge: "#3 Most Liked", image: "/menu/prime-rice-bowl.jpg" }),
  item("steak-rice-bowl", "Bowls", "Steak Rice Bowl", 1545, "Grilled steak, grilled mushrooms, lettuce, tomato, Prime Sauce, and homemade ranch.", { featured: true, image: "/menu/steak-rice-bowl.jpg" }),
  item("mexicana-bowl", "Bowls", "Mexicana Bowl", 1545, "Crispy or grilled chicken, grilled jalapeno, corn, crushed Cheetos, Prime Sauce, and waffle fries.", { featured: true, badge: "#1 Most Liked", image: "/photos/mexicana-bowl.jpg" }),
  item("asian-zing-rice-bowl", "Bowls", "Asian Zing Rice Bowl", 1545, "Crispy or grilled chicken, rice, fried egg, Prime Sauce, and homemade Asian Zing Sauce.", { featured: true, badge: "#2 Most Liked", image: "/menu/asian-zing-rice-bowl.jpg" }),
  item("midwestern-bowl", "Bowls", "Midwestern Bowl", 1545, "Crispy or grilled chicken, coleslaw, corn, Prime Sauce, and waffle fries.", { image: "/menu/midwestern-bowl.jpg" }),
  item("nacho-bowl", "Bowls", "Nacho Bowl", 1545, "Grilled or crispy chicken, grilled jalapeno, corn, crushed Nacho Doritos, Prime Sauce, and waffle fries.", { image: "/menu/nacho-bowl.jpg" }),
  item("nashville-chicken-sandwich", "Chicken Sandwiches", "Nashville Chicken Sandwich", 1275, "Coleslaw, pickles, Prime Sauce, and Nashville Sauce on a brioche bun.", { image: "/menu/nashville-chicken-sandwich.jpg" }),
  item("asian-zing-crispy-chicken-sandwich", "Chicken Sandwiches", "Asian Zing Crispy Chicken Sandwich", 1275, "Coleslaw, pickles, Prime Sauce, and homemade Asian Zing Sauce on a brioche bun.", { image: "/menu/asian-zing-crispy-chicken-sandwich.jpg" }),
  item("midwest-crispy-chicken-sandwich", "Chicken Sandwiches", "Midwest Crispy Chicken Sandwich", 1275, "Coleslaw, pickles, Prime Sauce, and mayo on a brioche bun.", { image: "/menu/midwest-crispy-chicken-sandwich.jpg" }),
  item("mexicana-wrap", "Wraps", "Mexicana Wrap", 1275, "Grilled or crispy chicken, lettuce, tomatoes, nacho cheese, grilled jalapeno, corn, Cheetos, and Prime Sauce in a tomato basil tortilla.", { featured: true, image: "/menu/mexicana-wrap.jpg" }),
  item("buffalo-ranch-wrap", "Wraps", "Buffalo Ranch Wrap", 1275, "Grilled or crispy chicken tossed in Buffalo Sauce, lettuce, tomatoes, pickles, American cheese, and ranch in a tomato basil tortilla.", { image: "/menu/buffalo-ranch-wrap.jpg" }),
  item("philly-steak-wrap", "Wraps", "Philly Steak Wrap", 1275, "Grilled steak, lettuce, tomatoes, grilled mushrooms, mozzarella cheese, and BBQ sauce in a tomato basil wrap.", { image: "/menu/philly-steak-wrap.jpg" }),
  item("cheesy-chicken-wrap", "Wraps", "Cheesy Chicken Wrap", 1275, "Crispy chicken, mozzarella cheese, nacho cheese, mac & cheese bites, lettuce, and Prime Sauce in a tomato basil tortilla.", { image: "/menu/cheesy-chicken-wrap.jpg" }),
  item("oreo-milkshake", "Homemade Milkshakes", "Oreo Milkshake", 820, "Vanilla ice cream, milk, Oreos, cane sugar, and whipped cream."),
  item("strawberry-milkshake", "Homemade Milkshakes", "Strawberry Milkshake", 730, "Strawberry ice cream, milk, cane sugar, and whipped cream.", { image: "/menu/strawberry-milkshake.jpg" }),
  item("chocolate-milkshake", "Homemade Milkshakes", "Chocolate Milkshake", 730, "Chocolate ice cream, milk, cane sugar, and whipped cream.", { image: "/menu/chocolate-milkshake.jpg" }),
  item("biscoff-milkshake", "Homemade Milkshakes", "Biscoff Milkshake", 820, "Biscoff, vanilla ice cream, milk, cane sugar, and whipped cream.", { image: "/menu/biscoff-milkshake.jpg" }),
  item("vanilla-milkshake", "Homemade Milkshakes", "Vanilla Milkshake", 730, "Vanilla ice cream, milk, cane sugar, and whipped cream.", { image: "/menu/vanilla-milkshake.jpg" }),
  item("fruity-pebbles-milkshake", "Homemade Milkshakes", "Fruity Pebbles Milkshake", 820, "Vanilla ice cream, milk, cane sugar, and whipped cream.", { image: "/menu/fruity-pebbles-milkshake.jpg" }),
  item("bone-in-wings-8", "Chicken Wings", "8 Pc Bone-In Wings", 1455, "Jumbo chicken wings. Add sauce.", { image: "/menu/8-pc-bone-in-wings.jpg" }),
  item("boneless-wings-8", "Chicken Wings", "8 Pc Boneless Wings", 1185, "Breaded fresh chicken wings. Add sauce.", { image: "/menu/8-pc-boneless-wings.jpg" }),
  item("bone-in-wings-16", "Chicken Wings", "16 Pc Bone-In Wings", 2275, "Jumbo chicken wings. Add sauce.", { image: "/menu/16-pc-bone-in-wings.jpg" }),
  item("boneless-wings-16", "Chicken Wings", "16 Pc Boneless Wings", 2090, "Breaded fresh chicken wings. Add sauce.", { image: "/menu/16-pc-boneless-wings.jpg" }),
  item("chicken-tenders-3", "Chicken Tenders", "3 Pc Chicken Tenders", 820, "Hand-breaded fresh chicken tenders.", { image: "/menu/3-pc-chicken-tenders.jpg" }),
  item("chicken-tenders-6", "Chicken Tenders", "6 Pc Chicken Tenders", 1365, "Hand-breaded fresh chicken tenders.", { image: "/menu/6-pc-chicken-tenders.jpg" }),
  item("mac-and-cheese-bites", "Finger Bitez", "Mac & Cheese Bites", 640, "Mac and cheese bites.", { image: "/menu/mac-cheese-bites.jpg" }),
  item("waffle-fries-large", "Finger Bitez", "Waffle Fries Large", 820, "Crispy waffle-cut fries served with ketchup and a side of creamy ranch dressing.", { image: "/menu/waffle-fries-large.jpg" }),
  item("large-fries", "Finger Bitez", "Large Fries", 730, "Coated fries.", { image: "/menu/large-fries.jpg" }),
  item("jalapeno-poppers", "Finger Bitez", "Jalapeno Poppers", 640, "Cream cheese poppers.", { image: "/menu/jalapeno-poppers.jpg" }),
  item("breaded-chicken-nuggets-10", "Finger Bitez", "10 Pc Breaded Chicken Nuggets", 640, "Breaded chicken nuggets.", { image: "/menu/10-pc-breaded-chicken-nuggets.jpg" }),
  item("onion-rings", "Finger Bitez", "Onion Rings", 640, "Fried battered onion.", { image: "/menu/onion-rings.jpg" }),
  item("breaded-chicken-nuggets-20", "Finger Bitez", "20 Pc Breaded Chicken Nuggets", 1000, "Breaded chicken nuggets.", { image: "/menu/20-pc-breaded-chicken-nuggets.jpg" }),
  item("small-fries", "Finger Bitez", "Small Fries", 455, "Coated fries.", { image: "/menu/small-fries.jpg" }),
  item("waffle-fries-small", "Finger Bitez", "Waffle Fries Small", 640, "Crispy waffle-cut fries served with ketchup and creamy dipping sauce.", { image: "/menu/waffle-fries-small.jpg" }),
  item("prime-dog", "Hot Dogs", "Prime Dog", 820, "Jalapenos, Cheetos, nacho cheese, and Prime Sauce.", { image: "/menu/prime-dog.jpg" }),
  item("classic-dog", "Hot Dogs", "Classic Dog", 640, "Ketchup and mustard.", { image: "/menu/classic-dog.jpg" }),
  item("nacho-dog", "Hot Dogs", "Nacho Dog", 820, "Ketchup and mustard.", { image: "/menu/nacho-dog.jpg" }),
  item("house-salad", "Salads", "House Salad", 1185, "Lettuce, tomato, and ranch.", { image: "/menu/house-salad.jpg" }),
  item("caesar-salad", "Salads", "Caesar Salad", 1185, "Lettuce, whole Parmesan, garlic croutons, and Caesar dressing.", { image: "/menu/caesar-salad.jpg" }),
  item("sprite", "Canned Drinks", "Sprite", 185, "Crisp, refreshing lemon-lime carbonated drink.", { image: "/menu/sprite.jpg" }),
  item("coke", "Canned Drinks", "Coke", 185, "12 oz Coca-Cola.", { image: "/menu/coke.jpg" }),
  item("pepsi", "Canned Drinks", "Pepsi", 185, "Classic, refreshing cola soda.", { image: "/menu/pepsi.jpg" }),
  item("bottled-water", "Canned Drinks", "Bottled Water", 185, "Drinking water."),
  item("diet-coke", "Canned Drinks", "Diet Coke", 185, "Sugar-free cola with no calories."),
  item("mountain-dew", "Canned Drinks", "Mountain Dew", 185, "Crisp citrus-flavored soda."),
  item("diet-pepsi", "Canned Drinks", "Diet Pepsi", 185, "Sugar-free carbonated soft drink with a crisp cola flavor.", { image: "/menu/diet-pepsi.jpg" }),
  item("homemade-ranch", "2 Oz Side Sauces", "Homemade Ranch", 185, "Homemade buttermilk ranch, typically containing mayo, dill, chives, garlic, and onion."),
  item("prime-sauce", "2 Oz Side Sauces", "Prime Sauce", 185, "A rich, savory blend typically featuring herbs, garlic, and spices."),
  item("asian-zing", "2 Oz Side Sauces", "Asian Zing", 185, "A zesty sauce with a blend of sweet and spicy flavors."),
  item("bbq-sauce", "2 Oz Side Sauces", "BBQ Sauce", 185, "Tomato-based barbecue sauce with a balance of sweet and tangy flavors."),
];

export const categories = [...new Set(menu.map(menuItem => menuItem.category))];
const featuredOrder = ["mexicana-bowl", "asian-zing-rice-bowl", "prime-rice-bowl", "mexicana-burger", "steak-rice-bowl", "mexicana-wrap"];
export const featuredIds = featuredOrder.filter(id => menu.some(menuItem => menuItem.id === id && menuItem.featured));

export const businessName = "Prime Eatery Burgers & Sandwiches";
export const shortName = "Prime Eatery";
export const pageTitle = "Prime Eatery Burgers & Sandwiches | Dearborn, MI";
export const metaDescription = "Explore Prime Eatery in Dearborn, Michigan, featuring signature burgers, rice bowls, chicken sandwiches, wraps, wings, and homemade milkshakes. View our menu and order online.";
export const metaKeywords = "Prime Eatery Dearborn, Prime Eatery Michigan Avenue, Burgers in Dearborn, Burger restaurant Dearborn MI, Rice bowls Dearborn, Chicken sandwiches Dearborn, Smash burgers Dearborn, Chicken wings Dearborn, Milkshakes Dearborn, Late-night food Dearborn, Restaurants on Michigan Avenue";
export const building = "Masri Medical Building";
export const streetAddress = "13530 Michigan Ave #120";
export const city = "Dearborn";
export const region = "MI";
export const postalCode = "48126";
export const phoneDisplay = "(313) 757-7200";
export const phoneHref = "tel:+13137577200";
export const telephone = "+1-313-757-7200";
export const directionsUrl = "https://www.google.com/maps/search/?api=1&query=13530+Michigan+Ave+%23120+Dearborn+MI+48126";
export const instagramUrl = "https://www.instagram.com/primeeatery/?hl=en";
export const mapEmbedUrl = "https://maps.google.com/maps?q=13530%20Michigan%20Ave%20%23120%2C%20Dearborn%2C%20MI%2048126&t=&z=15&ie=UTF8&iwloc=&output=embed";
// Paste the official ordering URL here when it is provided.
export const ORDER_URL = "";
export const orderingHoursLabel = "3:00 PM – 12:40 AM";
export const hoursSummary = "Mon–Thu 12:00 PM – 2:00 AM · Fri–Sat 12:00 PM – 3:00 AM · Sun 3:00 PM – 1:00 AM";

export const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
export type DayName = (typeof dayNames)[number];

const minutesInDay = 24 * 60;
export const weeklyHours: Record<DayName, { open: number; close: number; label: string }> = {
  Sunday: { open: 15 * 60, close: 25 * 60, label: "3:00 PM – 1:00 AM" },
  Monday: { open: 12 * 60, close: 26 * 60, label: "12:00 PM – 2:00 AM" },
  Tuesday: { open: 12 * 60, close: 26 * 60, label: "12:00 PM – 2:00 AM" },
  Wednesday: { open: 12 * 60, close: 26 * 60, label: "12:00 PM – 2:00 AM" },
  Thursday: { open: 12 * 60, close: 26 * 60, label: "12:00 PM – 2:00 AM" },
  Friday: { open: 12 * 60, close: 27 * 60, label: "12:00 PM – 3:00 AM" },
  Saturday: { open: 12 * 60, close: 27 * 60, label: "12:00 PM – 3:00 AM" },
};

const clock = (minutes: number) => {
  const normalized = ((minutes % minutesInDay) + minutesInDay) % minutesInDay;
  const hour24 = Math.floor(normalized / 60);
  const minute = normalized % 60;
  const suffix = hour24 >= 12 ? "PM" : "AM";
  const hour12 = hour24 % 12 || 12;
  return `${hour12}:${String(minute).padStart(2, "0")} ${suffix}`;
};

const schemaTime = (minutes: number) => {
  const normalized = ((minutes % minutesInDay) + minutesInDay) % minutesInDay;
  return `${String(Math.floor(normalized / 60)).padStart(2, "0")}:${String(normalized % 60).padStart(2, "0")}`;
};

export const openingHoursSpecification = dayNames.map(day => ({
  "@type": "OpeningHoursSpecification",
  dayOfWeek: day,
  opens: schemaTime(weeklyHours[day].open),
  closes: schemaTime(weeklyHours[day].close),
}));

export const money = (cents: number) => `$${(cents / 100).toFixed(2)}`;
export const priceLabel = (menuItem: MenuItem) => menuItem.price === null ? "Price unavailable" : `${menuItem.from ? "from " : ""}${money(menuItem.price)}`;

export function filterMenu(query: string, hideSoldOut: boolean) {
  const term = query.trim().toLowerCase();
  return menu.filter(menuItem => (!hideSoldOut || menuItem.inStock) && `${menuItem.name} ${menuItem.description} ${menuItem.category}`.toLowerCase().includes(term));
}

const isDayName = (value: string): value is DayName => (dayNames as readonly string[]).includes(value);

export function easternStatus(date: Date) {
  const parts = new Intl.DateTimeFormat("en-US", { timeZone: "America/Detroit", hour: "numeric", minute: "numeric", hourCycle: "h23", weekday: "long" }).formatToParts(date);
  let hour = Number(parts.find(part => part.type === "hour")?.value ?? 0);
  const minute = Number(parts.find(part => part.type === "minute")?.value ?? 0);
  if (hour === 24) hour = 0;
  const weekday = parts.find(part => part.type === "weekday")?.value ?? "Sunday";
  const day: DayName = isDayName(weekday) ? weekday : "Sunday";
  const dayIndex = dayNames.indexOf(day);
  const yesterday = dayNames[(dayIndex + 6) % 7];
  const tomorrow = dayNames[(dayIndex + 1) % 7];
  const minutes = hour * 60 + minute;
  const today = weeklyHours[day];
  const previous = weeklyHours[yesterday];
  const openFromYesterday = previous.close > minutesInDay && minutes < previous.close - minutesInDay;
  const openFromToday = minutes >= today.open && minutes < Math.min(today.close, minutesInDay);
  const open = openFromToday || openFromYesterday;
  const label = openFromYesterday
    ? `Open now · here until ${clock(previous.close)}`
    : openFromToday
      ? `Open now · here until ${clock(today.close)}`
      : minutes < today.open
        ? `Closed – opens at ${clock(today.open)}`
        : `Closed – opens at ${clock(tomorrow.open)}`;
  return { open, day, label };
}

export type CartLine = { key: string; item: MenuItem; quantity: number; sauce: string };
export const wingSauceOptions = ["Homemade Ranch", "Prime Sauce", "Asian Zing", "BBQ Sauce"];
export function addToCart(cart: CartLine[], menuItem: MenuItem, sauce = ""): CartLine[] {
  if (!menuItem.inStock) return cart;
  if (menuItem.id === "wings-8pc" && !wingSauceOptions.includes(sauce)) return cart;
  const key = `${menuItem.id}:${sauce}`;
  return cart.some(line => line.key === key) ? cart.map(line => line.key === key ? { ...line, quantity: line.quantity + 1 } : line) : [...cart, { key, item: menuItem, quantity: 1, sauce }];
}
export function changeQuantity(cart: CartLine[], key: string, delta: number) {
  return cart.map(line => line.key === key ? { ...line, quantity: line.quantity + delta } : line).filter(line => line.quantity > 0);
}
export const subtotal = (cart: CartLine[]) => cart.reduce((total, line) => total + (line.item.price ?? 0) * line.quantity, 0);

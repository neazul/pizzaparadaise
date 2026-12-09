import * as A from "./assets";

export const links = [
  ["home", "Home"],
  ["menu", "Menu"],
  ["about", "About Us"],
  ["offers", "Offers"],
  ["gallery", "Gallery"],
  ["reviews", "Reviews"],
  ["contact", "Contact"],
];
export const menu = [
  {
    id: 1,
    name: "Margherita Pizza",
    tag: "Classic & Cheesy",
    price: 399,
    img: A.margherita,
  },
  {
    id: 2,
    name: "Pepperoni Pizza",
    tag: "Bold & Flavorful",
    price: 499,
    img: A.pepperoni,
  },
  {
    id: 3,
    name: "Veggie Delight",
    tag: "Fresh & Healthy",
    price: 449,
    img: A.veggie,
  },
  { id: 4, name: "Cold Drink", tag: "Chilled & Fizzy", price: 79, img: A.cold },
];
export const offers = [
  {
    badge: "20% OFF",
    bimg: A.b20,
    title: "Buy 1 Get 1 Free",
    sub: "On Large Pizza",
    img: A.pepperoni,
  },
  {
    badge: "Free Drink",
    bimg: A.bfree,
    title: "Buy 1 Get 1 Free",
    sub: "On Cold Drink",
    img: A.cold,
    round: true,
  },
  {
    badge: "15% OFF",
    bimg: A.b15,
    title: "On All Pizzas",
    sub: "",
    img: A.veggie,
  },
];
export const features = [
  [A.i1, "Premium Ingredients"],
  [A.i2, "Fast & Free Delivery"],
  [A.i3, "Great Taste Guaranteed"],
  [A.i4, "Customer Support"],
  [A.i5, "Open 24/7"],
];
export const reviews = [
  {
    name: "Ayesha Rahman",
    img: A.c1,
    text: "Absolutely delicious! Best pizza in town!",
  },
  { name: "Tanvir Hasan", img: A.c2, text: "Fast delivery and amazing taste." },
  {
    name: "Nusrat Jahan",
    img: A.c3,
    text: "A perfect place for pizza lovers!",
  },
];

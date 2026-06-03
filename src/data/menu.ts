export interface CoffeeItem {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
}

export const menu: CoffeeItem[] = [
  { id: 1,  name: "Espresso",    description: "Rich and bold single shot",        price: 2.50, category: "Classic" },
  { id: 2,  name: "Americano",   description: "Espresso with hot water",          price: 3.00, category: "Classic" },
  { id: 3,  name: "Latte",       description: "Espresso with steamed milk",       price: 3.50, category: "Milk" },
  { id: 4,  name: "Cappuccino",  description: "Espresso with foamed milk",        price: 3.50, category: "Milk" },
  { id: 5,  name: "Mocha",       description: "Espresso with chocolate and milk", price: 4.00, category: "Milk" },
  { id: 6,  name: "Flat White",  description: "Espresso with velvety milk",       price: 3.75, category: "Milk" },
  { id: 7,  name: "Cold Brew",   description: "Slow-steeped cold coffee",         price: 3.50, category: "Iced" },
  { id: 8,  name: "Iced Latte",  description: "Chilled espresso with milk",       price: 3.75, category: "Iced" },
  { id: 9,  name: "Macchiato",   description: "Espresso with a milk dash",        price: 3.00, category: "Classic" },
  { id: 10, name: "Affogato",    description: "Espresso over vanilla ice cream",  price: 4.50, category: "Dessert" },
  { id: 11, name: "Matcha Latte",description: "Green tea with steamed milk",      price: 4.00, category: "Specialty" },
  { id: 12, name: "Chai Latte",  description: "Spiced tea with steamed milk",     price: 3.75, category: "Specialty" },
];

export type Product = {
  id: string;
  name: string;
  price: number; // VND
};

export const PRODUCTS: Product[] = [
  { id: "p1", name: "Arabica Coffee Beans 250g", price: 180000 },
  { id: "p2", name: "Cold Brew Bottle 500ml", price: 75000 },
  { id: "p3", name: "Cappuccino (Hot)", price: 55000 },
];

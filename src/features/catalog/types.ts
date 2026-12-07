export type Product = {
  id: string;
  name: string;
  price: number; // so'mda
  category: "top" | "bottom" | "outerwear" | "shoes" | "accessory";
  tags: string[];
  image: string;
};

import type { Product } from "./types";

const img = (q: string) => `https://placehold.co/600x750/f4f4f5/18181b?text=${encodeURIComponent(q)}`;

export const seedProducts: Product[] = [
  { id: "p1", name: "Oq oversize futbolka", price: 149000, category: "top", tags: ["casual", "summer", "minimal"], image: img("Futbolka") },
  { id: "p2", name: "Klassik oq ko'ylak", price: 289000, category: "top", tags: ["formal", "office", "minimal"], image: img("Ko'ylak") },
  { id: "p3", name: "Qora slim jinsi", price: 349000, category: "bottom", tags: ["casual", "street"], image: img("Jinsi") },
  { id: "p4", name: "Bej chino shim", price: 319000, category: "bottom", tags: ["office", "smart-casual"], image: img("Chino") },
  { id: "p5", name: "Jun palto", price: 1290000, category: "outerwear", tags: ["winter", "formal", "warm"], image: img("Palto") },
  { id: "p6", name: "Denim kurtka", price: 599000, category: "outerwear", tags: ["casual", "street", "spring"], image: img("Kurtka") },
  { id: "p7", name: "Oq krossovka", price: 699000, category: "shoes", tags: ["casual", "street", "sport"], image: img("Krossovka") },
  { id: "p8", name: "Charm tufli", price: 899000, category: "shoes", tags: ["formal", "office"], image: img("Tufli") },
  { id: "p9", name: "Jun sharf", price: 179000, category: "accessory", tags: ["winter", "warm"], image: img("Sharf") },
  { id: "p10", name: "Kepka", price: 99000, category: "accessory", tags: ["summer", "street", "sport"], image: img("Kepka") },
];

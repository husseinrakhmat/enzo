import type { Product } from "./types";

// Supabase ulanmagan muhit (masalan, CI) uchun demo ma'lumot.
const img = (q: string) => `https://placehold.co/600x750/f4f4f5/18181b?text=${encodeURIComponent(q)}`;
export const seedProducts: Product[] = [
  { id: "p1", slug: "oversize-oq-futbolka", name: "Oq oversize futbolka", price: 149000, tags: ["casual", "summer"], image: img("Futbolka") },
  { id: "p2", slug: "klassik-oq-koylak", name: "Klassik oq ko'ylak", price: 289000, tags: ["formal", "office"], image: img("Ko'ylak") },
  { id: "p3", slug: "jun-palto", name: "Jun palto", price: 1290000, tags: ["winter", "formal", "warm"], image: img("Palto") },
  { id: "p4", slug: "oq-krossovka", name: "Oq krossovka", price: 699000, tags: ["casual", "sport"], image: img("Krossovka") },
];

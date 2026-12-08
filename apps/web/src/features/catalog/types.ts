export type ProductCardData = {
  id: string;
  slug: string;
  title: string;
  price: number;
  compare_at_price: number | null;
  image: string | null;
  back?: string | null; // orqa surat (rasm roli "back") — Latest 360°
};

export type ProductDetail = ProductCardData & {
  description: string | null;
  category: string | null;
  tags: string[];
  variants: { id: string; size: string | null; color: string | null; price: number; stock: number }[];
  images: string[];
};

export type SearchFilters = {
  q?: string;
  category?: string;
  gender?: "men" | "women" | "kids";
  age?: "baby" | "kids" | "teen" | "adult";
  min?: number;
  max?: number;
  sort?: "new" | "price_asc" | "price_desc";
  page?: number;
};

// AI stilist uchun ixcham ko'rinish
export type Product = { id: string; slug: string; name: string; price: number; tags: string[]; image: string };

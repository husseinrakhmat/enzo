import { locales, type Locale } from "@enzo/core/i18n";
import { showcaseSeed } from "@/features/showcase/seed";

// Garderob: Mix & Match va kapsula kolleksiyalari uchun bitta manba
export type Slot = "top" | "bottom" | "outer" | "acc";
export type Piece = { slug: string; slot: Slot; title: string; price: number; image: string };
export type Capsule = { id: CapsuleId; tone: string; ink: string; pieces: Piece[] };
export type CapsuleId = "everyday" | "minimal" | "traveler" | "office";

// Shimlar (migratsiya 20261207001000 bilan bir xil); matn tartibi: [uz, uz-Cyrl, ru, en]
const bottoms = [
  { slug: "krem-keng-shim", price: 549000, image: "/showcase/12-cream-trouser.webp", title: ["Krem keng shim", "Крем кенг шим", "Кремовые широкие брюки", "Cream Wide-Leg Trousers"] },
  { slug: "grafit-klassik-shim", price: 599000, image: "/showcase/13-charcoal-trouser.webp", title: ["Grafit klassik shim", "Графит классик шим", "Классические брюки графит", "Charcoal Tailored Trousers"] },
  { slug: "qora-keng-shim", price: 489000, image: "/showcase/14-black-trouser.webp", title: ["Qora keng shim", "Қора кенг шим", "Чёрные широкие брюки", "Black Relaxed Trousers"] },
  { slug: "och-jinsi", price: 529000, image: "/showcase/15-light-jeans.webp", title: ["Och rang jinsi", "Оч ранг жинси", "Светлые джинсы", "Light Wash Jeans"] },
] as const;

const slotOf: Record<string, Slot> = {
  "qora-oversize-koylak": "top", "oq-oversize-koylak": "top", "jun-trikotaj-sviter": "top", "ogir-paxta-xudi": "top",
  "orma-kardigan": "top", "zaytun-ustki-koylak": "top",
  "uzun-jun-palto": "outer", "hajmli-bluzon": "outer", "erkin-jun-pidjak": "outer", "klassik-trench": "outer", "denim-trucker-kurtka": "outer",
};

const CAPSULES: { id: CapsuleId; tone: string; ink: string; slugs: string[] }[] = [
  { id: "everyday", tone: "#e7e2d9", ink: "#2b2620", slugs: ["oq-oversize-koylak", "ogir-paxta-xudi", "orma-kardigan", "denim-trucker-kurtka", "hajmli-bluzon", "och-jinsi", "qora-keng-shim", "kumush-zanjir-bilaguzuk", "kashemir-sharf"] },
  { id: "minimal", tone: "#d9d6d0", ink: "#1d1d1b", slugs: ["qora-oversize-koylak", "oq-oversize-koylak", "jun-trikotaj-sviter", "uzun-jun-palto", "erkin-jun-pidjak", "qora-keng-shim", "grafit-klassik-shim", "tolqin-uzuk", "kumush-marjon"] },
  { id: "traveler", tone: "#dcdccb", ink: "#2c2f22", slugs: ["zaytun-ustki-koylak", "ogir-paxta-xudi", "jun-trikotaj-sviter", "hajmli-bluzon", "denim-trucker-kurtka", "krem-keng-shim", "och-jinsi", "charm-kamar", "kashemir-sharf", "kumush-zanjir-bilaguzuk"] },
  { id: "office", tone: "#e4ddd3", ink: "#2a2420", slugs: ["oq-oversize-koylak", "qora-oversize-koylak", "orma-kardigan", "erkin-jun-pidjak", "klassik-trench", "grafit-klassik-shim", "krem-keng-shim", "charm-kamar", "kumush-marjon"] },
];

export function getWardrobe(locale: Locale): { pieces: Piece[]; capsules: Capsule[] } {
  const li = locales.indexOf(locale);
  const pieces: Piece[] = [
    ...showcaseSeed.map((p) => ({ slug: p.slug, slot: p.kind === "accessory" ? "acc" as const : slotOf[p.slug] ?? "top", title: p.title[li], price: p.price, image: p.kind === "accessory" ? p.image.replace(/\.webp$/, "-cut.webp") : p.image })),
    ...bottoms.map((p) => ({ slug: p.slug, slot: "bottom" as const, title: p.title[li], price: p.price, image: p.image })),
  ];
  const by = new Map(pieces.map((p) => [p.slug, p]));
  const capsules = CAPSULES.map((c) => ({ id: c.id, tone: c.tone, ink: c.ink, pieces: c.slugs.map((s) => by.get(s)!).filter(Boolean) }));
  return { pieces, capsules };
}

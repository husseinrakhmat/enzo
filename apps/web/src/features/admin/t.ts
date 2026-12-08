import type { Locale } from "@enzo/core/i18n";

const uz = {
  title: "Boshqaruv", nav: { home: "Umumiy", orders: "Buyurtmalar", products: "Mahsulotlar", promotions: "Aksiyalar", couriers: "Kuryerlar" },
  today: "Bugungi buyurtmalar", revenue: "Bugungi tushum", pending: "Kutilmoqda", lowStock: "Kam qolgan", week: "7 kunlik tushum",
  all: "Barchasi", save: "Saqlash", add: "Qo'shish", none: "Hozircha yo'q", courier: "Kuryer", noCourier: "Biriktirilmagan",
  price: "Narx", compare: "Eski narx", stock: "Qoldiq", status: "Holat", size: "O'lcham", color: "Rang", sku: "SKU",
  newProduct: "Yangi mahsulot", newVariant: "Variant qo'shish", slug: "Slug", name: "Nomi",
  code: "Kod (bo'sh = avtomatik)", kind: { percent: "Foiz", fixed: "Summa" }, value: "Qiymat", minOrder: "Min. buyurtma", ends: "Tugash sanasi", limit: "Limit", used: "Ishlatilgan",
  active: "Faol", off: "O'chiq", phone: "Telefon (profildagi)", notFound: "Bu telefon bilan foydalanuvchi topilmadi", search: "Qidirish",
  pStatus: { draft: "Qoralama", active: "Sotuvda", archived: "Arxiv" },
};
type T = typeof uz;
const ru: T = {
  title: "Управление", nav: { home: "Обзор", orders: "Заказы", products: "Товары", promotions: "Акции", couriers: "Курьеры" },
  today: "Заказы сегодня", revenue: "Выручка сегодня", pending: "Ожидают", lowStock: "Мало на складе", week: "Выручка за 7 дней",
  all: "Все", save: "Сохранить", add: "Добавить", none: "Пока нет", courier: "Курьер", noCourier: "Не назначен",
  price: "Цена", compare: "Старая цена", stock: "Остаток", status: "Статус", size: "Размер", color: "Цвет", sku: "SKU",
  newProduct: "Новый товар", newVariant: "Добавить вариант", slug: "Slug", name: "Название",
  code: "Код (пусто = автоматически)", kind: { percent: "Процент", fixed: "Сумма" }, value: "Значение", minOrder: "Мин. заказ", ends: "Дата окончания", limit: "Лимит", used: "Использовано",
  active: "Активна", off: "Выкл", phone: "Телефон (из профиля)", notFound: "Пользователь с таким телефоном не найден", search: "Поиск",
  pStatus: { draft: "Черновик", active: "В продаже", archived: "Архив" },
};
const en: T = {
  title: "Admin", nav: { home: "Overview", orders: "Orders", products: "Products", promotions: "Promotions", couriers: "Couriers" },
  today: "Orders today", revenue: "Revenue today", pending: "Pending", lowStock: "Low stock", week: "7-day revenue",
  all: "All", save: "Save", add: "Add", none: "Nothing yet", courier: "Courier", noCourier: "Unassigned",
  price: "Price", compare: "Old price", stock: "Stock", status: "Status", size: "Size", color: "Color", sku: "SKU",
  newProduct: "New product", newVariant: "Add variant", slug: "Slug", name: "Title",
  code: "Code (empty = automatic)", kind: { percent: "Percent", fixed: "Amount" }, value: "Value", minOrder: "Min. order", ends: "Ends at", limit: "Limit", used: "Used",
  active: "Active", off: "Off", phone: "Phone (from profile)", notFound: "No user with this phone", search: "Search",
  pStatus: { draft: "Draft", active: "On sale", archived: "Archived" },
};
export const adminT = (l: Locale): T => (l === "ru" ? ru : l === "en" ? en : uz);

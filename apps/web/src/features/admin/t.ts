import type { Locale } from "@enzo/core/i18n";

const uz = {
  img: {
    title: "Rasmlar", req: "Majburiy", opt: "Ixtiyoriy", pick: "Yuklash", replace: "Almashtirish", remove: "O'chirish", busy: "Yuklanmoqda…",
    role: { front: "Oldi", back: "Orqasi", cutout: "Fonsiz", on_model: "Modelda" },
    hint: { front: "Tik (portret), kamida 800px. Katalog va hamma joyda", back: "Oldi bilan bir xil kadr va o'lcham. Latest 360°", cutout: "Fon avtomatik olinadi (Avto yoki istalgan rasm). Aksessuarlar, Showroom", on_model: "Model kiygan holda, tik. Lookbook" },
    sec: { catalog: "Katalog", latest: "Latest 360°", lookbook: "Lookbook", showroom: "Showroom" },
    err: { type: "Faqat rasm fayli", small: "Rasm juda kichik (kamida {n}px)", portrait: "Rasm tik (portret) bo'lishi kerak", match: "Orqa rasm oldi bilan bir xil nisbatda bo'lsin", alpha: "Fon shaffof emas — fonsiz rasm yuklang", front: "Avval oldi rasmini yuklang", save: "Saqlab bo'lmadi", auto: "Fonni olib bo'lmadi" },
    auto: { btn: "Avto", model: "Model yuklanmoqda… {n}%", run: "Fon olinmoqda…", accept: "Qabul qilaman", cancel: "Bekor" },
  },
  title: "Boshqaruv", nav: { home: "Umumiy", orders: "Buyurtmalar", products: "Mahsulotlar", promotions: "Aksiyalar", couriers: "Kuryerlar", returns: "Qaytarishlar", agent: "AI agent" }, refund: "Qaytariladigan summa", photos: "Rasmlar", noteHint: "Mijozga izoh (ixtiyoriy)",
  today: "Bugungi buyurtmalar", revenue: "Bugungi tushum", pending: "Kutilmoqda", lowStock: "Kam qolgan", week: "7 kunlik tushum",
  all: "Barchasi", save: "Saqlash", add: "Qo'shish", none: "Hozircha yo'q", courier: "Kuryer", noCourier: "Biriktirilmagan",
  price: "Narx", compare: "Eski narx", stock: "Qoldiq", status: "Holat", size: "O'lcham", color: "Rang", sku: "SKU",
  newProduct: "Yangi mahsulot", newVariant: "Variant qo'shish", slug: "Slug", name: "Nomi",
  code: "Kod (bo'sh = avtomatik)", kind: { percent: "Foiz", fixed: "Summa" }, value: "Qiymat", minOrder: "Min. buyurtma", ends: "Tugash sanasi", limit: "Limit", used: "Ishlatilgan",
  active: "Faol", off: "O'chiq", phone: "Telefon (profildagi)", notFound: "Bu telefon bilan foydalanuvchi topilmadi", search: "Qidirish",
  cat: "Kategoriya", frontReq: "Sotuvga chiqarish uchun oldi rasmi kerak",
  pStatus: { draft: "Qoralama", active: "Sotuvda", archived: "Arxiv" },
  ai: { convos: "Suhbatlar (30 kun)", replies: "Javoblar", products: "Mahsulot ko'rsatildi", carts: "Savat havolasi", opened: "Savat ochildi", handoffs: "Menejerga", latency: "O'rtacha javob vaqti", cost: "Tokenlar (kirish / chiqish)", errors: "Xatolar", web: "Sayt", telegram: "Telegram", open: "Ochiq", handoff: "Menejer kerak", closed: "Yopilgan", empty: "Suhbat matni yo'q", customer: "Mijoz", messages: "xabar", tools: "Vositalar", funnel: "Voronka" },
};
type T = typeof uz;
export type AdminT = T;
const ru: T = {
  img: {
    title: "Фото", req: "Обязательно", opt: "Необязательно", pick: "Загрузить", replace: "Заменить", remove: "Удалить", busy: "Загрузка…",
    role: { front: "Спереди", back: "Сзади", cutout: "Без фона", on_model: "На модели" },
    hint: { front: "Вертикальное, от 800px. Каталог и везде", back: "Тот же кадр и размер, что спереди. Latest 360°", cutout: "Фон убирается автоматически (Авто или любое фото). Аксессуары, Showroom", on_model: "На модели, вертикальное. Lookbook" },
    sec: { catalog: "Каталог", latest: "Latest 360°", lookbook: "Lookbook", showroom: "Showroom" },
    err: { type: "Только изображения", small: "Слишком маленькое (от {n}px)", portrait: "Нужно вертикальное фото", match: "Фото сзади должно совпадать по пропорциям", alpha: "Фон не прозрачный — загрузите фото без фона", front: "Сначала загрузите фото спереди", save: "Не удалось сохранить", auto: "Не удалось убрать фон" },
    auto: { btn: "Авто", model: "Загрузка модели… {n}%", run: "Удаляем фон…", accept: "Принять", cancel: "Отмена" },
  },
  title: "Управление", nav: { home: "Обзор", orders: "Заказы", products: "Товары", promotions: "Акции", couriers: "Курьеры", returns: "Возвраты", agent: "AI-агент" }, refund: "Сумма возврата", photos: "Фото", noteHint: "Комментарий клиенту (необязательно)",
  today: "Заказы сегодня", revenue: "Выручка сегодня", pending: "Ожидают", lowStock: "Мало на складе", week: "Выручка за 7 дней",
  all: "Все", save: "Сохранить", add: "Добавить", none: "Пока нет", courier: "Курьер", noCourier: "Не назначен",
  price: "Цена", compare: "Старая цена", stock: "Остаток", status: "Статус", size: "Размер", color: "Цвет", sku: "SKU",
  newProduct: "Новый товар", newVariant: "Добавить вариант", slug: "Slug", name: "Название",
  code: "Код (пусто = автоматически)", kind: { percent: "Процент", fixed: "Сумма" }, value: "Значение", minOrder: "Мин. заказ", ends: "Дата окончания", limit: "Лимит", used: "Использовано",
  active: "Активна", off: "Выкл", phone: "Телефон (из профиля)", notFound: "Пользователь с таким телефоном не найден", search: "Поиск",
  cat: "Категория", frontReq: "Чтобы начать продажу, нужно фото спереди",
  pStatus: { draft: "Черновик", active: "В продаже", archived: "Архив" },
  ai: { convos: "Диалоги (30 дней)", replies: "Ответы", products: "Показаны товары", carts: "Ссылка в корзину", opened: "Корзина открыта", handoffs: "Менеджеру", latency: "Среднее время ответа", cost: "Токены (вход / выход)", errors: "Ошибки", web: "Сайт", telegram: "Telegram", open: "Открыт", handoff: "Нужен менеджер", closed: "Закрыт", empty: "Нет текста диалога", customer: "Клиент", messages: "сообщ.", tools: "Инструменты", funnel: "Воронка" },
};
const en: T = {
  img: {
    title: "Images", req: "Required", opt: "Optional", pick: "Upload", replace: "Replace", remove: "Remove", busy: "Uploading…",
    role: { front: "Front", back: "Back", cutout: "Cutout", on_model: "On model" },
    hint: { front: "Portrait, 800px+. Catalog and everywhere", back: "Same framing and size as front. Latest 360°", cutout: "Background removed automatically (Auto or any photo). Accessories, Showroom", on_model: "Worn by a model, portrait. Lookbook" },
    sec: { catalog: "Catalog", latest: "Latest 360°", lookbook: "Lookbook", showroom: "Showroom" },
    err: { type: "Images only", small: "Too small (min {n}px)", portrait: "Must be portrait", match: "Back must match the front's proportions", alpha: "Background isn't transparent — upload a cutout", front: "Upload the front image first", save: "Could not save", auto: "Could not remove background" },
    auto: { btn: "Auto", model: "Loading model… {n}%", run: "Removing background…", accept: "Accept", cancel: "Cancel" },
  },
  title: "Admin", nav: { home: "Overview", orders: "Orders", products: "Products", promotions: "Promotions", couriers: "Couriers", returns: "Returns", agent: "AI agent" }, refund: "Refund amount", photos: "Photos", noteHint: "Note to customer (optional)",
  today: "Orders today", revenue: "Revenue today", pending: "Pending", lowStock: "Low stock", week: "7-day revenue",
  all: "All", save: "Save", add: "Add", none: "Nothing yet", courier: "Courier", noCourier: "Unassigned",
  price: "Price", compare: "Old price", stock: "Stock", status: "Status", size: "Size", color: "Color", sku: "SKU",
  newProduct: "New product", newVariant: "Add variant", slug: "Slug", name: "Title",
  code: "Code (empty = automatic)", kind: { percent: "Percent", fixed: "Amount" }, value: "Value", minOrder: "Min. order", ends: "Ends at", limit: "Limit", used: "Used",
  active: "Active", off: "Off", phone: "Phone (from profile)", notFound: "No user with this phone", search: "Search",
  cat: "Category", frontReq: "A front image is required to go on sale",
  pStatus: { draft: "Draft", active: "On sale", archived: "Archived" },
  ai: { convos: "Conversations (30 days)", replies: "Replies", products: "Products shown", carts: "Cart link", opened: "Cart opened", handoffs: "To manager", latency: "Average reply time", cost: "Tokens (in / out)", errors: "Errors", web: "Website", telegram: "Telegram", open: "Open", handoff: "Needs manager", closed: "Closed", empty: "No transcript", customer: "Customer", messages: "messages", tools: "Tools", funnel: "Funnel" },
};
export const adminT = (l: Locale): T => (l === "ru" ? ru : l === "en" ? en : uz);

// Barcha kanallar (web, bot, mobil) uchun umumiy tarjimalar. Kalitlar uz asosida tiplanadi.
const uz = {
  brand: { tagline: "Kiyimlar do'koni — AI tavsiyalari bilan" },
  nav: { men: "Erkaklar", women: "Ayollar", kids: "Bolalar", accessories: "Aksessuarlar", search: "Qidiruv", wishlist: "Sevimlilar", catalog: "Katalog", cart: "Savat", login: "Kirish", logout: "Chiqish", profile: "Profil", orders: "Buyurtmalar" },
  home: { tagline: ["Siz bilan", "harakatlanuvchi", "uslub."], shopNow: "Xarid qilish", exploreNew: "Yangiliklarni ko'rish", newCollection: ["Yangi", "kolleksiya", "2026"], topbar: { delivery: "500 000 so'mdan yuqori buyurtmaga yetkazish bepul", app: "Ilovani yuklash", track: "Buyurtmani kuzatish", help: "Yordam" } },
  stylist: { title: "AI stilist", placeholder: "Masalan: ofisga qishki kiyim", submit: "Tavsiya", error: "Xato yuz berdi, qayta urinib ko'ring." },
  auth: {
    title: "Kirish",
    phone: "Telefon raqam",
    sendCode: "Kod yuborish",
    code: "SMS kod",
    verify: "Tasdiqlash",
    google: "Google orqali kirish",
    telegram: "Telegram orqali kirish",
    or: "yoki",
    codeSent: "Kod yuborildi",
    error: "Kirishda xato. Qayta urinib ko'ring.",
  },
  catalog: { title: "Katalog", search: "Qidirish...", all: "Hammasi", gender: "Jins", men: "Erkaklar", women: "Ayollar", kids: "Bolalar", age: "Yosh", baby: "Chaqaloq", teen: "O'smir", adult: "Kattalar", sort: "Saralash", newest: "Yangilari", priceAsc: "Arzonroq", priceDesc: "Qimmatroq", empty: "Hech narsa topilmadi", found: "ta mahsulot", apply: "Qo'llash", more: "Yana" },
  product: { size: "O'lcham", addToCart: "Savatga qo'shish", added: "Savatga qo'shildi", outOfStock: "Tugagan", left: "ta qoldi", chooseSize: "O'lchamni tanlang" },
  cart: { title: "Savat", empty: "Savat bo'sh", total: "Jami", checkout: "Rasmiylashtirish", remove: "O'chirish", continue: "Xaridni davom ettirish" },
  checkout: { delivery: "Yetkazish", free: "Bepul", title: "Buyurtmani rasmiylashtirish", region: "Viloyat", city: "Shahar/tuman", address: "Manzil", phone: "Telefon", payment: "To'lov usuli", cash: "Naqd pul", card_terminal: "Karta (kuryerda terminal)", click: "Click", payme: "Payme", uzum: "Uzum", promo: "Promokod", place: "Buyurtma berish", subtotal: "Mahsulotlar", discount: "Chegirma", loginRequired: "Buyurtma berish uchun tizimga kiring", errors: { invalid_promo: "Promokod noto'g'ri", out_of_stock: "Ba'zi mahsulotlar tugagan", address_required: "Manzil va telefonni kiriting", generic: "Xato yuz berdi" } },
  orders: { uzumHint: "Uzum ilovasida ENZO xizmatini tanlab, buyurtma raqamini kiriting:", title: "Buyurtmalarim", empty: "Hali buyurtma yo'q", success: "Buyurtma qabul qilindi!", number: "Buyurtma", status: { pending: "Kutilmoqda", paid: "To'langan", shipped: "Yo'lda", delivered: "Yetkazildi", cancelled: "Bekor qilindi", refunded: "Qaytarildi" } },
  courier: { title: "Kuryer", empty: "Hozircha topshiriq yo'q", notCourier: "Siz kuryer emassiz", error: "Saqlab bo'lmadi", status: { assigned: "Tayyorlanmoqda", picked_up: "Kuryerda", on_the_way: "Yo'lda", delivered: "Yetkazildi", failed: "Yetkazilmadi" }, action: { picked_up: "Oldim", on_the_way: "Yo'lga chiqdim", delivered: "Topshirdim", failed: "Yetkaza olmadim" } },
  currency: "so'm",
};
export type Messages = typeof uz;

const uzCyrl: Messages = {
  brand: { tagline: "Кийимлар дўкони — AI тавсиялари билан" },
  nav: { men: "Эркаклар", women: "Аёллар", kids: "Болалар", accessories: "Аксессуарлар", search: "Қидирув", wishlist: "Севимлилар", catalog: "Каталог", cart: "Сават", login: "Кириш", logout: "Чиқиш", profile: "Профил", orders: "Буюртмалар" },
  home: { tagline: ["Сиз билан", "ҳаракатланувчи", "услуб."], shopNow: "Харид қилиш", exploreNew: "Янгиликларни кўриш", newCollection: ["Янги", "коллекция", "2026"], topbar: { delivery: "500 000 сўмдан юқори буюртмага етказиш бепул", app: "Иловани юклаш", track: "Буюртмани кузатиш", help: "Ёрдам" } },
  stylist: { title: "AI стилист", placeholder: "Масалан: офисга қишки кийим", submit: "Тавсия", error: "Хато юз берди, қайта уриниб кўринг." },
  auth: {
    title: "Кириш", phone: "Телефон рақам", sendCode: "Код юбориш", code: "SMS код", verify: "Тасдиқлаш",
    google: "Google орқали кириш", telegram: "Telegram орқали кириш", or: "ёки", codeSent: "Код юборилди",
    error: "Киришда хато. Қайта уриниб кўринг.",
  },
  catalog: { title: "Каталог", search: "Қидириш...", all: "Ҳаммаси", gender: "Жинс", men: "Эркаклар", women: "Аёллар", kids: "Болалар", age: "Ёш", baby: "Чақалоқ", teen: "Ўсмир", adult: "Катталар", sort: "Саралаш", newest: "Янгилари", priceAsc: "Арзонроқ", priceDesc: "Қимматроқ", empty: "Ҳеч нарса топилмади", found: "та маҳсулот", apply: "Қўллаш", more: "Яна" },
  product: { size: "Ўлчам", addToCart: "Саватга қўшиш", added: "Саватга қўшилди", outOfStock: "Тугаган", left: "та қолди", chooseSize: "Ўлчамни танланг" },
  cart: { title: "Сават", empty: "Сават бўш", total: "Жами", checkout: "Расмийлаштириш", remove: "Ўчириш", continue: "Харидни давом эттириш" },
  checkout: { delivery: "Етказиш", free: "Бепул", title: "Буюртмани расмийлаштириш", region: "Вилоят", city: "Шаҳар/туман", address: "Манзил", phone: "Телефон", payment: "Тўлов усули", cash: "Нақд пул", card_terminal: "Карта (курьерда терминал)", click: "Click", payme: "Payme", uzum: "Uzum", promo: "Промокод", place: "Буюртма бериш", subtotal: "Маҳсулотлар", discount: "Чегирма", loginRequired: "Буюртма бериш учун тизимга киринг", errors: { invalid_promo: "Промокод нотўғри", out_of_stock: "Баъзи маҳсулотлар тугаган", address_required: "Манзил ва телефонни киритинг", generic: "Хато юз берди" } },
  orders: { uzumHint: "Uzum иловасида ENZO хизматини танлаб, буюртма рақамини киритинг:", title: "Буюртмаларим", empty: "Ҳали буюртма йўқ", success: "Буюртма қабул қилинди!", number: "Буюртма", status: { pending: "Кутилмоқда", paid: "Тўланган", shipped: "Йўлда", delivered: "Етказилди", cancelled: "Бекор қилинди", refunded: "Қайтарилди" } },
  courier: { title: "Курьер", empty: "Ҳозирча топшириқ йўқ", notCourier: "Сиз курьер эмассиз", error: "Сақлаб бўлмади", status: { assigned: "Тайёрланмоқда", picked_up: "Курьерда", on_the_way: "Йўлда", delivered: "Етказилди", failed: "Етказилмади" }, action: { picked_up: "Олдим", on_the_way: "Йўлга чиқдим", delivered: "Топширдим", failed: "Етказа олмадим" } },
  currency: "сўм",
};

const ru: Messages = {
  brand: { tagline: "Магазин одежды — с рекомендациями AI" },
  nav: { men: "Мужчинам", women: "Женщинам", kids: "Детям", accessories: "Аксессуары", search: "Поиск", wishlist: "Избранное", catalog: "Каталог", cart: "Корзина", login: "Войти", logout: "Выйти", profile: "Профиль", orders: "Заказы" },
  home: { tagline: ["Стиль,", "который движется", "вместе с вами."], shopNow: "Купить", exploreNew: "Смотреть новинки", newCollection: ["Новая", "коллекция", "2026"], topbar: { delivery: "Бесплатная доставка при заказе от 500 000 сум", app: "Скачать приложение", track: "Отследить заказ", help: "Помощь" } },
  stylist: { title: "AI стилист", placeholder: "Например: зимняя одежда в офис", submit: "Подобрать", error: "Произошла ошибка, попробуйте снова." },
  auth: {
    title: "Вход", phone: "Номер телефона", sendCode: "Отправить код", code: "Код из SMS", verify: "Подтвердить",
    google: "Войти через Google", telegram: "Войти через Telegram", or: "или", codeSent: "Код отправлен",
    error: "Ошибка входа. Попробуйте снова.",
  },
  catalog: { title: "Каталог", search: "Поиск...", all: "Все", gender: "Пол", men: "Мужчинам", women: "Женщинам", kids: "Детям", age: "Возраст", baby: "Малыши", teen: "Подростки", adult: "Взрослые", sort: "Сортировка", newest: "Новинки", priceAsc: "Дешевле", priceDesc: "Дороже", empty: "Ничего не найдено", found: "товаров", apply: "Применить", more: "Ещё" },
  product: { size: "Размер", addToCart: "В корзину", added: "Добавлено в корзину", outOfStock: "Нет в наличии", left: "шт. осталось", chooseSize: "Выберите размер" },
  cart: { title: "Корзина", empty: "Корзина пуста", total: "Итого", checkout: "Оформить заказ", remove: "Удалить", continue: "Продолжить покупки" },
  checkout: { delivery: "Доставка", free: "Бесплатно", title: "Оформление заказа", region: "Область", city: "Город/район", address: "Адрес", phone: "Телефон", payment: "Способ оплаты", cash: "Наличные", card_terminal: "Карта (терминал у курьера)", click: "Click", payme: "Payme", uzum: "Uzum", promo: "Промокод", place: "Оформить", subtotal: "Товары", discount: "Скидка", loginRequired: "Войдите, чтобы оформить заказ", errors: { invalid_promo: "Неверный промокод", out_of_stock: "Некоторых товаров нет в наличии", address_required: "Укажите адрес и телефон", generic: "Произошла ошибка" } },
  orders: { uzumHint: "В приложении Uzum выберите ENZO и введите номер заказа:", title: "Мои заказы", empty: "Заказов пока нет", success: "Заказ принят!", number: "Заказ", status: { pending: "Ожидает", paid: "Оплачен", shipped: "В пути", delivered: "Доставлен", cancelled: "Отменён", refunded: "Возврат" } },
  courier: { title: "Курьер", empty: "Заданий пока нет", notCourier: "Вы не курьер", error: "Не удалось сохранить", status: { assigned: "Собирается", picked_up: "У курьера", on_the_way: "В пути", delivered: "Доставлен", failed: "Не доставлен" }, action: { picked_up: "Забрал", on_the_way: "Выехал", delivered: "Вручил", failed: "Не удалось доставить" } },
  currency: "сум",
};

const en: Messages = {
  brand: { tagline: "Clothing store with AI recommendations" },
  nav: { men: "Men", women: "Women", kids: "Kids", accessories: "Accessories", search: "Search", wishlist: "Wishlist", catalog: "Catalog", cart: "Cart", login: "Sign in", logout: "Sign out", profile: "Profile", orders: "Orders" },
  home: { tagline: ["Fashion", "that moves", "with you."], shopNow: "Shop now", exploreNew: "Explore new in", newCollection: ["New", "collection", "2026"], topbar: { delivery: "Free delivery on orders over 500,000 UZS", app: "Download app", track: "Track order", help: "Help" } },
  stylist: { title: "AI stylist", placeholder: "e.g. winter outfit for the office", submit: "Recommend", error: "Something went wrong, please try again." },
  auth: {
    title: "Sign in", phone: "Phone number", sendCode: "Send code", code: "SMS code", verify: "Verify",
    google: "Continue with Google", telegram: "Continue with Telegram", or: "or", codeSent: "Code sent",
    error: "Sign-in failed. Please try again.",
  },
  catalog: { title: "Catalog", search: "Search...", all: "All", gender: "Gender", men: "Men", women: "Women", kids: "Kids", age: "Age", baby: "Baby", teen: "Teen", adult: "Adult", sort: "Sort", newest: "Newest", priceAsc: "Price: low to high", priceDesc: "Price: high to low", empty: "Nothing found", found: "products", apply: "Apply", more: "Load more" },
  product: { size: "Size", addToCart: "Add to cart", added: "Added to cart", outOfStock: "Out of stock", left: "left", chooseSize: "Choose a size" },
  cart: { title: "Cart", empty: "Your cart is empty", total: "Total", checkout: "Checkout", remove: "Remove", continue: "Continue shopping" },
  checkout: { delivery: "Delivery", free: "Free", title: "Checkout", region: "Region", city: "City/district", address: "Address", phone: "Phone", payment: "Payment method", cash: "Cash", card_terminal: "Card (courier terminal)", click: "Click", payme: "Payme", uzum: "Uzum", promo: "Promo code", place: "Place order", subtotal: "Items", discount: "Discount", loginRequired: "Sign in to place an order", errors: { invalid_promo: "Invalid promo code", out_of_stock: "Some items are out of stock", address_required: "Enter address and phone", generic: "Something went wrong" } },
  orders: { uzumHint: "In the Uzum app choose ENZO and enter the order number:", title: "My orders", empty: "No orders yet", success: "Order placed!", number: "Order", status: { pending: "Pending", paid: "Paid", shipped: "Shipped", delivered: "Delivered", cancelled: "Cancelled", refunded: "Refunded" } },
  courier: { title: "Courier", empty: "No jobs yet", notCourier: "You are not a courier", error: "Could not save", status: { assigned: "Preparing", picked_up: "With courier", on_the_way: "On the way", delivered: "Delivered", failed: "Not delivered" }, action: { picked_up: "Picked up", on_the_way: "On my way", delivered: "Delivered", failed: "Could not deliver" } },
  currency: "UZS",
};

export const messages = { uz, "uz-Cyrl": uzCyrl, ru, en } as const;

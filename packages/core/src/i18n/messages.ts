// Barcha kanallar (web, bot, mobil) uchun umumiy tarjimalar. Kalitlar uz asosida tiplanadi.
const uz = {
  brand: { tagline: "Kiyimlar do'koni — AI tavsiyalari bilan" },
  nav: { catalog: "Katalog", cart: "Savat", login: "Kirish", logout: "Chiqish", profile: "Profil" },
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
  currency: "so'm",
};
export type Messages = typeof uz;

const uzCyrl: Messages = {
  brand: { tagline: "Кийимлар дўкони — AI тавсиялари билан" },
  nav: { catalog: "Каталог", cart: "Сават", login: "Кириш", logout: "Чиқиш", profile: "Профил" },
  stylist: { title: "AI стилист", placeholder: "Масалан: офисга қишки кийим", submit: "Тавсия", error: "Хато юз берди, қайта уриниб кўринг." },
  auth: {
    title: "Кириш", phone: "Телефон рақам", sendCode: "Код юбориш", code: "SMS код", verify: "Тасдиқлаш",
    google: "Google орқали кириш", telegram: "Telegram орқали кириш", or: "ёки", codeSent: "Код юборилди",
    error: "Киришда хато. Қайта уриниб кўринг.",
  },
  currency: "сўм",
};

const ru: Messages = {
  brand: { tagline: "Магазин одежды — с рекомендациями AI" },
  nav: { catalog: "Каталог", cart: "Корзина", login: "Войти", logout: "Выйти", profile: "Профиль" },
  stylist: { title: "AI стилист", placeholder: "Например: зимняя одежда в офис", submit: "Подобрать", error: "Произошла ошибка, попробуйте снова." },
  auth: {
    title: "Вход", phone: "Номер телефона", sendCode: "Отправить код", code: "Код из SMS", verify: "Подтвердить",
    google: "Войти через Google", telegram: "Войти через Telegram", or: "или", codeSent: "Код отправлен",
    error: "Ошибка входа. Попробуйте снова.",
  },
  currency: "сум",
};

const en: Messages = {
  brand: { tagline: "Clothing store with AI recommendations" },
  nav: { catalog: "Catalog", cart: "Cart", login: "Sign in", logout: "Sign out", profile: "Profile" },
  stylist: { title: "AI stylist", placeholder: "e.g. winter outfit for the office", submit: "Recommend", error: "Something went wrong, please try again." },
  auth: {
    title: "Sign in", phone: "Phone number", sendCode: "Send code", code: "SMS code", verify: "Verify",
    google: "Continue with Google", telegram: "Continue with Telegram", or: "or", codeSent: "Code sent",
    error: "Sign-in failed. Please try again.",
  },
  currency: "UZS",
};

export const messages = { uz, "uz-Cyrl": uzCyrl, ru, en } as const;

import type { Locale } from "@enzo/core/i18n";
import { toCyrl } from "./translit";

/** Kompaniya ma'lumotlari — haqiqiy qiymatlar bilan almashtiring (bitta joyda) */
export const COMPANY = {
  phone: "+998 93 242 34 40",
  telegram: "rakhmat_off",
  telegram2: "UM_husseyn",
  instagram: "rahmatovhusein",
  email: "rahmatovhussein@gmail.com",
  hours: "09:00–21:00",
};

export type Slug = "delivery" | "returns" | "contacts" | "about" | "privacy" | "offer";
type Sec = { h: string; p: string[] };
type Page = { eyebrow: string; title: string; lead: string; secs: Sec[] };
type Ui = {
  toc: string; updated: string; date: string; step: string; free: string; fee: string; from: string; other: string; city: string;
  start: string; write: string; copy: string; copied: string; hours: string; phone: string; email: string; address: string; addr: string;
  steps: string; days: string; ask: string;
};
type Pack = { ui: Ui; pages: Record<Slug, Page> };

const uz: Pack = {
  ui: {
    toc: "Mundarija", updated: "Yangilangan", date: "8-dekabr, 2026", step: "Qadam", free: "Bepul", fee: "Yetkazish", from: "dan boshlab bepul",
    other: "Boshqa viloyatlar", city: "Toshkent shahri", start: "Qaytarishni boshlash", write: "Telegram'da yozish", copy: "Nusxa olish", copied: "Nusxalandi",
    hours: "Har kuni", phone: "Telefon", email: "Email", address: "Manzil", addr: "Toshkent shahri, onlayn do'kon",
    steps: "So'rov|Tasdiq|Kuryer olib ketadi|Pul qaytadi", days: "14 kun ichida", ask: "Savolingiz qoldimi?",
  },
  pages: {
    delivery: {
      eyebrow: "Yordam", title: "Yetkazish va to'lov", lead: "Buyurtmangizni ehtiyotlab qadoqlaymiz va eshigingizgacha olib boramiz. Narx va muddatlar — quyida, oshkora.",
      secs: [
        { h: "Muddatlar", p: ["Toshkent shahri bo'ylab — 1–2 ish kuni. Buyurtma soat 14:00 gacha tasdiqlansa, ko'pincha shu kuni yetkazamiz.", "Viloyatlarga — 2–5 ish kuni. Kuryer jo'nashdan oldin qo'ng'iroq qiladi."] },
        { h: "Narx", p: ["Yetkazish narxi hudud va buyurtma summasiga bog'liq. Belgilangan summadan yuqori buyurtmalar bepul yetkaziladi — savatda qancha qolganini ko'rib turasiz."] },
        { h: "Kuzatish", p: ["Har bir buyurtmani \"Buyurtmalarim\" bo'limida jonli kuzatishingiz mumkin: qabul qilindi, tayyorlanmoqda, yo'lda, yetkazildi."] },
        { h: "To'lov usullari", p: ["Kuryerga naqd yoki karta terminali orqali, shuningdek Click, Payme va Uzum Bank ilovalari orqali onlayn to'lash mumkin.", "Onlayn to'lovda karta ma'lumotlari bizga kelmaydi — to'lov tizimining himoyalangan sahifasida kiritiladi."] },
        { h: "Kiyib ko'rish", p: ["Kuryer kutib turadi: kiyimni ko'rib, o'lchamini tekshirishingiz mumkin. Mos kelmasa — shu zahoti rad eting, faqat yetkazish narxi to'lanadi."] },
      ],
    },
    returns: {
      eyebrow: "Yordam", title: "Qaytarish va almashtirish", lead: "Kiyim yoqmadimi yoki o'lchami mos kelmadimi? 14 kun ichida qaytaring — jarayon bir necha bosishda.",
      secs: [
        { h: "Shartlar", p: ["Mahsulot yetkazilgan kundan boshlab 14 kun ichida qaytarilishi mumkin.", "Kiyim kiyilmagan, yuvilmagan, yorliqlari va qadog'i saqlangan bo'lishi kerak."] },
        { h: "Qaytarilmaydigan mahsulotlar", p: ["Ichki kiyim, paypoq, zargarlik buyumlari va maxsus buyurtma asosida tikilgan kiyimlar gigiyena talablariga ko'ra qaytarilmaydi (nuqson bo'lsa bundan mustasno)."] },
        { h: "Qanday qaytariladi", p: ["\"Buyurtmalarim\" bo'limida yetkazilgan buyurtmani tanlang va \"Qaytarish\" tugmasini bosing.", "Mahsulot va sababni belgilang, xohlasangiz rasm biriktiring. 24 soat ichida so'rovni ko'rib chiqamiz, kuryer mahsulotni o'zi olib ketadi."] },
        { h: "Pul qaytishi", p: ["Mahsulot omborga kelib tekshirilgach, pul 3–10 ish kuni ichida to'lagan usulingizga qaytariladi.", "Nuqsonli yoki noto'g'ri mahsulot yuborilgan bo'lsa, qaytarish yetkazilishi bizning hisobimizdan."] },
        { h: "Almashtirish", p: ["Boshqa o'lcham kerakmi? Qaytarish so'rovida \"O'lcham mos kelmadi\" sababini tanlang va izohda kerakli o'lchamni yozing — mavjud bo'lsa almashtirib beramiz."] },
      ],
    },
    contacts: {
      eyebrow: "Aloqa", title: "Biz shu yerdamiz", lead: "Buyurtma, o'lcham yoki qaytarish bo'yicha savollar — yozing yoki qo'ng'iroq qiling. Odatda bir necha daqiqada javob beramiz.",
      secs: [
        { h: "Eng tez yo'l", p: ["Telegram — javob odatda 5 daqiqa ichida. Buyurtma raqamini yozsangiz, yanada tez yordam beramiz."] },
        { h: "Hamkorlik", p: ["Brendlar, stilistlar va matbuot uchun — emailga yozing, mavzuda \"Hamkorlik\" deb ko'rsating."] },
      ],
    },
    about: {
      eyebrow: "ENZO haqida", title: "Kam narsa, ko'p obraz", lead: "ENZO — sokin, puxta bichimli kiyimlar do'koni. Biz tez o'tib ketadigan trendlar emas, yillar davomida kiyiladigan garderobni tanlaymiz.",
      secs: [
        { h: "Nimaga ishonamiz", p: ["Yaxshi kiyim — bu chiroyli mato, aniq bichim va bir-biri bilan oson uyg'unlashadigan ranglar.", "Har bir kolleksiyani kapsula tamoyili bilan yig'amiz: oz buyumdan ko'p obraz."] },
        { h: "Texnologiya — siz uchun", p: ["AI stilist kayfiyatingiz va vaziyatga qarab obraz yig'adi, virtual maneken esa kiyim qomatingizda qanday turishini ko'rsatadi.", "Maqsad — kamroq qaytarish, ko'proq to'g'ri tanlov."] },
        { h: "Mas'uliyat", p: ["Mahsulotlarni ishonchli ishlab chiqaruvchilardan olamiz, ortiqcha qadoqdan voz kechamiz va har bir kiyimning tarkibini oshkora yozamiz."] },
      ],
    },
    privacy: {
      eyebrow: "Huquqiy", title: "Maxfiylik siyosati", lead: "Qanday ma'lumot to'plashimiz, undan nima uchun foydalanishimiz va uni qanday himoya qilishimiz haqida.",
      secs: [
        { h: "Qanday ma'lumotlar", p: ["Ism, telefon, email va yetkazish manzili — buyurtmani bajarish uchun.", "Ko'rilgan va savatga qo'shilgan mahsulotlar — tavsiyalarni yaxshilash uchun. Manekendagi o'lchamlar faqat brauzeringizda saqlanadi."] },
        { h: "Nima uchun", p: ["Buyurtmani rasmiylashtirish, yetkazish va qaytarish; buyurtma holati haqida xabar berish; shaxsiy tavsiyalar.", "Reklama xabarlarini faqat roziligingiz bilan yuboramiz."] },
        { h: "Kimga beriladi", p: ["Faqat buyurtmani bajarish uchun zarur hamkorlarga: kuryer xizmati va to'lov tizimlari. Ma'lumotlaringizni sotmaymiz."] },
        { h: "Himoya", p: ["Ma'lumotlar shifrlangan ulanish orqali uzatiladi va kirish huquqi cheklangan serverlarda saqlanadi. Parollar ochiq holda saqlanmaydi."] },
        { h: "Sizning huquqlaringiz", p: ["Ma'lumotlaringizni ko'rish, tuzatish yoki hisobni o'chirishni so'rashingiz mumkin — Aloqa sahifasidagi email orqali yozing."] },
        { h: "Cookie", p: ["Kirish holatini, savatni va til tanlovini eslab qolish uchun cookie fayllaridan foydalanamiz."] },
      ],
    },
    offer: {
      eyebrow: "Huquqiy", title: "Ommaviy oferta", lead: "Ushbu shartnoma ENZO onlayn do'koni orqali tovar sotib olish shartlarini belgilaydi. Buyurtma berish — shartlarga rozilik demakdir.",
      secs: [
        { h: "1. Umumiy qoidalar", p: ["Sotuvchi — ENZO onlayn do'koni. Xaridor — saytda buyurtma bergan shaxs.", "Oferta saytda e'lon qilingan paytdan kuchga kiradi va o'zgarishlar ham shu sahifada e'lon qilinadi."] },
        { h: "2. Buyurtma", p: ["Buyurtma xaridor ma'lumotlari va to'lov usuli tanlangach rasmiylashtiriladi. Sotuvchi tovar mavjudligini tasdiqlaydi."] },
        { h: "3. Narx va to'lov", p: ["Narxlar so'mda ko'rsatiladi va buyurtma paytidagi narx amal qiladi. To'lov naqd, karta yoki Click, Payme, Uzum orqali amalga oshiriladi."] },
        { h: "4. Yetkazish", p: ["Yetkazish muddati va narxi \"Yetkazish va to'lov\" sahifasida ko'rsatilgan. Tovar xaridorga topshirilgan paytdan uning mulkiga o'tadi."] },
        { h: "5. Qaytarish", p: ["Sifatli tovar 14 kun ichida \"Qaytarish\" sahifasidagi shartlar asosida qaytariladi. Nuqsonli tovar qonunchilikka muvofiq almashtiriladi yoki puli qaytariladi."] },
        { h: "6. Javobgarlik", p: ["Tomonlar O'zbekiston Respublikasi qonunchiligiga muvofiq javob beradi. Nizolar avvalo muzokara yo'li bilan hal qilinadi."] },
      ],
    },
  },
};

const ru: Pack = {
  ui: {
    toc: "Содержание", updated: "Обновлено", date: "8 декабря 2026", step: "Шаг", free: "Бесплатно", fee: "Доставка", from: "— бесплатно от",
    other: "Другие регионы", city: "Ташкент", start: "Оформить возврат", write: "Написать в Telegram", copy: "Скопировать", copied: "Скопировано",
    hours: "Ежедневно", phone: "Телефон", email: "Email", address: "Адрес", addr: "Ташкент, онлайн-магазин",
    steps: "Заявка|Подтверждение|Курьер заберёт|Деньги вернутся", days: "В течение 14 дней", ask: "Остались вопросы?",
  },
  pages: {
    delivery: {
      eyebrow: "Помощь", title: "Доставка и оплата", lead: "Бережно упакуем заказ и привезём к вашей двери. Цены и сроки — ниже, без мелкого шрифта.",
      secs: [
        { h: "Сроки", p: ["По Ташкенту — 1–2 рабочих дня. Если заказ подтверждён до 14:00, чаще всего доставим в тот же день.", "В регионы — 2–5 рабочих дней. Курьер позвонит перед выездом."] },
        { h: "Стоимость", p: ["Стоимость зависит от региона и суммы заказа. Выше порога — доставка бесплатна, в корзине видно, сколько осталось."] },
        { h: "Отслеживание", p: ["Каждый заказ можно отслеживать в разделе «Мои заказы»: принят, собирается, в пути, доставлен."] },
        { h: "Способы оплаты", p: ["Наличными или картой курьеру, а также онлайн через Click, Payme и Uzum Bank.", "При онлайн-оплате данные карты не попадают к нам — их вводят на защищённой странице платёжной системы."] },
        { h: "Примерка", p: ["Курьер подождёт: можно посмотреть вещь и проверить размер. Не подошло — откажитесь сразу, оплачивается только доставка."] },
      ],
    },
    returns: {
      eyebrow: "Помощь", title: "Возврат и обмен", lead: "Не подошёл размер или вещь не понравилась? Верните в течение 14 дней — в несколько кликов.",
      secs: [
        { h: "Условия", p: ["Товар можно вернуть в течение 14 дней с момента доставки.", "Вещь не должна быть ношеной или стираной, ярлыки и упаковка сохранены."] },
        { h: "Что не возвращается", p: ["Нижнее бельё, носки, украшения и вещи, сшитые на заказ, не подлежат возврату по гигиеническим требованиям (кроме брака)."] },
        { h: "Как вернуть", p: ["В разделе «Мои заказы» выберите доставленный заказ и нажмите «Возврат».", "Отметьте товары и причину, при желании приложите фото. Рассмотрим заявку за 24 часа, курьер сам заберёт вещь."] },
        { h: "Возврат денег", p: ["После проверки товара на складе деньги вернутся тем же способом оплаты за 3–10 рабочих дней.", "Если товар с браком или прислан не тот — доставку возврата оплачиваем мы."] },
        { h: "Обмен", p: ["Нужен другой размер? Выберите причину «Не подошёл размер» и укажите нужный в комментарии — обменяем, если есть в наличии."] },
      ],
    },
    contacts: {
      eyebrow: "Контакты", title: "Мы на связи", lead: "Вопросы о заказе, размере или возврате — пишите или звоните. Обычно отвечаем за несколько минут.",
      secs: [
        { h: "Самый быстрый способ", p: ["Telegram — ответ обычно в течение 5 минут. Укажите номер заказа, и мы поможем ещё быстрее."] },
        { h: "Сотрудничество", p: ["Брендам, стилистам и прессе — пишите на email с темой «Сотрудничество»."] },
      ],
    },
    about: {
      eyebrow: "О ENZO", title: "Меньше вещей, больше образов", lead: "ENZO — магазин спокойной одежды с точным кроем. Мы выбираем не мимолётные тренды, а гардероб на годы.",
      secs: [
        { h: "Во что мы верим", p: ["Хорошая одежда — это приятная ткань, точный крой и цвета, которые легко сочетаются.", "Каждую коллекцию собираем по принципу капсулы: из немногих вещей — много образов."] },
        { h: "Технологии — для вас", p: ["AI-стилист собирает образ под настроение и повод, а виртуальный манекен показывает, как вещь сядет по фигуре.", "Цель — меньше возвратов и больше верных покупок."] },
        { h: "Ответственность", p: ["Работаем с надёжными производителями, отказываемся от лишней упаковки и честно пишем состав каждой вещи."] },
      ],
    },
    privacy: {
      eyebrow: "Правовая информация", title: "Политика конфиденциальности", lead: "Какие данные мы собираем, зачем и как их защищаем.",
      secs: [
        { h: "Какие данные", p: ["Имя, телефон, email и адрес доставки — для выполнения заказа.", "Просмотренные и добавленные в корзину товары — для улучшения рекомендаций. Мерки манекена хранятся только в вашем браузере."] },
        { h: "Зачем", p: ["Оформление, доставка и возврат заказов; уведомления о статусе; персональные рекомендации.", "Рекламные сообщения — только с вашего согласия."] },
        { h: "Кому передаются", p: ["Только партнёрам, необходимым для выполнения заказа: курьерской службе и платёжным системам. Мы не продаём ваши данные."] },
        { h: "Защита", p: ["Данные передаются по зашифрованному соединению и хранятся на серверах с ограниченным доступом. Пароли не хранятся в открытом виде."] },
        { h: "Ваши права", p: ["Вы можете запросить просмотр, исправление данных или удаление аккаунта — напишите на email со страницы «Контакты»."] },
        { h: "Cookie", p: ["Используем cookie, чтобы помнить вход, корзину и выбранный язык."] },
      ],
    },
    offer: {
      eyebrow: "Правовая информация", title: "Публичная оферта", lead: "Договор определяет условия покупки в интернет-магазине ENZO. Оформляя заказ, вы принимаете эти условия.",
      secs: [
        { h: "1. Общие положения", p: ["Продавец — интернет-магазин ENZO. Покупатель — лицо, оформившее заказ на сайте.", "Оферта вступает в силу с момента публикации; изменения публикуются на этой странице."] },
        { h: "2. Заказ", p: ["Заказ оформляется после указания данных покупателя и способа оплаты. Продавец подтверждает наличие товара."] },
        { h: "3. Цена и оплата", p: ["Цены указаны в сумах; действует цена на момент заказа. Оплата наличными, картой или через Click, Payme, Uzum."] },
        { h: "4. Доставка", p: ["Сроки и стоимость указаны на странице «Доставка и оплата». Право собственности переходит при передаче товара покупателю."] },
        { h: "5. Возврат", p: ["Товар надлежащего качества возвращается в течение 14 дней на условиях страницы «Возврат». Товар с браком заменяется или возмещается по закону."] },
        { h: "6. Ответственность", p: ["Стороны несут ответственность по законодательству Республики Узбекистан. Споры решаются прежде всего путём переговоров."] },
      ],
    },
  },
};

const en: Pack = {
  ui: {
    toc: "Contents", updated: "Updated", date: "December 8, 2026", step: "Step", free: "Free", fee: "Delivery", from: "— free from",
    other: "Other regions", city: "Tashkent city", start: "Start a return", write: "Message on Telegram", copy: "Copy", copied: "Copied",
    hours: "Every day", phone: "Phone", email: "Email", address: "Address", addr: "Tashkent, online store",
    steps: "Request|Approval|Courier pickup|Refund", days: "Within 14 days", ask: "Still have a question?",
  },
  pages: {
    delivery: {
      eyebrow: "Help", title: "Delivery & payment", lead: "We pack every order with care and bring it to your door. Prices and timing below — no fine print.",
      secs: [
        { h: "Timing", p: ["Within Tashkent — 1–2 business days. Orders confirmed before 2 pm often arrive the same day.", "Regions — 2–5 business days. The courier calls before heading out."] },
        { h: "Cost", p: ["The fee depends on region and order total. Above the threshold delivery is free — your bag shows how much is left."] },
        { h: "Tracking", p: ["Follow every order live in “My orders”: received, preparing, on the way, delivered."] },
        { h: "Payment methods", p: ["Cash or card to the courier, or online via Click, Payme and Uzum Bank.", "Online, your card details never reach us — they're entered on the payment provider's secure page."] },
        { h: "Try before you keep", p: ["The courier will wait while you check the fit. If it's not right, decline on the spot — you pay delivery only."] },
      ],
    },
    returns: {
      eyebrow: "Help", title: "Returns & exchanges", lead: "Wrong size or not quite you? Return within 14 days — in a few taps.",
      secs: [
        { h: "Conditions", p: ["Items can be returned within 14 days of delivery.", "They must be unworn, unwashed, with tags and packaging intact."] },
        { h: "Non-returnable items", p: ["Underwear, socks, jewellery and made-to-order pieces can't be returned for hygiene reasons (unless faulty)."] },
        { h: "How to return", p: ["In “My orders”, open a delivered order and tap “Return”.", "Pick the items and a reason, add photos if you like. We review within 24 hours and a courier collects the parcel."] },
        { h: "Refunds", p: ["Once the item is checked at our warehouse, the refund goes back to your original payment method within 3–10 business days.", "If an item is faulty or wrong, return delivery is on us."] },
        { h: "Exchanges", p: ["Need another size? Choose “Size didn't fit” and write the size you need in the comment — we'll swap it if in stock."] },
      ],
    },
    contacts: {
      eyebrow: "Contacts", title: "We're here", lead: "Questions about an order, sizing or a return — message or call. We usually reply within minutes.",
      secs: [
        { h: "Fastest way", p: ["Telegram — replies usually within 5 minutes. Include your order number and we'll help even faster."] },
        { h: "Partnerships", p: ["Brands, stylists and press — email us with “Partnership” in the subject."] },
      ],
    },
    about: {
      eyebrow: "About ENZO", title: "Fewer things, more looks", lead: "ENZO is a store of calm, precisely cut clothing. We choose a wardrobe for years, not passing trends.",
      secs: [
        { h: "What we believe", p: ["Good clothing means beautiful fabric, a precise cut and colours that combine effortlessly.", "Every collection is built as a capsule: few pieces, many looks."] },
        { h: "Technology, for you", p: ["Our AI stylist builds a look for your mood and occasion, and the virtual mannequin shows how a piece will sit on your figure.", "The goal: fewer returns, more right choices."] },
        { h: "Responsibility", p: ["We work with trusted makers, skip excess packaging and list the composition of every piece openly."] },
      ],
    },
    privacy: {
      eyebrow: "Legal", title: "Privacy policy", lead: "What data we collect, why, and how we protect it.",
      secs: [
        { h: "What we collect", p: ["Name, phone, email and delivery address — to fulfil your order.", "Viewed and bagged products — to improve recommendations. Mannequin measurements stay in your browser only."] },
        { h: "Why", p: ["Processing, delivering and returning orders; status updates; personal recommendations.", "Marketing messages only with your consent."] },
        { h: "Who we share with", p: ["Only partners needed to fulfil your order: the courier service and payment providers. We never sell your data."] },
        { h: "Protection", p: ["Data travels over encrypted connections and is stored on access-restricted servers. Passwords are never stored in plain text."] },
        { h: "Your rights", p: ["You can ask to view or correct your data, or delete your account — email us from the Contacts page."] },
        { h: "Cookies", p: ["We use cookies to remember your sign-in, bag and language."] },
      ],
    },
    offer: {
      eyebrow: "Legal", title: "Terms of sale", lead: "These terms govern purchases from the ENZO online store. Placing an order means you accept them.",
      secs: [
        { h: "1. General", p: ["Seller — the ENZO online store. Buyer — the person placing an order on the site.", "The terms take effect on publication; changes are published on this page."] },
        { h: "2. Orders", p: ["An order is placed once buyer details and a payment method are given. The seller confirms availability."] },
        { h: "3. Price & payment", p: ["Prices are in UZS; the price at the time of order applies. Pay by cash, card or via Click, Payme, Uzum."] },
        { h: "4. Delivery", p: ["Timing and cost are listed on “Delivery & payment”. Ownership passes to the buyer on handover."] },
        { h: "5. Returns", p: ["Items of proper quality may be returned within 14 days under the Returns page terms. Faulty items are replaced or refunded by law."] },
        { h: "6. Liability", p: ["The parties are liable under the laws of the Republic of Uzbekistan. Disputes are settled first by negotiation."] },
      ],
    },
  },
};

function cyrl(p: Pack): Pack {
  const t = (x: unknown): unknown => (typeof x === "string" ? toCyrl(x) : Array.isArray(x) ? x.map(t) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, t(v)])) : x);
  return t(p) as Pack;
}
const cache: Partial<Record<Locale, Pack>> = {};
export function infoPack(locale: Locale): Pack {
  if (locale === "uz-Cyrl") return (cache[locale] ??= cyrl(uz));
  return locale === "ru" ? ru : locale === "en" ? en : uz;
}

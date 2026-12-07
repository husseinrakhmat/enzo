module.exports=[(()=>{"use strict";return["[project]/apps/web/src/lib/supabase/env.ts [middleware] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "hasSupabase",
    ()=>hasSupabase,
    "supabaseKey",
    ()=>supabaseKey,
    "supabaseUrl",
    ()=>supabaseUrl
]);
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const hasSupabase = Boolean(supabaseUrl && supabaseKey);
}),"[project]/apps/web/src/lib/supabase/proxy.ts [middleware] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "refreshSession",
    ()=>refreshSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/createServerClient.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/supabase/env.ts [middleware] (ecmascript)");
;
;
;
async function refreshSession(request) {
    let response = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next({
        request
    });
    if (!__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["hasSupabase"]) return response;
    const supabase = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createServerClient$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["createServerClient"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["supabaseUrl"], __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["supabaseKey"], {
        cookies: {
            getAll: ()=>request.cookies.getAll(),
            setAll: (list)=>{
                list.forEach(({ name, value })=>request.cookies.set(name, value));
                response = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].next({
                    request
                });
                list.forEach(({ name, value, options })=>response.cookies.set(name, value, options));
            }
        }
    });
    await supabase.auth.getClaims();
    return response;
}
}),"[project]/apps/web/src/proxy.ts [middleware] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "config",
    ()=>config,
    "proxy",
    ()=>proxy
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/core/src/i18n/index.ts [middleware] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$proxy$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/supabase/proxy.ts [middleware] (ecmascript)");
;
;
;
async function proxy(request) {
    const { pathname } = request.nextUrl;
    const first = pathname.split("/")[1] ?? "";
    const skipLocale = pathname.startsWith("/api") || pathname.startsWith("/auth");
    if (!skipLocale && !(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["isLocale"])(first)) {
        const locale = request.cookies.get("locale")?.value ?? (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["matchLocale"])(request.headers.get("accept-language"));
        request.nextUrl.pathname = `/${(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["isLocale"])(locale) ? locale : "uz"}${pathname === "/" ? "" : pathname}`;
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$middleware$5d$__$28$ecmascript$29$__["NextResponse"].redirect(request.nextUrl);
    }
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$proxy$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["refreshSession"])(request); // Supabase sessiyasini yangilab turadi
}
const config = {
    matcher: [
        "/((?!_next|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|webp|ico)$).*)"
    ]
};
}),"[project]/packages/core/src/i18n/index.ts [middleware] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "defaultLocale",
    ()=>defaultLocale,
    "formatMoney",
    ()=>formatMoney,
    "getMessages",
    ()=>getMessages,
    "isLocale",
    ()=>isLocale,
    "localeNames",
    ()=>localeNames,
    "locales",
    ()=>locales,
    "matchLocale",
    ()=>matchLocale
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/core/src/i18n/messages.ts [middleware] (ecmascript)");
;
const locales = [
    "uz",
    "uz-Cyrl",
    "ru",
    "en"
];
const defaultLocale = "uz";
const localeNames = {
    uz: "O'zbekcha",
    "uz-Cyrl": "Ўзбекча",
    ru: "Русский",
    en: "English"
};
const isLocale = (v)=>locales.includes(v);
const getMessages = (locale)=>__TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["messages"][locale];
function matchLocale(header) {
    for (const part of (header ?? "").split(",")){
        const tag = part.split(";")[0].trim().toLowerCase();
        if (tag.startsWith("uz-cyrl")) return "uz-Cyrl";
        const base = tag.split("-")[0];
        if (isLocale(base)) return base;
    }
    return defaultLocale;
}
const intlTag = {
    uz: "uz-Latn-UZ",
    "uz-Cyrl": "uz-Cyrl-UZ",
    ru: "ru-RU",
    en: "en-US"
};
const formatMoney = (amount, locale)=>`${new Intl.NumberFormat(intlTag[locale]).format(amount)} ${__TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$middleware$5d$__$28$ecmascript$29$__["messages"][locale].currency}`;
}),"[project]/packages/core/src/i18n/messages.ts [middleware] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "messages",
    ()=>messages
]);
// Barcha kanallar (web, bot, mobil) uchun umumiy tarjimalar. Kalitlar uz asosida tiplanadi.
const uz = {
    brand: {
        tagline: "Kiyimlar do'koni — AI tavsiyalari bilan"
    },
    nav: {
        language: "Til",
        track: "Buyurtmani kuzatish",
        help: "Yordam",
        men: "Erkaklar",
        women: "Ayollar",
        kids: "Bolalar",
        accessories: "Aksessuarlar",
        search: "Qidiruv",
        wishlist: "Sevimlilar",
        catalog: "Katalog",
        cart: "Savat",
        login: "Kirish",
        logout: "Chiqish",
        profile: "Profil",
        orders: "Buyurtmalar"
    },
    home: {
        slogan: "O'zingizni kashf eting",
        categories: {
            eyebrow: "Kategoriyalar",
            title: "Kimga xarid qilamiz?",
            accent: "kolleksiya",
            cta: "Ko'rish"
        },
        newIn: {
            eyebrow: "Yangi kelganlar",
            title: "Mavsum yangiliklari",
            all: "Hammasini ko'rish"
        },
        sale: {
            eyebrow: "Aksiya",
            title: "Chegirmadagi tanlov",
            all: "Barcha aksiyalar"
        },
        ai: {
            eyebrow: "AI stilist",
            accent: "ilhom",
            title: "Nima kiyishni bilmayapsizmi?",
            text: "Vaziyatni yozing — stilistimiz katalogdan sizga mos kiyimlarni tanlab beradi."
        },
        benefits: [
            {
                title: "Tez yetkazish",
                text: "O'z kuryerlarimiz orqali, butun O'zbekiston bo'ylab"
            },
            {
                title: "14 kun ichida qaytarish",
                text: "Mos kelmasa — muammosiz almashtiramiz"
            },
            {
                title: "Xavfsiz to'lov",
                text: "Click, Payme, Uzum, karta yoki naqd"
            },
            {
                title: "O'z brendimiz",
                text: "Har bir tikuv sifat nazoratidan o'tadi"
            }
        ],
        telegram: {
            accent: "Birga bo'ling",
            title: "Yangi kolleksiya va chegirmalardan birinchi bo'lib xabardor bo'ling",
            cta: "Telegram kanalga qo'shilish"
        },
        tagline: [
            "Siz bilan",
            "harakatlanuvchi",
            "uslub."
        ],
        shopNow: "Xarid qilish",
        exploreNew: "Yangiliklarni ko'rish",
        newCollection: [
            "Yangi",
            "kolleksiya",
            "2026"
        ]
    },
    stylist: {
        title: "AI stilist",
        placeholder: "Masalan: ofisga qishki kiyim",
        submit: "Tavsiya",
        error: "Xato yuz berdi, qayta urinib ko'ring."
    },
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
        error: "Kirishda xato. Qayta urinib ko'ring."
    },
    catalog: {
        title: "Katalog",
        search: "Qidirish...",
        all: "Hammasi",
        gender: "Jins",
        men: "Erkaklar",
        women: "Ayollar",
        kids: "Bolalar",
        age: "Yosh",
        baby: "Chaqaloq",
        teen: "O'smir",
        adult: "Kattalar",
        sort: "Saralash",
        newest: "Yangilari",
        priceAsc: "Arzonroq",
        priceDesc: "Qimmatroq",
        empty: "Hech narsa topilmadi",
        found: "ta mahsulot",
        apply: "Qo'llash",
        more: "Yana"
    },
    product: {
        sale: "Chegirma",
        size: "O'lcham",
        addToCart: "Savatga qo'shish",
        added: "Savatga qo'shildi",
        outOfStock: "Tugagan",
        left: "ta qoldi",
        chooseSize: "O'lchamni tanlang"
    },
    cart: {
        title: "Savat",
        empty: "Savat bo'sh",
        total: "Jami",
        checkout: "Rasmiylashtirish",
        remove: "O'chirish",
        continue: "Xaridni davom ettirish"
    },
    checkout: {
        delivery: "Yetkazish",
        free: "Bepul",
        title: "Buyurtmani rasmiylashtirish",
        region: "Viloyat",
        city: "Shahar/tuman",
        address: "Manzil",
        phone: "Telefon",
        payment: "To'lov usuli",
        cash: "Naqd pul",
        card_terminal: "Karta (kuryerda terminal)",
        click: "Click",
        payme: "Payme",
        uzum: "Uzum",
        promo: "Promokod",
        place: "Buyurtma berish",
        subtotal: "Mahsulotlar",
        discount: "Chegirma",
        loginRequired: "Buyurtma berish uchun tizimga kiring",
        errors: {
            invalid_promo: "Promokod noto'g'ri",
            out_of_stock: "Ba'zi mahsulotlar tugagan",
            address_required: "Manzil va telefonni kiriting",
            generic: "Xato yuz berdi"
        }
    },
    orders: {
        uzumHint: "Uzum ilovasida ENZO xizmatini tanlab, buyurtma raqamini kiriting:",
        title: "Buyurtmalarim",
        empty: "Hali buyurtma yo'q",
        success: "Buyurtma qabul qilindi!",
        number: "Buyurtma",
        status: {
            pending: "Kutilmoqda",
            paid: "To'langan",
            shipped: "Yo'lda",
            delivered: "Yetkazildi",
            cancelled: "Bekor qilindi",
            refunded: "Qaytarildi"
        }
    },
    courier: {
        title: "Kuryer",
        empty: "Hozircha topshiriq yo'q",
        notCourier: "Siz kuryer emassiz",
        error: "Saqlab bo'lmadi",
        status: {
            assigned: "Tayyorlanmoqda",
            picked_up: "Kuryerda",
            on_the_way: "Yo'lda",
            delivered: "Yetkazildi",
            failed: "Yetkazilmadi"
        },
        action: {
            picked_up: "Oldim",
            on_the_way: "Yo'lga chiqdim",
            delivered: "Topshirdim",
            failed: "Yetkaza olmadim"
        }
    },
    footer: {
        shop: "Do'kon",
        help: "Yordam",
        about: "Biz haqimizda",
        delivery: "Yetkazish va to'lov",
        returns: "Qaytarish",
        contacts: "Aloqa",
        privacy: "Maxfiylik siyosati",
        offer: "Ommaviy oferta",
        rights: "Barcha huquqlar himoyalangan",
        payments: "To'lov usullari",
        cash: "Naqd"
    },
    regions: {
        tashkent_city: "Toshkent shahri",
        tashkent: "Toshkent viloyati",
        andijan: "Andijon",
        bukhara: "Buxoro",
        fergana: "Farg'ona",
        jizzakh: "Jizzax",
        kashkadarya: "Qashqadaryo",
        khorezm: "Xorazm",
        namangan: "Namangan",
        navoi: "Navoiy",
        samarkand: "Samarqand",
        surkhandarya: "Surxondaryo",
        syrdarya: "Sirdaryo",
        karakalpakstan: "Qoraqalpog'iston"
    },
    currency: "so'm"
};
const uzCyrl = {
    brand: {
        tagline: "Кийимлар дўкони — AI тавсиялари билан"
    },
    nav: {
        language: "Тил",
        track: "Буюртмани кузатиш",
        help: "Ёрдам",
        men: "Эркаклар",
        women: "Аёллар",
        kids: "Болалар",
        accessories: "Аксессуарлар",
        search: "Қидирув",
        wishlist: "Севимлилар",
        catalog: "Каталог",
        cart: "Сават",
        login: "Кириш",
        logout: "Чиқиш",
        profile: "Профил",
        orders: "Буюртмалар"
    },
    home: {
        slogan: "Ўзингизни кашф этинг",
        categories: {
            eyebrow: "Категориялар",
            title: "Кимга харид қиламиз?",
            accent: "коллекция",
            cta: "Кўриш"
        },
        newIn: {
            eyebrow: "Янги келганлар",
            title: "Мавсум янгиликлари",
            all: "Ҳаммасини кўриш"
        },
        sale: {
            eyebrow: "Акция",
            title: "Чегирмадаги танлов",
            all: "Барча акциялар"
        },
        ai: {
            eyebrow: "AI стилист",
            accent: "илҳом",
            title: "Нима кийишни билмаяпсизми?",
            text: "Вазиятни ёзинг — стилистимиз каталогдан сизга мос кийимларни танлаб беради."
        },
        benefits: [
            {
                title: "Тез етказиш",
                text: "Ўз курьерларимиз орқали, бутун Ўзбекистон бўйлаб"
            },
            {
                title: "14 кун ичида қайтариш",
                text: "Мос келмаса — муаммосиз алмаштирамиз"
            },
            {
                title: "Хавфсиз тўлов",
                text: "Click, Payme, Uzum, карта ёки нақд"
            },
            {
                title: "Ўз брендимиз",
                text: "Ҳар бир тикув сифат назоратидан ўтади"
            }
        ],
        telegram: {
            accent: "Бирга бўлинг",
            title: "Янги коллекция ва чегирмалардан биринчи бўлиб хабардор бўлинг",
            cta: "Telegram каналга қўшилиш"
        },
        tagline: [
            "Сиз билан",
            "ҳаракатланувчи",
            "услуб."
        ],
        shopNow: "Харид қилиш",
        exploreNew: "Янгиликларни кўриш",
        newCollection: [
            "Янги",
            "коллекция",
            "2026"
        ]
    },
    stylist: {
        title: "AI стилист",
        placeholder: "Масалан: офисга қишки кийим",
        submit: "Тавсия",
        error: "Хато юз берди, қайта уриниб кўринг."
    },
    auth: {
        title: "Кириш",
        phone: "Телефон рақам",
        sendCode: "Код юбориш",
        code: "SMS код",
        verify: "Тасдиқлаш",
        google: "Google орқали кириш",
        telegram: "Telegram орқали кириш",
        or: "ёки",
        codeSent: "Код юборилди",
        error: "Киришда хато. Қайта уриниб кўринг."
    },
    catalog: {
        title: "Каталог",
        search: "Қидириш...",
        all: "Ҳаммаси",
        gender: "Жинс",
        men: "Эркаклар",
        women: "Аёллар",
        kids: "Болалар",
        age: "Ёш",
        baby: "Чақалоқ",
        teen: "Ўсмир",
        adult: "Катталар",
        sort: "Саралаш",
        newest: "Янгилари",
        priceAsc: "Арзонроқ",
        priceDesc: "Қимматроқ",
        empty: "Ҳеч нарса топилмади",
        found: "та маҳсулот",
        apply: "Қўллаш",
        more: "Яна"
    },
    product: {
        sale: "Чегирма",
        size: "Ўлчам",
        addToCart: "Саватга қўшиш",
        added: "Саватга қўшилди",
        outOfStock: "Тугаган",
        left: "та қолди",
        chooseSize: "Ўлчамни танланг"
    },
    cart: {
        title: "Сават",
        empty: "Сават бўш",
        total: "Жами",
        checkout: "Расмийлаштириш",
        remove: "Ўчириш",
        continue: "Харидни давом эттириш"
    },
    checkout: {
        delivery: "Етказиш",
        free: "Бепул",
        title: "Буюртмани расмийлаштириш",
        region: "Вилоят",
        city: "Шаҳар/туман",
        address: "Манзил",
        phone: "Телефон",
        payment: "Тўлов усули",
        cash: "Нақд пул",
        card_terminal: "Карта (курьерда терминал)",
        click: "Click",
        payme: "Payme",
        uzum: "Uzum",
        promo: "Промокод",
        place: "Буюртма бериш",
        subtotal: "Маҳсулотлар",
        discount: "Чегирма",
        loginRequired: "Буюртма бериш учун тизимга киринг",
        errors: {
            invalid_promo: "Промокод нотўғри",
            out_of_stock: "Баъзи маҳсулотлар тугаган",
            address_required: "Манзил ва телефонни киритинг",
            generic: "Хато юз берди"
        }
    },
    orders: {
        uzumHint: "Uzum иловасида ENZO хизматини танлаб, буюртма рақамини киритинг:",
        title: "Буюртмаларим",
        empty: "Ҳали буюртма йўқ",
        success: "Буюртма қабул қилинди!",
        number: "Буюртма",
        status: {
            pending: "Кутилмоқда",
            paid: "Тўланган",
            shipped: "Йўлда",
            delivered: "Етказилди",
            cancelled: "Бекор қилинди",
            refunded: "Қайтарилди"
        }
    },
    courier: {
        title: "Курьер",
        empty: "Ҳозирча топшириқ йўқ",
        notCourier: "Сиз курьер эмассиз",
        error: "Сақлаб бўлмади",
        status: {
            assigned: "Тайёрланмоқда",
            picked_up: "Курьерда",
            on_the_way: "Йўлда",
            delivered: "Етказилди",
            failed: "Етказилмади"
        },
        action: {
            picked_up: "Олдим",
            on_the_way: "Йўлга чиқдим",
            delivered: "Топширдим",
            failed: "Етказа олмадим"
        }
    },
    footer: {
        shop: "Дўкон",
        help: "Ёрдам",
        about: "Биз ҳақимизда",
        delivery: "Етказиш ва тўлов",
        returns: "Қайтариш",
        contacts: "Алоқа",
        privacy: "Махфийлик сиёсати",
        offer: "Оммавий оферта",
        rights: "Барча ҳуқуқлар ҳимояланган",
        payments: "Тўлов усуллари",
        cash: "Нақд"
    },
    regions: {
        tashkent_city: "Тошкент шаҳри",
        tashkent: "Тошкент вилояти",
        andijan: "Андижон",
        bukhara: "Бухоро",
        fergana: "Фарғона",
        jizzakh: "Жиззах",
        kashkadarya: "Қашқадарё",
        khorezm: "Хоразм",
        namangan: "Наманган",
        navoi: "Навоий",
        samarkand: "Самарқанд",
        surkhandarya: "Сурхондарё",
        syrdarya: "Сирдарё",
        karakalpakstan: "Қорақалпоғистон"
    },
    currency: "сўм"
};
const ru = {
    brand: {
        tagline: "Магазин одежды — с рекомендациями AI"
    },
    nav: {
        language: "Язык",
        track: "Отследить заказ",
        help: "Помощь",
        men: "Мужчинам",
        women: "Женщинам",
        kids: "Детям",
        accessories: "Аксессуары",
        search: "Поиск",
        wishlist: "Избранное",
        catalog: "Каталог",
        cart: "Корзина",
        login: "Войти",
        logout: "Выйти",
        profile: "Профиль",
        orders: "Заказы"
    },
    home: {
        slogan: "Откройте себя",
        categories: {
            eyebrow: "Категории",
            title: "Для кого выбираем?",
            accent: "коллекция",
            cta: "Смотреть"
        },
        newIn: {
            eyebrow: "Новинки",
            title: "Новое в этом сезоне",
            all: "Смотреть все"
        },
        sale: {
            eyebrow: "Акция",
            title: "Подборка со скидкой",
            all: "Все акции"
        },
        ai: {
            eyebrow: "AI стилист",
            accent: "вдохновение",
            title: "Не знаете, что надеть?",
            text: "Опишите ситуацию — наш стилист подберёт подходящие вещи из каталога."
        },
        benefits: [
            {
                title: "Быстрая доставка",
                text: "Собственные курьеры по всему Узбекистану"
            },
            {
                title: "Возврат за 14 дней",
                text: "Не подошло — обменяем без проблем"
            },
            {
                title: "Безопасная оплата",
                text: "Click, Payme, Uzum, карта или наличные"
            },
            {
                title: "Собственный бренд",
                text: "Каждый шов проходит контроль качества"
            }
        ],
        telegram: {
            accent: "Будьте с нами",
            title: "Узнавайте о новых коллекциях и скидках первыми",
            cta: "Подписаться в Telegram"
        },
        tagline: [
            "Стиль,",
            "который движется",
            "вместе с вами."
        ],
        shopNow: "Купить",
        exploreNew: "Смотреть новинки",
        newCollection: [
            "Новая",
            "коллекция",
            "2026"
        ]
    },
    stylist: {
        title: "AI стилист",
        placeholder: "Например: зимняя одежда в офис",
        submit: "Подобрать",
        error: "Произошла ошибка, попробуйте снова."
    },
    auth: {
        title: "Вход",
        phone: "Номер телефона",
        sendCode: "Отправить код",
        code: "Код из SMS",
        verify: "Подтвердить",
        google: "Войти через Google",
        telegram: "Войти через Telegram",
        or: "или",
        codeSent: "Код отправлен",
        error: "Ошибка входа. Попробуйте снова."
    },
    catalog: {
        title: "Каталог",
        search: "Поиск...",
        all: "Все",
        gender: "Пол",
        men: "Мужчинам",
        women: "Женщинам",
        kids: "Детям",
        age: "Возраст",
        baby: "Малыши",
        teen: "Подростки",
        adult: "Взрослые",
        sort: "Сортировка",
        newest: "Новинки",
        priceAsc: "Дешевле",
        priceDesc: "Дороже",
        empty: "Ничего не найдено",
        found: "товаров",
        apply: "Применить",
        more: "Ещё"
    },
    product: {
        sale: "Скидка",
        size: "Размер",
        addToCart: "В корзину",
        added: "Добавлено в корзину",
        outOfStock: "Нет в наличии",
        left: "шт. осталось",
        chooseSize: "Выберите размер"
    },
    cart: {
        title: "Корзина",
        empty: "Корзина пуста",
        total: "Итого",
        checkout: "Оформить заказ",
        remove: "Удалить",
        continue: "Продолжить покупки"
    },
    checkout: {
        delivery: "Доставка",
        free: "Бесплатно",
        title: "Оформление заказа",
        region: "Область",
        city: "Город/район",
        address: "Адрес",
        phone: "Телефон",
        payment: "Способ оплаты",
        cash: "Наличные",
        card_terminal: "Карта (терминал у курьера)",
        click: "Click",
        payme: "Payme",
        uzum: "Uzum",
        promo: "Промокод",
        place: "Оформить",
        subtotal: "Товары",
        discount: "Скидка",
        loginRequired: "Войдите, чтобы оформить заказ",
        errors: {
            invalid_promo: "Неверный промокод",
            out_of_stock: "Некоторых товаров нет в наличии",
            address_required: "Укажите адрес и телефон",
            generic: "Произошла ошибка"
        }
    },
    orders: {
        uzumHint: "В приложении Uzum выберите ENZO и введите номер заказа:",
        title: "Мои заказы",
        empty: "Заказов пока нет",
        success: "Заказ принят!",
        number: "Заказ",
        status: {
            pending: "Ожидает",
            paid: "Оплачен",
            shipped: "В пути",
            delivered: "Доставлен",
            cancelled: "Отменён",
            refunded: "Возврат"
        }
    },
    courier: {
        title: "Курьер",
        empty: "Заданий пока нет",
        notCourier: "Вы не курьер",
        error: "Не удалось сохранить",
        status: {
            assigned: "Собирается",
            picked_up: "У курьера",
            on_the_way: "В пути",
            delivered: "Доставлен",
            failed: "Не доставлен"
        },
        action: {
            picked_up: "Забрал",
            on_the_way: "Выехал",
            delivered: "Вручил",
            failed: "Не удалось доставить"
        }
    },
    footer: {
        shop: "Магазин",
        help: "Помощь",
        about: "О нас",
        delivery: "Доставка и оплата",
        returns: "Возврат",
        contacts: "Контакты",
        privacy: "Политика конфиденциальности",
        offer: "Публичная оферта",
        rights: "Все права защищены",
        payments: "Способы оплаты",
        cash: "Наличные"
    },
    regions: {
        tashkent_city: "г. Ташкент",
        tashkent: "Ташкентская область",
        andijan: "Андижан",
        bukhara: "Бухара",
        fergana: "Фергана",
        jizzakh: "Джизак",
        kashkadarya: "Кашкадарья",
        khorezm: "Хорезм",
        namangan: "Наманган",
        navoi: "Навои",
        samarkand: "Самарканд",
        surkhandarya: "Сурхандарья",
        syrdarya: "Сырдарья",
        karakalpakstan: "Каракалпакстан"
    },
    currency: "сум"
};
const en = {
    brand: {
        tagline: "Clothing store with AI recommendations"
    },
    nav: {
        language: "Language",
        track: "Track order",
        help: "Help",
        men: "Men",
        women: "Women",
        kids: "Kids",
        accessories: "Accessories",
        search: "Search",
        wishlist: "Wishlist",
        catalog: "Catalog",
        cart: "Cart",
        login: "Sign in",
        logout: "Sign out",
        profile: "Profile",
        orders: "Orders"
    },
    home: {
        slogan: "Discover yourself",
        categories: {
            eyebrow: "Categories",
            title: "Who are we shopping for?",
            accent: "collection",
            cta: "Explore"
        },
        newIn: {
            eyebrow: "New in",
            title: "New this season",
            all: "View all"
        },
        sale: {
            eyebrow: "Sale",
            title: "Picks on sale",
            all: "All offers"
        },
        ai: {
            eyebrow: "AI stylist",
            accent: "inspire",
            title: "Not sure what to wear?",
            text: "Describe the occasion — our stylist will pick matching pieces from the catalog."
        },
        benefits: [
            {
                title: "Fast delivery",
                text: "Our own couriers, all across Uzbekistan"
            },
            {
                title: "14-day returns",
                text: "Not a fit? We exchange it, no hassle"
            },
            {
                title: "Secure payment",
                text: "Click, Payme, Uzum, card or cash"
            },
            {
                title: "Our own brand",
                text: "Every seam passes quality control"
            }
        ],
        telegram: {
            accent: "Stay close",
            title: "Be the first to hear about new collections and offers",
            cta: "Join our Telegram channel"
        },
        tagline: [
            "Fashion",
            "that moves",
            "with you."
        ],
        shopNow: "Shop now",
        exploreNew: "Explore new in",
        newCollection: [
            "New",
            "collection",
            "2026"
        ]
    },
    stylist: {
        title: "AI stylist",
        placeholder: "e.g. winter outfit for the office",
        submit: "Recommend",
        error: "Something went wrong, please try again."
    },
    auth: {
        title: "Sign in",
        phone: "Phone number",
        sendCode: "Send code",
        code: "SMS code",
        verify: "Verify",
        google: "Continue with Google",
        telegram: "Continue with Telegram",
        or: "or",
        codeSent: "Code sent",
        error: "Sign-in failed. Please try again."
    },
    catalog: {
        title: "Catalog",
        search: "Search...",
        all: "All",
        gender: "Gender",
        men: "Men",
        women: "Women",
        kids: "Kids",
        age: "Age",
        baby: "Baby",
        teen: "Teen",
        adult: "Adult",
        sort: "Sort",
        newest: "Newest",
        priceAsc: "Price: low to high",
        priceDesc: "Price: high to low",
        empty: "Nothing found",
        found: "products",
        apply: "Apply",
        more: "Load more"
    },
    product: {
        sale: "Sale",
        size: "Size",
        addToCart: "Add to cart",
        added: "Added to cart",
        outOfStock: "Out of stock",
        left: "left",
        chooseSize: "Choose a size"
    },
    cart: {
        title: "Cart",
        empty: "Your cart is empty",
        total: "Total",
        checkout: "Checkout",
        remove: "Remove",
        continue: "Continue shopping"
    },
    checkout: {
        delivery: "Delivery",
        free: "Free",
        title: "Checkout",
        region: "Region",
        city: "City/district",
        address: "Address",
        phone: "Phone",
        payment: "Payment method",
        cash: "Cash",
        card_terminal: "Card (courier terminal)",
        click: "Click",
        payme: "Payme",
        uzum: "Uzum",
        promo: "Promo code",
        place: "Place order",
        subtotal: "Items",
        discount: "Discount",
        loginRequired: "Sign in to place an order",
        errors: {
            invalid_promo: "Invalid promo code",
            out_of_stock: "Some items are out of stock",
            address_required: "Enter address and phone",
            generic: "Something went wrong"
        }
    },
    orders: {
        uzumHint: "In the Uzum app choose ENZO and enter the order number:",
        title: "My orders",
        empty: "No orders yet",
        success: "Order placed!",
        number: "Order",
        status: {
            pending: "Pending",
            paid: "Paid",
            shipped: "Shipped",
            delivered: "Delivered",
            cancelled: "Cancelled",
            refunded: "Refunded"
        }
    },
    courier: {
        title: "Courier",
        empty: "No jobs yet",
        notCourier: "You are not a courier",
        error: "Could not save",
        status: {
            assigned: "Preparing",
            picked_up: "With courier",
            on_the_way: "On the way",
            delivered: "Delivered",
            failed: "Not delivered"
        },
        action: {
            picked_up: "Picked up",
            on_the_way: "On my way",
            delivered: "Delivered",
            failed: "Could not deliver"
        }
    },
    footer: {
        shop: "Shop",
        help: "Help",
        about: "About us",
        delivery: "Delivery & payment",
        returns: "Returns",
        contacts: "Contacts",
        privacy: "Privacy policy",
        offer: "Terms of sale",
        rights: "All rights reserved",
        payments: "Payment methods",
        cash: "Cash"
    },
    regions: {
        tashkent_city: "Tashkent city",
        tashkent: "Tashkent region",
        andijan: "Andijan",
        bukhara: "Bukhara",
        fergana: "Fergana",
        jizzakh: "Jizzakh",
        kashkadarya: "Kashkadarya",
        khorezm: "Khorezm",
        namangan: "Namangan",
        navoi: "Navoi",
        samarkand: "Samarkand",
        surkhandarya: "Surkhandarya",
        syrdarya: "Syrdarya",
        karakalpakstan: "Karakalpakstan"
    },
    currency: "UZS"
};
const messages = {
    uz,
    "uz-Cyrl": uzCyrl,
    ru,
    en
};
})]})(),"[externals]/crypto [external] (crypto, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),"[externals]/next/dist/build/adapter/setup-node-env.external.js [external] (next/dist/build/adapter/setup-node-env.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/build/adapter/setup-node-env.external.js", () => require("next/dist/build/adapter/setup-node-env.external.js"));

module.exports = mod;
}),"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/lib/incremental-cache/memory-cache.external.js [external] (next/dist/server/lib/incremental-cache/memory-cache.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/memory-cache.external.js", () => require("next/dist/server/lib/incremental-cache/memory-cache.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/lib/incremental-cache/shared-cache-controls.external.js [external] (next/dist/server/lib/incremental-cache/shared-cache-controls.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js", () => require("next/dist/server/lib/incremental-cache/shared-cache-controls.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/lib/incremental-cache/tags-manifest.external.js [external] (next/dist/server/lib/incremental-cache/tags-manifest.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/incremental-cache/tags-manifest.external.js", () => require("next/dist/server/lib/incremental-cache/tags-manifest.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/lib/router-utils/instrumentation-globals.external.js [external] (next/dist/server/lib/router-utils/instrumentation-globals.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/lib/router-utils/instrumentation-globals.external.js", () => require("next/dist/server/lib/router-utils/instrumentation-globals.external.js"));

module.exports = mod;
}),"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),"[externals]/node:async_hooks [external] (node:async_hooks, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),"[externals]/node:path [external] (node:path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),"[externals]/node:stream [external] (node:stream, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),"[externals]/path [external] (path, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1pagyxl8z6mgs._.js.map
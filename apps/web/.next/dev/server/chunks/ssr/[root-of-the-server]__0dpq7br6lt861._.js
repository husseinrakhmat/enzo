module.exports=[(()=>{"use strict";return["[next]/internal/font/google/inter_1240aec7.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_1240aec7$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__ = __turbopack_context__.i("[next]/internal/font/google/inter_1240aec7.module.css [app-rsc] (css module)");
;
const fontData = {
    className: __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_1240aec7$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].className,
    style: {
        fontFamily: "'Inter', 'Inter Fallback'",
        fontStyle: "normal"
    }
};
if (__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_1240aec7$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable != null) {
    fontData.variable = __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_1240aec7$2e$module$2e$css__$5b$app$2d$rsc$5d$__$28$css__module$29$__["default"].variable;
}
const __TURBOPACK__default__export__ = fontData;
}),"[next]/root-params/lang.js [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "lang",
    ()=>lang
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$request$2f$root$2d$params$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/request/root-params.js [app-rsc] (ecmascript)");
;
function lang() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$request$2f$root$2d$params$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getRootParam"])('lang');
}
}),"[project]/apps/web/src/app/[lang]/layout.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "__next_create_empty_gsp_error",
    ()=>__next_create_empty_gsp_error,
    "default",
    ()=>RootLayout,
    "generateMetadata",
    ()=>generateMetadata,
    "generateStaticParams",
    ()=>generateStaticParams
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_1240aec7$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/internal/font/google/inter_1240aec7.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/core/src/i18n/index.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$layout$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/features/layout/Header.tsx [app-rsc] (ecmascript)");
;
;
;
;
;
;
const generateStaticParams = ()=>__TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["locales"].map((lang)=>({
            lang
        }));
async function generateMetadata({ params }) {
    const { lang } = await params;
    return {
        title: "ENZO",
        description: (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLocale"])(lang) ? (0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMessages"])(lang).brand.tagline : undefined
    };
}
async function RootLayout({ children, params }) {
    const { lang } = await params;
    if (!(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLocale"])(lang)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("html", {
        lang: lang,
        className: `${__TURBOPACK__imported__module__$5b$next$5d2f$internal$2f$font$2f$google$2f$inter_1240aec7$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"].variable} h-full antialiased`,
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("body", {
            className: "flex min-h-full flex-col font-sans",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$layout$2f$Header$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["Header"], {}, void 0, false, {
                    fileName: "[project]/apps/web/src/app/[lang]/layout.tsx",
                    lineNumber: 23,
                    columnNumber: 9
                }, this),
                children
            ]
        }, void 0, true, {
            fileName: "[project]/apps/web/src/app/[lang]/layout.tsx",
            lineNumber: 22,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/web/src/app/[lang]/layout.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
const __next_create_empty_gsp_error = function generateStaticParams() {
    return new Error('When using Cache Components, all `generateStaticParams` functions must return at least one result. This is to ensure that we can perform build-time validation that there is no other dynamic accesses that would cause a runtime error.\n\nLearn more: https://nextjs.org/docs/messages/empty-generate-static-params');
};
}),"[project]/apps/web/src/features/cart/CartBadge.tsx [app-rsc] (client reference proxy)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CartBadge",
    ()=>CartBadge
]);
// This file is generated by next-core EcmascriptClientReferenceModule.
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-server-dom-turbopack-server.js [app-rsc] (ecmascript)");
;
const CartBadge = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$server$2d$dom$2d$turbopack$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["registerClientReference"])(function() {
    throw new Error("Attempted to call CartBadge() from the server but CartBadge is on the client. It's not possible to invoke a client function from the server, it can only be rendered as a Component or passed to props of a Client Component.");
}, "[project]/apps/web/src/features/cart/CartBadge.tsx", "CartBadge");
}),"[project]/apps/web/src/features/cart/CartBadge.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$CartBadge$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__ = __turbopack_context__.i("[project]/apps/web/src/features/cart/CartBadge.tsx [app-rsc] (client reference proxy)");
;
__turbopack_context__.n(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$CartBadge$2e$tsx__$5b$app$2d$rsc$5d$__$28$client__reference__proxy$29$__);
}),"[project]/apps/web/src/features/layout/Header.tsx [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "Header",
    ()=>Header
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/rsc/react-jsx-dev-runtime.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/core/src/i18n/index.ts [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$CartBadge$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/features/cart/CartBadge.tsx [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/i18n.ts [app-rsc] (ecmascript)");
;
;
;
;
;
async function Header() {
    const [t, locale] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDictionary"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocale"])()
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        className: "border-b",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-3",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                    href: `/${locale}`,
                    className: "text-xl font-bold tracking-tight",
                    children: "ENZO"
                }, void 0, false, {
                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                    lineNumber: 11,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                    className: "flex items-center gap-4 text-sm",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex gap-2",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["locales"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: `/${l}`,
                                    className: l === locale ? "font-semibold" : "text-zinc-500",
                                    children: __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localeNames"][l]
                                }, l, false, {
                                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                    lineNumber: 15,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                            lineNumber: 13,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: `/${locale}/catalog`,
                            children: t.nav.catalog
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                            lineNumber: 18,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: `/${locale}/orders`,
                            children: t.nav.orders
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                            lineNumber: 19,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$CartBadge$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CartBadge"], {
                            href: `/${locale}/cart`,
                            label: t.nav.cart
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                            lineNumber: 20,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                            href: `/${locale}/login`,
                            children: t.nav.login
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                    lineNumber: 12,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
            lineNumber: 10,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
        lineNumber: 9,
        columnNumber: 5
    }, this);
}
}),"[project]/apps/web/src/i18n.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "getDictionary",
    ()=>getDictionary,
    "getLocale",
    ()=>getLocale
]);
var __TURBOPACK__imported__module__$5b$next$5d2f$root$2d$params$2f$lang$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[next]/root-params/lang.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$api$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/next/dist/api/navigation.react-server.js [app-rsc] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/components/navigation.react-server.js [app-rsc] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/core/src/i18n/index.ts [app-rsc] (ecmascript)");
;
;
;
async function getLocale() {
    const l = await (0, __TURBOPACK__imported__module__$5b$next$5d2f$root$2d$params$2f$lang$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["lang"])();
    if (!l || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["isLocale"])(l)) (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$components$2f$navigation$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["notFound"])();
    return l;
}
const getDictionary = async ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getMessages"])(await getLocale());
}),"[project]/packages/core/src/i18n/index.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/core/src/i18n/messages.ts [app-rsc] (ecmascript)");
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
const getMessages = (locale)=>__TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["messages"][locale];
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
const formatMoney = (amount, locale)=>`${new Intl.NumberFormat(intlTag[locale]).format(amount)} ${__TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["messages"][locale].currency}`;
}),"[project]/packages/core/src/i18n/messages.ts [app-rsc] (ecmascript)",((__turbopack_context__) => {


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
        catalog: "Katalog",
        cart: "Savat",
        login: "Kirish",
        logout: "Chiqish",
        profile: "Profil",
        orders: "Buyurtmalar"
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
    currency: "so'm"
};
const uzCyrl = {
    brand: {
        tagline: "Кийимлар дўкони — AI тавсиялари билан"
    },
    nav: {
        catalog: "Каталог",
        cart: "Сават",
        login: "Кириш",
        logout: "Чиқиш",
        profile: "Профил",
        orders: "Буюртмалар"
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
    currency: "сўм"
};
const ru = {
    brand: {
        tagline: "Магазин одежды — с рекомендациями AI"
    },
    nav: {
        catalog: "Каталог",
        cart: "Корзина",
        login: "Войти",
        logout: "Выйти",
        profile: "Профиль",
        orders: "Заказы"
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
    currency: "сум"
};
const en = {
    brand: {
        tagline: "Clothing store with AI recommendations"
    },
    nav: {
        catalog: "Catalog",
        cart: "Cart",
        login: "Sign in",
        logout: "Sign out",
        profile: "Profile",
        orders: "Orders"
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
    currency: "UZS"
};
const messages = {
    uz,
    "uz-Cyrl": uzCyrl,
    ru,
    en
};
})]})(),"[next]/internal/font/google/inter_1240aec7.module.css [app-rsc] (css module)",((__turbopack_context__) => {

__turbopack_context__.v({
  "className": "inter_1240aec7-module__d87yUW__className",
  "variable": "inter_1240aec7-module__d87yUW__variable",
});
}),"[project]/apps/web/src/app/[lang]/layout.tsx [app-rsc] (ecmascript, Next.js Server Component)",(function(__turbopack_context__){

__turbopack_context__.n(__turbopack_context__.i("[project]/apps/web/src/app/[lang]/layout.tsx [app-rsc] (ecmascript)"));
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__0dpq7br6lt861._.js.map
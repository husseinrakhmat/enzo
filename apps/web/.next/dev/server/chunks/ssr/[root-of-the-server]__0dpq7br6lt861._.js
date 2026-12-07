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
const icon = "size-[18px] shrink-0";
const Search = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: icon,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "11",
                r: "7"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                lineNumber: 7,
                columnNumber: 116
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m20 20-3.5-3.5"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                lineNumber: 7,
                columnNumber: 148
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
        lineNumber: 7,
        columnNumber: 22
    }, ("TURBOPACK compile-time value", void 0));
const User = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: icon,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "8",
                r: "4"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                lineNumber: 8,
                columnNumber: 114
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                lineNumber: 8,
                columnNumber: 145
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
        lineNumber: 8,
        columnNumber: 20
    }, ("TURBOPACK compile-time value", void 0));
const Heart = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: icon,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 20s-7-4.4-9-9.2C1.7 7.6 4 4.5 7.2 4.5c2 0 3.6 1.2 4.8 2.8 1.2-1.6 2.8-2.8 4.8-2.8 3.2 0 5.5 3.1 4.2 6.3C19 15.6 12 20 12 20Z"
        }, void 0, false, {
            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
            lineNumber: 9,
            columnNumber: 115
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
        lineNumber: 9,
        columnNumber: 21
    }, ("TURBOPACK compile-time value", void 0));
async function Header() {
    const [t, locale] = await Promise.all([
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getDictionary"])(),
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$i18n$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["getLocale"])()
    ]);
    const h = t.home.topbar;
    const L = (p)=>`/${locale}${p}`;
    const navLink = "eyebrow text-[11px] tracking-[0.18em] hover:text-sage";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("header", {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "bg-sage text-white",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex items-center justify-between px-6 py-2 text-[10px] uppercase tracking-[0.18em] md:px-12",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                            className: "truncate",
                            children: h.delivery
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                            lineNumber: 21,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "hidden items-center gap-3 md:flex",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: h.app
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                    lineNumber: 23,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "opacity-50",
                                    children: "|"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                    lineNumber: 23,
                                    columnNumber: 33
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                    href: L("/orders"),
                                    children: h.track
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                    lineNumber: 24,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "opacity-50",
                                    children: "|"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                    lineNumber: 24,
                                    columnNumber: 55
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    children: h.help
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                    lineNumber: 25,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "opacity-50",
                                    children: "|"
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                    lineNumber: 25,
                                    columnNumber: 34
                                }, this),
                                __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["locales"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                        href: `/${l}`,
                                        className: l === locale ? "font-semibold" : "opacity-70 hover:opacity-100",
                                        children: __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["localeNames"][l]
                                    }, l, false, {
                                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                        lineNumber: 26,
                                        columnNumber: 33
                                    }, this))
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                            lineNumber: 22,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                    lineNumber: 20,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid grid-cols-[1fr_auto_1fr] items-center bg-[#d4dae2] px-6 py-5 md:px-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "hidden gap-8 md:flex",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: L("/catalog?gender=men"),
                                className: navLink,
                                children: t.nav.men
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                lineNumber: 33,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: L("/catalog?gender=women"),
                                className: navLink,
                                children: t.nav.women
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                lineNumber: 34,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: L("/catalog?gender=kids"),
                                className: navLink,
                                children: t.nav.kids
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                lineNumber: 35,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: L("/catalog?category=accessories"),
                                className: navLink,
                                children: t.nav.accessories
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                lineNumber: 36,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                        lineNumber: 32,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                        href: L(""),
                        className: "col-start-2 text-3xl font-semibold tracking-[0.12em]",
                        children: "ENZO"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "col-start-3 flex items-center justify-end gap-6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: L("/catalog"),
                                className: `${navLink} flex items-center gap-2`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Search, {}, void 0, false, {
                                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                        lineNumber: 40,
                                        columnNumber: 87
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden lg:inline",
                                        children: t.nav.search
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                        lineNumber: 40,
                                        columnNumber: 97
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                lineNumber: 40,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: L("/login"),
                                className: `${navLink} flex items-center gap-2`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(User, {}, void 0, false, {
                                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                        lineNumber: 41,
                                        columnNumber: 85
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden lg:inline",
                                        children: t.nav.login
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                        lineNumber: 41,
                                        columnNumber: 93
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                lineNumber: 41,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$react$2d$server$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["default"], {
                                href: L("/wishlist"),
                                className: `${navLink} hidden items-center gap-2 sm:flex`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(Heart, {}, void 0, false, {
                                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                        lineNumber: 42,
                                        columnNumber: 98
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "hidden lg:inline",
                                        children: t.nav.wishlist
                                    }, void 0, false, {
                                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                        lineNumber: 42,
                                        columnNumber: 107
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$rsc$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$CartBadge$2e$tsx__$5b$app$2d$rsc$5d$__$28$ecmascript$29$__["CartBadge"], {
                                href: L("/cart"),
                                label: t.nav.cart
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                                lineNumber: 43,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/features/layout/Header.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/layout/Header.tsx",
        lineNumber: 17,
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
        ],
        topbar: {
            delivery: "500 000 so'mdan yuqori buyurtmaga yetkazish bepul",
            app: "Ilovani yuklash",
            track: "Buyurtmani kuzatish",
            help: "Yordam"
        }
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
        ],
        topbar: {
            delivery: "500 000 сўмдан юқори буюртмага етказиш бепул",
            app: "Иловани юклаш",
            track: "Буюртмани кузатиш",
            help: "Ёрдам"
        }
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
        ],
        topbar: {
            delivery: "Бесплатная доставка при заказе от 500 000 сум",
            app: "Скачать приложение",
            track: "Отследить заказ",
            help: "Помощь"
        }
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
        ],
        topbar: {
            delivery: "Free delivery on orders over 500,000 UZS",
            app: "Download app",
            track: "Track order",
            help: "Help"
        }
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
(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,(()=>{"use strict";return["[project]/apps/web/src/features/cart/CartBadge.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "CartBadge",
    ()=>CartBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/features/cart/store.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function CartBadge({ href, label }) {
    _s();
    const count = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"])().reduce((n, l)=>n + l.quantity, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        className: "eyebrow flex items-center gap-2 text-[11px] tracking-[0.18em] hover:text-sage",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "size-[18px]",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 8h12l-1 12H7L6 8Z"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
                        lineNumber: 9,
                        columnNumber: 108
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M9 8V6a3 3 0 0 1 6 0v2"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
                        lineNumber: 9,
                        columnNumber: 141
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
                lineNumber: 9,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "hidden lg:inline",
                children: [
                    label,
                    " (",
                    count,
                    ")"
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "grid size-5 place-items-center rounded-full bg-sage text-[10px] text-white lg:hidden",
                children: count
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
                lineNumber: 11,
                columnNumber: 21
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
        lineNumber: 8,
        columnNumber: 5
    }, this);
}
_s(CartBadge, "R2nJtOhg2yPjJYtrs0LfYKoxyZE=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$store$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useCart"]
    ];
});
_c = CartBadge;
var _c;
__turbopack_context__.k.register(_c, "CartBadge");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/features/cart/store.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "cart",
    ()=>cart,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
const KEY = "enzo:cart:v1";
const listeners = new Set();
let cache = null;
const EMPTY = [];
function read() {
    if (cache) return cache;
    try {
        cache = JSON.parse(localStorage.getItem(KEY) ?? "[]");
    } catch  {
        cache = [];
    }
    return cache;
}
function write(lines) {
    cache = lines;
    localStorage.setItem(KEY, JSON.stringify(lines));
    listeners.forEach((l)=>l());
}
if ("TURBOPACK compile-time truthy", 1) {
    window.addEventListener("storage", (e)=>{
        if (e.key === KEY) {
            cache = null;
            listeners.forEach((l)=>l());
        }
    });
}
const cart = {
    add (line, quantity = 1) {
        const lines = read();
        const found = lines.find((l)=>l.variantId === line.variantId);
        write(found ? lines.map((l)=>l === found ? {
                ...l,
                quantity: Math.min(99, l.quantity + quantity)
            } : l) : [
            ...lines,
            {
                ...line,
                quantity
            }
        ]);
    },
    setQuantity (variantId, quantity) {
        write(quantity <= 0 ? read().filter((l)=>l.variantId !== variantId) : read().map((l)=>l.variantId === variantId ? {
                ...l,
                quantity: Math.min(99, quantity)
            } : l));
    },
    clear: ()=>write([])
};
function useCart() {
    _s();
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"])({
        "useCart.useSyncExternalStore": (cb)=>{
            listeners.add(cb);
            return ({
                "useCart.useSyncExternalStore": ()=>listeners.delete(cb)
            })["useCart.useSyncExternalStore"];
        }
    }["useCart.useSyncExternalStore"], read, {
        "useCart.useSyncExternalStore": ()=>EMPTY
    }["useCart.useSyncExternalStore"]);
}
_s(useCart, "FpwL93IKMLJZuQQXefVtWynbBPQ=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSyncExternalStore"]
    ];
});
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/features/layout/LanguageSwitcher.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "LanguageSwitcher",
    ()=>LanguageSwitcher
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/navigation.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/core/src/i18n/index.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
;
const short = {
    uz: "UZ",
    "uz-Cyrl": "ЎЗ",
    ru: "RU",
    en: "EN"
};
function LanguageSwitcher({ locale, label }) {
    _s();
    const path = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"])();
    const [open, setOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(false);
    const ref = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useRef"])(null);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "LanguageSwitcher.useEffect": ()=>{
            const close = {
                "LanguageSwitcher.useEffect.close": (e)=>!ref.current?.contains(e.target) && setOpen(false)
            }["LanguageSwitcher.useEffect.close"];
            document.addEventListener("click", close);
            return ({
                "LanguageSwitcher.useEffect": ()=>document.removeEventListener("click", close)
            })["LanguageSwitcher.useEffect"];
        }
    }["LanguageSwitcher.useEffect"], []);
    const to = (l)=>path.replace(/^\/[^/]+/, `/${l}`) || `/${l}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        ref: ref,
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                type: "button",
                "aria-label": label,
                "aria-expanded": open,
                onClick: ()=>setOpen(!open),
                className: "flex items-center gap-1.5 rounded-full px-2.5 py-1 transition hover:bg-white/15",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: "size-3.5",
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.6",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                                cx: "12",
                                cy: "12",
                                r: "9"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                                lineNumber: 24,
                                columnNumber: 107
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                d: "M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z"
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                                lineNumber: 24,
                                columnNumber: 139
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                        lineNumber: 24,
                        columnNumber: 9
                    }, this),
                    short[locale],
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                        className: `size-3 transition ${open ? "rotate-180" : ""}`,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "2",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                            d: "m6 9 6 6 6-6"
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                            lineNumber: 26,
                            columnNumber: 144
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                        lineNumber: 26,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                lineNumber: 22,
                columnNumber: 7
            }, this),
            open && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                className: "absolute right-0 top-full z-50 mt-2 min-w-40 overflow-hidden rounded-2xl bg-surface p-1.5 text-ink normal-case tracking-normal shadow-raised",
                children: __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["locales"].map((l)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                            href: to(l),
                            onClick: ()=>setOpen(false),
                            hrefLang: l,
                            className: `flex items-center justify-between rounded-xl px-3 py-2 text-[13px] hover:bg-mist ${l === locale ? "font-medium text-sage" : ""}`,
                            children: [
                                __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$index$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["localeNames"][l],
                                " ",
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-[10px] tracking-widest text-ink-soft",
                                    children: short[l]
                                }, void 0, false, {
                                    fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                                    lineNumber: 34,
                                    columnNumber: 34
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                            lineNumber: 32,
                            columnNumber: 15
                        }, this)
                    }, l, false, {
                        fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                        lineNumber: 31,
                        columnNumber: 13
                    }, this))
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
                lineNumber: 29,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/layout/LanguageSwitcher.tsx",
        lineNumber: 21,
        columnNumber: 5
    }, this);
}
_s(LanguageSwitcher, "h8/9xtHRJb+J85+God1swGNh7kc=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["usePathname"]
    ];
});
_c = LanguageSwitcher;
var _c;
__turbopack_context__.k.register(_c, "LanguageSwitcher");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    default: null,
    useLinkStatus: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    /**
 * A React component that extends the HTML `<a>` element to provide
 * [prefetching](https://nextjs.org/docs/app/building-your-application/routing/linking-and-navigating#2-prefetching)
 * and client-side navigation. This is the primary way to navigate between routes in Next.js.
 *
 * @remarks
 * - Prefetching is only enabled in production.
 *
 * @see https://nextjs.org/docs/app/api-reference/components/link
 */ default: function() {
        return LinkComponent;
    },
    useLinkStatus: function() {
        return useLinkStatus;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _jsxruntime = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/jsx-runtime.js [app-client] (ecmascript)");
const _react = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"));
const _formaturl = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)");
const _approutercontextsharedruntime = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/app-router-context.shared-runtime.js [app-client] (ecmascript)");
const _usemergedref = __turbopack_context__.r("[project]/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)");
const _utils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _addbasepath = __turbopack_context__.r("[project]/node_modules/next/dist/client/add-base-path.js [app-client] (ecmascript)");
const _routerreducertypes = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/router-reducer/router-reducer-types.js [app-client] (ecmascript)");
const _links = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/links.js [app-client] (ecmascript)");
const _islocalurl = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)");
const _types = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/segment-cache/types.js [app-client] (ecmascript)");
function isModifiedEvent(event) {
    const eventTarget = event.currentTarget;
    const target = eventTarget.getAttribute('target');
    return target && target !== '_self' || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || // triggers resource download
    event.nativeEvent && event.nativeEvent.which === 2;
}
function linkClicked(e, href, linkInstanceRef, replace, scroll, onNavigate, transitionTypes, prefetchIntent = 'none') {
    if (typeof window !== 'undefined') {
        const { nodeName } = e.currentTarget;
        // anchors inside an svg have a lowercase nodeName
        const isAnchorNodeName = nodeName.toUpperCase() === 'A';
        if (isAnchorNodeName && isModifiedEvent(e) || e.currentTarget.hasAttribute('download')) {
            // ignore click for browser’s default behavior
            return;
        }
        if (!(0, _islocalurl.isLocalURL)(href)) {
            if (replace) {
                // browser default behavior does not replace the history state
                // so we need to do it manually
                e.preventDefault();
                location.replace(href);
            }
            // ignore click for browser’s default behavior
            return;
        }
        e.preventDefault();
        if (onNavigate) {
            let isDefaultPrevented = false;
            onNavigate({
                preventDefault: ()=>{
                    isDefaultPrevented = true;
                }
            });
            if (isDefaultPrevented) {
                return;
            }
        }
        const { navigate } = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigator.js [app-client] (ecmascript)");
        navigate(href, replace ? 'replace' : 'push', scroll === false ? _routerreducertypes.ScrollBehavior.NoScroll : _routerreducertypes.ScrollBehavior.Default, linkInstanceRef.current, transitionTypes, prefetchIntent);
    }
}
function formatStringOrUrl(urlObjOrString) {
    if (typeof urlObjOrString === 'string') {
        return urlObjOrString;
    }
    return (0, _formaturl.formatUrl)(urlObjOrString);
}
function LinkComponent(props) {
    const [linkStatus, setOptimisticLinkStatus] = (0, _react.useOptimistic)(_links.IDLE_LINK_STATUS);
    let children;
    const linkInstanceRef = (0, _react.useRef)(null);
    const { href: hrefProp, as: asProp, children: childrenProp, prefetch: prefetchProp = null, passHref, replace, shallow, scroll, onClick, onMouseEnter: onMouseEnterProp, onTouchStart: onTouchStartProp, legacyBehavior = false, onNavigate, transitionTypes, ref: forwardedRef, unstable_dynamicOnHover, ...restProps } = props;
    children = childrenProp;
    if (legacyBehavior && (typeof children === 'string' || typeof children === 'number')) {
        children = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            children: children
        });
    }
    const router = _react.default.useContext(_approutercontextsharedruntime.AppRouterContext);
    const prefetchEnabled = prefetchProp !== false;
    // TODO: it makes no sense to assign a stage when prefetching is disabled.
    let prefetchStage;
    switch(prefetchProp){
        case true:
        case 'prefetch':
            prefetchStage = _types.AppStage.Prefetch;
            break;
        case 'navigation':
            prefetchStage = _types.AppStage.Navigation;
            break;
        case false:
        case 'auto':
        case 'shell':
        case null:
        default:
            prefetchStage = _types.AppStage.Shell;
            break;
    }
    if ("TURBOPACK compile-time truthy", 1) {
        function createPropError(args) {
            return new Error(`Failed prop type: The prop \`${args.key}\` expects a ${args.expected} in \`<Link>\`, but got \`${args.actual}\` instead.` + (typeof window !== 'undefined' ? "\nOpen your browser's console to view the Component stack trace." : ''));
        }
        // TypeScript trick for type-guarding:
        const requiredPropsGuard = {
            href: true
        };
        const requiredProps = Object.keys(requiredPropsGuard);
        requiredProps.forEach((key)=>{
            if (key === 'href') {
                if (props[key] == null || typeof props[key] !== 'string' && typeof props[key] !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: props[key] === null ? 'null' : typeof props[key]
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                const _ = key;
            }
        });
        // TypeScript trick for type-guarding:
        const optionalPropsGuard = {
            as: true,
            replace: true,
            scroll: true,
            shallow: true,
            passHref: true,
            prefetch: true,
            unstable_dynamicOnHover: true,
            onClick: true,
            onMouseEnter: true,
            onTouchStart: true,
            legacyBehavior: true,
            onNavigate: true,
            transitionTypes: true
        };
        const optionalProps = Object.keys(optionalPropsGuard);
        optionalProps.forEach((key)=>{
            const valType = typeof props[key];
            if (key === 'as') {
                if (props[key] && valType !== 'string' && valType !== 'object') {
                    throw createPropError({
                        key,
                        expected: '`string` or `object`',
                        actual: valType
                    });
                }
            } else if (key === 'onClick' || key === 'onMouseEnter' || key === 'onTouchStart' || key === 'onNavigate') {
                if (props[key] && valType !== 'function') {
                    throw createPropError({
                        key,
                        expected: '`function`',
                        actual: valType
                    });
                }
            } else if (key === 'replace' || key === 'scroll' || key === 'shallow' || key === 'passHref' || key === 'legacyBehavior' || key === 'unstable_dynamicOnHover') {
                if (props[key] != null && valType !== 'boolean') {
                    throw createPropError({
                        key,
                        expected: '`boolean`',
                        actual: valType
                    });
                }
            } else if (key === 'prefetch') {
                if (props[key] != null && valType !== 'boolean' && props[key] !== 'auto' && props[key] !== 'shell' && props[key] !== 'prefetch' && props[key] !== 'navigation') {
                    throw createPropError({
                        key,
                        expected: '`boolean | "auto" | "shell" | "prefetch" | "navigation"`',
                        actual: valType
                    });
                }
            } else if (key === 'transitionTypes') {
                if (props[key] != null && !Array.isArray(props[key])) {
                    throw createPropError({
                        key,
                        expected: '`string[]`',
                        actual: valType
                    });
                }
            } else {
                // TypeScript trick for type-guarding:
                const _ = key;
            }
        });
    }
    const resolvedHref = asProp || hrefProp;
    const formattedHref = formatStringOrUrl(resolvedHref);
    if ("TURBOPACK compile-time truthy", 1) {
        const { warnOnce } = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/warn-once.js [app-client] (ecmascript)");
        if (props.locale) {
            warnOnce('The `locale` prop is not supported in `next/link` while using the `app` router. Read more about app router internalization: https://nextjs.org/docs/app/building-your-application/routing/internationalization');
        }
        if (!asProp) {
            let href;
            if (typeof resolvedHref === 'string') {
                href = resolvedHref;
            } else if (typeof resolvedHref === 'object' && typeof resolvedHref.pathname === 'string') {
                href = resolvedHref.pathname;
            }
            if (href) {
                const hasDynamicSegment = href.split('/').some((segment)=>segment.startsWith('[') && segment.endsWith(']'));
                if (hasDynamicSegment) {
                    throw new Error(`Dynamic href \`${href}\` found in <Link> while using the \`/app\` router, this is not supported. Read more: https://nextjs.org/docs/messages/app-dir-dynamic-href`);
                }
            }
        }
    }
    // This will return the first child, if multiple are provided it will throw an error
    let child;
    if (legacyBehavior) {
        // TODO(as-any): pre-existing cast, not yet reviewed
        // eslint-disable-next-line @next/internal/no-as-any
        if (children?.$$typeof === Symbol.for('react.lazy')) {
            throw new Error(`\`<Link legacyBehavior>\` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's \`<a>\` tag.`);
        }
        if ("TURBOPACK compile-time truthy", 1) {
            if (onClick) {
                console.warn(`"onClick" was passed to <Link> with \`href\` of \`${formattedHref}\` but "legacyBehavior" was set. The legacy behavior requires onClick be set on the child of next/link`);
            }
            if (onMouseEnterProp) {
                console.warn(`"onMouseEnter" was passed to <Link> with \`href\` of \`${formattedHref}\` but "legacyBehavior" was set. The legacy behavior requires onMouseEnter be set on the child of next/link`);
            }
            try {
                child = _react.default.Children.only(children);
            } catch (err) {
                if (!children) {
                    throw new Error(`No children were passed to <Link> with \`href\` of \`${formattedHref}\` but one child is required https://nextjs.org/docs/messages/link-no-children`);
                }
                throw new Error(`Multiple children were passed to <Link> with \`href\` of \`${formattedHref}\` but only one child is supported https://nextjs.org/docs/messages/link-multiple-children` + (typeof window !== 'undefined' ? " \nOpen your browser's console to view the Component stack trace." : ''));
            }
        } else //TURBOPACK unreachable
        ;
    } else {
        if ("TURBOPACK compile-time truthy", 1) {
            // TODO(as-any): pre-existing cast, not yet reviewed
            // eslint-disable-next-line @next/internal/no-as-any
            if (children?.type === 'a') {
                throw new Error('Invalid <Link> with <a> child. Please remove <a> or use <Link legacyBehavior>.\nLearn more: https://nextjs.org/docs/messages/invalid-new-link-with-extra-anchor');
            }
        }
    }
    const childRef = legacyBehavior ? child && typeof child === 'object' && child.ref : forwardedRef;
    // Capture the Owner Stack during render so dev-only warnings emitted later
    // at navigation time can be associated with the JSX that created
    // this <Link>.
    const ownerStack = ("TURBOPACK compile-time truthy", 1) ? _react.default.useMemo({
        "LinkComponent.useMemo": ()=>{
            // Only capture when a warning might actually need it. Otherwise leave
            // it `undefined` so consumers can detect the opt-out and degrade
            // gracefully.
            if (prefetchStage !== _types.AppStage.Shell) {
                return _react.default.captureOwnerStack();
            }
            return undefined;
        }
    }["LinkComponent.useMemo"], [
        prefetchStage
    ]) : "TURBOPACK unreachable";
    // Use a callback ref to attach an IntersectionObserver to the anchor tag on
    // mount. In the future we will also use this to keep track of all the
    // currently mounted <Link> instances, e.g. so we can re-prefetch them after
    // a revalidation or refresh.
    const observeLinkVisibilityOnMount = _react.default.useCallback({
        "LinkComponent.useCallback[observeLinkVisibilityOnMount]": (element)=>{
            if (router !== null) {
                linkInstanceRef.current = (0, _links.mountLinkInstance)(element, formattedHref, router, prefetchStage, prefetchEnabled, setOptimisticLinkStatus, ownerStack);
            }
            return ({
                "LinkComponent.useCallback[observeLinkVisibilityOnMount]": ()=>{
                    if (linkInstanceRef.current) {
                        (0, _links.unmountLinkForCurrentNavigation)(linkInstanceRef.current);
                        linkInstanceRef.current = null;
                    }
                    (0, _links.unmountPrefetchableInstance)(element);
                }
            })["LinkComponent.useCallback[observeLinkVisibilityOnMount]"];
        }
    }["LinkComponent.useCallback[observeLinkVisibilityOnMount]"], [
        prefetchEnabled,
        formattedHref,
        router,
        prefetchStage,
        setOptimisticLinkStatus,
        ownerStack
    ]);
    const mergedRef = (0, _usemergedref.useMergedRef)(observeLinkVisibilityOnMount, childRef);
    const childProps = {
        ref: mergedRef,
        onClick (e) {
            if ("TURBOPACK compile-time truthy", 1) {
                if (!e) {
                    throw new Error(`Component rendered inside next/link has to pass click event to "onClick" prop.`);
                }
            }
            if (!legacyBehavior && typeof onClick === 'function') {
                onClick(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onClick === 'function') {
                child.props.onClick(e);
            }
            if (!router) {
                return;
            }
            if (e.defaultPrevented) {
                return;
            }
            // This is only reported to `onRouterTransitionStart`, which is public
            // API, so every value that asks for more than the shell is reported as
            // `'full'`.
            const prefetchIntent = prefetchProp === false ? 'none' : prefetchProp === true || prefetchProp === 'prefetch' || prefetchProp === 'navigation' ? 'full' : 'auto';
            linkClicked(e, formattedHref, linkInstanceRef, replace, scroll, onNavigate, transitionTypes, prefetchIntent);
        },
        onMouseEnter (e) {
            if (!legacyBehavior && typeof onMouseEnterProp === 'function') {
                onMouseEnterProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onMouseEnter === 'function') {
                child.props.onMouseEnter(e);
            }
            if (!router) {
                return;
            }
            if ("TURBOPACK compile-time truthy", 1) {
                return;
            }
            //TURBOPACK unreachable
            ;
            const upgradeToDynamicPrefetch = undefined;
        },
        onTouchStart: ("TURBOPACK compile-time falsy", 0) ? "TURBOPACK unreachable" : function onTouchStart(e) {
            if (!legacyBehavior && typeof onTouchStartProp === 'function') {
                onTouchStartProp(e);
            }
            if (legacyBehavior && child.props && typeof child.props.onTouchStart === 'function') {
                child.props.onTouchStart(e);
            }
            if (!router) {
                return;
            }
            if (!prefetchEnabled) {
                return;
            }
            const upgradeToDynamicPrefetch = unstable_dynamicOnHover === true;
            (0, _links.onNavigationIntent)(e.currentTarget, upgradeToDynamicPrefetch);
        }
    };
    // If the url is absolute, we can bypass the logic to prepend the basePath.
    if ((0, _utils.isAbsoluteUrl)(formattedHref)) {
        childProps.href = formattedHref;
    } else if (!legacyBehavior || passHref || child.type === 'a' && !('href' in child.props)) {
        childProps.href = (0, _addbasepath.addBasePath)(formattedHref);
    }
    let link;
    if (legacyBehavior) {
        if ("TURBOPACK compile-time truthy", 1) {
            const { errorOnce } = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)");
            errorOnce('`legacyBehavior` is deprecated and will be removed in a future ' + 'release. A codemod is available to upgrade your components:\n\n' + 'npx @next/codemod@latest new-link .\n\n' + 'Learn more: https://nextjs.org/docs/app/building-your-application/upgrading/codemods#remove-a-tags-from-link-components');
        }
        link = /*#__PURE__*/ _react.default.cloneElement(child, childProps);
    } else {
        link = /*#__PURE__*/ (0, _jsxruntime.jsx)("a", {
            ...restProps,
            ...childProps,
            children: children
        });
    }
    return /*#__PURE__*/ (0, _jsxruntime.jsx)(LinkStatusContext.Provider, {
        value: linkStatus,
        children: link
    });
}
const LinkStatusContext = /*#__PURE__*/ (0, _react.createContext)(_links.IDLE_LINK_STATUS);
const useLinkStatus = ()=>{
    return (0, _react.useContext)(LinkStatusContext);
};
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/client/use-merged-ref.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "useMergedRef", {
    enumerable: true,
    get: function() {
        return useMergedRef;
    }
});
const _react = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
function useMergedRef(refA, refB) {
    const cleanupA = (0, _react.useRef)(null);
    const cleanupB = (0, _react.useRef)(null);
    // NOTE: In theory, we could skip the wrapping if only one of the refs is non-null.
    // (this happens often if the user doesn't pass a ref to Link/Form/Image)
    // But this can cause us to leak a cleanup-ref into user code (previously via `<Link legacyBehavior>`),
    // and the user might pass that ref into ref-merging library that doesn't support cleanup refs
    // (because it hasn't been updated for React 19)
    // which can then cause things to blow up, because a cleanup-returning ref gets called with `null`.
    // So in practice, it's safer to be defensive and always wrap the ref, even on React 19.
    return (0, _react.useCallback)((current)=>{
        if (current === null) {
            const cleanupFnA = cleanupA.current;
            if (cleanupFnA) {
                cleanupA.current = null;
                cleanupFnA();
            }
            const cleanupFnB = cleanupB.current;
            if (cleanupFnB) {
                cleanupB.current = null;
                cleanupFnB();
            }
        } else {
            if (refA) {
                cleanupA.current = applyRef(refA, current);
            }
            if (refB) {
                cleanupB.current = applyRef(refB, current);
            }
        }
    }, [
        refA,
        refB
    ]);
}
function applyRef(refA, current) {
    if (typeof refA === 'function') {
        const cleanup = refA(current);
        if (typeof cleanup === 'function') {
            return cleanup;
        } else {
            return ()=>refA(null);
        }
    } else {
        refA.current = current;
        return ()=>{
            refA.current = null;
        };
    }
}
if ((typeof exports.default === 'function' || typeof exports.default === 'object' && exports.default !== null) && typeof exports.default.__esModule === 'undefined') {
    Object.defineProperty(exports.default, '__esModule', {
        value: true
    });
    Object.assign(exports.default, exports);
    module.exports = exports.default;
}
}),"[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


/**
 * @license React
 * react-jsx-dev-runtime.development.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ "production" !== ("TURBOPACK compile-time value", "development") && function() {
    function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type) return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch(type){
            case REACT_FRAGMENT_TYPE:
                return "Fragment";
            case REACT_PROFILER_TYPE:
                return "Profiler";
            case REACT_STRICT_MODE_TYPE:
                return "StrictMode";
            case REACT_SUSPENSE_TYPE:
                return "Suspense";
            case REACT_SUSPENSE_LIST_TYPE:
                return "SuspenseList";
            case REACT_ACTIVITY_TYPE:
                return "Activity";
            case REACT_VIEW_TRANSITION_TYPE:
                return "ViewTransition";
        }
        if ("object" === typeof type) switch("number" === typeof type.tag && console.error("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), type.$$typeof){
            case REACT_PORTAL_TYPE:
                return "Portal";
            case REACT_CONTEXT_TYPE:
                return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
                return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
                var innerType = type.render;
                type = type.displayName;
                type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
                return type;
            case REACT_MEMO_TYPE:
                return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
                innerType = type._payload;
                type = type._init;
                try {
                    return getComponentNameFromType(type(innerType));
                } catch (x) {}
        }
        return null;
    }
    function testStringCoercion(value) {
        return "" + value;
    }
    function checkKeyStringCoercion(value) {
        try {
            testStringCoercion(value);
            var JSCompiler_inline_result = !1;
        } catch (e) {
            JSCompiler_inline_result = !0;
        }
        if (JSCompiler_inline_result) {
            JSCompiler_inline_result = console;
            var JSCompiler_temp_const = JSCompiler_inline_result.error;
            var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
            JSCompiler_temp_const.call(JSCompiler_inline_result, "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.", JSCompiler_inline_result$jscomp$0);
            return testStringCoercion(value);
        }
    }
    function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE) return "<...>";
        try {
            var name = getComponentNameFromType(type);
            return name ? "<" + name + ">" : "<...>";
        } catch (x) {
            return "<...>";
        }
    }
    function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
    }
    function UnknownOwner() {
        return Error("react-stack-top-frame");
    }
    function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
            var getter = Object.getOwnPropertyDescriptor(config, "key").get;
            if (getter && getter.isReactWarning) return !1;
        }
        return void 0 !== config.key;
    }
    function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
            specialPropKeyWarningShown || (specialPropKeyWarningShown = !0, console.error("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)", displayName));
        }
        warnAboutAccessingKey.isReactWarning = !0;
        Object.defineProperty(props, "key", {
            get: warnAboutAccessingKey,
            configurable: !0
        });
    }
    function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = !0, console.error("Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
    }
    function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
            $$typeof: REACT_ELEMENT_TYPE,
            type: type,
            key: key,
            props: props,
            _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
            enumerable: !1,
            get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", {
            enumerable: !1,
            value: null
        });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: null
        });
        Object.defineProperty(type, "_debugStack", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
            configurable: !1,
            enumerable: !1,
            writable: !0,
            value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
    }
    function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children) if (isStaticChildren) if (isArrayImpl(children)) {
            for(isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)validateChildKeys(children[isStaticChildren]);
            Object.freeze && Object.freeze(children);
        } else console.error("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
        else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
            children = getComponentNameFromType(type);
            var keys = Object.keys(config).filter(function(k) {
                return "key" !== k;
            });
            isStaticChildren = 0 < keys.length ? "{key: someKey, " + keys.join(": ..., ") + ": ...}" : "{key: someKey}";
            didWarnAboutKeySpread[children + isStaticChildren] || (keys = 0 < keys.length ? "{" + keys.join(": ..., ") + ": ...}" : "{}", console.error('A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />', isStaticChildren, children, keys, children), didWarnAboutKeySpread[children + isStaticChildren] = !0);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
            maybeKey = {};
            for(var propName in config)"key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(maybeKey, "function" === typeof type ? type.displayName || type.name || "Unknown" : type);
        return ReactElement(type, children, maybeKey, getOwner(), debugStack, debugTask);
    }
    function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status && isValidElement(node._payload.value) ? node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
    }
    function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    var React = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)"), REACT_ELEMENT_TYPE = Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = Symbol.for("react.memo"), REACT_LAZY_TYPE = Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = Symbol.for("react.client.reference"), ReactSharedInternals = React.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
    };
    React = {
        react_stack_bottom_frame: function(callStackForError) {
            return callStackForError();
        }
    };
    var specialPropKeyWarningShown;
    var didWarnAboutElementRef = {};
    var unknownOwnerDebugStack = React.react_stack_bottom_frame.bind(React, UnknownOwner)();
    var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
    var didWarnAboutKeySpread = {};
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsxDEV = function(type, config, maybeKey, isStaticChildren) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
            var previousStackTraceLimit = Error.stackTraceLimit;
            Error.stackTraceLimit = 10;
            var debugStackDEV = Error("react-stack-top-frame");
            Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStackDEV, trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask);
    };
}();
}),"[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
else {
    module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/compiled/react/cjs/react-jsx-dev-runtime.development.js [app-client] (ecmascript)");
}
}),"[project]/node_modules/next/dist/shared/lib/router/utils/format-url.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


// Format function modified from nodejs
// Copyright Joyent, Inc. and other Node contributors.
//
// Permission is hereby granted, free of charge, to any person obtaining a
// copy of this software and associated documentation files (the
// "Software"), to deal in the Software without restriction, including
// without limitation the rights to use, copy, modify, merge, publish,
// distribute, sublicense, and/or sell copies of the Software, and to permit
// persons to whom the Software is furnished to do so, subject to the
// following conditions:
//
// The above copyright notice and this permission notice shall be included
// in all copies or substantial portions of the Software.
//
// THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS
// OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF
// MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN
// NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
// DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR
// OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE
// USE OR OTHER DEALINGS IN THE SOFTWARE.
Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    formatUrl: null,
    formatWithValidation: null,
    urlObjectKeys: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    formatUrl: function() {
        return formatUrl;
    },
    formatWithValidation: function() {
        return formatWithValidation;
    },
    urlObjectKeys: function() {
        return urlObjectKeys;
    }
});
const _interop_require_wildcard = __turbopack_context__.r("[project]/node_modules/@swc/helpers/cjs/_interop_require_wildcard.cjs [app-client] (ecmascript)");
const _querystring = /*#__PURE__*/ _interop_require_wildcard._(__turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/router/utils/querystring.js [app-client] (ecmascript)"));
const slashedProtocols = /https?|ftp|gopher|file/;
function formatUrl(urlObj) {
    let { auth, hostname } = urlObj;
    let protocol = urlObj.protocol || '';
    let pathname = urlObj.pathname || '';
    let hash = urlObj.hash || '';
    let query = urlObj.query || '';
    let host = false;
    auth = auth ? encodeURIComponent(auth).replace(/%3A/i, ':') + '@' : '';
    if (urlObj.host) {
        host = auth + urlObj.host;
    } else if (hostname) {
        host = auth + (~hostname.indexOf(':') ? `[${hostname}]` : hostname);
        if (urlObj.port) {
            host += ':' + urlObj.port;
        }
    }
    if (query && typeof query === 'object') {
        query = String(_querystring.urlQueryToSearchParams(query));
    }
    let search = urlObj.search || query && `?${query}` || '';
    if (protocol && !protocol.endsWith(':')) protocol += ':';
    if (urlObj.slashes || (!protocol || slashedProtocols.test(protocol)) && host !== false) {
        host = '//' + (host || '');
        if (pathname && pathname[0] !== '/') pathname = '/' + pathname;
    } else if (!host) {
        host = '';
    }
    if (hash && hash[0] !== '#') hash = '#' + hash;
    if (search && search[0] !== '?') search = '?' + search;
    pathname = pathname.replace(/[?#]/g, encodeURIComponent);
    search = search.replace('#', '%23');
    return `${protocol}${host}${pathname}${search}${hash}`;
}
const urlObjectKeys = [
    'auth',
    'hash',
    'host',
    'hostname',
    'href',
    'path',
    'pathname',
    'port',
    'protocol',
    'query',
    'search',
    'slashes'
];
function formatWithValidation(url) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (url !== null && typeof url === 'object') {
            Object.keys(url).forEach((key)=>{
                if (!urlObjectKeys.includes(key)) {
                    console.warn(`Unknown key passed via urlObject into url.format: ${key}`);
                }
            });
        }
    }
    return formatUrl(url);
}
}),"[project]/node_modules/next/dist/shared/lib/router/utils/is-local-url.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "isLocalURL", {
    enumerable: true,
    get: function() {
        return isLocalURL;
    }
});
const _utils = __turbopack_context__.r("[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)");
const _hasbasepath = __turbopack_context__.r("[project]/node_modules/next/dist/client/has-base-path.js [app-client] (ecmascript)");
function isLocalURL(url) {
    // prevent a hydration mismatch on href for url with anchor refs
    if (!(0, _utils.isAbsoluteUrl)(url)) return true;
    try {
        // absolute urls can be local if they are on the same origin
        const locationOrigin = (0, _utils.getLocationOrigin)();
        const resolved = new URL(url, locationOrigin);
        return resolved.origin === locationOrigin && (0, _hasbasepath.hasBasePath)(resolved.pathname);
    } catch (_) {
        return false;
    }
}
}),"[project]/node_modules/next/dist/shared/lib/utils.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
0 && (module.exports = {
    DecodeError: null,
    MiddlewareNotFoundError: null,
    MissingStaticPage: null,
    NormalizeError: null,
    PageNotFoundError: null,
    SP: null,
    ST: null,
    WEB_VITALS: null,
    execOnce: null,
    getDisplayName: null,
    getLocationOrigin: null,
    getURL: null,
    isAbsoluteUrl: null,
    isResSent: null,
    loadGetInitialProps: null,
    normalizeRepeatedSlashes: null,
    stringifyError: null
});
function _export(target, all) {
    for(var name in all)Object.defineProperty(target, name, {
        enumerable: true,
        get: all[name]
    });
}
_export(exports, {
    DecodeError: function() {
        return DecodeError;
    },
    MiddlewareNotFoundError: function() {
        return MiddlewareNotFoundError;
    },
    MissingStaticPage: function() {
        return MissingStaticPage;
    },
    NormalizeError: function() {
        return NormalizeError;
    },
    PageNotFoundError: function() {
        return PageNotFoundError;
    },
    SP: function() {
        return SP;
    },
    ST: function() {
        return ST;
    },
    WEB_VITALS: function() {
        return WEB_VITALS;
    },
    execOnce: function() {
        return execOnce;
    },
    getDisplayName: function() {
        return getDisplayName;
    },
    getLocationOrigin: function() {
        return getLocationOrigin;
    },
    getURL: function() {
        return getURL;
    },
    isAbsoluteUrl: function() {
        return isAbsoluteUrl;
    },
    isResSent: function() {
        return isResSent;
    },
    loadGetInitialProps: function() {
        return loadGetInitialProps;
    },
    normalizeRepeatedSlashes: function() {
        return normalizeRepeatedSlashes;
    },
    stringifyError: function() {
        return stringifyError;
    }
});
const WEB_VITALS = [
    'CLS',
    'FCP',
    'INP',
    'LCP',
    'TTFB'
];
function execOnce(fn) {
    let used = false;
    let result;
    return (...args)=>{
        if (!used) {
            used = true;
            result = fn(...args);
        }
        return result;
    };
}
// Scheme: https://tools.ietf.org/html/rfc3986#section-3.1
// Absolute URL: https://tools.ietf.org/html/rfc3986#section-4.3
const ABSOLUTE_URL_REGEX = /^[a-zA-Z][a-zA-Z\d+\-.]*?:/;
const isAbsoluteUrl = (url)=>{
    // Fast path: an absolute URL must start with a letter (the scheme).
    // Check for a-z and A-Z without the cost of the regex.
    const c = url.charCodeAt(0);
    const isLetter = c >= 65 /* A */  && c <= 90 || c >= 97 /* a */  && c <= 122;
    /* z */ if (!isLetter) {
        return false;
    }
    return ABSOLUTE_URL_REGEX.test(url);
};
function getLocationOrigin() {
    const { protocol, hostname, port } = window.location;
    return `${protocol}//${hostname}${port ? ':' + port : ''}`;
}
function getURL() {
    const { href } = window.location;
    const origin = getLocationOrigin();
    return href.substring(origin.length);
}
function getDisplayName(Component) {
    return typeof Component === 'string' ? Component : Component.displayName || Component.name || 'Unknown';
}
function isResSent(res) {
    return res.finished || res.headersSent;
}
function normalizeRepeatedSlashes(url) {
    const urlParts = url.split('?');
    const urlNoQuery = urlParts[0];
    return urlNoQuery // first we replace any non-encoded backslashes with forward
    // then normalize repeated forward slashes
    .replace(/\\/g, '/').replace(/\/\/+/g, '/') + (urlParts[1] ? `?${urlParts.slice(1).join('?')}` : '');
}
async function loadGetInitialProps(App, ctx) {
    if ("TURBOPACK compile-time truthy", 1) {
        if (App.prototype?.getInitialProps) {
            const message = `"${getDisplayName(App)}.getInitialProps()" is defined as an instance method - visit https://nextjs.org/docs/messages/get-initial-props-as-an-instance-method for more information.`;
            throw new Error(message);
        }
    }
    // when called from _app `ctx` is nested in `ctx`
    const res = ctx.res || ctx.ctx && ctx.ctx.res;
    if (!App.getInitialProps) {
        if (ctx.ctx && ctx.Component) {
            // @ts-ignore pageProps default
            return {
                pageProps: await loadGetInitialProps(ctx.Component, ctx.ctx)
            };
        }
        return {};
    }
    const props = await App.getInitialProps(ctx);
    if (res && isResSent(res)) {
        return props;
    }
    if (!props) {
        const message = `"${getDisplayName(App)}.getInitialProps()" should resolve to an object. But found "${props}" instead.`;
        throw new Error(message);
    }
    if ("TURBOPACK compile-time truthy", 1) {
        if (Object.keys(props).length === 0 && !ctx.ctx) {
            console.warn(`${getDisplayName(App)} returned an empty object from \`getInitialProps\`. This de-optimizes and prevents automatic static optimization. https://nextjs.org/docs/messages/empty-object-getInitialProps`);
        }
    }
    return props;
}
const SP = typeof performance !== 'undefined';
const ST = SP && [
    'mark',
    'measure',
    'getEntriesByName'
].every((method)=>typeof performance[method] === 'function');
class DecodeError extends Error {
}
class NormalizeError extends Error {
}
class PageNotFoundError extends Error {
    constructor(page){
        super();
        this.code = 'ENOENT';
        this.name = 'PageNotFoundError';
        this.message = `Cannot find module for page: ${page}`;
    }
}
class MissingStaticPage extends Error {
    constructor(page, message){
        super();
        this.message = `Failed to load static file for page: ${page} ${message}`;
    }
}
class MiddlewareNotFoundError extends Error {
    constructor(){
        super();
        this.code = 'ENOENT';
        this.message = `Cannot find the middleware module`;
    }
}
function stringifyError(error) {
    return JSON.stringify({
        message: error.message,
        stack: error.stack
    });
}
}),"[project]/node_modules/next/dist/shared/lib/utils/error-once.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {


Object.defineProperty(exports, "__esModule", {
    value: true
});
Object.defineProperty(exports, "errorOnce", {
    enumerable: true,
    get: function() {
        return errorOnce;
    }
});
let errorOnce = (_)=>{};
if ("TURBOPACK compile-time truthy", 1) {
    const errors = new Set();
    errorOnce = (msg)=>{
        if (!errors.has(msg)) {
            console.error(msg);
        }
        errors.add(msg);
    };
}
}),"[project]/packages/core/src/i18n/index.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
var __TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/packages/core/src/i18n/messages.ts [app-client] (ecmascript)");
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
const getMessages = (locale)=>__TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["messages"][locale];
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
const formatMoney = (amount, locale)=>`${new Intl.NumberFormat(intlTag[locale]).format(amount)} ${__TURBOPACK__imported__module__$5b$project$5d2f$packages$2f$core$2f$src$2f$i18n$2f$messages$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["messages"][locale].currency}`;
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/packages/core/src/i18n/messages.ts [app-client] (ecmascript)",((__turbopack_context__) => {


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
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
})]})(),"[project]/node_modules/next/navigation.js [app-client] (ecmascript)",((__turbopack_context__, module, exports) => {

module.exports = __turbopack_context__.r("[project]/node_modules/next/dist/client/components/navigation.js [app-client] (ecmascript)");
})]);

//# sourceMappingURL=_1pbuce0itt9dp._.js.map
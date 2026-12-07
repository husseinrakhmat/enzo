(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,"[project]/apps/web/src/components/motion/RevealObserver.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "RevealObserver",
    ()=>RevealObserver
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function RevealObserver() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "RevealObserver.useEffect": ()=>{
            const io = new IntersectionObserver({
                "RevealObserver.useEffect": (entries)=>entries.forEach({
                        "RevealObserver.useEffect": (e)=>e.isIntersecting && (e.target.classList.add("is-in"), io.unobserve(e.target))
                    }["RevealObserver.useEffect"])
            }["RevealObserver.useEffect"], {
                rootMargin: "0px 0px -8% 0px",
                threshold: 0.12
            });
            const scan = {
                "RevealObserver.useEffect.scan": ()=>document.querySelectorAll("[data-reveal]:not(.is-in)").forEach({
                        "RevealObserver.useEffect.scan": (el)=>io.observe(el)
                    }["RevealObserver.useEffect.scan"])
            }["RevealObserver.useEffect.scan"];
            scan();
            const mo = new MutationObserver(scan);
            mo.observe(document.body, {
                childList: true,
                subtree: true
            });
            return ({
                "RevealObserver.useEffect": ()=>{
                    io.disconnect();
                    mo.disconnect();
                }
            })["RevealObserver.useEffect"];
        }
    }["RevealObserver.useEffect"], []);
    return null;
}
_s(RevealObserver, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = RevealObserver;
var _c;
__turbopack_context__.k.register(_c, "RevealObserver");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/features/auth/useSignedIn.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "useSignedIn",
    ()=>useSignedIn
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/supabase/client.ts [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/supabase/env.ts [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
function useSignedIn() {
    _s();
    const [signedIn, setSignedIn] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useState"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasSupabase"] ? null : false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "useSignedIn.useEffect": ()=>{
            if (!__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["hasSupabase"]) return;
            const { auth } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$client$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createClient"])();
            auth.getSession().then({
                "useSignedIn.useEffect": ({ data })=>setSignedIn(Boolean(data.session))
            }["useSignedIn.useEffect"]);
            const { data } = auth.onAuthStateChange({
                "useSignedIn.useEffect": (_e, session)=>setSignedIn(Boolean(session))
            }["useSignedIn.useEffect"]);
            return ({
                "useSignedIn.useEffect": ()=>data.subscription.unsubscribe()
            })["useSignedIn.useEffect"];
        }
    }["useSignedIn.useEffect"], []);
    return signedIn;
}
_s(useSignedIn, "i3Xi1zVXlkKAcyPt2RFDYJ4n4u4=");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/features/cart/CartBadge.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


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
        className: "group flex items-center gap-2 font-luxe text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-sage",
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
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "inline-block animate-pop",
                        children: count
                    }, count, false, {
                        fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
                        lineNumber: 10,
                        columnNumber: 51
                    }, this),
                    ")"
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
                lineNumber: 10,
                columnNumber: 7
            }, this),
            count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "animate-pop grid size-5 place-items-center rounded-full bg-sage text-[10px] text-white lg:hidden",
                children: count
            }, count, false, {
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
}),"[project]/apps/web/src/features/layout/AccountNav.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "AccountNav",
    ()=>AccountNav
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$CartBadge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/features/cart/CartBadge.tsx [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$auth$2f$useSignedIn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/features/auth/useSignedIn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
;
const icon = "size-[18px] shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5";
const Search = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: icon,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "11",
                cy: "11",
                r: "7"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                lineNumber: 7,
                columnNumber: 116
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "m20 20-3.5-3.5"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                lineNumber: 7,
                columnNumber: 148
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
        lineNumber: 7,
        columnNumber: 22
    }, ("TURBOPACK compile-time value", void 0));
_c = Search;
const User = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: icon,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                cx: "12",
                cy: "8",
                r: "4"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                lineNumber: 8,
                columnNumber: 114
            }, ("TURBOPACK compile-time value", void 0)),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                d: "M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                lineNumber: 8,
                columnNumber: 145
            }, ("TURBOPACK compile-time value", void 0))
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
        lineNumber: 8,
        columnNumber: 20
    }, ("TURBOPACK compile-time value", void 0));
_c1 = User;
const Heart = ()=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
        className: icon,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "1.6",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
            d: "M12 20s-7-4.4-9-9.2C1.7 7.6 4 4.5 7.2 4.5c2 0 3.6 1.2 4.8 2.8 1.2-1.6 2.8-2.8 4.8-2.8 3.2 0 5.5 3.1 4.2 6.3C19 15.6 12 20 12 20Z"
        }, void 0, false, {
            fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
            lineNumber: 9,
            columnNumber: 115
        }, ("TURBOPACK compile-time value", void 0))
    }, void 0, false, {
        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
        lineNumber: 9,
        columnNumber: 21
    }, ("TURBOPACK compile-time value", void 0));
_c2 = Heart;
const navLink = "group flex items-center gap-2 font-luxe text-[11px] uppercase tracking-[0.2em] transition-colors hover:text-sage";
function AccountNav({ locale, t }) {
    _s();
    const signedIn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$auth$2f$useSignedIn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSignedIn"])();
    const L = (p)=>`/${locale}${p}`;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "col-start-3 flex items-center justify-end gap-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: L("/catalog"),
                className: navLink,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Search, {}, void 0, false, {
                        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                        lineNumber: 20,
                        columnNumber: 54
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "hidden lg:inline",
                        children: t.search
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                        lineNumber: 20,
                        columnNumber: 64
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            signedIn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: L("/wishlist"),
                        className: `${navLink} animate-rise hidden sm:flex`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(Heart, {}, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                                lineNumber: 23,
                                columnNumber: 92
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                className: "hidden lg:inline",
                                children: t.wishlist
                            }, void 0, false, {
                                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                                lineNumber: 23,
                                columnNumber: 101
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                        lineNumber: 23,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                        href: L("/orders"),
                        className: `${navLink} animate-rise`,
                        "aria-label": t.profile,
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(User, {}, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                            lineNumber: 24,
                            columnNumber: 98
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                        lineNumber: 24,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: "animate-rise",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$CartBadge$2e$tsx__$5b$app$2d$client$5d$__$28$ecmascript$29$__["CartBadge"], {
                            href: L("/cart"),
                            label: t.cart
                        }, void 0, false, {
                            fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                            lineNumber: 25,
                            columnNumber: 42
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                        lineNumber: 25,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                lineNumber: 22,
                columnNumber: 9
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: L("/login"),
                "aria-busy": signedIn === null,
                className: `group flex items-center gap-2 rounded-full border border-ink/25 px-4 py-2 font-luxe text-[11px] uppercase tracking-[0.2em] transition duration-300 hover:border-sage hover:bg-sage hover:text-white active:scale-95 ${signedIn === null ? "opacity-0" : "animate-rise"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(User, {}, void 0, false, {
                        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                        lineNumber: 30,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        children: t.login
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                        lineNumber: 30,
                        columnNumber: 19
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
                lineNumber: 28,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/layout/AccountNav.tsx",
        lineNumber: 19,
        columnNumber: 5
    }, this);
}
_s(AccountNav, "UjM/AqBg5ihDFEqH80rxMi641Qo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$auth$2f$useSignedIn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSignedIn"]
    ];
});
_c3 = AccountNav;
var _c, _c1, _c2, _c3;
__turbopack_context__.k.register(_c, "Search");
__turbopack_context__.k.register(_c1, "User");
__turbopack_context__.k.register(_c2, "Heart");
__turbopack_context__.k.register(_c3, "AccountNav");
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
                className: "flex items-center gap-1.5 rounded-full px-2.5 py-1 transition hover:bg-white/15 active:scale-95",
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
                className: "animate-drop-in absolute right-0 top-full z-50 mt-2 min-w-40 overflow-hidden rounded-2xl bg-surface p-1.5 text-ink normal-case tracking-normal shadow-raised",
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
}),"[project]/apps/web/src/features/layout/ScrollState.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "ScrollState",
    ()=>ScrollState
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/index.js [app-client] (ecmascript)");
var _s = __turbopack_context__.k.signature();
"use client";
;
function ScrollState() {
    _s();
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$index$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useEffect"])({
        "ScrollState.useEffect": ()=>{
            const on = {
                "ScrollState.useEffect.on": ()=>document.documentElement.toggleAttribute("data-scrolled", window.scrollY > 24)
            }["ScrollState.useEffect.on"];
            on();
            window.addEventListener("scroll", on, {
                passive: true
            });
            return ({
                "ScrollState.useEffect": ()=>window.removeEventListener("scroll", on)
            })["ScrollState.useEffect"];
        }
    }["ScrollState.useEffect"], []);
    return null;
}
_s(ScrollState, "OD7bBpZva5O2jO+Puf00hKivP7c=");
_c = ScrollState;
var _c;
__turbopack_context__.k.register(_c, "ScrollState");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/features/layout/TopLinks.tsx [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "TopLinks",
    ()=>TopLinks
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/compiled/react/jsx-dev-runtime.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$auth$2f$useSignedIn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/features/auth/useSignedIn.ts [app-client] (ecmascript)");
;
var _s = __turbopack_context__.k.signature();
"use client";
;
;
function TopLinks({ locale, track, delivery, help }) {
    _s();
    const signedIn = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$auth$2f$useSignedIn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSignedIn"])();
    const cls = "link-underline hidden pb-0.5 opacity-90 hover:opacity-100 sm:inline";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            signedIn ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/${locale}/orders`,
                className: cls,
                children: track
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/TopLinks.tsx",
                lineNumber: 11,
                columnNumber: 19
            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/${locale}/help/delivery`,
                className: cls,
                children: delivery
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/TopLinks.tsx",
                lineNumber: 11,
                columnNumber: 85
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$compiled$2f$react$2f$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"], {
                href: `/${locale}/help`,
                className: cls,
                children: help
            }, void 0, false, {
                fileName: "[project]/apps/web/src/features/layout/TopLinks.tsx",
                lineNumber: 12,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/apps/web/src/features/layout/TopLinks.tsx",
        lineNumber: 10,
        columnNumber: 5
    }, this);
}
_s(TopLinks, "UjM/AqBg5ihDFEqH80rxMi641Qo=", false, function() {
    return [
        __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$auth$2f$useSignedIn$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["useSignedIn"]
    ];
});
_c = TopLinks;
var _c;
__turbopack_context__.k.register(_c, "TopLinks");
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/lib/supabase/client.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "createClient",
    ()=>createClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createBrowserClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@supabase/ssr/dist/module/createBrowserClient.js [app-client] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/lib/supabase/env.ts [app-client] (ecmascript)");
;
;
const createClient = ()=>(0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$supabase$2f$ssr$2f$dist$2f$module$2f$createBrowserClient$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["createBrowserClient"])(__TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabaseUrl"], __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$lib$2f$supabase$2f$env$2e$ts__$5b$app$2d$client$5d$__$28$ecmascript$29$__["supabaseKey"]);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
}
}),"[project]/apps/web/src/lib/supabase/env.ts [app-client] (ecmascript)",((__turbopack_context__) => {


__turbopack_context__.s([
    "hasSupabase",
    ()=>hasSupabase,
    "supabaseKey",
    ()=>supabaseKey,
    "supabaseUrl",
    ()=>supabaseUrl
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__ = /*#__PURE__*/ __turbopack_context__.i("[project]/node_modules/next/dist/build/polyfills/process.js [app-client] (ecmascript)");
const supabaseUrl = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SUPABASE_URL ?? "";
const supabaseKey = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$build$2f$polyfills$2f$process$2e$js__$5b$app$2d$client$5d$__$28$ecmascript$29$__["default"].env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? "";
const hasSupabase = Boolean(supabaseUrl && supabaseKey);
if (typeof globalThis.$RefreshHelpers$ === 'object' && globalThis.$RefreshHelpers !== null) {
    __turbopack_context__.k.registerExports(__turbopack_context__.m, globalThis.$RefreshHelpers$);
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
})]);})()

//# sourceMappingURL=_0a5umcb9yl9qv._.js.map
module.exports=["[project]/apps/web/src/features/cart/CartBadge.tsx [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "CartBadge",
    ()=>CartBadge
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/apps/web/src/features/cart/store.ts [app-ssr] (ecmascript)");
"use client";
;
;
;
function CartBadge({ href, label }) {
    const count = (0, __TURBOPACK__imported__module__$5b$project$5d2f$apps$2f$web$2f$src$2f$features$2f$cart$2f$store$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useCart"])().reduce((n, l)=>n + l.quantity, 0);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
        href: href,
        className: "eyebrow flex items-center gap-2 text-[11px] tracking-[0.18em] hover:text-sage",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                className: "size-[18px]",
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: "1.6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                        d: "M6 8h12l-1 12H7L6 8Z"
                    }, void 0, false, {
                        fileName: "[project]/apps/web/src/features/cart/CartBadge.tsx",
                        lineNumber: 9,
                        columnNumber: 108
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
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
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
            count > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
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
}),"[project]/apps/web/src/features/cart/store.ts [app-ssr] (ecmascript)",((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "cart",
    ()=>cart,
    "useCart",
    ()=>useCart
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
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
if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
;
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
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useSyncExternalStore"])((cb)=>{
        listeners.add(cb);
        return ()=>listeners.delete(cb);
    }, read, ()=>EMPTY);
}
}),"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)",((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
})];

//# sourceMappingURL=%5Broot-of-the-server%5D__1fz3h06spec28._.js.map
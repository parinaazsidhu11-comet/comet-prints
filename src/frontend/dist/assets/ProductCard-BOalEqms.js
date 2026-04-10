import { c as createLucideIcon, r as reactExports, j as jsxRuntimeExports, Z as Zap, b as Button } from "./index-Bs-LFfwt.js";
import { B as Badge } from "./badge-Bir8n_fv.js";
import { c as categoryLabel, P as ProductCategory } from "./index-CNKIvc1j.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { x: "3", y: "8", width: "18", height: "4", rx: "1", key: "bkv52" }],
  ["path", { d: "M12 8v13", key: "1c76mn" }],
  ["path", { d: "M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7", key: "6wjy6b" }],
  [
    "path",
    {
      d: "M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",
      key: "1ihvrl"
    }
  ]
];
const Gift = createLucideIcon("gift", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "8", cy: "21", r: "1", key: "jimo8o" }],
  ["circle", { cx: "19", cy: "21", r: "1", key: "13723u" }],
  [
    "path",
    {
      d: "M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",
      key: "9zh506"
    }
  ]
];
const ShoppingCart = createLucideIcon("shopping-cart", __iconNode);
const categoryColors = {
  Standard: "bg-primary/10 text-primary",
  Premium: "bg-accent/20 text-foreground",
  Photo: "bg-accent/15 text-foreground",
  Specialty: "bg-secondary text-secondary-foreground",
  Eco: "bg-muted text-muted-foreground",
  "Frames & Gifting": "bg-accent/25 text-foreground"
};
function ProductCard({
  product,
  onOrder,
  featured = false
}) {
  const [imageLoaded, setImageLoaded] = reactExports.useState(false);
  const catLabel = categoryLabel(product.category);
  const catColor = categoryColors[catLabel] ?? "bg-muted text-muted-foreground";
  const priceFormatted = `₹${Number(product.pricePerSheet).toLocaleString("en-IN")} / ${product.category === ProductCategory.frames ? "frame" : "sheet"}`;
  const isFrame = product.category === ProductCategory.frames;
  const gsm = product.weight;
  const showGsmBadge = !isFrame && gsm != null;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "article",
    {
      className: `group relative flex flex-col bg-card rounded-xl border border-border overflow-hidden transition-smooth hover:-translate-y-1 hover:shadow-elevated accent-stripe ${featured ? "ring-2 ring-accent shadow-elevated" : "shadow-subtle"}`,
      "data-ocid": "product-card",
      children: [
        featured && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 right-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent text-accent-foreground text-xs font-semibold px-2 py-0.5 rounded-full", children: "Popular" }) }),
        isFrame && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute top-3 left-3 z-10", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "bg-accent/90 text-accent-foreground text-xs font-semibold px-2 py-0.5 rounded-full", children: "🎁 Gift Perfect" }) }),
        showGsmBadge && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `absolute top-3 z-10 ${featured ? "left-3" : "right-3"}`,
            children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "span",
              {
                className: "inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full shadow-sm border",
                style: {
                  background: "oklch(0.72 0.18 70 / 0.18)",
                  color: "oklch(0.55 0.2 65)",
                  borderColor: "oklch(0.72 0.18 70 / 0.4)"
                },
                children: [
                  gsm,
                  " GSM"
                ]
              }
            )
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative h-44 overflow-hidden bg-muted", children: [
          product.imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
            !imageLoaded && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-muted animate-pulse" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "img",
              {
                src: product.imageUrl,
                alt: product.name,
                className: `w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${imageLoaded ? "opacity-100 image-fade-in" : "opacity-0"}`,
                onLoad: () => setImageLoaded(true)
              }
            )
          ] }),
          !product.imageUrl && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col items-center justify-center h-full gap-2 opacity-60", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-20 bg-card border-2 border-border shadow-premium rounded-sm flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1.5 px-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-border rounded-full w-10" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-border rounded-full w-8" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-border rounded-full w-10" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-1 bg-border rounded-full w-6" })
            ] }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-mono text-muted-foreground tracking-widest uppercase", children: catLabel })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col flex-1 p-5 gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-start justify-between gap-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 flex-wrap mb-2", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Badge,
                {
                  className: `text-xs font-semibold px-2 py-0.5 rounded-full ${catColor}`,
                  children: catLabel
                }
              ),
              showGsmBadge && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "span",
                {
                  className: "inline-flex items-center text-xs font-bold px-2 py-0.5 rounded-full border",
                  style: {
                    background: "oklch(0.72 0.18 70 / 0.12)",
                    color: "oklch(0.52 0.2 65)",
                    borderColor: "oklch(0.72 0.18 70 / 0.35)"
                  },
                  children: [
                    gsm,
                    " GSM"
                  ]
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-base leading-tight", children: product.name })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed flex-1 line-clamp-2", children: product.description }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between pt-1", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-bold text-foreground text-lg", children: priceFormatted }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1 text-accent text-xs font-semibold", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: isFrame ? "Gift ready" : "In minutes" })
            ] })
          ] }),
          onOrder && /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: featured ? "cta" : "primary",
              size: "md",
              className: "w-full mt-1",
              onClick: () => onOrder(product),
              disabled: !product.isAvailable,
              "data-ocid": "product-order-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingCart, { className: "h-4 w-4" }),
                product.isAvailable ? isFrame ? "Order Frame" : "Order Now" : "Unavailable"
              ]
            }
          )
        ] })
      ]
    }
  );
}
export {
  Gift as G,
  ProductCard as P
};

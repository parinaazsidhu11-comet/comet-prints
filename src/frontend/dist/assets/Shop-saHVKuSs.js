import { c as createLucideIcon, j as jsxRuntimeExports, a as cn, u as useSearch, r as reactExports, Z as Zap, L as Link, b as Button, d as LoadingCard } from "./index-Bs-LFfwt.js";
import { B as Badge } from "./badge-Bir8n_fv.js";
import { G as Gift, P as ProductCard } from "./ProductCard-BOalEqms.js";
import { u as useListProducts, a as useFilterProductsByCategory } from "./useBackend-Bhg0bYfv.js";
import { P as ProductCategory, c as categoryLabel, m as motion, a as PRODUCT_CATEGORIES, G as GSM_FILTER_OPTIONS, S as SAMPLE_PRODUCTS } from "./index-CNKIvc1j.js";
import { L as Layers } from "./layers-BzVLJAUj.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
];
const Search = createLucideIcon("search", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["line", { x1: "21", x2: "14", y1: "4", y2: "4", key: "obuewd" }],
  ["line", { x1: "10", x2: "3", y1: "4", y2: "4", key: "1q6298" }],
  ["line", { x1: "21", x2: "12", y1: "12", y2: "12", key: "1iu8h1" }],
  ["line", { x1: "8", x2: "3", y1: "12", y2: "12", key: "ntss68" }],
  ["line", { x1: "21", x2: "16", y1: "20", y2: "20", key: "14d8ph" }],
  ["line", { x1: "12", x2: "3", y1: "20", y2: "20", key: "m0wm8r" }],
  ["line", { x1: "14", x2: "14", y1: "2", y2: "6", key: "14e1ph" }],
  ["line", { x1: "8", x2: "8", y1: "10", y2: "14", key: "1i6ji0" }],
  ["line", { x1: "16", x2: "16", y1: "18", y2: "22", key: "1lctlv" }]
];
const SlidersHorizontal = createLucideIcon("sliders-horizontal", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["circle", { cx: "12", cy: "5", r: "3", key: "rqqgnr" }],
  [
    "path",
    {
      d: "M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z",
      key: "56o5sh"
    }
  ]
];
const Weight = createLucideIcon("weight", __iconNode);
function Input({ className, type, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "input",
    {
      type,
      "data-slot": "input",
      className: cn(
        "file:text-foreground placeholder:text-muted-foreground selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input flex h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        "focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px]",
        "aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive",
        className
      ),
      ...props
    }
  );
}
const ALL_CATEGORY = "all";
function FilterPill({
  label,
  active,
  count,
  dataOcid,
  onClick,
  isFrames,
  isGsm
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "button",
    {
      type: "button",
      onClick,
      "data-ocid": dataOcid,
      className: `inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap ${active ? isGsm ? "bg-accent text-accent-foreground shadow-premium ring-2 ring-accent/40" : isFrames ? "bg-accent text-accent-foreground shadow-premium" : "bg-primary text-primary-foreground shadow-premium" : "bg-card text-muted-foreground border border-border hover:bg-muted hover:text-foreground"}`,
      children: [
        isFrames && /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-3.5 w-3.5" }),
        isGsm && active && /* @__PURE__ */ jsxRuntimeExports.jsx(Weight, { className: "h-3.5 w-3.5" }),
        label,
        count !== void 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
          "span",
          {
            className: `text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center ${active ? "bg-primary-foreground/20 text-primary-foreground" : "bg-muted text-muted-foreground"}`,
            children: count
          }
        )
      ]
    }
  );
}
function EmptyState({
  query,
  onClear
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-24 px-6 text-center",
      "data-ocid": "shop-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-10 w-10 text-muted-foreground" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-foreground text-xl mb-2", children: "No papers found" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm max-w-xs mb-6", children: query ? `No results for "${query}". Try a different name or clear your search.` : "No papers match the selected filter. Try selecting a different category or weight." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Button, { variant: "secondary", size: "sm", onClick: onClear, children: "Clear filters" })
      ]
    }
  );
}
const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"];
function SkeletonGrid() {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(jsxRuntimeExports.Fragment, { children: SKELETON_KEYS.map((k) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "space-y-0 rounded-xl overflow-hidden border border-border bg-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-44 bg-muted animate-pulse" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(LoadingCard, {})
      ]
    },
    k
  )) });
}
function mergeWithSamples(backendProducts, fallback) {
  if (backendProducts.length > 0) return backendProducts;
  return fallback.map((p, i) => ({ ...p, id: BigInt(i + 1) }));
}
function Shop() {
  const { category: searchCategory } = useSearch({ from: "/shop" });
  const initialCategory = searchCategory === "frames" ? ProductCategory.frames : ALL_CATEGORY;
  const [activeCategory, setActiveCategory] = reactExports.useState(initialCategory);
  const [activeGsm, setActiveGsm] = reactExports.useState(null);
  const [search, setSearch] = reactExports.useState("");
  const { data: allProducts = [], isLoading: loadingAll } = useListProducts();
  const { data: catProducts = [], isLoading: loadingCat } = useFilterProductsByCategory(
    activeCategory !== ALL_CATEGORY ? activeCategory : null
  );
  const isLoading = activeCategory === ALL_CATEGORY ? loadingAll : loadingCat;
  const isFramesActive = activeCategory === ProductCategory.frames;
  const allBaseProducts = reactExports.useMemo(
    () => mergeWithSamples(allProducts, SAMPLE_PRODUCTS),
    [allProducts]
  );
  const baseProducts = reactExports.useMemo(() => {
    if (activeCategory === ALL_CATEGORY) return allBaseProducts;
    const backendFiltered = catProducts.length > 0 ? catProducts : allBaseProducts.filter((p) => p.category === activeCategory);
    return backendFiltered;
  }, [allBaseProducts, catProducts, activeCategory]);
  const displayProducts = reactExports.useMemo(() => {
    let filtered = baseProducts;
    if (activeGsm !== null) {
      filtered = filtered.filter((p) => {
        const w = p.weight;
        return w === activeGsm;
      });
    }
    if (!search.trim()) return filtered;
    const q = search.toLowerCase();
    return filtered.filter(
      (p) => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q) || categoryLabel(p.category).toLowerCase().includes(q)
    );
  }, [baseProducts, search, activeGsm]);
  const countForCategory = (cat) => allBaseProducts.filter((p) => p.category === cat).length;
  const countForGsm = (gsm) => allBaseProducts.filter((p) => p.weight === gsm).length;
  function handleClearFilters() {
    setActiveCategory(ALL_CATEGORY);
    setActiveGsm(null);
    setSearch("");
  }
  function handleOrder(product) {
    window.location.href = `/order?productId=${product.id.toString()}`;
  }
  const hasActiveFilters = activeCategory !== ALL_CATEGORY || activeGsm !== null || search.trim() !== "";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 14 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.4 },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "inline-flex items-center gap-1.5 text-accent text-xs font-bold uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3" }),
              "Delivered in minutes"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-foreground text-3xl sm:text-4xl lg:text-5xl tracking-tight", children: isFramesActive ? "Frames & Gifting" : "Our Premium Papers" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base sm:text-lg mt-3 max-w-xl leading-relaxed", children: isFramesActive ? "Beautiful frames for every memory — from classic wood to modern acrylic. Perfect for gifting." : "Curated collection of high-quality print media — from everyday office bonds to gallery-grade photo stocks." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          transition: { delay: 0.2, duration: 0.4 },
          className: "flex items-center gap-2 shrink-0",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              SlidersHorizontal,
              {
                className: "h-4 w-4 text-muted-foreground",
                "aria-hidden": "true"
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "span",
              {
                className: "text-sm text-muted-foreground font-medium",
                "data-ocid": "paper-count",
                "aria-live": "polite",
                children: isLoading ? "Loading…" : `Showing ${displayProducts.length} of ${allBaseProducts.length} items`
              }
            )
          ]
        }
      )
    ] }) }) }),
    isFramesActive && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.section,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "border-b border-border",
        style: {
          background: "linear-gradient(135deg, oklch(0.22 0.04 255), oklch(0.18 0.05 50))"
        },
        "data-ocid": "frames-banner",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "text-3xl", children: "🎁" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-bold text-white text-lg", children: "Perfect for Gifting" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "p",
              {
                className: "text-sm font-body",
                style: { color: "oklch(0.8 0.04 70)" },
                children: "Every frame comes gift-ready — premium finish, delivered to your door."
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/order", className: "ml-auto shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              size: "sm",
              className: "font-body font-semibold rounded-xl transition-smooth",
              style: {
                background: "oklch(0.72 0.18 70)",
                color: "oklch(0.16 0.06 255)"
              },
              "data-ocid": "frames-banner-order-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Gift, { className: "h-3.5 w-3.5 mr-1.5" }),
                "Order a Frame"
              ]
            }
          ) })
        ] })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "section",
      {
        className: "bg-card border-b border-border sticky top-0 z-20 shadow-subtle",
        "aria-label": "Product filters",
        children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col gap-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col sm:flex-row gap-3 sm:gap-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative w-full sm:max-w-xs", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Search,
                {
                  className: "absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none",
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                Input,
                {
                  type: "search",
                  placeholder: "Search papers & frames…",
                  value: search,
                  onChange: (e) => setSearch(e.target.value),
                  className: "pl-9 bg-background border-input",
                  "data-ocid": "search-input",
                  "aria-label": "Search papers by name or description"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "flex items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0 flex-1 border-0 p-0 m-0", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Filter by category" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterPill,
                {
                  label: "All",
                  active: activeCategory === ALL_CATEGORY,
                  count: allBaseProducts.length,
                  dataOcid: "filter-all",
                  onClick: () => setActiveCategory(ALL_CATEGORY)
                }
              ),
              PRODUCT_CATEGORIES.map((cat) => /* @__PURE__ */ jsxRuntimeExports.jsx(
                FilterPill,
                {
                  label: cat === ProductCategory.frames ? "Frames" : categoryLabel(cat),
                  active: activeCategory === cat,
                  count: countForCategory(cat),
                  dataOcid: `filter-${categoryLabel(cat).toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
                  onClick: () => setActiveCategory(cat),
                  isFrames: cat === ProductCategory.frames
                },
                cat
              ))
            ] })
          ] }),
          !isFramesActive && /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { className: "flex items-center gap-2 overflow-x-auto pb-0.5 border-0 p-0 m-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "sr-only", children: "Filter by GSM weight" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-semibold text-muted-foreground whitespace-nowrap flex items-center gap-1 mr-1", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Weight, { className: "h-3 w-3" }),
              "Weight:"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              FilterPill,
              {
                label: "All Weights",
                active: activeGsm === null,
                dataOcid: "filter-gsm-all",
                onClick: () => setActiveGsm(null),
                isGsm: true
              }
            ),
            GSM_FILTER_OPTIONS.map((gsm) => /* @__PURE__ */ jsxRuntimeExports.jsx(
              FilterPill,
              {
                label: `${gsm} GSM`,
                active: activeGsm === gsm,
                count: countForGsm(gsm),
                dataOcid: `filter-gsm-${gsm}`,
                onClick: () => setActiveGsm(activeGsm === gsm ? null : gsm),
                isGsm: true
              },
              gsm
            ))
          ] })
        ] }) })
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10", children: [
      hasActiveFilters && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "div",
        {
          className: "flex items-center gap-2 mb-6 flex-wrap",
          "aria-live": "polite",
          children: [
            activeCategory !== ALL_CATEGORY && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                className: "bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-primary/20 transition-smooth",
                onClick: () => setActiveCategory(ALL_CATEGORY),
                "data-ocid": "active-filter-badge",
                children: [
                  activeCategory === ProductCategory.frames ? "Frames & Gifting" : categoryLabel(activeCategory),
                  " ",
                  "×"
                ]
              }
            ),
            activeGsm !== null && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                className: "bg-accent/15 text-accent border border-accent/30 cursor-pointer hover:bg-accent/25 transition-smooth font-bold",
                onClick: () => setActiveGsm(null),
                "data-ocid": "active-gsm-filter-badge",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Weight, { className: "h-3 w-3 mr-1" }),
                  activeGsm,
                  " GSM ×"
                ]
              }
            ),
            search.trim() && /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Badge,
              {
                className: "bg-accent/10 text-accent border border-accent/20 cursor-pointer hover:bg-accent/20 transition-smooth",
                onClick: () => setSearch(""),
                "data-ocid": "search-filter-badge",
                children: [
                  '"',
                  search,
                  '" ×'
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
              displayProducts.length,
              " result",
              displayProducts.length !== 1 ? "s" : ""
            ] })
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(SkeletonGrid, {}) }) : displayProducts.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { query: search, onClear: handleClearFilters }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "product-grid",
          children: displayProducts.map((product, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
            motion.div,
            {
              initial: { opacity: 0, y: 16 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: i * 0.06, duration: 0.4 },
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                ProductCard,
                {
                  product,
                  onOrder: handleOrder,
                  featured: product.category === ProductCategory.premium && i === 0
                }
              )
            },
            product.id.toString()
          ))
        }
      )
    ] }),
    !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-muted/40 border-t border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-display font-semibold text-foreground text-lg", children: "Can't find what you need?" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mt-1", children: "We source specialist media on demand — contact us for custom requirements." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 shrink-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-accent font-bold text-sm", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "All orders in minutes" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/order", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "cta",
            size: "md",
            "data-ocid": "shop-custom-order-btn",
            children: "Place Custom Order"
          }
        ) })
      ] })
    ] }) })
  ] });
}
export {
  Shop as default
};

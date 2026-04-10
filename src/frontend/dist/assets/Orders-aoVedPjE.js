import { c as createLucideIcon, f as useAuth, r as reactExports, j as jsxRuntimeExports, P as Package, L as Link, b as Button, Z as Zap } from "./index-Bs-LFfwt.js";
import { B as Badge } from "./badge-Bir8n_fv.js";
import { S as Skeleton, O as OrderStatusBadge } from "./OrderStatusBadge-1aiMpv_8.js";
import { O as OrderStatus, m as motion, S as SAMPLE_PRODUCTS } from "./index-CNKIvc1j.js";
import { c as useGetMyOrders } from "./useBackend-Bhg0bYfv.js";
import { C as Clock, A as ArrowRight } from "./clock-C-smmHlw.js";
import { C as CircleCheck } from "./circle-check-BwNbeR-b.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z", key: "hou9p0" }],
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M16 10a4 4 0 0 1-8 0", key: "1ltviw" }]
];
const ShoppingBag = createLucideIcon("shopping-bag", __iconNode);
const ACTIVE_STATUSES = /* @__PURE__ */ new Set([
  OrderStatus.processing,
  OrderStatus.printing,
  OrderStatus.readyForPickup,
  OrderStatus.outForDelivery
]);
function productNameById(productId) {
  const idx = Number(productId);
  if (idx < SAMPLE_PRODUCTS.length) return SAMPLE_PRODUCTS[idx].name;
  return `Paper #${productId}`;
}
function formatDate(timestamp) {
  const ms = Number(timestamp) / 1e6;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  }).format(new Date(ms));
}
function formatCost(quantity, productId) {
  const idx = Number(productId);
  const price = idx < SAMPLE_PRODUCTS.length ? Number(SAMPLE_PRODUCTS[idx].pricePerSheet) : 0;
  const total = Number(quantity) * price;
  return `₹${(total / 100).toFixed(2)}`;
}
function OrderSkeletonRow() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4 px-6 py-4 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-10 rounded-lg shrink-0" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 space-y-2", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-32" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-28 rounded-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-24 rounded-lg" })
  ] });
}
function OrderRow({ order, index }) {
  const productName = productNameById(order.productId);
  const cost = formatCost(order.quantity, order.productId);
  const date = formatDate(order.createdAt);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 8 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: index * 0.06, duration: 0.25 },
      className: "flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-6 py-4 border-b border-border last:border-0 hover:bg-muted/30 transition-smooth",
      "data-ocid": "order-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-5 w-5 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display font-semibold text-sm text-foreground truncate", children: productName }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs", children: [
              order.quantity.toString(),
              " sheet",
              order.quantity !== 1n ? "s" : ""
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap items-center gap-2 mt-0.5", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-muted-foreground text-xs font-mono", children: [
              "#",
              order.id.toString()
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: date }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-xs", children: "·" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-foreground text-xs font-semibold", children: cost })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 shrink-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(OrderStatusBadge, { status: order.status }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/orders/$id", params: { id: order.id.toString() }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              className: "inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium border border-border rounded-lg hover:border-accent hover:text-accent transition-smooth bg-card text-foreground cursor-pointer",
              "data-ocid": "order-view-details-btn",
              children: [
                "View",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3 w-3" })
              ]
            }
          ) })
        ] })
      ]
    }
  );
}
function EmptyState({ filter }) {
  const messages = {
    all: {
      title: "No orders yet",
      description: "Your premium printouts are just minutes away."
    },
    active: {
      title: "No active orders",
      description: "All caught up! Place a new order to get started."
    },
    completed: {
      title: "No completed orders",
      description: "Completed orders will appear here once delivered."
    }
  };
  const { title, description } = messages[filter];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, scale: 0.97 },
      animate: { opacity: 1, scale: 1 },
      transition: { duration: 0.3 },
      className: "flex flex-col items-center justify-center py-20 px-6 text-center",
      "data-ocid": "orders-empty-state",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-8 w-8 text-accent" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: title }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-xs", children: description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/shop", search: { category: void 0 }, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "cta", size: "md", "data-ocid": "orders-shop-link", children: [
          "Browse Papers",
          /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
        ] }) })
      ]
    }
  );
}
function LoginPrompt({
  onLogin,
  isLoggingIn
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-24 px-6 text-center",
      "data-ocid": "orders-login-prompt",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-8 w-8 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Sign in to view your orders" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-xs", children: "Track your printout orders and delivery status in real time." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "cta",
            size: "md",
            onClick: onLogin,
            loading: isLoggingIn,
            "data-ocid": "orders-login-btn",
            children: "Sign In with Internet Identity"
          }
        )
      ]
    }
  );
}
function Orders() {
  const { isAuthenticated, isLoggingIn, login } = useAuth();
  const { data: orders = [], isLoading } = useGetMyOrders();
  const [activeTab, setActiveTab] = reactExports.useState("all");
  const tabs = [
    {
      key: "all",
      label: "All Orders",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-3.5 w-3.5" })
    },
    { key: "active", label: "Active", icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-3.5 w-3.5" }) },
    {
      key: "completed",
      label: "Completed",
      icon: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-3.5 w-3.5" })
    }
  ];
  const filteredOrders = orders.filter((o) => {
    if (activeTab === "active") return ACTIVE_STATUSES.has(o.status);
    if (activeTab === "completed") return o.status === OrderStatus.delivered;
    return true;
  });
  const tabCount = (key) => {
    if (key === "all") return orders.length;
    if (key === "active")
      return orders.filter((o) => ACTIVE_STATUSES.has(o.status)).length;
    return orders.filter((o) => o.status === OrderStatus.delivered).length;
  };
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-8", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 flex-wrap", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-5 w-5 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground leading-tight", children: "My Orders" }),
        isAuthenticated && orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-sm mt-0.5", children: [
          orders.length,
          " order",
          orders.length !== 1 ? "s" : "",
          " placed"
        ] })
      ] }),
      isAuthenticated && orders.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "outline",
            className: "bg-accent/10 text-accent border-accent/30 font-semibold",
            "data-ocid": "orders-count-badge",
            children: orders.length
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/order", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Button,
          {
            variant: "cta",
            size: "sm",
            "data-ocid": "orders-new-order-btn",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5" }),
              "New Order"
            ]
          }
        ) })
      ] })
    ] }) }) }),
    !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-3xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPrompt, { onLogin: login, isLoggingIn }) }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 py-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "flex items-center gap-1 p-1 bg-muted/50 rounded-xl mb-6 border border-border",
          role: "tablist",
          "aria-label": "Order filters",
          "data-ocid": "orders-tab-filter",
          children: tabs.map((tab) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
            "button",
            {
              type: "button",
              role: "tab",
              "aria-selected": activeTab === tab.key,
              onClick: () => setActiveTab(tab.key),
              className: `flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium transition-smooth cursor-pointer ${activeTab === tab.key ? "bg-card text-foreground shadow-subtle border border-border" : "text-muted-foreground hover:text-foreground"}`,
              "data-ocid": `orders-tab-${tab.key}`,
              children: [
                tab.icon,
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: tab.label }),
                tabCount(tab.key) > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "span",
                  {
                    className: `ml-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${activeTab === tab.key ? "bg-accent/15 text-accent" : "bg-muted text-muted-foreground"}`,
                    children: tabCount(tab.key)
                  }
                )
              ]
            },
            tab.key
          ))
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "bg-card border border-border rounded-2xl overflow-hidden shadow-subtle", children: isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(OrderSkeletonRow, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OrderSkeletonRow, {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx(OrderSkeletonRow, {})
      ] }) : filteredOrders.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx(EmptyState, { filter: activeTab }) : filteredOrders.map((order, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(OrderRow, { order, index: i }, order.id.toString())) })
    ] })
  ] });
}
export {
  Orders as default
};

import { c as createLucideIcon, h as useParams, f as useAuth, j as jsxRuntimeExports, L as Link, P as Package, b as Button, Z as Zap } from "./index-Bs-LFfwt.js";
import { O as OrderStatusBadge, S as Skeleton } from "./OrderStatusBadge-1aiMpv_8.js";
import { O as OrderStatus, m as motion, S as SAMPLE_PRODUCTS, s as statusLabel } from "./index-CNKIvc1j.js";
import { d as useGetOrder } from "./useBackend-Bhg0bYfv.js";
import { U as User, F as FileText } from "./user-Bbn1d9iu.js";
import { L as Layers } from "./layers-BzVLJAUj.js";
import { C as CircleCheck } from "./circle-check-BwNbeR-b.js";
import "./badge-Bir8n_fv.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
  ["path", { d: "M19 12H5", key: "x3x0zl" }]
];
const ArrowLeft = createLucideIcon("arrow-left", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }]];
const Circle = createLucideIcon("circle", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M6 3h12", key: "ggurg9" }],
  ["path", { d: "M6 8h12", key: "6g4wlu" }],
  ["path", { d: "m6 13 8.5 8", key: "u1kupk" }],
  ["path", { d: "M6 13h3", key: "wdp6ag" }],
  ["path", { d: "M9 13c6.667 0 6.667-10 0-10", key: "1nkvk2" }]
];
const IndianRupee = createLucideIcon("indian-rupee", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
      key: "1r0f0z"
    }
  ],
  ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }]
];
const MapPin = createLucideIcon("map-pin", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384",
      key: "9njp5v"
    }
  ]
];
const Phone = createLucideIcon("phone", __iconNode);
const TIMELINE_STEPS = [
  OrderStatus.processing,
  OrderStatus.printing,
  OrderStatus.readyForPickup,
  OrderStatus.outForDelivery,
  OrderStatus.delivered
];
const STEP_DESCRIPTIONS = {
  [OrderStatus.processing]: "Order received and queued for printing",
  [OrderStatus.printing]: "Your document is being printed on premium paper",
  [OrderStatus.readyForPickup]: "Print complete — ready for dispatch",
  [OrderStatus.outForDelivery]: "Out with our delivery partner",
  [OrderStatus.delivered]: "Delivered to your address"
};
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
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(ms));
}
function formatCost(quantity, productId) {
  const idx = Number(productId);
  const price = idx < SAMPLE_PRODUCTS.length ? Number(SAMPLE_PRODUCTS[idx].pricePerSheet) : 0;
  const total = Number(quantity) * price;
  return `₹${(total / 100).toFixed(2)}`;
}
function DetailRow({
  icon,
  label,
  value
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 py-3 border-b border-border last:border-0", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5", children: icon }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-xs mb-0.5", children: label }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-sm font-medium break-words", children: value })
    ] })
  ] });
}
function StatusTimeline({ currentStatus }) {
  const currentIdx = TIMELINE_STEPS.indexOf(currentStatus);
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "ul",
    {
      className: "space-y-0",
      "data-ocid": "order-status-timeline",
      "aria-label": "Order status timeline",
      children: TIMELINE_STEPS.map((step, idx) => {
        const isCompleted = idx < currentIdx;
        const isCurrent = idx === currentIdx;
        const isPending = idx > currentIdx;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.li,
          {
            initial: { opacity: 0, x: -8 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: idx * 0.07, duration: 0.25 },
            className: "relative flex gap-4",
            "aria-current": isCurrent ? "step" : void 0,
            children: [
              idx < TIMELINE_STEPS.length - 1 && /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: `absolute left-4 top-8 w-0.5 h-full z-0 transition-colors duration-500 ${isCompleted ? "bg-primary" : "bg-border"}`,
                  "aria-hidden": "true"
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "relative z-10 shrink-0", children: isCompleted ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full bg-primary flex items-center justify-center shadow-sm", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "h-4 w-4 text-primary-foreground" }) }) : isCurrent ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full bg-accent flex items-center justify-center shadow-sm ring-4 ring-accent/20", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-2.5 w-2.5 rounded-full bg-accent-foreground" }) }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-8 w-8 rounded-full border-2 border-border bg-background flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Circle, { className: "h-3 w-3 text-muted-foreground" }) }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "pb-6 min-w-0", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-sm font-semibold leading-tight ${isCurrent ? "text-accent" : isCompleted ? "text-primary" : "text-muted-foreground"}`,
                    children: statusLabel(step)
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: `text-xs mt-0.5 ${isPending ? "text-muted-foreground/60" : "text-muted-foreground"}`,
                    children: STEP_DESCRIPTIONS[step]
                  }
                )
              ] })
            ]
          },
          step
        );
      })
    }
  );
}
function DetailSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-5", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-32 mb-2" }),
      [1, 2, 3, 4, 5, 6].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 py-1", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded-lg shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-20" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-48" })
        ] })
      ] }, i))
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "bg-card border border-border rounded-2xl p-6 space-y-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-40 mb-2" }),
      [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-8 w-8 rounded-full shrink-0" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-1 flex-1", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-36" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-3 w-52" })
        ] })
      ] }, i))
    ] })
  ] });
}
function LoginPrompt({
  onLogin,
  isLoggingIn
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex flex-col items-center justify-center py-24 px-6 text-center",
      "data-ocid": "order-detail-login-prompt",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-8 w-8 text-primary" }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Sign in to view order details" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6 max-w-xs", children: "You need to be signed in to view this order." }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Button,
          {
            variant: "cta",
            size: "md",
            onClick: onLogin,
            loading: isLoggingIn,
            "data-ocid": "order-detail-login-btn",
            children: "Sign In with Internet Identity"
          }
        )
      ]
    }
  );
}
function OrderView({ order }) {
  const productName = productNameById(order.productId);
  const cost = formatCost(order.quantity, order.productId);
  const createdDate = formatDate(order.createdAt);
  const isActive = order.status === OrderStatus.printing || order.status === OrderStatus.outForDelivery;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-5", children: [
    isActive && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -8 },
        animate: { opacity: 1, y: 0 },
        className: "flex items-center gap-2.5 px-4 py-3 bg-accent/10 border border-accent/25 rounded-xl text-accent text-sm font-semibold",
        "data-ocid": "order-urgency-bar",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 shrink-0" }),
          order.status === OrderStatus.printing ? "Your printout is being prepared right now!" : "On its way — arriving in minutes!"
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        className: "bg-card border border-border rounded-2xl overflow-hidden shadow-subtle",
        "aria-labelledby": "order-info-heading",
        "data-ocid": "order-detail-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              id: "order-info-heading",
              className: "font-display font-semibold text-sm text-foreground",
              children: "Order Information"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 divide-y divide-border", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-4 w-4 text-muted-foreground" }),
                label: "Customer",
                value: order.customerName
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Phone, { className: "h-4 w-4 text-muted-foreground" }),
                label: "Phone",
                value: order.phone
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(MapPin, { className: "h-4 w-4 text-muted-foreground" }),
                label: "Delivery Address",
                value: order.deliveryAddress
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Layers, { className: "h-4 w-4 text-muted-foreground" }),
                label: "Paper Type",
                value: productName
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-muted-foreground" }),
                label: "Quantity",
                value: `${order.quantity.toString()} sheet${order.quantity !== 1n ? "s" : ""}`
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(IndianRupee, { className: "h-4 w-4 text-muted-foreground" }),
                label: "Total Cost",
                value: cost
              }
            ),
            order.printFileRef && /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(FileText, { className: "h-4 w-4 text-muted-foreground" }),
                label: "Print File",
                value: order.printFileRef
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              DetailRow,
              {
                icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-4 w-4 text-muted-foreground" }),
                label: "Ordered On",
                value: createdDate
              }
            )
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.section,
      {
        initial: { opacity: 0, y: 12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3, delay: 0.1 },
        className: "bg-card border border-border rounded-2xl overflow-hidden shadow-subtle",
        "aria-labelledby": "status-timeline-heading",
        "data-ocid": "order-status-timeline-card",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 py-4 border-b border-border bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
            "h2",
            {
              id: "status-timeline-heading",
              className: "font-display font-semibold text-sm text-foreground",
              children: "Delivery Timeline"
            }
          ) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-6 pt-5 pb-2", children: /* @__PURE__ */ jsxRuntimeExports.jsx(StatusTimeline, { currentStatus: order.status }) })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-3 flex-wrap pb-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          variant: "secondary",
          size: "md",
          "data-ocid": "order-detail-back-btn",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            "All Orders"
          ]
        }
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/order", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { variant: "cta", size: "md", "data-ocid": "order-detail-reorder-btn", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4" }),
        "Order Again"
      ] }) })
    ] })
  ] });
}
function OrderDetail() {
  const { id } = useParams({ from: "/orders/$id" });
  const orderId = BigInt(id ?? "0");
  const { isAuthenticated, isLoggingIn, login } = useAuth();
  const { data: order, isLoading } = useGetOrder(
    isAuthenticated ? orderId : null
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border shadow-subtle", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "max-w-2xl mx-auto px-4 sm:px-6 py-5", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Link,
        {
          to: "/orders",
          className: "inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-smooth mb-3",
          "data-ocid": "order-detail-back-link",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
            "My Orders"
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-4 flex-wrap", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display font-bold text-2xl text-foreground leading-tight", children: "Order Details" }),
        order && /* @__PURE__ */ jsxRuntimeExports.jsx(OrderStatusBadge, { status: order.status })
      ] }),
      order && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-muted-foreground text-xs mt-1 font-mono", children: [
        "#",
        order.id.toString()
      ] })
    ] }) }),
    !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "max-w-2xl mx-auto px-4 sm:px-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LoginPrompt, { onLogin: login, isLoggingIn }) }) : isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(DetailSkeleton, {}) : !order ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-24 px-6 text-center",
        "data-ocid": "order-not-found",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-5", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Package, { className: "h-8 w-8 text-muted-foreground" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-bold text-xl text-foreground mb-2", children: "Order not found" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm mb-6", children: "This order may not exist or belongs to another account." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/orders", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              variant: "secondary",
              size: "md",
              "data-ocid": "order-not-found-back-btn",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowLeft, { className: "h-4 w-4" }),
                "Back to My Orders"
              ]
            }
          ) })
        ]
      }
    ) : /* @__PURE__ */ jsxRuntimeExports.jsx(OrderView, { order })
  ] });
}
export {
  OrderDetail as default
};

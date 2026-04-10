import { j as jsxRuntimeExports, a as cn } from "./index-Bs-LFfwt.js";
import { B as Badge } from "./badge-Bir8n_fv.js";
import { s as statusLabel, O as OrderStatus } from "./index-CNKIvc1j.js";
function Skeleton({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      "data-slot": "skeleton",
      className: cn("bg-accent animate-pulse rounded-md", className),
      ...props
    }
  );
}
function statusVariant(status) {
  const map = {
    [OrderStatus.processing]: "bg-amber-100 text-amber-800 border-amber-200",
    [OrderStatus.printing]: "bg-accent/15 text-accent-foreground border-accent/30",
    [OrderStatus.readyForPickup]: "bg-primary/10 text-primary border-primary/30",
    [OrderStatus.outForDelivery]: "bg-primary/20 text-primary border-primary/40",
    [OrderStatus.delivered]: "bg-emerald-100 text-emerald-800 border-emerald-200"
  };
  return map[status] ?? "bg-muted text-muted-foreground border-border";
}
function statusIcon(status) {
  const map = {
    [OrderStatus.processing]: "⏳",
    [OrderStatus.printing]: "🖨",
    [OrderStatus.readyForPickup]: "✓",
    [OrderStatus.outForDelivery]: "🚀",
    [OrderStatus.delivered]: "✅"
  };
  return map[status] ?? "•";
}
function OrderStatusBadge({
  status,
  className = ""
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    Badge,
    {
      variant: "outline",
      className: `inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border ${statusVariant(status)} ${className}`,
      "data-ocid": "order-status-badge",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { "aria-hidden": "true", children: statusIcon(status) }),
        statusLabel(status)
      ]
    }
  );
}
export {
  OrderStatusBadge as O,
  Skeleton as S
};

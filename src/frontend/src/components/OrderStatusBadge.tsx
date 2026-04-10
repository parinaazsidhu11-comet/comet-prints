import { Badge } from "@/components/ui/badge";
import { OrderStatus } from "../backend";
import type { OrderStatus as OrderStatusType } from "../types";
import { statusLabel } from "../types";

interface OrderStatusBadgeProps {
  status: OrderStatusType;
  className?: string;
}

function statusVariant(status: OrderStatusType): string {
  const map: Record<string, string> = {
    [OrderStatus.processing]: "bg-amber-100 text-amber-800 border-amber-200",
    [OrderStatus.printing]:
      "bg-accent/15 text-accent-foreground border-accent/30",
    [OrderStatus.readyForPickup]:
      "bg-primary/10 text-primary border-primary/30",
    [OrderStatus.outForDelivery]:
      "bg-primary/20 text-primary border-primary/40",
    [OrderStatus.delivered]:
      "bg-emerald-100 text-emerald-800 border-emerald-200",
  };
  return map[status] ?? "bg-muted text-muted-foreground border-border";
}

function statusIcon(status: OrderStatusType): string {
  const map: Record<string, string> = {
    [OrderStatus.processing]: "⏳",
    [OrderStatus.printing]: "🖨",
    [OrderStatus.readyForPickup]: "✓",
    [OrderStatus.outForDelivery]: "🚀",
    [OrderStatus.delivered]: "✅",
  };
  return map[status] ?? "•";
}

export function OrderStatusBadge({
  status,
  className = "",
}: OrderStatusBadgeProps) {
  return (
    <Badge
      variant="outline"
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold border ${statusVariant(status)} ${className}`}
      data-ocid="order-status-badge"
    >
      <span aria-hidden="true">{statusIcon(status)}</span>
      {statusLabel(status)}
    </Badge>
  );
}

import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  CheckCircle2,
  Circle,
  FileText,
  IndianRupee,
  Layers,
  MapPin,
  Package,
  Phone,
  User,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { OrderStatus } from "../backend";
import { Button } from "../components/Button";
import { OrderStatusBadge } from "../components/OrderStatusBadge";
import { useAuth } from "../hooks/useAuth";
import { useGetOrder } from "../hooks/useBackend";
import type { Order, OrderStatus as OrderStatusType } from "../types";
import { SAMPLE_PRODUCTS, statusLabel } from "../types";

// ─── Timeline data ─────────────────────────────────────────────────────
const TIMELINE_STEPS: OrderStatusType[] = [
  OrderStatus.processing,
  OrderStatus.printing,
  OrderStatus.readyForPickup,
  OrderStatus.outForDelivery,
  OrderStatus.delivered,
];

const STEP_DESCRIPTIONS: Record<string, string> = {
  [OrderStatus.processing]: "Order received and queued for printing",
  [OrderStatus.printing]: "Your document is being printed on premium paper",
  [OrderStatus.readyForPickup]: "Print complete — ready for dispatch",
  [OrderStatus.outForDelivery]: "Out with our delivery partner",
  [OrderStatus.delivered]: "Delivered to your address",
};

// ─── Helpers ───────────────────────────────────────────────────────────
function productNameById(productId: bigint): string {
  const idx = Number(productId);
  if (idx < SAMPLE_PRODUCTS.length) return SAMPLE_PRODUCTS[idx].name;
  return `Paper #${productId}`;
}

function formatDate(timestamp: bigint): string {
  const ms = Number(timestamp) / 1_000_000;
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(ms));
}

function formatCost(quantity: bigint, productId: bigint): string {
  const idx = Number(productId);
  const price =
    idx < SAMPLE_PRODUCTS.length
      ? Number(SAMPLE_PRODUCTS[idx].pricePerSheet)
      : 0;
  const total = Number(quantity) * price;
  return `₹${(total / 100).toFixed(2)}`;
}

// ─── Detail row ────────────────────────────────────────────────────────
function DetailRow({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 py-3 border-b border-border last:border-0">
      <div className="h-8 w-8 rounded-lg bg-muted flex items-center justify-center shrink-0 mt-0.5">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-muted-foreground text-xs mb-0.5">{label}</p>
        <p className="text-foreground text-sm font-medium break-words">
          {value}
        </p>
      </div>
    </div>
  );
}

// ─── Status Timeline ────────────────────────────────────────────────────
function StatusTimeline({ currentStatus }: { currentStatus: OrderStatusType }) {
  const currentIdx = TIMELINE_STEPS.indexOf(currentStatus);

  return (
    <ul
      className="space-y-0"
      data-ocid="order-status-timeline"
      aria-label="Order status timeline"
    >
      {TIMELINE_STEPS.map((step, idx) => {
        const isCompleted = idx < currentIdx;
        const isCurrent = idx === currentIdx;
        const isPending = idx > currentIdx;

        return (
          <motion.li
            key={step}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.07, duration: 0.25 }}
            className="relative flex gap-4"
            aria-current={isCurrent ? "step" : undefined}
          >
            {/* Connector line */}
            {idx < TIMELINE_STEPS.length - 1 && (
              <div
                className={`absolute left-4 top-8 w-0.5 h-full z-0 transition-colors duration-500 ${
                  isCompleted ? "bg-primary" : "bg-border"
                }`}
                aria-hidden="true"
              />
            )}

            {/* Step indicator */}
            <div className="relative z-10 shrink-0">
              {isCompleted ? (
                <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center shadow-sm">
                  <CheckCircle2 className="h-4 w-4 text-primary-foreground" />
                </div>
              ) : isCurrent ? (
                <div className="h-8 w-8 rounded-full bg-accent flex items-center justify-center shadow-sm ring-4 ring-accent/20">
                  <div className="h-2.5 w-2.5 rounded-full bg-accent-foreground" />
                </div>
              ) : (
                <div className="h-8 w-8 rounded-full border-2 border-border bg-background flex items-center justify-center">
                  <Circle className="h-3 w-3 text-muted-foreground" />
                </div>
              )}
            </div>

            {/* Step text */}
            <div className="pb-6 min-w-0">
              <p
                className={`text-sm font-semibold leading-tight ${
                  isCurrent
                    ? "text-accent"
                    : isCompleted
                      ? "text-primary"
                      : "text-muted-foreground"
                }`}
              >
                {statusLabel(step)}
              </p>
              <p
                className={`text-xs mt-0.5 ${
                  isPending
                    ? "text-muted-foreground/60"
                    : "text-muted-foreground"
                }`}
              >
                {STEP_DESCRIPTIONS[step]}
              </p>
            </div>
          </motion.li>
        );
      })}
    </ul>
  );
}

// ─── Skeleton ──────────────────────────────────────────────────────────
function DetailSkeleton() {
  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <Skeleton className="h-5 w-32 mb-2" />
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div key={i} className="flex items-center gap-3 py-1">
            <Skeleton className="h-8 w-8 rounded-lg shrink-0" />
            <div className="space-y-1 flex-1">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-4 w-48" />
            </div>
          </div>
        ))}
      </div>
      <div className="bg-card border border-border rounded-2xl p-6 space-y-4">
        <Skeleton className="h-5 w-40 mb-2" />
        {[1, 2, 3, 4, 5].map((i) => (
          <div key={i} className="flex items-center gap-4">
            <Skeleton className="h-8 w-8 rounded-full shrink-0" />
            <div className="space-y-1 flex-1">
              <Skeleton className="h-4 w-36" />
              <Skeleton className="h-3 w-52" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Login prompt ──────────────────────────────────────────────────────
function LoginPrompt({
  onLogin,
  isLoggingIn,
}: { onLogin: () => void; isLoggingIn: boolean }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 px-6 text-center"
      data-ocid="order-detail-login-prompt"
    >
      <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
        <Package className="h-8 w-8 text-primary" />
      </div>
      <h3 className="font-display font-bold text-xl text-foreground mb-2">
        Sign in to view order details
      </h3>
      <p className="text-muted-foreground text-sm mb-6 max-w-xs">
        You need to be signed in to view this order.
      </p>
      <Button
        variant="cta"
        size="md"
        onClick={onLogin}
        loading={isLoggingIn}
        data-ocid="order-detail-login-btn"
      >
        Sign In with Internet Identity
      </Button>
    </div>
  );
}

// ─── Order view ────────────────────────────────────────────────────────
function OrderView({ order }: { order: Order }) {
  const productName = productNameById(order.productId);
  const cost = formatCost(order.quantity, order.productId);
  const createdDate = formatDate(order.createdAt);

  const isActive =
    order.status === OrderStatus.printing ||
    order.status === OrderStatus.outForDelivery;

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 space-y-5">
      {/* Urgency bar for active orders */}
      {isActive && (
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2.5 px-4 py-3 bg-accent/10 border border-accent/25 rounded-xl text-accent text-sm font-semibold"
          data-ocid="order-urgency-bar"
        >
          <Zap className="h-4 w-4 shrink-0" />
          {order.status === OrderStatus.printing
            ? "Your printout is being prepared right now!"
            : "On its way — arriving in minutes!"}
        </motion.div>
      )}

      {/* Order information */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="bg-card border border-border rounded-2xl overflow-hidden shadow-subtle"
        aria-labelledby="order-info-heading"
        data-ocid="order-detail-card"
      >
        <div className="px-6 py-4 border-b border-border bg-muted/30">
          <h2
            id="order-info-heading"
            className="font-display font-semibold text-sm text-foreground"
          >
            Order Information
          </h2>
        </div>
        <div className="px-6 divide-y divide-border">
          <DetailRow
            icon={<User className="h-4 w-4 text-muted-foreground" />}
            label="Customer"
            value={order.customerName}
          />
          <DetailRow
            icon={<Phone className="h-4 w-4 text-muted-foreground" />}
            label="Phone"
            value={order.phone}
          />
          <DetailRow
            icon={<MapPin className="h-4 w-4 text-muted-foreground" />}
            label="Delivery Address"
            value={order.deliveryAddress}
          />
          <DetailRow
            icon={<Layers className="h-4 w-4 text-muted-foreground" />}
            label="Paper Type"
            value={productName}
          />
          <DetailRow
            icon={<Package className="h-4 w-4 text-muted-foreground" />}
            label="Quantity"
            value={`${order.quantity.toString()} sheet${order.quantity !== 1n ? "s" : ""}`}
          />
          <DetailRow
            icon={<IndianRupee className="h-4 w-4 text-muted-foreground" />}
            label="Total Cost"
            value={cost}
          />
          {order.printFileRef && (
            <DetailRow
              icon={<FileText className="h-4 w-4 text-muted-foreground" />}
              label="Print File"
              value={order.printFileRef}
            />
          )}
          <DetailRow
            icon={<Package className="h-4 w-4 text-muted-foreground" />}
            label="Ordered On"
            value={createdDate}
          />
        </div>
      </motion.section>

      {/* Status timeline */}
      <motion.section
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
        className="bg-card border border-border rounded-2xl overflow-hidden shadow-subtle"
        aria-labelledby="status-timeline-heading"
        data-ocid="order-status-timeline-card"
      >
        <div className="px-6 py-4 border-b border-border bg-muted/30">
          <h2
            id="status-timeline-heading"
            className="font-display font-semibold text-sm text-foreground"
          >
            Delivery Timeline
          </h2>
        </div>
        <div className="px-6 pt-5 pb-2">
          <StatusTimeline currentStatus={order.status} />
        </div>
      </motion.section>

      {/* Actions */}
      <div className="flex gap-3 flex-wrap pb-4">
        <Link to="/orders">
          <Button
            variant="secondary"
            size="md"
            data-ocid="order-detail-back-btn"
          >
            <ArrowLeft className="h-4 w-4" />
            All Orders
          </Button>
        </Link>
        <Link to="/order">
          <Button variant="cta" size="md" data-ocid="order-detail-reorder-btn">
            <Zap className="h-4 w-4" />
            Order Again
          </Button>
        </Link>
      </div>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────
export default function OrderDetail() {
  const { id } = useParams({ from: "/orders/$id" });
  const orderId = BigInt(id ?? "0");
  const { isAuthenticated, isLoggingIn, login } = useAuth();
  const { data: order, isLoading } = useGetOrder(
    isAuthenticated ? orderId : null,
  );

  return (
    <main className="min-h-screen bg-background">
      {/* Page header */}
      <section className="bg-card border-b border-border shadow-subtle">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-5">
          <Link
            to="/orders"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground text-sm transition-smooth mb-3"
            data-ocid="order-detail-back-link"
          >
            <ArrowLeft className="h-4 w-4" />
            My Orders
          </Link>
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <h1 className="font-display font-bold text-2xl text-foreground leading-tight">
              Order Details
            </h1>
            {order && <OrderStatusBadge status={order.status} />}
          </div>
          {order && (
            <p className="text-muted-foreground text-xs mt-1 font-mono">
              #{order.id.toString()}
            </p>
          )}
        </div>
      </section>

      {!isAuthenticated ? (
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <LoginPrompt onLogin={login} isLoggingIn={isLoggingIn} />
        </div>
      ) : isLoading ? (
        <DetailSkeleton />
      ) : !order ? (
        <div
          className="flex flex-col items-center justify-center py-24 px-6 text-center"
          data-ocid="order-not-found"
        >
          <div className="h-16 w-16 rounded-2xl bg-muted flex items-center justify-center mb-5">
            <Package className="h-8 w-8 text-muted-foreground" />
          </div>
          <h3 className="font-display font-bold text-xl text-foreground mb-2">
            Order not found
          </h3>
          <p className="text-muted-foreground text-sm mb-6">
            This order may not exist or belongs to another account.
          </p>
          <Link to="/orders">
            <Button
              variant="secondary"
              size="md"
              data-ocid="order-not-found-back-btn"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to My Orders
            </Button>
          </Link>
        </div>
      ) : (
        <OrderView order={order} />
      )}
    </main>
  );
}

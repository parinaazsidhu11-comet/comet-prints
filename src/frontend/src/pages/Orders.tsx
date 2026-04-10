import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Package,
  ShoppingBag,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { OrderStatus } from "../backend";
import { Button } from "../components/Button";
import { OrderStatusBadge } from "../components/OrderStatusBadge";
import { useAuth } from "../hooks/useAuth";
import { useGetMyOrders } from "../hooks/useBackend";
import type { Order } from "../types";
import { SAMPLE_PRODUCTS } from "../types";

type FilterTab = "all" | "active" | "completed";

const ACTIVE_STATUSES = new Set<OrderStatus>([
  OrderStatus.processing,
  OrderStatus.printing,
  OrderStatus.readyForPickup,
  OrderStatus.outForDelivery,
]);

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

// ─── Skeleton row ─────────────────────────────────────────────────────
function OrderSkeletonRow() {
  return (
    <div className="flex items-center gap-4 px-6 py-4 border-b border-border last:border-0">
      <Skeleton className="h-10 w-10 rounded-lg shrink-0" />
      <div className="flex-1 space-y-2">
        <Skeleton className="h-4 w-48" />
        <Skeleton className="h-3 w-32" />
      </div>
      <Skeleton className="h-6 w-28 rounded-full" />
      <Skeleton className="h-8 w-24 rounded-lg" />
    </div>
  );
}

// ─── Single row ────────────────────────────────────────────────────────
function OrderRow({ order, index }: { order: Order; index: number }) {
  const productName = productNameById(order.productId);
  const cost = formatCost(order.quantity, order.productId);
  const date = formatDate(order.createdAt);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.06, duration: 0.25 }}
      className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 px-6 py-4 border-b border-border last:border-0 hover:bg-muted/30 transition-smooth"
      data-ocid="order-row"
    >
      <div className="h-10 w-10 rounded-lg bg-accent/10 flex items-center justify-center shrink-0">
        <Package className="h-5 w-5 text-accent" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display font-semibold text-sm text-foreground truncate">
            {productName}
          </span>
          <span className="text-muted-foreground text-xs">·</span>
          <span className="text-muted-foreground text-xs">
            {order.quantity.toString()} sheet{order.quantity !== 1n ? "s" : ""}
          </span>
        </div>
        <div className="flex flex-wrap items-center gap-2 mt-0.5">
          <span className="text-muted-foreground text-xs font-mono">
            #{order.id.toString()}
          </span>
          <span className="text-muted-foreground text-xs">·</span>
          <span className="text-muted-foreground text-xs">{date}</span>
          <span className="text-muted-foreground text-xs">·</span>
          <span className="text-foreground text-xs font-semibold">{cost}</span>
        </div>
      </div>

      <div className="flex items-center gap-3 shrink-0">
        <OrderStatusBadge status={order.status} />
        <Link to="/orders/$id" params={{ id: order.id.toString() }}>
          <button
            type="button"
            className="inline-flex items-center gap-1.5 h-8 px-3 text-xs font-medium border border-border rounded-lg hover:border-accent hover:text-accent transition-smooth bg-card text-foreground cursor-pointer"
            data-ocid="order-view-details-btn"
          >
            View
            <ArrowRight className="h-3 w-3" />
          </button>
        </Link>
      </div>
    </motion.div>
  );
}

// ─── Empty state ───────────────────────────────────────────────────────
function EmptyState({ filter }: { filter: FilterTab }) {
  const messages: Record<FilterTab, { title: string; description: string }> = {
    all: {
      title: "No orders yet",
      description: "Your premium printouts are just minutes away.",
    },
    active: {
      title: "No active orders",
      description: "All caught up! Place a new order to get started.",
    },
    completed: {
      title: "No completed orders",
      description: "Completed orders will appear here once delivered.",
    },
  };

  const { title, description } = messages[filter];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.97 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.3 }}
      className="flex flex-col items-center justify-center py-20 px-6 text-center"
      data-ocid="orders-empty-state"
    >
      <div className="h-16 w-16 rounded-2xl bg-accent/10 flex items-center justify-center mb-5">
        <ShoppingBag className="h-8 w-8 text-accent" />
      </div>
      <h3 className="font-display font-bold text-xl text-foreground mb-2">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm mb-6 max-w-xs">
        {description}
      </p>
      <Link to="/shop" search={{ category: undefined }}>
        <Button variant="cta" size="md" data-ocid="orders-shop-link">
          Browse Papers
          <ArrowRight className="h-4 w-4" />
        </Button>
      </Link>
    </motion.div>
  );
}

// ─── Login prompt ─────────────────────────────────────────────────────
function LoginPrompt({
  onLogin,
  isLoggingIn,
}: { onLogin: () => void; isLoggingIn: boolean }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 px-6 text-center"
      data-ocid="orders-login-prompt"
    >
      <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-5">
        <Package className="h-8 w-8 text-primary" />
      </div>
      <h3 className="font-display font-bold text-xl text-foreground mb-2">
        Sign in to view your orders
      </h3>
      <p className="text-muted-foreground text-sm mb-6 max-w-xs">
        Track your printout orders and delivery status in real time.
      </p>
      <Button
        variant="cta"
        size="md"
        onClick={onLogin}
        loading={isLoggingIn}
        data-ocid="orders-login-btn"
      >
        Sign In with Internet Identity
      </Button>
    </div>
  );
}

// ─── Page ──────────────────────────────────────────────────────────────
export default function Orders() {
  const { isAuthenticated, isLoggingIn, login } = useAuth();
  const { data: orders = [], isLoading } = useGetMyOrders();
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const tabs: { key: FilterTab; label: string; icon: React.ReactNode }[] = [
    {
      key: "all",
      label: "All Orders",
      icon: <Package className="h-3.5 w-3.5" />,
    },
    { key: "active", label: "Active", icon: <Clock className="h-3.5 w-3.5" /> },
    {
      key: "completed",
      label: "Completed",
      icon: <CheckCircle2 className="h-3.5 w-3.5" />,
    },
  ];

  const filteredOrders = orders.filter((o: Order) => {
    if (activeTab === "active") return ACTIVE_STATUSES.has(o.status);
    if (activeTab === "completed") return o.status === OrderStatus.delivered;
    return true;
  });

  const tabCount = (key: FilterTab) => {
    if (key === "all") return orders.length;
    if (key === "active")
      return orders.filter((o: Order) => ACTIVE_STATUSES.has(o.status)).length;
    return orders.filter((o: Order) => o.status === OrderStatus.delivered)
      .length;
  };

  return (
    <main className="min-h-screen bg-background">
      {/* Page header */}
      <section className="bg-card border-b border-border shadow-subtle">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="h-10 w-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Package className="h-5 w-5 text-primary" />
            </div>
            <div className="flex-1 min-w-0">
              <h1 className="font-display font-bold text-2xl text-foreground leading-tight">
                My Orders
              </h1>
              {isAuthenticated && orders.length > 0 && (
                <p className="text-muted-foreground text-sm mt-0.5">
                  {orders.length} order{orders.length !== 1 ? "s" : ""} placed
                </p>
              )}
            </div>
            {isAuthenticated && orders.length > 0 && (
              <div className="flex items-center gap-3">
                <Badge
                  variant="outline"
                  className="bg-accent/10 text-accent border-accent/30 font-semibold"
                  data-ocid="orders-count-badge"
                >
                  {orders.length}
                </Badge>
                <Link to="/order">
                  <Button
                    variant="cta"
                    size="sm"
                    data-ocid="orders-new-order-btn"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    New Order
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {!isAuthenticated ? (
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <LoginPrompt onLogin={login} isLoggingIn={isLoggingIn} />
        </div>
      ) : (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6">
          {/* Tab filter */}
          <div
            className="flex items-center gap-1 p-1 bg-muted/50 rounded-xl mb-6 border border-border"
            role="tablist"
            aria-label="Order filters"
            data-ocid="orders-tab-filter"
          >
            {tabs.map((tab) => (
              <button
                type="button"
                key={tab.key}
                role="tab"
                aria-selected={activeTab === tab.key}
                onClick={() => setActiveTab(tab.key)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-sm font-medium transition-smooth cursor-pointer ${
                  activeTab === tab.key
                    ? "bg-card text-foreground shadow-subtle border border-border"
                    : "text-muted-foreground hover:text-foreground"
                }`}
                data-ocid={`orders-tab-${tab.key}`}
              >
                {tab.icon}
                <span>{tab.label}</span>
                {tabCount(tab.key) > 0 && (
                  <span
                    className={`ml-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full ${
                      activeTab === tab.key
                        ? "bg-accent/15 text-accent"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {tabCount(tab.key)}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Order list */}
          <div className="bg-card border border-border rounded-2xl overflow-hidden shadow-subtle">
            {isLoading ? (
              <>
                <OrderSkeletonRow />
                <OrderSkeletonRow />
                <OrderSkeletonRow />
              </>
            ) : filteredOrders.length === 0 ? (
              <EmptyState filter={activeTab} />
            ) : (
              filteredOrders.map((order: Order, i: number) => (
                <OrderRow key={order.id.toString()} order={order} index={i} />
              ))
            )}
          </div>
        </div>
      )}
    </main>
  );
}

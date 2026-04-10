import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Link, useSearch } from "@tanstack/react-router";
import {
  Gift,
  Layers,
  Search,
  SlidersHorizontal,
  Weight,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { Button } from "../components/Button";
import { LoadingCard } from "../components/LoadingSpinner";
import { ProductCard } from "../components/ProductCard";
import {
  useFilterProductsByCategory,
  useListProducts,
} from "../hooks/useBackend";
import {
  GSM_FILTER_OPTIONS,
  type GsmFilter,
  PRODUCT_CATEGORIES,
  ProductCategory,
  type ProductWithWeight,
  SAMPLE_PRODUCTS,
  categoryLabel,
} from "../types";
import type { Product } from "../types";

const ALL_CATEGORY = "all" as const;
type CategoryFilter = typeof ALL_CATEGORY | ProductCategory;

interface FilterPillProps {
  label: string;
  active: boolean;
  count?: number;
  dataOcid: string;
  onClick: () => void;
  isFrames?: boolean;
  isGsm?: boolean;
}

function FilterPill({
  label,
  active,
  count,
  dataOcid,
  onClick,
  isFrames,
  isGsm,
}: FilterPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid={dataOcid}
      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-semibold transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring whitespace-nowrap ${
        active
          ? isGsm
            ? "bg-accent text-accent-foreground shadow-premium ring-2 ring-accent/40"
            : isFrames
              ? "bg-accent text-accent-foreground shadow-premium"
              : "bg-primary text-primary-foreground shadow-premium"
          : "bg-card text-muted-foreground border border-border hover:bg-muted hover:text-foreground"
      }`}
    >
      {isFrames && <Gift className="h-3.5 w-3.5" />}
      {isGsm && active && <Weight className="h-3.5 w-3.5" />}
      {label}
      {count !== undefined && (
        <span
          className={`text-xs font-bold rounded-full px-1.5 py-0.5 min-w-[1.25rem] text-center ${
            active
              ? "bg-primary-foreground/20 text-primary-foreground"
              : "bg-muted text-muted-foreground"
          }`}
        >
          {count}
        </span>
      )}
    </button>
  );
}

function EmptyState({
  query,
  onClear,
}: { query: string; onClear: () => void }) {
  return (
    <div
      className="flex flex-col items-center justify-center py-24 px-6 text-center"
      data-ocid="shop-empty-state"
    >
      <div className="w-20 h-20 rounded-2xl bg-muted flex items-center justify-center mb-6">
        <Layers className="h-10 w-10 text-muted-foreground" />
      </div>
      <h3 className="font-display font-semibold text-foreground text-xl mb-2">
        No papers found
      </h3>
      <p className="text-muted-foreground text-sm max-w-xs mb-6">
        {query
          ? `No results for "${query}". Try a different name or clear your search.`
          : "No papers match the selected filter. Try selecting a different category or weight."}
      </p>
      <Button variant="secondary" size="sm" onClick={onClear}>
        Clear filters
      </Button>
    </div>
  );
}

const SKELETON_KEYS = ["sk-a", "sk-b", "sk-c", "sk-d", "sk-e", "sk-f"] as const;

function SkeletonGrid() {
  return (
    <>
      {SKELETON_KEYS.map((k) => (
        <div
          key={k}
          className="space-y-0 rounded-xl overflow-hidden border border-border bg-card"
        >
          <div className="h-44 bg-muted animate-pulse" />
          <LoadingCard />
        </div>
      ))}
    </>
  );
}

function mergeWithSamples(
  backendProducts: Product[],
  fallback: Omit<ProductWithWeight, "id">[],
): ProductWithWeight[] {
  if (backendProducts.length > 0) return backendProducts as ProductWithWeight[];
  return fallback.map((p, i) => ({ ...p, id: BigInt(i + 1) }));
}

export default function Shop() {
  const { category: searchCategory } = useSearch({ from: "/shop" });
  const initialCategory: CategoryFilter =
    searchCategory === "frames" ? ProductCategory.frames : ALL_CATEGORY;

  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>(initialCategory);
  const [activeGsm, setActiveGsm] = useState<GsmFilter>(null);
  const [search, setSearch] = useState("");

  const { data: allProducts = [], isLoading: loadingAll } = useListProducts();
  const { data: catProducts = [], isLoading: loadingCat } =
    useFilterProductsByCategory(
      activeCategory !== ALL_CATEGORY ? activeCategory : null,
    );

  const isLoading = activeCategory === ALL_CATEGORY ? loadingAll : loadingCat;
  const isFramesActive = activeCategory === ProductCategory.frames;

  const allBaseProducts = useMemo(
    () => mergeWithSamples(allProducts, SAMPLE_PRODUCTS),
    [allProducts],
  );

  const baseProducts = useMemo(() => {
    if (activeCategory === ALL_CATEGORY) return allBaseProducts;
    const backendFiltered =
      catProducts.length > 0
        ? (catProducts as ProductWithWeight[])
        : allBaseProducts.filter((p) => p.category === activeCategory);
    return backendFiltered;
  }, [allBaseProducts, catProducts, activeCategory]);

  const displayProducts = useMemo(() => {
    let filtered = baseProducts;
    // Apply GSM weight filter (only for non-frames; frames never have weight)
    if (activeGsm !== null) {
      filtered = filtered.filter((p) => {
        const w = (p as ProductWithWeight).weight;
        return w === activeGsm;
      });
    }
    if (!search.trim()) return filtered;
    const q = search.toLowerCase();
    return filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        categoryLabel(p.category).toLowerCase().includes(q),
    );
  }, [baseProducts, search, activeGsm]);

  const countForCategory = (cat: ProductCategory) =>
    allBaseProducts.filter((p) => p.category === cat).length;

  const countForGsm = (gsm: number) =>
    allBaseProducts.filter((p) => (p as ProductWithWeight).weight === gsm)
      .length;

  function handleClearFilters() {
    setActiveCategory(ALL_CATEGORY);
    setActiveGsm(null);
    setSearch("");
  }

  function handleOrder(product: Product) {
    window.location.href = `/order?productId=${product.id.toString()}`;
  }

  const hasActiveFilters =
    activeCategory !== ALL_CATEGORY ||
    activeGsm !== null ||
    search.trim() !== "";

  return (
    <div className="min-h-screen bg-background">
      {/* ── Page Header ────────────────────────────────────────── */}
      <section className="bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
            >
              <span className="inline-flex items-center gap-1.5 text-accent text-xs font-bold uppercase tracking-widest bg-accent/10 px-3 py-1 rounded-full mb-4">
                <Zap className="h-3 w-3" />
                Delivered in minutes
              </span>
              <h1 className="font-display font-bold text-foreground text-3xl sm:text-4xl lg:text-5xl tracking-tight">
                {isFramesActive ? "Frames & Gifting" : "Our Premium Papers"}
              </h1>
              <p className="text-muted-foreground text-base sm:text-lg mt-3 max-w-xl leading-relaxed">
                {isFramesActive
                  ? "Beautiful frames for every memory — from classic wood to modern acrylic. Perfect for gifting."
                  : "Curated collection of high-quality print media — from everyday office bonds to gallery-grade photo stocks."}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              className="flex items-center gap-2 shrink-0"
            >
              <SlidersHorizontal
                className="h-4 w-4 text-muted-foreground"
                aria-hidden="true"
              />
              <span
                className="text-sm text-muted-foreground font-medium"
                data-ocid="paper-count"
                aria-live="polite"
              >
                {isLoading
                  ? "Loading…"
                  : `Showing ${displayProducts.length} of ${allBaseProducts.length} items`}
              </span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Frames Banner (shown when frames category active) ─── */}
      {isFramesActive && (
        <motion.section
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="border-b border-border"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.22 0.04 255), oklch(0.18 0.05 50))",
          }}
          data-ocid="frames-banner"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center gap-4">
            <div className="text-3xl">🎁</div>
            <div>
              <p className="font-display font-bold text-white text-lg">
                Perfect for Gifting
              </p>
              <p
                className="text-sm font-body"
                style={{ color: "oklch(0.8 0.04 70)" }}
              >
                Every frame comes gift-ready — premium finish, delivered to your
                door.
              </p>
            </div>
            <Link to="/order" className="ml-auto shrink-0">
              <Button
                size="sm"
                className="font-body font-semibold rounded-xl transition-smooth"
                style={{
                  background: "oklch(0.72 0.18 70)",
                  color: "oklch(0.16 0.06 255)",
                }}
                data-ocid="frames-banner-order-btn"
              >
                <Gift className="h-3.5 w-3.5 mr-1.5" />
                Order a Frame
              </Button>
            </Link>
          </div>
        </motion.section>
      )}

      {/* ── Sticky Filter Bar ───────────────────────────────────── */}
      <section
        className="bg-card border-b border-border sticky top-0 z-20 shadow-subtle"
        aria-label="Product filters"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col gap-3">
            {/* Row 1: Search + Category pills */}
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              {/* Search */}
              <div className="relative w-full sm:max-w-xs">
                <Search
                  className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none"
                  aria-hidden="true"
                />
                <Input
                  type="search"
                  placeholder="Search papers & frames…"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 bg-background border-input"
                  data-ocid="search-input"
                  aria-label="Search papers by name or description"
                />
              </div>

              {/* Category pills */}
              <fieldset className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0 flex-1 border-0 p-0 m-0">
                <legend className="sr-only">Filter by category</legend>
                <FilterPill
                  label="All"
                  active={activeCategory === ALL_CATEGORY}
                  count={allBaseProducts.length}
                  dataOcid="filter-all"
                  onClick={() => setActiveCategory(ALL_CATEGORY)}
                />
                {PRODUCT_CATEGORIES.map((cat) => (
                  <FilterPill
                    key={cat}
                    label={
                      cat === ProductCategory.frames
                        ? "Frames"
                        : categoryLabel(cat)
                    }
                    active={activeCategory === cat}
                    count={countForCategory(cat)}
                    dataOcid={`filter-${categoryLabel(cat)
                      .toLowerCase()
                      .replace(/[^a-z0-9]/g, "-")}`}
                    onClick={() => setActiveCategory(cat)}
                    isFrames={cat === ProductCategory.frames}
                  />
                ))}
              </fieldset>
            </div>

            {/* Row 2: GSM weight filter pills (hidden for frames-only view) */}
            {!isFramesActive && (
              <fieldset className="flex items-center gap-2 overflow-x-auto pb-0.5 border-0 p-0 m-0">
                <legend className="sr-only">Filter by GSM weight</legend>
                <span className="text-xs font-semibold text-muted-foreground whitespace-nowrap flex items-center gap-1 mr-1">
                  <Weight className="h-3 w-3" />
                  Weight:
                </span>
                <FilterPill
                  label="All Weights"
                  active={activeGsm === null}
                  dataOcid="filter-gsm-all"
                  onClick={() => setActiveGsm(null)}
                  isGsm
                />
                {GSM_FILTER_OPTIONS.map((gsm) => (
                  <FilterPill
                    key={gsm}
                    label={`${gsm} GSM`}
                    active={activeGsm === gsm}
                    count={countForGsm(gsm)}
                    dataOcid={`filter-gsm-${gsm}`}
                    onClick={() => setActiveGsm(activeGsm === gsm ? null : gsm)}
                    isGsm
                  />
                ))}
              </fieldset>
            )}
          </div>
        </div>
      </section>

      {/* ── Product Grid ────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Active filter badges */}
        {hasActiveFilters && !isLoading && (
          <div
            className="flex items-center gap-2 mb-6 flex-wrap"
            aria-live="polite"
          >
            {activeCategory !== ALL_CATEGORY && (
              <Badge
                className="bg-primary/10 text-primary border border-primary/20 cursor-pointer hover:bg-primary/20 transition-smooth"
                onClick={() => setActiveCategory(ALL_CATEGORY)}
                data-ocid="active-filter-badge"
              >
                {activeCategory === ProductCategory.frames
                  ? "Frames & Gifting"
                  : categoryLabel(activeCategory)}{" "}
                ×
              </Badge>
            )}
            {activeGsm !== null && (
              <Badge
                className="bg-accent/15 text-accent border border-accent/30 cursor-pointer hover:bg-accent/25 transition-smooth font-bold"
                onClick={() => setActiveGsm(null)}
                data-ocid="active-gsm-filter-badge"
              >
                <Weight className="h-3 w-3 mr-1" />
                {activeGsm} GSM ×
              </Badge>
            )}
            {search.trim() && (
              <Badge
                className="bg-accent/10 text-accent border border-accent/20 cursor-pointer hover:bg-accent/20 transition-smooth"
                onClick={() => setSearch("")}
                data-ocid="search-filter-badge"
              >
                "{search}" ×
              </Badge>
            )}
            <span className="text-xs text-muted-foreground">
              {displayProducts.length} result
              {displayProducts.length !== 1 ? "s" : ""}
            </span>
          </div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <SkeletonGrid />
          </div>
        ) : displayProducts.length === 0 ? (
          <EmptyState query={search} onClear={handleClearFilters} />
        ) : (
          <div
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="product-grid"
          >
            {displayProducts.map((product, i) => (
              <motion.div
                key={product.id.toString()}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.06, duration: 0.4 }}
              >
                <ProductCard
                  product={product as ProductWithWeight}
                  onOrder={handleOrder}
                  featured={
                    product.category === ProductCategory.premium && i === 0
                  }
                />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* ── Bottom CTA strip ────────────────────────────────────── */}
      {!isLoading && (
        <section className="bg-muted/40 border-t border-border">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div>
              <p className="font-display font-semibold text-foreground text-lg">
                Can't find what you need?
              </p>
              <p className="text-muted-foreground text-sm mt-1">
                We source specialist media on demand — contact us for custom
                requirements.
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <div className="flex items-center gap-1.5 text-accent font-bold text-sm">
                <Zap className="h-4 w-4" />
                <span>All orders in minutes</span>
              </div>
              <Link to="/order">
                <Button
                  variant="cta"
                  size="md"
                  data-ocid="shop-custom-order-btn"
                >
                  Place Custom Order
                </Button>
              </Link>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

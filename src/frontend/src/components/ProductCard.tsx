import { Badge } from "@/components/ui/badge";
import { ShoppingCart, Zap } from "lucide-react";
import { useState } from "react";
import type { ProductWithWeight } from "../types";
import { ProductCategory, categoryLabel } from "../types";
import { Button } from "./Button";

interface ProductCardProps {
  product: ProductWithWeight;
  onOrder?: (product: ProductWithWeight) => void;
  featured?: boolean;
}

const categoryColors: Record<string, string> = {
  Standard: "bg-primary/10 text-primary",
  Premium: "bg-accent/20 text-foreground",
  Photo: "bg-accent/15 text-foreground",
  Specialty: "bg-secondary text-secondary-foreground",
  Eco: "bg-muted text-muted-foreground",
  "Frames & Gifting": "bg-accent/25 text-foreground",
};

export function ProductCard({
  product,
  onOrder,
  featured = false,
}: ProductCardProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const catLabel = categoryLabel(product.category);
  const catColor = categoryColors[catLabel] ?? "bg-muted text-muted-foreground";
  const priceFormatted = `₹${Number(product.pricePerSheet).toLocaleString("en-IN")} / ${product.category === ProductCategory.frames ? "frame" : "sheet"}`;
  const isFrame = product.category === ProductCategory.frames;
  const gsm = product.weight;
  const showGsmBadge = !isFrame && gsm != null;

  return (
    <article
      className={`group relative flex flex-col bg-card rounded-xl border border-border overflow-hidden transition-smooth hover:-translate-y-1 hover:shadow-elevated accent-stripe ${
        featured ? "ring-2 ring-accent shadow-elevated" : "shadow-subtle"
      }`}
      data-ocid="product-card"
    >
      {featured && (
        <div className="absolute top-3 right-3 z-10">
          <Badge className="bg-accent text-accent-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
            Popular
          </Badge>
        </div>
      )}
      {isFrame && (
        <div className="absolute top-3 left-3 z-10">
          <Badge className="bg-accent/90 text-accent-foreground text-xs font-semibold px-2 py-0.5 rounded-full">
            🎁 Gift Perfect
          </Badge>
        </div>
      )}

      {/* GSM badge — top-right for paper products */}
      {showGsmBadge && (
        <div
          className={`absolute top-3 z-10 ${featured ? "left-3" : "right-3"}`}
        >
          <span
            className="inline-flex items-center gap-0.5 text-xs font-bold px-2 py-0.5 rounded-full shadow-sm border"
            style={{
              background: "oklch(0.72 0.18 70 / 0.18)",
              color: "oklch(0.55 0.2 65)",
              borderColor: "oklch(0.72 0.18 70 / 0.4)",
            }}
          >
            {gsm} GSM
          </span>
        </div>
      )}

      {/* Image with skeleton loader */}
      <div className="relative h-44 overflow-hidden bg-muted">
        {product.imageUrl && (
          <>
            {!imageLoaded && (
              <div className="absolute inset-0 bg-muted animate-pulse" />
            )}
            <img
              src={product.imageUrl}
              alt={product.name}
              className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
                imageLoaded ? "opacity-100 image-fade-in" : "opacity-0"
              }`}
              onLoad={() => setImageLoaded(true)}
            />
          </>
        )}
        {!product.imageUrl && (
          <div className="flex flex-col items-center justify-center h-full gap-2 opacity-60">
            <div className="w-16 h-20 bg-card border-2 border-border shadow-premium rounded-sm flex items-center justify-center">
              <div className="space-y-1.5 px-2">
                <div className="h-1 bg-border rounded-full w-10" />
                <div className="h-1 bg-border rounded-full w-8" />
                <div className="h-1 bg-border rounded-full w-10" />
                <div className="h-1 bg-border rounded-full w-6" />
              </div>
            </div>
            <span className="text-xs font-mono text-muted-foreground tracking-widest uppercase">
              {catLabel}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="flex items-center gap-2 flex-wrap mb-2">
              <Badge
                className={`text-xs font-semibold px-2 py-0.5 rounded-full ${catColor}`}
              >
                {catLabel}
              </Badge>
              {showGsmBadge && (
                <span
                  className="inline-flex items-center text-xs font-bold px-2 py-0.5 rounded-full border"
                  style={{
                    background: "oklch(0.72 0.18 70 / 0.12)",
                    color: "oklch(0.52 0.2 65)",
                    borderColor: "oklch(0.72 0.18 70 / 0.35)",
                  }}
                >
                  {gsm} GSM
                </span>
              )}
            </div>
            <h3 className="font-display font-semibold text-foreground text-base leading-tight">
              {product.name}
            </h3>
          </div>
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed flex-1 line-clamp-2">
          {product.description}
        </p>

        <div className="flex items-center justify-between pt-1">
          <div>
            <span className="font-display font-bold text-foreground text-lg">
              {priceFormatted}
            </span>
          </div>
          <div className="flex items-center gap-1 text-accent text-xs font-semibold">
            <Zap className="h-3.5 w-3.5" />
            <span>{isFrame ? "Gift ready" : "In minutes"}</span>
          </div>
        </div>

        {onOrder && (
          <Button
            variant={featured ? "cta" : "primary"}
            size="md"
            className="w-full mt-1"
            onClick={() => onOrder(product)}
            disabled={!product.isAvailable}
            data-ocid="product-order-btn"
          >
            <ShoppingCart className="h-4 w-4" />
            {product.isAvailable
              ? isFrame
                ? "Order Frame"
                : "Order Now"
              : "Unavailable"}
          </Button>
        )}
      </div>
    </article>
  );
}

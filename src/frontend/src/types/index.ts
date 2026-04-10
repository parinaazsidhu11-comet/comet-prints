import {
  type CreateOrderRequest,
  type Order,
  OrderStatus,
  type Product,
  ProductCategory,
} from "../backend";

export type { Product, Order, CreateOrderRequest };
export { ProductCategory, OrderStatus };

export function categoryLabel(cat: ProductCategory): string {
  const map: Record<ProductCategory, string> = {
    [ProductCategory.standard]: "Standard",
    [ProductCategory.premium]: "Premium",
    [ProductCategory.photo]: "Photo",
    [ProductCategory.specialty]: "Specialty",
    [ProductCategory.eco]: "Eco",
    [ProductCategory.frames]: "Frames & Gifting",
  };
  return map[cat] ?? cat;
}

export function statusLabel(status: OrderStatus): string {
  const map: Record<OrderStatus, string> = {
    [OrderStatus.processing]: "Processing",
    [OrderStatus.printing]: "Printing",
    [OrderStatus.readyForPickup]: "Ready for Pickup",
    [OrderStatus.outForDelivery]: "Out for Delivery",
    [OrderStatus.delivered]: "Delivered",
  };
  return map[status] ?? status;
}

export function statusColor(status: OrderStatus): string {
  const map: Record<OrderStatus, string> = {
    [OrderStatus.processing]: "warning",
    [OrderStatus.printing]: "accent",
    [OrderStatus.readyForPickup]: "info",
    [OrderStatus.outForDelivery]: "primary",
    [OrderStatus.delivered]: "success",
  };
  return map[status] ?? "muted";
}

export const PRODUCT_CATEGORIES: ProductCategory[] = [
  ProductCategory.standard,
  ProductCategory.premium,
  ProductCategory.photo,
  ProductCategory.specialty,
  ProductCategory.eco,
  ProductCategory.frames,
];

// GSM weight options for filter pills
export const GSM_FILTER_OPTIONS = [70, 80, 120] as const;
export type GsmFilter = (typeof GSM_FILTER_OPTIONS)[number] | null;

// Extended product type with optional weight field (GSM)
export type ProductWithWeight = Product & { weight?: number | null };

// Static sample products for display when backend has no data
export const SAMPLE_PRODUCTS: Omit<ProductWithWeight, "id">[] = [
  {
    name: "A4 Standard",
    description:
      "Everyday 80gsm A4 printing paper — crisp text and fast throughput for offices and homes.",
    pricePerSheet: BigInt(50),
    category: ProductCategory.standard,
    isAvailable: true,
    weight: 80,
    imageUrl:
      "https://images.unsplash.com/photo-1568667256549-094345857637?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Premium Glossy",
    description:
      "High-shine coated paper with vivid colour reproduction — ideal for brochures and marketing materials.",
    pricePerSheet: BigInt(200),
    category: ProductCategory.premium,
    isAvailable: true,
    weight: 120,
    imageUrl:
      "https://images.unsplash.com/photo-1586075010923-2dd4570fb338?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Matte Finish",
    description:
      "Smooth, non-reflective surface that eliminates glare — perfect for professional reports.",
    pricePerSheet: BigInt(150),
    category: ProductCategory.premium,
    isAvailable: true,
    weight: 120,
    imageUrl:
      "https://images.unsplash.com/photo-1601662528567-526cd06f6582?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Photo Paper",
    description:
      "Resin-coated 260gsm paper delivering gallery-quality photo prints with true-to-life colour accuracy.",
    pricePerSheet: BigInt(350),
    category: ProductCategory.photo,
    isAvailable: true,
    weight: 260,
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Cardstock 250gsm",
    description:
      "Heavyweight 250gsm card for business cards, invitations, and premium packaging inserts.",
    pricePerSheet: BigInt(400),
    category: ProductCategory.specialty,
    isAvailable: true,
    weight: 250,
    imageUrl:
      "https://images.unsplash.com/photo-1616628188859-7a11abb6fcc9?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Recycled 100%",
    description:
      "100% post-consumer recycled paper — same sharp print quality, zero guilt.",
    pricePerSheet: BigInt(80),
    category: ProductCategory.eco,
    isAvailable: true,
    weight: 70,
    imageUrl:
      "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Kraft Paper",
    description:
      "Natural brown kraft paper with a rustic texture — great for packaging, envelopes, and eco-friendly projects.",
    pricePerSheet: BigInt(60),
    category: ProductCategory.eco,
    isAvailable: true,
    weight: 80,
    imageUrl:
      "https://images.unsplash.com/photo-1604085572504-a392ddf0d86a?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Watercolor Paper",
    description:
      "300gsm cold-press watercolor paper with a textured surface — perfect for art prints and fine invitations.",
    pricePerSheet: BigInt(500),
    category: ProductCategory.specialty,
    isAvailable: true,
    weight: 300,
    imageUrl:
      "https://images.unsplash.com/photo-1541367777708-7905fe3296c0?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "OHP Transparent",
    description:
      "Crystal-clear overhead projector film for vibrant presentations, overlays, and light-box artwork.",
    pricePerSheet: BigInt(300),
    category: ProductCategory.specialty,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Bond Paper 90gsm",
    description:
      "High-quality 90gsm bond paper with a bright white finish — ideal for crisp laser and inkjet output.",
    pricePerSheet: BigInt(70),
    category: ProductCategory.standard,
    isAvailable: true,
    weight: 90,
    imageUrl:
      "https://images.unsplash.com/photo-1586943101559-4cdcf86a6f87?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Classic Wood Frame",
    description:
      "Timeless solid wood frame with a warm walnut finish — perfect for gifting cherished memories.",
    pricePerSheet: BigInt(1200),
    category: ProductCategory.frames,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1513519245088-0e12902e35ca?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Modern Metal Frame",
    description:
      "Sleek brushed aluminium frame with a contemporary edge — elevates any print to gallery status.",
    pricePerSheet: BigInt(900),
    category: ProductCategory.frames,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1549887552-cb1071d3e5ca?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Crystal Acrylic Frame",
    description:
      "High-clarity acrylic enclosure that lets your photo float and shine — modern, borderless aesthetic.",
    pricePerSheet: BigInt(1500),
    category: ProductCategory.frames,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Gift Box Set",
    description:
      "Luxury gift-ready box with a premium print inside — ideal for birthdays, anniversaries, and milestones.",
    pricePerSheet: BigInt(2000),
    category: ProductCategory.frames,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Bamboo Eco Frame",
    description:
      "Sustainably sourced bamboo frame — beautiful, eco-friendly, and perfect for nature-inspired prints.",
    pricePerSheet: BigInt(800),
    category: ProductCategory.frames,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Collage Multi Frame",
    description:
      "Multi-opening collage frame for 6 photos — tell a whole story on a single wall.",
    pricePerSheet: BigInt(1800),
    category: ProductCategory.frames,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1579541591970-288a6090b95b?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Floating Frame",
    description:
      "Borderless floating frame gives your print a museum-quality presentation on any wall.",
    pricePerSheet: BigInt(1100),
    category: ProductCategory.frames,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop&auto=format",
  },
  {
    name: "Shadow Box Frame",
    description:
      "Deep shadow box for 3D keepsakes, medals, and layered photo displays — the ultimate memory keeper.",
    pricePerSheet: BigInt(2200),
    category: ProductCategory.frames,
    isAvailable: true,
    weight: null,
    imageUrl:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop&auto=format",
  },
];

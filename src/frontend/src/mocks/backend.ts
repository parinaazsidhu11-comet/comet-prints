import type { backendInterface } from "../backend";
import { OrderStatus, ProductCategory, UserRole } from "../backend";

export const mockBackend: backendInterface = {
  _initializeAccessControl: async () => undefined,
  assignCallerUserRole: async (_user, _role) => undefined,

  filterProductsByCategory: async (category) =>
    mockProducts.filter((p) => p.category === category),

  getCallerUserRole: async () => UserRole.user,

  getMyOrders: async () => [
    {
      id: BigInt(1),
      customerName: "Arjun Mehta",
      status: OrderStatus.printing,
      deliveryAddress: "42 MG Road, Bengaluru 560001",
      owner: { toText: () => "principal-1" } as any,
      createdAt: BigInt(Date.now() - 600000),
      printFileRef: "ref-abc123",
      productId: BigInt(1),
      updatedAt: BigInt(Date.now() - 300000),
      quantity: BigInt(50),
      phone: "+91 98765 43210",
    },
  ],

  getOrder: async (id) =>
    mockProducts[0]
      ? {
          id,
          customerName: "Arjun Mehta",
          status: OrderStatus.outForDelivery,
          deliveryAddress: "42 MG Road, Bengaluru 560001",
          owner: { toText: () => "principal-1" } as any,
          createdAt: BigInt(Date.now() - 900000),
          printFileRef: "ref-abc123",
          productId: BigInt(1),
          updatedAt: BigInt(Date.now()),
          quantity: BigInt(20),
          phone: "+91 98765 43210",
        }
      : null,

  getProduct: async (id) => mockProducts.find((p) => p.id === id) ?? null,

  isCallerAdmin: async () => false,

  listProducts: async () => mockProducts,

  placeOrder: async (req) => ({
    id: BigInt(42),
    customerName: req.customerName,
    status: OrderStatus.processing,
    deliveryAddress: req.deliveryAddress,
    owner: { toText: () => "principal-new" } as any,
    createdAt: BigInt(Date.now()),
    printFileRef: req.printFileRef,
    productId: req.productId,
    updatedAt: BigInt(Date.now()),
    quantity: req.quantity,
    phone: req.phone,
  }),

  updateOrderStatus: async () => true,
};

const mockProducts = [
  {
    id: BigInt(1),
    name: "Comet Premium Matte",
    description:
      "Ultra-smooth 200gsm matte surface for professional presentations. Anti-glare coating with rich colour reproduction.",
    pricePerSheet: BigInt(12),
    isAvailable: true,
    imageUrl: "",
    category: ProductCategory.premium,
  },
  {
    id: BigInt(2),
    name: "Comet Gloss Photo",
    description:
      "High-gloss 260gsm photo paper for vibrant prints. Water-resistant, fade-proof for up to 100 years.",
    pricePerSheet: BigInt(18),
    isAvailable: true,
    imageUrl: "",
    category: ProductCategory.photo,
  },
  {
    id: BigInt(3),
    name: "Comet Standard Bond",
    description:
      "80gsm office-grade bond paper. Sharp text rendering, FSC certified and suitable for laser and inkjet printers.",
    pricePerSheet: BigInt(4),
    isAvailable: true,
    imageUrl: "",
    category: ProductCategory.standard,
  },
  {
    id: BigInt(4),
    name: "Comet Eco Recycled",
    description:
      "100% post-consumer recycled 90gsm paper. Carbon-neutral production, ISO 14001 certified.",
    pricePerSheet: BigInt(6),
    isAvailable: true,
    imageUrl: "",
    category: ProductCategory.eco,
  },
  {
    id: BigInt(5),
    name: "Comet Specialty Linen",
    description:
      "Linen-textured 180gsm paper for business cards and invitations. Subtle weave adds tactile luxury.",
    pricePerSheet: BigInt(25),
    isAvailable: true,
    imageUrl: "",
    category: ProductCategory.specialty,
  },
  {
    id: BigInt(6),
    name: "Comet Canvas Thick",
    description:
      "300gsm canvas-finish art paper. Archival quality for fine art prints and gallery-ready reproductions.",
    pricePerSheet: BigInt(35),
    isAvailable: true,
    imageUrl: "",
    category: ProductCategory.specialty,
  },
];

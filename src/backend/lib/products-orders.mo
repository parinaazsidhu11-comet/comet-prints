import List "mo:core/List";
import Time "mo:core/Time";
import Types "../types/products-orders";

module {

  // ─── Product queries ──────────────────────────────────────────────────────

  public func listProducts(products : List.List<Types.Product>) : [Types.Product] {
    products.toArray();
  };

  public func getProduct(products : List.List<Types.Product>, id : Nat) : ?Types.Product {
    products.find(func(p) { p.id == id });
  };

  public func filterProductsByCategory(
    products : List.List<Types.Product>,
    category : Types.ProductCategory,
  ) : [Types.Product] {
    products.filter(func(p) { p.category == category }).toArray();
  };

  public func filterProductsByWeight(
    products : List.List<Types.Product>,
    weight : Nat,
  ) : [Types.Product] {
    products.filter(func(p) { p.weight == ?weight }).toArray();
  };

  // ─── Order management ─────────────────────────────────────────────────────

  public func createOrder(
    orders : List.List<Types.Order>,
    nextId : Nat,
    caller : Principal,
    req : Types.CreateOrderRequest,
  ) : Types.Order {
    let now = Time.now();
    let order : Types.Order = {
      id = nextId;
      owner = caller;
      customerName = req.customerName;
      phone = req.phone;
      deliveryAddress = req.deliveryAddress;
      productId = req.productId;
      quantity = req.quantity;
      printFileRef = req.printFileRef;
      status = #processing;
      createdAt = now;
      updatedAt = now;
    };
    orders.add(order);
    order;
  };

  public func getOrder(orders : List.List<Types.Order>, id : Nat) : ?Types.Order {
    orders.find(func(o) { o.id == id });
  };

  public func getOrdersByOwner(
    orders : List.List<Types.Order>,
    owner : Principal,
  ) : [Types.Order] {
    orders.filter(func(o) { o.owner == owner }).toArray();
  };

  public func updateOrderStatus(
    orders : List.List<Types.Order>,
    id : Nat,
    status : Types.OrderStatus,
  ) : Bool {
    let now = Time.now();
    var found = false;
    orders.mapInPlace(
      func(o) {
        if (o.id == id) {
          found := true;
          { o with status; updatedAt = now };
        } else {
          o;
        };
      }
    );
    found;
  };

  // ─── Seed catalog ─────────────────────────────────────────────────────────

  public func seedProducts(products : List.List<Types.Product>) {
    let catalog : [Types.Product] = [
      {
        id = 0;
        name = "A4 Standard";
        description = "Everyday 80gsm A4 printing paper — crisp text and fast throughput for offices and homes.";
        pricePerSheet = 50;
        category = #standard;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/e2e8f0/475569?text=A4+Standard";
        weight = ?80;
      },
      {
        id = 1;
        name = "Premium Glossy";
        description = "High-shine coated paper with vivid colour reproduction — ideal for brochures and marketing materials.";
        pricePerSheet = 200;
        category = #premium;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/f0fdf4/166534?text=Premium+Glossy";
        weight = ?120;
      },
      {
        id = 2;
        name = "Matte Finish";
        description = "Smooth, non-reflective surface that eliminates glare — perfect for professional reports and presentations.";
        pricePerSheet = 150;
        category = #premium;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/fefce8/854d0e?text=Matte+Finish";
        weight = ?120;
      },
      {
        id = 3;
        name = "Photo Paper";
        description = "Resin-coated 260gsm paper delivering gallery-quality photo prints with true-to-life colour accuracy.";
        pricePerSheet = 350;
        category = #photo;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/eff6ff/1d4ed8?text=Photo+Paper";
        weight = ?260;
      },
      {
        id = 4;
        name = "Cardstock 250gsm";
        description = "Heavyweight 250gsm card for business cards, invitations, and premium packaging inserts.";
        pricePerSheet = 400;
        category = #specialty;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/fdf4ff/7e22ce?text=Cardstock";
        weight = ?250;
      },
      {
        id = 5;
        name = "Kraft Brown";
        description = "Natural unbleached kraft paper with rustic texture — popular for eco-packaging, tags, and craft projects.";
        pricePerSheet = 120;
        category = #eco;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/fefce8/92400e?text=Kraft+Brown";
        weight = ?80;
      },
      {
        id = 6;
        name = "Recycled 100%";
        description = "100% post-consumer recycled paper that meets FSC standards — same sharp print quality, zero guilt.";
        pricePerSheet = 80;
        category = #eco;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/f0fdf4/14532d?text=Recycled";
        weight = ?70;
      },
      {
        id = 7;
        name = "OHP Transparent";
        description = "Crystal-clear transparency film for overhead projectors and light-box displays with vivid ink adhesion.";
        pricePerSheet = 500;
        category = #specialty;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/f8fafc/334155?text=OHP+Transparent";
        weight = null;
      },
      {
        id = 8;
        name = "Bond Paper";
        description = "Cotton-content bond paper with a refined finish — the preferred choice for legal documents and certificates.";
        pricePerSheet = 180;
        category = #premium;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/fff7ed/9a3412?text=Bond+Paper";
        weight = ?90;
      },
      {
        id = 9;
        name = "Watercolor";
        description = "Cold-press 300gsm watercolor paper with textured surface — stunning for fine-art prints and illustrations.";
        pricePerSheet = 600;
        category = #specialty;
        isAvailable = true;
        imageUrl = "https://placehold.co/400x300/eff6ff/1e3a8a?text=Watercolor";
        weight = ?300;
      },
      // ── Frames catalog ────────────────────────────────────────────────────
      {
        id = 10;
        name = "Classic Wood Frame";
        description = "Timeless solid-wood A4 frame with a warm walnut finish — a cherished gifting choice for certificates, photos, and artwork.";
        pricePerSheet = 29900;
        category = #frames;
        isAvailable = true;
        imageUrl = "/assets/images/frames/classic-wood-frame.jpg";
        weight = null;
      },
      {
        id = 11;
        name = "Elegant Metal Frame";
        description = "Sleek brushed-aluminium A4 frame with a polished edge — ideal for gifting corporate achievements and portraits.";
        pricePerSheet = 39900;
        category = #frames;
        isAvailable = true;
        imageUrl = "/assets/images/frames/elegant-metal-frame.jpg";
        weight = null;
      },
      {
        id = 12;
        name = "Crystal Acrylic Frame";
        description = "Ultra-clear 4×6 acrylic frame that lets your photos float in light — a modern, elegant gift for loved ones.";
        pricePerSheet = 24900;
        category = #frames;
        isAvailable = true;
        imageUrl = "/assets/images/frames/crystal-acrylic-frame.jpg";
        weight = null;
      },
      {
        id = 13;
        name = "Premium Gift Box Set";
        description = "Luxury A4 frame paired with an acid-free archival mat — beautifully boxed and ready to gift straight out of the box.";
        pricePerSheet = 59900;
        category = #frames;
        isAvailable = true;
        imageUrl = "/assets/images/frames/premium-gift-box-set.jpg";
        weight = null;
      },
      {
        id = 14;
        name = "Rustic Bamboo Frame";
        description = "Eco-friendly 5×7 bamboo frame with a natural grain finish — a thoughtful, sustainable gift for home and office.";
        pricePerSheet = 34900;
        category = #frames;
        isAvailable = true;
        imageUrl = "/assets/images/frames/rustic-bamboo-frame.jpg";
        weight = null;
      },
      {
        id = 15;
        name = "Multi-Photo Collage Frame";
        description = "Eight-opening collage frame that displays a whole story — a heartfelt gift for birthdays, anniversaries, and milestones.";
        pricePerSheet = 69900;
        category = #frames;
        isAvailable = true;
        imageUrl = "/assets/images/frames/multi-photo-collage-frame.jpg";
        weight = null;
      },
      {
        id = 16;
        name = "Magnetic Floating Frame";
        description = "Borderless A4 magnetic sandwich frame that makes photos appear to float — a sleek, contemporary gifting statement.";
        pricePerSheet = 44900;
        category = #frames;
        isAvailable = true;
        imageUrl = "/assets/images/frames/magnetic-floating-frame.jpg";
        weight = null;
      },
      {
        id = 17;
        name = "Luxury Shadow Box";
        description = "Deep-profile shadow box frame for preserving 3D keepsakes, medals, and memorabilia — an heirloom gift to treasure forever.";
        pricePerSheet = 79900;
        category = #frames;
        isAvailable = true;
        imageUrl = "/assets/images/frames/luxury-shadow-box.jpg";
        weight = null;
      },
    ];
    for (product in catalog.values()) {
      products.add(product);
    };
  };
};

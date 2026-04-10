import List "mo:core/List";
import Runtime "mo:core/Runtime";
import AccessControl "mo:caffeineai-authorization/access-control";
import Types "../types/products-orders";
import ProductsOrdersLib "../lib/products-orders";

mixin (
  accessControlState : AccessControl.AccessControlState,
  products : List.List<Types.Product>,
  orders : List.List<Types.Order>,
  counter : { var nextOrderId : Nat },
) {

  // ─── Product queries (public, no auth required) ───────────────────────────

  public query func listProducts() : async [Types.Product] {
    ProductsOrdersLib.listProducts(products);
  };

  public query func getProduct(id : Nat) : async ?Types.Product {
    ProductsOrdersLib.getProduct(products, id);
  };

  public query func filterProductsByCategory(category : Types.ProductCategory) : async [Types.Product] {
    ProductsOrdersLib.filterProductsByCategory(products, category);
  };

  public query func filterProductsByWeight(weight : Nat) : async [Types.Product] {
    ProductsOrdersLib.filterProductsByWeight(products, weight);
  };

  // ─── Order management ─────────────────────────────────────────────────────

  public shared ({ caller }) func placeOrder(req : Types.CreateOrderRequest) : async Types.Order {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Please log in to place an order");
    };
    switch (ProductsOrdersLib.getProduct(products, req.productId)) {
      case null { Runtime.trap("Product not found") };
      case (?product) {
        if (not product.isAvailable) {
          Runtime.trap("Product is currently unavailable");
        };
      };
    };
    let order = ProductsOrdersLib.createOrder(orders, counter.nextOrderId, caller, req);
    counter.nextOrderId += 1;
    order;
  };

  public query ({ caller }) func getOrder(id : Nat) : async ?Types.Order {
    switch (ProductsOrdersLib.getOrder(orders, id)) {
      case null { null };
      case (?order) {
        if (order.owner != caller and not AccessControl.isAdmin(accessControlState, caller)) {
          Runtime.trap("Unauthorized: You can only view your own orders");
        };
        ?order;
      };
    };
  };

  public query ({ caller }) func getMyOrders() : async [Types.Order] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Please log in to view your orders");
    };
    ProductsOrdersLib.getOrdersByOwner(orders, caller);
  };

  public shared ({ caller }) func updateOrderStatus(id : Nat, status : Types.OrderStatus) : async Bool {
    if (not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Only admins can update order status");
    };
    ProductsOrdersLib.updateOrderStatus(orders, id, status);
  };
};

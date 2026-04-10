import List "mo:core/List";
import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Types "types/products-orders";
import ProductsOrdersLib "lib/products-orders";
import ProductsOrdersMixin "mixins/products-orders-api";
import Migration "migration";

(with migration = Migration.run)
actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let products = List.empty<Types.Product>();
  let orders = List.empty<Types.Order>();
  let counter = { var nextOrderId : Nat = 0 };

  // Seed the product catalog on first initialization
  if (products.isEmpty()) {
    ProductsOrdersLib.seedProducts(products);
  };

  include ProductsOrdersMixin(accessControlState, products, orders, counter);
};

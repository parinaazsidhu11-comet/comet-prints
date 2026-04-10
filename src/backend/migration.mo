import List "mo:core/List";

module {
  // Old ProductCategory already had #frames from the previous migration
  type OldProductCategory = {
    #standard;
    #premium;
    #photo;
    #specialty;
    #eco;
    #frames;
  };

  type OldProduct = {
    id : Nat;
    name : Text;
    description : Text;
    pricePerSheet : Nat;
    category : OldProductCategory;
    isAvailable : Bool;
    imageUrl : Text;
  };

  type OldOrderStatus = {
    #processing;
    #printing;
    #readyForPickup;
    #outForDelivery;
    #delivered;
  };

  type OldOrder = {
    id : Nat;
    owner : Principal;
    customerName : Text;
    phone : Text;
    deliveryAddress : Text;
    productId : Nat;
    quantity : Nat;
    printFileRef : Text;
    status : OldOrderStatus;
    createdAt : Int;
    updatedAt : Int;
  };

  // New ProductCategory adds #frames
  type NewProductCategory = {
    #standard;
    #premium;
    #photo;
    #specialty;
    #eco;
    #frames;
  };

  type NewProduct = {
    id : Nat;
    name : Text;
    description : Text;
    pricePerSheet : Nat;
    category : NewProductCategory;
    isAvailable : Bool;
    imageUrl : Text;
    weight : ?Nat;
  };

  type NewOrder = {
    id : Nat;
    owner : Principal;
    customerName : Text;
    phone : Text;
    deliveryAddress : Text;
    productId : Nat;
    quantity : Nat;
    printFileRef : Text;
    status : OldOrderStatus;
    createdAt : Int;
    updatedAt : Int;
  };

  type OldActor = {
    products : List.List<OldProduct>;
    orders : List.List<OldOrder>;
    counter : { var nextOrderId : Nat };
  };

  type NewActor = {
    products : List.List<NewProduct>;
    orders : List.List<NewOrder>;
    counter : { var nextOrderId : Nat };
  };

  public func run(old : OldActor) : NewActor {
    // Re-map each old product; old categories map directly to the new superset variant
    // New weight field defaults to null for all previously stored products
    let products = old.products.map<OldProduct, NewProduct>(
      func(p) {
        let newCat : NewProductCategory = switch (p.category) {
          case (#standard) { #standard };
          case (#premium) { #premium };
          case (#photo) { #photo };
          case (#specialty) { #specialty };
          case (#eco) { #eco };
          case (#frames) { #frames };
        };
        { p with category = newCat; weight = null };
      }
    );
    // Orders don't reference ProductCategory, so pass through unchanged
    let orders = old.orders.map<OldOrder, NewOrder>(func(o) { o });
    { products; orders; counter = old.counter };
  };
};

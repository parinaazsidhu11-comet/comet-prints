module {
  public type ProductCategory = {
    #standard;
    #premium;
    #photo;
    #specialty;
    #eco;
    #frames;
  };

  public type Product = {
    id : Nat;
    name : Text;
    description : Text;
    pricePerSheet : Nat; // in paise (smallest currency unit)
    category : ProductCategory;
    isAvailable : Bool;
    imageUrl : Text;
    weight : ?Nat; // GSM (grams per square metre); null for non-paper products
  };

  public type OrderStatus = {
    #processing;
    #printing;
    #readyForPickup;
    #outForDelivery;
    #delivered;
  };

  public type Order = {
    id : Nat;
    owner : Principal;
    customerName : Text;
    phone : Text;
    deliveryAddress : Text;
    productId : Nat;
    quantity : Nat;
    printFileRef : Text; // URL or storage key after upload
    status : OrderStatus;
    createdAt : Int;
    updatedAt : Int;
  };

  public type CreateOrderRequest = {
    customerName : Text;
    phone : Text;
    deliveryAddress : Text;
    productId : Nat;
    quantity : Nat;
    printFileRef : Text;
  };
};

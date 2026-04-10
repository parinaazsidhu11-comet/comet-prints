import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface CreateOrderRequest {
    customerName: string;
    deliveryAddress: string;
    printFileRef: string;
    productId: bigint;
    quantity: bigint;
    phone: string;
}
export interface Product {
    id: bigint;
    weight?: bigint;
    pricePerSheet: bigint;
    name: string;
    isAvailable: boolean;
    description: string;
    imageUrl: string;
    category: ProductCategory;
}
export interface Order {
    id: bigint;
    customerName: string;
    status: OrderStatus;
    deliveryAddress: string;
    owner: Principal;
    createdAt: bigint;
    printFileRef: string;
    productId: bigint;
    updatedAt: bigint;
    quantity: bigint;
    phone: string;
}
export enum OrderStatus {
    readyForPickup = "readyForPickup",
    printing = "printing",
    outForDelivery = "outForDelivery",
    delivered = "delivered",
    processing = "processing"
}
export enum ProductCategory {
    eco = "eco",
    premium = "premium",
    specialty = "specialty",
    frames = "frames",
    photo = "photo",
    standard = "standard"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    filterProductsByCategory(category: ProductCategory): Promise<Array<Product>>;
    filterProductsByWeight(weight: bigint): Promise<Array<Product>>;
    getCallerUserRole(): Promise<UserRole>;
    getMyOrders(): Promise<Array<Order>>;
    getOrder(id: bigint): Promise<Order | null>;
    getProduct(id: bigint): Promise<Product | null>;
    isCallerAdmin(): Promise<boolean>;
    listProducts(): Promise<Array<Product>>;
    placeOrder(req: CreateOrderRequest): Promise<Order>;
    updateOrderStatus(id: bigint, status: OrderStatus): Promise<boolean>;
}

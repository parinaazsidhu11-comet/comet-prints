import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  type CreateOrderRequest,
  type Order,
  type OrderStatus,
  type Product,
  type ProductCategory,
  createActor,
} from "../backend";

function useBackendActor() {
  return useActor(createActor);
}

export function useListProducts() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProducts();
    },
    enabled: !!actor && !actorFetching,
    staleTime: 60_000,
  });
}

export function useGetProduct(id: bigint | null) {
  const { actor, isFetching: actorFetching } = useBackendActor();
  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getProduct(id);
    },
    enabled: !!actor && !actorFetching && id !== null,
  });
}

export function useFilterProductsByCategory(category: ProductCategory | null) {
  const { actor, isFetching: actorFetching } = useBackendActor();
  return useQuery<Product[]>({
    queryKey: ["products", "category", category],
    queryFn: async () => {
      if (!actor || !category) return [];
      return actor.filterProductsByCategory(category);
    },
    enabled: !!actor && !actorFetching && !!category,
  });
}

export function useGetMyOrders() {
  const { actor, isFetching: actorFetching } = useBackendActor();
  return useQuery<Order[]>({
    queryKey: ["myOrders"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyOrders();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useGetOrder(id: bigint | null) {
  const { actor, isFetching: actorFetching } = useBackendActor();
  return useQuery<Order | null>({
    queryKey: ["order", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getOrder(id);
    },
    enabled: !!actor && !actorFetching && id !== null,
  });
}

export function usePlaceOrder() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (req: CreateOrderRequest) => {
      if (!actor) throw new Error("Not connected");
      return actor.placeOrder(req);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myOrders"] });
    },
  });
}

export function useUpdateOrderStatus() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, status }: { id: bigint; status: OrderStatus }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateOrderStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["myOrders"] });
      queryClient.invalidateQueries({ queryKey: ["order"] });
    },
  });
}

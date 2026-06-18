"use client";

import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import {
  addCartItem,
  checkoutCart,
  getCart,
  removeCartItem,
  updateCartItem,
} from "@/lib/api";

const cartQueryKey = ["cart"];

export function useCart() {
  return useQuery({
    queryKey: cartQueryKey,
    queryFn: getCart,
  });
}

export function useAddToCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addCartItem,
    onSuccess: (data) => {
      queryClient.setQueryData(cartQueryKey, data);
    },
  });
}

export function useUpdateCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ productId, change }: { productId: number; change: number }) =>
      updateCartItem(productId, change),
    onSuccess: (data) => {
      queryClient.setQueryData(cartQueryKey, data);
    },
  });
}

export function useRemoveCartItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: removeCartItem,
    onSuccess: (data) => {
      queryClient.setQueryData(cartQueryKey, data);
    },
  });
}

export function useCheckoutCart() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: checkoutCart,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: cartQueryKey });
    },
  });
}

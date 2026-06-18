"use client";

import { useQuery } from "@tanstack/react-query";

import { getProducts } from "@/lib/api";

export function useProducts(search: string) {
  return useQuery({
    queryKey: ["products", search],
    queryFn: () => getProducts(search),
  });
}

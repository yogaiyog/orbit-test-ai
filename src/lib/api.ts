import type { Product } from "@/lib/data";

export type CartProduct = Product;

export type CartItemDto = {
  id: string;
  productId: number;
  quantity: number;
  product: CartProduct;
};

export type CartDto = {
  id: string;
  sessionId: string;
  totalQuantity: number;
  subtotal: number;
  items: CartItemDto[];
};

async function request<T>(input: RequestInfo, init?: RequestInit): Promise<T> {
  const response = await fetch(input, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...(init?.headers ?? {}),
    },
    credentials: "include",
  });

  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || "Request failed");
  }

  return response.json() as Promise<T>;
}

export function getProducts(search = "") {
  const params = new URLSearchParams();

  if (search.trim()) {
    params.set("search", search.trim());
  }

  const suffix = params.toString() ? `?${params.toString()}` : "";
  return request<Product[]>(`/api/products${suffix}`);
}

export function getCart() {
  return request<CartDto>("/api/cart");
}

export function addCartItem(productId: number) {
  return request<CartDto>("/api/cart/items", {
    method: "POST",
    body: JSON.stringify({ productId }),
  });
}

export function updateCartItem(productId: number, change: number) {
  return request<CartDto>("/api/cart/items", {
    method: "PATCH",
    body: JSON.stringify({ productId, change }),
  });
}

export function removeCartItem(productId: number) {
  return request<CartDto>("/api/cart/items", {
    method: "DELETE",
    body: JSON.stringify({ productId }),
  });
}

export function checkoutCart() {
  return request<{ orderId: string; message: string }>("/api/cart/checkout", {
    method: "POST",
  });
}

import { z } from "zod";

export const addCartItemSchema = z.object({
  productId: z.number().int().positive(),
});

export const updateCartItemSchema = z.object({
  productId: z.number().int().positive(),
  change: z.number().int(),
});

export const removeCartItemSchema = z.object({
  productId: z.number().int().positive(),
});

import { NextResponse } from "next/server";

import {
  addItemToCart,
  changeCartItemQuantity,
  removeItemFromCart,
} from "@/lib/cart";
import {
  addCartItemSchema,
  removeCartItemSchema,
  updateCartItemSchema,
} from "@/lib/validations";

export async function POST(request: Request) {
  const json = await request.json();
  const parsed = addCartItemSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const cart = await addItemToCart(parsed.data.productId);
  return NextResponse.json(cart);
}

export async function PATCH(request: Request) {
  const json = await request.json();
  const parsed = updateCartItemSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const cart = await changeCartItemQuantity(parsed.data.productId, parsed.data.change);
  return NextResponse.json(cart);
}

export async function DELETE(request: Request) {
  const json = await request.json();
  const parsed = removeCartItemSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json({ message: "Invalid payload" }, { status: 400 });
  }

  const cart = await removeItemFromCart(parsed.data.productId);
  return NextResponse.json(cart);
}

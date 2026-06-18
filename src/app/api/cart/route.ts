import { NextResponse } from "next/server";

import { getCartResponse } from "@/lib/cart";

export async function GET() {
  const cart = await getCartResponse();
  return NextResponse.json(cart);
}

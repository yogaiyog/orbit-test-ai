import { NextResponse } from "next/server";

import { checkoutCart } from "@/lib/cart";

export async function POST() {
  try {
    const order = await checkoutCart();

    return NextResponse.json({
      orderId: order.id,
      message: "Checkout complete",
    });
  } catch (error) {
    return NextResponse.json(
      {
        message: error instanceof Error ? error.message : "Checkout failed",
      },
      { status: 400 },
    );
  }
}

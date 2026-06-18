import type { Cart, CartItem, Product } from "@prisma/client";
import { cookies } from "next/headers";

import { prisma } from "@/lib/prisma";

const CART_COOKIE = "orbit-cart-session";

export type CartWithItems = Cart & {
  items: Array<CartItem & { product: Product }>;
};

function mapCart(cart: CartWithItems) {
  const subtotal = cart.items.reduce(
    (total, item) => total + item.quantity * item.product.price,
    0,
  );
  const totalQuantity = cart.items.reduce((total, item) => total + item.quantity, 0);

  return {
    id: cart.id,
    sessionId: cart.sessionId,
    subtotal,
    totalQuantity,
    items: cart.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      quantity: item.quantity,
      product: {
        id: item.product.id,
        name: item.product.name,
        category: item.product.category,
        price: item.product.price,
        rating: item.product.rating,
        image: item.product.image,
        accent: item.product.accent,
        description: item.product.description,
      },
    })),
  };
}

async function getOrCreateSessionId() {
  const cookieStore = await cookies();
  const existingSessionId = cookieStore.get(CART_COOKIE)?.value;

  if (existingSessionId) {
    return existingSessionId;
  }

  const sessionId = crypto.randomUUID();
  cookieStore.set(CART_COOKIE, sessionId, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });

  return sessionId;
}

export async function getOrCreateCart() {
  const sessionId = await getOrCreateSessionId();

  const cart = await prisma.cart.upsert({
    where: { sessionId },
    create: { sessionId },
    update: {},
    include: {
      items: {
        include: {
          product: true,
        },
        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });

  return cart;
}

export async function getCartResponse() {
  const cart = await getOrCreateCart();
  return mapCart(cart);
}

export async function addItemToCart(productId: number) {
  const cart = await getOrCreateCart();

  await prisma.cartItem.upsert({
    where: {
      cartId_productId: {
        cartId: cart.id,
        productId,
      },
    },
    create: {
      cartId: cart.id,
      productId,
      quantity: 1,
    },
    update: {
      quantity: {
        increment: 1,
      },
    },
  });

  return getCartResponse();
}

export async function changeCartItemQuantity(productId: number, change: number) {
  const cart = await getOrCreateCart();
  const currentItem = await prisma.cartItem.findUnique({
    where: {
      cartId_productId: {
        cartId: cart.id,
        productId,
      },
    },
  });

  if (!currentItem) {
    return getCartResponse();
  }

  const nextQuantity = currentItem.quantity + change;

  if (nextQuantity <= 0) {
    await prisma.cartItem.delete({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
    });
  } else {
    await prisma.cartItem.update({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId,
        },
      },
      data: {
        quantity: nextQuantity,
      },
    });
  }

  return getCartResponse();
}

export async function removeItemFromCart(productId: number) {
  const cart = await getOrCreateCart();

  await prisma.cartItem.deleteMany({
    where: {
      cartId: cart.id,
      productId,
    },
  });

  return getCartResponse();
}

export async function checkoutCart() {
  const cart = await getOrCreateCart();

  if (cart.items.length === 0) {
    throw new Error("Cart is empty");
  }

  const subtotal = cart.items.reduce(
    (total, item) => total + item.quantity * item.product.price,
    0,
  );

  const order = await prisma.$transaction(async (tx) => {
    const createdOrder = await tx.order.create({
      data: {
        sessionId: cart.sessionId,
        totalAmount: subtotal,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity,
            unitPrice: item.product.price,
          })),
        },
      },
    });

    await tx.cartItem.deleteMany({
      where: {
        cartId: cart.id,
      },
    });

    return createdOrder;
  });

  return order;
}

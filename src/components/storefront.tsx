"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  LoaderCircle,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  ShoppingCart,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { useAddToCart, useCart, useCheckoutCart, useRemoveCartItem, useUpdateCartItem } from "@/hooks/use-cart";
import { useProducts } from "@/hooks/use-products";
import type { CartItemDto } from "@/lib/api";
import { cn } from "@/lib/utils";

function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);
}

export function Storefront() {
  const [query, setQuery] = useState("");
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [itemToRemove, setItemToRemove] = useState<CartItemDto | null>(null);

  const productsQuery = useProducts(query);
  const cartQuery = useCart();
  const addToCartMutation = useAddToCart();
  const updateCartItemMutation = useUpdateCartItem();
  const removeCartItemMutation = useRemoveCartItem();
  const checkoutMutation = useCheckoutCart();

  const filteredProducts = productsQuery.data ?? [];
  const cart = cartQuery.data?.items ?? [];
  const totalQuantity = cartQuery.data?.totalQuantity ?? 0;
  const subtotal = cartQuery.data?.subtotal ?? 0;
  const isCheckingOut = checkoutMutation.isPending;
  const isCartBusy =
    addToCartMutation.isPending ||
    updateCartItemMutation.isPending ||
    removeCartItemMutation.isPending;

  const updateQuantity = (productId: number, change: number) => {
    updateCartItemMutation.mutate(
      { productId, change },
      {
        onError: (error) => {
          toast.error(error.message);
        },
      },
    );
  };

  const removeItem = () => {
    if (!itemToRemove) {
      return;
    }

    removeCartItemMutation.mutate(itemToRemove.product.id, {
      onSuccess: () => {
        toast.info(`${itemToRemove.product.name} removed from your cart`);
        setItemToRemove(null);
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  const checkout = () => {
    if (cart.length === 0) {
      return;
    }

    checkoutMutation.mutate(undefined, {
      onSuccess: () => {
        setCheckoutOpen(false);
        setCartOpen(false);
        toast.success("Checkout complete", {
          description: "Order was saved and cart has been cleared.",
        });
      },
      onError: (error) => {
        toast.error(error.message);
      },
    });
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#17314f_0%,#08111f_45%,#020617_100%)] text-slate-50">
      <div className="mx-auto max-w-7xl px-4 pb-16 pt-6 sm:px-6 lg:px-8">
        <header className="overflow-hidden rounded-[32px] border border-white/10 bg-white/5 shadow-2xl shadow-sky-950/20 backdrop-blur-xl">
          <div className="flex flex-col gap-8 px-6 py-8 lg:flex-row lg:items-center lg:justify-between lg:px-10">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-sky-300/20 bg-sky-300/10 px-3 py-1 text-sm text-sky-100">
                <Sparkles className="size-4" />
                Curated tech essentials
              </div>
              <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
                Build a polished e-commerce cart in Next.js.
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-6 text-slate-300 sm:text-base">
                Products and cart now flow through Next.js API routes, Prisma, and TanStack Query hooks.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <label className="flex min-w-0 items-center gap-3 rounded-full border border-white/10 bg-slate-950/50 px-4 py-3 text-sm text-slate-300 shadow-lg shadow-slate-950/40 sm:min-w-[320px]">
                <Search className="size-4 text-sky-200" />
                <input
                  className="w-full bg-transparent outline-none placeholder:text-slate-500"
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search headphones, watches, keyboards..."
                  value={query}
                />
              </label>
              <button
                className="inline-flex items-center justify-center gap-3 rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition hover:scale-[1.01]"
                onClick={() => setCartOpen(true)}
                type="button"
              >
                <ShoppingCart className="size-4" />
                Cart
                <span className="rounded-full bg-slate-950 px-2 py-0.5 text-xs text-white">
                  {totalQuantity}
                </span>
              </button>
            </div>
          </div>
        </header>

        <section className="mt-8">
          <div className="mb-5 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-white">Featured Products</h2>
              <p className="mt-1 text-sm text-slate-400">
                {productsQuery.isLoading ? "Loading..." : `${filteredProducts.length} items ready to browse`}
              </p>
            </div>
          </div>

          {productsQuery.isLoading ? (
            <div className="rounded-[28px] border border-white/10 bg-white/5 px-6 py-16 text-center text-slate-300">
              <LoaderCircle className="mx-auto size-6 animate-spin" />
              <p className="mt-4 text-sm">Loading products from the API...</p>
            </div>
          ) : productsQuery.isError ? (
            <div className="rounded-[28px] border border-rose-400/20 bg-rose-500/10 px-6 py-16 text-center text-rose-100">
              <p className="text-base font-semibold">Could not load products.</p>
              <p className="mt-2 text-sm text-rose-100/80">{productsQuery.error.message}</p>
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {filteredProducts.map((product, index) => (
                <motion.article
                  key={product.id}
                  animate={{ opacity: 1, y: 0 }}
                  className="group rounded-[28px] border border-white/10 bg-white/6 p-4 shadow-xl shadow-slate-950/20 backdrop-blur-xl"
                  initial={{ opacity: 0, y: 18 }}
                  transition={{ delay: index * 0.05, duration: 0.35 }}
                >
                  <div
                    className={cn(
                      "flex h-52 items-end rounded-[22px] bg-gradient-to-br p-5 text-6xl shadow-inner shadow-black/10",
                      product.accent,
                    )}
                  >
                    <div className="rounded-full bg-white/20 px-4 py-2 text-lg text-white backdrop-blur">
                      {product.category}
                    </div>
                    <div className="ml-auto">{product.image}</div>
                  </div>
                  <div className="mt-5 flex items-start justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-white">{product.name}</h3>
                      <p className="mt-2 text-sm leading-6 text-slate-300">{product.description}</p>
                    </div>
                    <div className="flex items-center gap-1 rounded-full border border-white/10 px-2 py-1 text-xs text-amber-200">
                      <Star className="size-3.5 fill-current" />
                      {product.rating}
                    </div>
                  </div>
                  <div className="mt-5 flex items-center justify-between">
                    <div className="text-2xl font-semibold text-white">{formatPrice(product.price)}</div>
                    <button
                      className="inline-flex items-center gap-2 rounded-full bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-60"
                      disabled={addToCartMutation.isPending}
                      onClick={() =>
                        addToCartMutation.mutate(product.id, {
                          onSuccess: () => {
                            toast.success(`${product.name} added to your cart`, {
                              description: "You can keep shopping or review your items any time.",
                            });
                          },
                          onError: (error) => {
                            toast.error(error.message);
                          },
                        })
                      }
                      type="button"
                    >
                      <ShoppingBag className="size-4" />
                      Add
                    </button>
                  </div>
                </motion.article>
              ))}
            </div>
          )}

          {!productsQuery.isLoading && !productsQuery.isError && filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-[28px] border border-dashed border-white/15 bg-white/5 px-6 py-12 text-center text-slate-300">
              No products match <span className="font-semibold text-white">&quot;{query}&quot;</span>.
            </div>
          ) : null}
        </section>
      </div>

      <AnimatePresence>
        {cartOpen ? (
          <>
            <motion.button
              animate={{ opacity: 1 }}
              aria-label="Close cart overlay"
              className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              type="button"
            />
            <motion.aside
              animate={{ x: 0 }}
              className="fixed right-0 top-0 z-50 flex h-full w-full max-w-md flex-col border-l border-white/10 bg-slate-950/95 p-6 shadow-2xl shadow-black/50"
              initial={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 240 }}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-white">Your Cart</h2>
                  <p className="mt-1 text-sm text-slate-400">{totalQuantity} items selected</p>
                </div>
                <button
                  className="rounded-full border border-white/10 p-2 text-slate-300 transition hover:bg-white/5"
                  onClick={() => setCartOpen(false)}
                  type="button"
                >
                  <X className="size-4" />
                </button>
              </div>

              <div className="mt-6 flex-1 space-y-4 overflow-y-auto pr-1">
                {cartQuery.isLoading ? (
                  <div className="rounded-[28px] border border-white/10 bg-white/5 px-6 py-12 text-center text-sm text-slate-400">
                    <LoaderCircle className="mx-auto size-5 animate-spin" />
                    <p className="mt-3">Loading your cart...</p>
                  </div>
                ) : cart.length === 0 ? (
                  <div className="rounded-[28px] border border-dashed border-white/10 bg-white/5 px-6 py-12 text-center text-sm text-slate-400">
                    Your cart is empty. Add a few products to try the checkout flow.
                  </div>
                ) : (
                  cart.map((item) => (
                    <div
                      key={item.product.id}
                      className="rounded-[24px] border border-white/10 bg-white/5 p-4"
                    >
                      <div className="flex gap-4">
                        <div
                          className={cn(
                            "flex size-20 shrink-0 items-center justify-center rounded-[20px] bg-gradient-to-br text-3xl",
                            item.product.accent,
                          )}
                        >
                          {item.product.image}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <h3 className="truncate text-sm font-semibold text-white">
                                {item.product.name}
                              </h3>
                              <p className="mt-1 text-sm text-slate-400">
                                {formatPrice(item.product.price)}
                              </p>
                            </div>
                            <button
                              className="rounded-full border border-white/10 p-2 text-slate-400 transition hover:border-rose-400/40 hover:text-rose-200"
                              onClick={() => setItemToRemove(item)}
                              type="button"
                            >
                              <Trash2 className="size-4" />
                            </button>
                          </div>

                          <div className="mt-4 flex items-center justify-between">
                            <div className="flex items-center gap-3 rounded-full border border-white/10 bg-slate-900/80 px-3 py-2">
                              <button
                                className="rounded-full p-1 text-slate-200 transition hover:bg-white/10 disabled:opacity-50"
                                disabled={isCartBusy}
                                onClick={() => updateQuantity(item.product.id, -1)}
                                type="button"
                              >
                                <Minus className="size-4" />
                              </button>
                              <span className="min-w-8 text-center text-sm font-semibold text-white">
                                {item.quantity}
                              </span>
                              <button
                                className="rounded-full p-1 text-slate-200 transition hover:bg-white/10 disabled:opacity-50"
                                disabled={isCartBusy}
                                onClick={() => updateQuantity(item.product.id, 1)}
                                type="button"
                              >
                                <Plus className="size-4" />
                              </button>
                            </div>
                            <div className="text-sm font-semibold text-white">
                              {formatPrice(item.product.price * item.quantity)}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-6 rounded-[28px] border border-white/10 bg-white/6 p-5">
                <div className="flex items-center justify-between text-sm text-slate-300">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="mt-3 flex items-center justify-between text-sm text-slate-300">
                  <span>Estimated shipping</span>
                  <span>{cart.length ? "Free" : formatPrice(0)}</span>
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-4 text-lg font-semibold text-white">
                  <span>Total</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <button
                  className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300 disabled:cursor-not-allowed disabled:opacity-50"
                  disabled={cart.length === 0 || isCheckingOut}
                  onClick={() => setCheckoutOpen(true)}
                  type="button"
                >
                  {isCheckingOut ? "Processing..." : "Proceed to Checkout"}
                </button>
              </div>
            </motion.aside>
          </>
        ) : null}
      </AnimatePresence>

      <ConfirmDialog
        confirmLabel="Remove item"
        description={
          itemToRemove
            ? `This will remove ${itemToRemove.product.name} from your shopping cart.`
            : ""
        }
        isLoading={removeCartItemMutation.isPending}
        onConfirm={removeItem}
        onOpenChange={(open) => {
          if (!open) {
            setItemToRemove(null);
          }
        }}
        open={Boolean(itemToRemove)}
        title="Remove this item?"
      />

      <ConfirmDialog
        confirmLabel="Confirm checkout"
        description={`You are about to checkout ${totalQuantity} item${totalQuantity === 1 ? "" : "s"} for ${formatPrice(subtotal)}.`}
        isLoading={isCheckingOut}
        onConfirm={checkout}
        onOpenChange={setCheckoutOpen}
        open={checkoutOpen}
        title="Ready to place the order?"
      />
    </div>
  );
}

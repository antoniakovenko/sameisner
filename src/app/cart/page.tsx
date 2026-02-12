"use client";

import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingCart, ArrowRight, Tag } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { formatPrice, calculateItemTotal } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Sparkles, Skull, Rocket, Bone, Search, Waves, Wand2 } from "lucide-react";

const iconMap: Record<string, React.ReactNode> = {
  skull: <Skull className="w-8 h-8" />,
  rocket: <Rocket className="w-8 h-8" />,
  bone: <Bone className="w-8 h-8" />,
  sparkles: <Sparkles className="w-8 h-8" />,
  search: <Search className="w-8 h-8" />,
  waves: <Waves className="w-8 h-8" />,
  wand: <Wand2 className="w-8 h-8" />,
};

export default function CartPage() {
  const { items, removeItem, updateQuantity } = useCartStore();
  const subtotal = useCartStore((s) => s.subtotal());
  const [promoCode, setPromoCode] = useState("");
  const shippingCost = subtotal >= 75 ? 0 : 5.99;
  const total = subtotal + shippingCost;

  if (items.length === 0) {
    return (
      <div className="treasure-bg min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingCart className="w-10 h-10 text-secondary" />
          </div>
          <h1 className="font-display text-2xl font-bold text-navy">
            Your treasure chest is empty!
          </h1>
          <p className="text-navy/50 mt-3">
            Time to fill it up with personalized adventures.
          </p>
          <Link
            href="/shop"
            className="inline-block mt-6 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-3.5 rounded-xl transition-colors"
          >
            Shop Mystery Boxes
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="treasure-bg min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <h1 className="font-display text-3xl font-bold text-navy mb-8">
          Your Cart
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => {
                const itemTotal = calculateItemTotal(
                  item.product.price,
                  item.personalization.length,
                  item.quantity
                );

                return (
                  <motion.div
                    key={item.product.id}
                    layout
                    exit={{ opacity: 0, x: -100 }}
                    className="bg-white rounded-2xl p-5 shadow-sm border border-secondary/10"
                  >
                    <div className="flex gap-4">
                      {/* Product image */}
                      <div
                        className="w-24 h-24 rounded-xl shrink-0 flex items-center justify-center"
                        style={{
                          background: `linear-gradient(135deg, ${item.product.color}15, ${item.product.color}30)`,
                        }}
                      >
                        <div style={{ color: item.product.color }} className="opacity-60">
                          {iconMap[item.product.icon] || <Sparkles className="w-8 h-8" />}
                        </div>
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <Link
                            href={`/shop/${item.product.slug}`}
                            className="font-display font-bold text-navy hover:text-primary transition-colors"
                          >
                            {item.product.name}
                          </Link>
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-navy/30 hover:text-accent transition-colors p-1 shrink-0"
                            aria-label="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Personalization details */}
                        <div className="mt-2 bg-primary/5 rounded-lg p-3">
                          <p className="text-xs font-semibold text-navy/50 uppercase tracking-wide mb-1">
                            Personalized for:
                          </p>
                          {item.personalization.map((p, i) => (
                            <p key={i} className="text-sm text-navy/70">
                              {p.childName}
                              {p.childAge ? ` (age ${p.childAge})` : ""}
                              {i === 0 && item.personalization.length > 1 && (
                                <span className="text-navy/40"> + {item.personalization.length - 1} more</span>
                              )}
                            </p>
                          ))}
                          {item.personalization[0]?.isGift && (
                            <p className="text-xs text-secondary mt-1 flex items-center gap-1">
                              🎁 Gift wrapped
                            </p>
                          )}
                        </div>

                        {/* Quantity + Price */}
                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 bg-cream rounded-lg border border-navy/5 px-1 py-0.5">
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity - 1)
                              }
                              className="w-7 h-7 rounded flex items-center justify-center hover:bg-primary/5 transition-colors"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="w-3.5 h-3.5 text-navy/50" />
                            </button>
                            <span className="w-6 text-center text-sm font-bold text-navy">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() =>
                                updateQuantity(item.product.id, item.quantity + 1)
                              }
                              className="w-7 h-7 rounded flex items-center justify-center hover:bg-primary/5 transition-colors"
                              aria-label="Increase quantity"
                            >
                              <Plus className="w-3.5 h-3.5 text-navy/50" />
                            </button>
                          </div>
                          <span className="font-display font-bold text-navy text-lg">
                            {formatPrice(itemTotal)}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline mt-4"
            >
              Continue Shopping
            </Link>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-secondary/10 sticky top-24">
              <h2 className="font-display text-lg font-bold text-navy mb-4">
                Order Summary
              </h2>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-navy/60">
                  <span>Subtotal</span>
                  <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-navy/60">
                  <span>Shipping</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="text-green-600 font-semibold">FREE</span>
                    ) : (
                      formatPrice(shippingCost)
                    )}
                  </span>
                </div>
                {subtotal < 75 && (
                  <p className="text-xs text-secondary">
                    Add {formatPrice(75 - subtotal)} more for free shipping!
                  </p>
                )}

                {/* Promo code */}
                <div className="pt-3 border-t border-navy/5">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-navy/30" />
                      <input
                        type="text"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        placeholder="Promo code"
                        className="w-full pl-9 pr-3 py-2.5 rounded-lg border border-navy/10 text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      />
                    </div>
                    <button className="bg-primary/10 text-primary font-semibold px-4 py-2.5 rounded-lg text-sm hover:bg-primary/20 transition-colors">
                      Apply
                    </button>
                  </div>
                </div>

                <div className="pt-3 border-t border-navy/5 flex justify-between font-bold text-navy text-lg">
                  <span>Total</span>
                  <span className="font-display">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <Link
                href="/checkout"
                className="flex items-center justify-center gap-2 w-full mt-6 bg-accent hover:bg-accent-dark text-white font-bold py-4 rounded-xl text-lg transition-colors shadow-lg shadow-accent/20"
              >
                Proceed to Checkout
                <ArrowRight className="w-5 h-5" />
              </Link>

              <p className="text-xs text-navy/30 text-center mt-3">
                Secure checkout powered by Stripe
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

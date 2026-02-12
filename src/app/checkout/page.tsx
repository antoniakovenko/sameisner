"use client";

import Link from "next/link";
import { useCartStore } from "@/lib/store";
import { formatPrice, calculateItemTotal } from "@/lib/utils";
import { Lock, ArrowLeft, CreditCard } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function CheckoutPage() {
  const { items } = useCartStore();
  const subtotal = useCartStore((s) => s.subtotal());
  const shippingCost = subtotal >= 75 ? 0 : 5.99;
  const total = subtotal + shippingCost;

  if (items.length === 0) {
    return (
      <div className="treasure-bg min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-navy">
            No items to checkout
          </h1>
          <Link
            href="/shop"
            className="inline-block mt-4 text-accent hover:underline font-semibold"
          >
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="treasure-bg min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-primary font-semibold text-sm hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Cart
        </Link>

        <h1 className="font-display text-3xl font-bold text-navy mb-8">
          Checkout
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Shipping Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Shipping Info */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-secondary/10">
              <h2 className="font-display text-lg font-bold text-navy mb-4">
                Shipping Information
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-navy/60 mb-1">
                    First Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy/60 mb-1">
                    Last Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    placeholder="Smith"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-navy/60 mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    placeholder="john@example.com"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-sm font-semibold text-navy/60 mb-1">
                    Address
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    placeholder="123 Main Street"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-navy/60 mb-1">
                    City
                  </label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                    placeholder="New York"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-navy/60 mb-1">
                      State
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      placeholder="NY"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-navy/60 mb-1">
                      ZIP
                    </label>
                    <input
                      type="text"
                      className="w-full px-4 py-3 rounded-xl border border-navy/10 bg-white text-navy focus:outline-none focus:ring-2 focus:ring-secondary/20"
                      placeholder="10001"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Payment */}
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-secondary/10">
              <h2 className="font-display text-lg font-bold text-navy mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-secondary" />
                Payment
              </h2>
              <div className="bg-cream rounded-xl p-8 text-center border border-navy/5">
                <Lock className="w-8 h-8 text-navy/20 mx-auto mb-3" />
                <p className="text-navy/40 font-semibold">
                  Stripe Payment Integration
                </p>
                <p className="text-navy/30 text-sm mt-1">
                  Secure payment processing will be added here
                </p>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-secondary/10 sticky top-24">
              <h2 className="font-display text-lg font-bold text-navy mb-4">
                Order Summary
              </h2>

              <div className="space-y-4 mb-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex gap-3">
                    <div
                      className="w-14 h-14 rounded-lg shrink-0 flex items-center justify-center"
                      style={{
                        background: `linear-gradient(135deg, ${item.product.color}15, ${item.product.color}30)`,
                      }}
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-navy truncate">
                        {item.product.name}
                      </p>
                      <p className="text-xs text-navy/40">
                        Qty: {item.quantity}
                      </p>
                      {/* Personalization */}
                      <div className="mt-1 text-xs text-primary/60">
                        {item.personalization.map((p, i) => (
                          <span key={i}>
                            {p.childName}
                            {p.childAge ? ` (${p.childAge})` : ""}
                            {i < item.personalization.length - 1 ? ", " : ""}
                          </span>
                        ))}
                      </div>
                      <Link
                        href="/cart"
                        className="text-xs text-accent hover:underline"
                      >
                        Edit Names
                      </Link>
                    </div>
                    <span className="text-sm font-bold text-navy shrink-0">
                      {formatPrice(
                        calculateItemTotal(
                          item.product.price,
                          item.personalization.length,
                          item.quantity
                        )
                      )}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 text-sm border-t border-navy/5 pt-4">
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
                <div className="flex justify-between font-bold text-navy text-lg pt-2 border-t border-navy/5">
                  <span>Total</span>
                  <span className="font-display">
                    {formatPrice(total)}
                  </span>
                </div>
              </div>

              <button className="w-full mt-6 bg-accent hover:bg-accent-dark text-white font-bold py-4 rounded-xl text-lg transition-colors shadow-lg shadow-accent/20 flex items-center justify-center gap-2">
                <Lock className="w-4 h-4" />
                Place Order
              </button>

              <p className="text-xs text-navy/30 text-center mt-3">
                Your payment information is encrypted and secure
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

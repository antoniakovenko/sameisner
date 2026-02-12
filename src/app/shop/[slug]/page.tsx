"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Star,
  Plus,
  Minus,
  X,
  Gift,
  Package,
  Lock,
  Truck,
  ChevronDown,
  ChevronUp,
  Sparkles,
  Skull,
  Rocket,
  Bone,
  Search,
  Waves,
  Wand2,
} from "lucide-react";
import { getProductBySlug } from "@/data/products";
import { reviews } from "@/data/reviews";
import { useCartStore } from "@/lib/store";
import { formatPrice, validateChildName, calculateItemTotal } from "@/lib/utils";
import { PersonalizationData } from "@/lib/types";
import { ScrollReveal } from "@/components/ScrollReveal";
import { motion, AnimatePresence } from "framer-motion";

const themeLabels: Record<string, string> = {
  Pirate: "Captain",
  Space: "Commander",
  Dinosaur: "Dr.",
  "Fairy Tale": "Royal",
  Detective: "Agent",
  Ocean: "Explorer",
};

const iconMap: Record<string, React.ReactNode> = {
  skull: <Skull className="w-16 h-16" />,
  rocket: <Rocket className="w-16 h-16" />,
  bone: <Bone className="w-16 h-16" />,
  sparkles: <Sparkles className="w-16 h-16" />,
  search: <Search className="w-16 h-16" />,
  waves: <Waves className="w-16 h-16" />,
  wand: <Wand2 className="w-16 h-16" />,
};

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const router = useRouter();
  const product = getProductBySlug(slug);
  const addItem = useCartStore((s) => s.addItem);

  const [children, setChildren] = useState<PersonalizationData[]>([
    { childName: "", isGift: false },
  ]);
  const [quantity, setQuantity] = useState(1);
  const [isGift, setIsGift] = useState(false);
  const [giftMessage, setGiftMessage] = useState("");
  const [showContents, setShowContents] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);
  const [errors, setErrors] = useState<Record<number, string>>({});

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-display text-2xl font-bold text-navy">
            Product not found
          </h1>
          <Link href="/shop" className="text-accent mt-4 inline-block hover:underline">
            Back to Shop
          </Link>
        </div>
      </div>
    );
  }

  const productReviews = reviews.filter(
    (r) => r.productSlug === product.slug || !r.productSlug
  ).slice(0, 4);

  const titlePrefix = themeLabels[product.theme] || "Hero";

  const updateChild = (index: number, field: keyof PersonalizationData, value: string | number | boolean) => {
    setChildren((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
    if (field === "childName") {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[index];
        return updated;
      });
    }
  };

  const addChild = () => {
    setChildren((prev) => [...prev, { childName: "", isGift: false }]);
  };

  const removeChild = (index: number) => {
    if (children.length <= 1) return;
    setChildren((prev) => prev.filter((_, i) => i !== index));
  };

  const canAddToCart = children.some((c) => c.childName.trim().length > 0);

  const handleAddToCart = () => {
    const newErrors: Record<number, string> = {};
    children.forEach((child, i) => {
      if (!child.childName.trim()) {
        newErrors[i] = "Name is required";
      } else {
        const validation = validateChildName(child.childName);
        if (!validation.valid) {
          newErrors[i] = validation.error!;
        }
      }
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const personalization = children.map((c) => ({
      ...c,
      isGift,
      giftMessage: isGift ? giftMessage : undefined,
    }));

    addItem(product, personalization);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2500);
  };

  const totalPrice = calculateItemTotal(product.price, children.length, quantity);

  return (
    <div className="treasure-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 md:py-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-navy/50 mb-6">
          <Link href="/" className="hover:text-navy transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-navy transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-navy font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* LEFT: Product Image */}
          <div>
            <div
              className="rounded-3xl overflow-hidden aspect-square flex items-center justify-center relative"
              style={{
                background: `linear-gradient(135deg, ${product.color}15, ${product.color}30)`,
              }}
            >
              <div style={{ color: product.color }} className="opacity-60">
                {iconMap[product.icon] || <Sparkles className="w-16 h-16" />}
              </div>
              {product.isBestseller && (
                <span className="absolute top-4 left-4 bg-secondary text-navy text-sm font-bold px-4 py-1.5 rounded-full">
                  Bestseller
                </span>
              )}
              {product.isNew && (
                <span className="absolute top-4 left-4 bg-accent text-white text-sm font-bold px-4 py-1.5 rounded-full">
                  New!
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3 mt-4">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="rounded-xl aspect-square flex items-center justify-center text-xs relative cursor-pointer border-2 border-transparent hover:border-secondary transition-colors"
                  style={{
                    background: `linear-gradient(135deg, ${product.color}10, ${product.color}20)`,
                  }}
                >
                  {i === 2 && (
                    <span className="absolute top-1 right-1 bg-secondary text-navy text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                      Peek Inside
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Info & Personalization */}
          <div>
            {/* Product Info */}
            <h1 className="font-display text-2xl md:text-3xl font-bold text-navy">
              {product.name}
            </h1>

            <div className="flex items-center gap-3 mt-3">
              <div className="flex gap-0.5">
                {Array.from({ length: 5 }).map((_, j) => (
                  <Star
                    key={j}
                    className={`w-4 h-4 ${
                      j < 5 ? "fill-secondary text-secondary" : "text-gray-200"
                    }`}
                  />
                ))}
              </div>
              <span className="text-sm text-navy/50">4.8 stars (127 reviews)</span>
            </div>

            <div className="flex items-center gap-4 mt-4">
              <span className="font-display text-3xl font-bold text-accent">
                {formatPrice(product.price)}
              </span>
              <span className="text-sm font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                Ages {product.ageRange}
              </span>
            </div>

            <p className="text-navy/60 mt-4 leading-relaxed">
              {product.shortDescription}
            </p>

            {/* ── Personalization Section ── */}
            <div className="mt-8 border-2 border-secondary/30 rounded-2xl p-6 bg-white/50">
              <h2 className="font-display text-lg font-bold text-navy flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-secondary" />
                Personalize This Box
              </h2>

              <div className="mt-4 space-y-4">
                <AnimatePresence>
                  {children.map((child, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="relative"
                    >
                      {children.length > 1 && (
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-navy/40 uppercase tracking-wide">
                            Child {index + 1}
                          </span>
                          <button
                            onClick={() => removeChild(index)}
                            className="text-navy/30 hover:text-accent transition-colors p-1"
                            aria-label="Remove child"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      )}

                      {/* Name input */}
                      <div>
                        <label className="block text-sm font-semibold text-navy/70 mb-1.5">
                          Child&apos;s First Name <span className="text-accent">*</span>
                        </label>
                        <input
                          type="text"
                          value={child.childName}
                          onChange={(e) => {
                            const val = e.target.value.replace(/[^a-zA-Z\s'-]/g, "");
                            if (val.length <= 20) updateChild(index, "childName", val);
                          }}
                          placeholder="Enter first name"
                          className="w-full px-4 py-3 rounded-xl border-2 border-navy/10 bg-white text-navy font-display text-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 placeholder:text-navy/25"
                        />
                        <div className="flex justify-between mt-1">
                          {errors[index] ? (
                            <span className="text-accent text-xs">{errors[index]}</span>
                          ) : (
                            <span />
                          )}
                          <span className="text-xs text-navy/30">
                            {child.childName.length}/20
                          </span>
                        </div>
                      </div>

                      {/* Live preview */}
                      {child.childName && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="mt-3 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-4 text-center"
                        >
                          <p className="text-xs text-navy/40 uppercase tracking-wide mb-1">
                            Story Preview
                          </p>
                          <p className="font-display text-lg text-navy font-bold">
                            {titlePrefix}{" "}
                            <span className="text-accent">{child.childName}</span>
                            &apos;s {product.theme} Adventure
                          </p>
                        </motion.div>
                      )}

                      {/* Age dropdown */}
                      <div className="mt-3">
                        <label className="block text-sm font-semibold text-navy/70 mb-1.5">
                          Child&apos;s Age{" "}
                          <span className="text-navy/30 font-normal">(optional)</span>
                        </label>
                        <select
                          value={child.childAge || ""}
                          onChange={(e) =>
                            updateChild(
                              index,
                              "childAge",
                              e.target.value ? parseInt(e.target.value) : ""
                            )
                          }
                          className="w-full px-4 py-3 rounded-xl border-2 border-navy/10 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20"
                        >
                          <option value="">Select age</option>
                          {[3, 4, 5, 6, 7, 8, 9, 10, 11].map((age) => (
                            <option key={age} value={age}>
                              {age} years old
                            </option>
                          ))}
                        </select>
                      </div>

                      {index < children.length - 1 && (
                        <div className="border-b border-navy/5 mt-4" />
                      )}
                    </motion.div>
                  ))}
                </AnimatePresence>

                {/* Add Another Child */}
                <button
                  onClick={addChild}
                  className="flex items-center gap-2 text-primary font-semibold text-sm hover:text-primary-light transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  Add Another Child
                </button>
                {children.length > 1 && (
                  <p className="text-xs text-navy/40">
                    Each child receives their own personalized story insert! (+$9.99
                    per additional child)
                  </p>
                )}

                {/* Gift option */}
                <div className="border-t border-navy/5 pt-4">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isGift}
                      onChange={(e) => setIsGift(e.target.checked)}
                      className="w-5 h-5 rounded accent-accent"
                    />
                    <span className="flex items-center gap-1.5 text-sm font-semibold text-navy/70">
                      <Gift className="w-4 h-4 text-secondary" />
                      This is a gift
                    </span>
                  </label>
                  {isGift && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                    >
                      <textarea
                        value={giftMessage}
                        onChange={(e) => {
                          if (e.target.value.length <= 200) setGiftMessage(e.target.value);
                        }}
                        placeholder="Add a gift message (optional)"
                        rows={3}
                        className="w-full mt-3 px-4 py-3 rounded-xl border-2 border-navy/10 bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-secondary/20 resize-none"
                      />
                      <span className="text-xs text-navy/30">{giftMessage.length}/200</span>
                    </motion.div>
                  )}
                </div>
              </div>
            </div>

            {/* Add to Cart */}
            <div className="mt-6 space-y-4">
              {/* Quantity */}
              <div className="flex items-center gap-4">
                <span className="text-sm font-semibold text-navy/70">Quantity:</span>
                <div className="flex items-center gap-2 bg-white rounded-xl border border-navy/10 px-1 py-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-primary/5 transition-colors"
                    aria-label="Decrease quantity"
                  >
                    <Minus className="w-4 h-4 text-navy/50" />
                  </button>
                  <span className="w-8 text-center font-bold text-navy">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-primary/5 transition-colors"
                    aria-label="Increase quantity"
                  >
                    <Plus className="w-4 h-4 text-navy/50" />
                  </button>
                </div>
              </div>

              {/* Add to Cart Button */}
              <motion.button
                onClick={handleAddToCart}
                disabled={!canAddToCart}
                whileTap={{ scale: 0.97 }}
                className="w-full bg-accent hover:bg-accent-dark disabled:bg-navy/20 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl text-lg transition-colors shadow-lg shadow-accent/20"
              >
                {addedToCart ? (
                  <span className="flex items-center justify-center gap-2">
                    Added to Cart!
                  </span>
                ) : (
                  `Add to Cart — ${formatPrice(totalPrice)}`
                )}
              </motion.button>

              {/* Trust badges */}
              <div className="flex items-center justify-center gap-6 text-xs text-navy/40">
                <span className="flex items-center gap-1">
                  <Truck className="w-3.5 h-3.5" /> Ships in 48 hours
                </span>
                <span className="flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" /> Secure checkout
                </span>
                <span className="flex items-center gap-1">
                  <Package className="w-3.5 h-3.5" /> 100% Happiness Guarantee
                </span>
              </div>
            </div>

            {/* What's Inside */}
            <div className="mt-8 border-t border-navy/5 pt-6">
              <button
                onClick={() => setShowContents(!showContents)}
                className="flex items-center justify-between w-full text-left"
              >
                <h3 className="font-display text-lg font-bold text-navy flex items-center gap-2">
                  <Package className="w-5 h-5 text-secondary" />
                  What&apos;s Inside
                </h3>
                {showContents ? (
                  <ChevronUp className="w-5 h-5 text-navy/40" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-navy/40" />
                )}
              </button>
              <AnimatePresence>
                {showContents && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="overflow-hidden"
                  >
                    <ul className="mt-4 space-y-2.5">
                      {product.contents.map((item, i) => (
                        <li key={i} className="flex items-center gap-3 text-navy/70 text-sm">
                          <span className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center text-secondary text-xs font-bold shrink-0">
                            {i + 1}
                          </span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Description */}
            <div className="mt-6 border-t border-navy/5 pt-6">
              <h3 className="font-display text-lg font-bold text-navy mb-3">
                About This Adventure
              </h3>
              <p className="text-navy/60 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <ScrollReveal>
          <section className="mt-16 border-t border-navy/5 pt-12">
            <h2 className="font-display text-2xl font-bold text-navy text-center mb-8">
              What Parents Are Saying
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {productReviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-white p-5 rounded-2xl shadow-sm border border-secondary/10"
                >
                  <div className="flex gap-0.5 mb-2">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`w-3.5 h-3.5 ${
                          j < review.rating
                            ? "fill-secondary text-secondary"
                            : "text-gray-200"
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-navy/70 text-sm leading-relaxed">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="font-semibold text-navy text-sm">
                      {review.name}
                    </span>
                    <span className="text-xs text-navy/40">
                      Child age: {review.childAge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </ScrollReveal>
      </div>

      {/* Mobile sticky Add to Cart */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-sm border-t border-navy/10 p-4 z-40">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="font-display font-bold text-navy">
              {formatPrice(totalPrice)}
            </p>
            <p className="text-xs text-navy/40">
              {children.filter((c) => c.childName).length > 0
                ? `For ${children.filter((c) => c.childName).map((c) => c.childName).join(", ")}`
                : "Enter a name above"}
            </p>
          </div>
          <button
            onClick={handleAddToCart}
            disabled={!canAddToCart}
            className="bg-accent hover:bg-accent-dark disabled:bg-navy/20 text-white font-bold py-3 px-8 rounded-xl transition-colors"
          >
            {addedToCart ? "Added!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}

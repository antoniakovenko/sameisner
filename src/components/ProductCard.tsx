"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { Sparkles, Rocket, Skull, Search, Waves, Wand2, Bone } from "lucide-react";
import { motion } from "framer-motion";

const iconMap: Record<string, React.ReactNode> = {
  skull: <Skull className="w-10 h-10" />,
  rocket: <Rocket className="w-10 h-10" />,
  bone: <Bone className="w-10 h-10" />,
  sparkles: <Sparkles className="w-10 h-10" />,
  search: <Search className="w-10 h-10" />,
  waves: <Waves className="w-10 h-10" />,
  wand: <Wand2 className="w-10 h-10" />,
};

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03, y: -4 }}
      transition={{ type: "spring", stiffness: 300, damping: 20 }}
    >
      <Link
        href={`/shop/${product.slug}`}
        className="block bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
      >
        {/* Image Placeholder */}
        <div
          className="relative h-52 flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${product.color}20, ${product.color}40)`,
          }}
        >
          <div
            className="text-white/80 group-hover:scale-110 transition-transform duration-300"
            style={{ color: product.color }}
          >
            {iconMap[product.icon] || <Sparkles className="w-10 h-10" />}
          </div>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex gap-2">
            {product.isBestseller && (
              <span className="bg-secondary text-navy text-xs font-bold px-3 py-1 rounded-full">
                Bestseller
              </span>
            )}
            {product.isNew && (
              <span className="bg-accent text-white text-xs font-bold px-3 py-1 rounded-full">
                New!
              </span>
            )}
          </div>
        </div>

        {/* Info */}
        <div className="p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              Ages {product.ageRange}
            </span>
            <span className="font-display text-lg font-bold text-accent">
              {formatPrice(product.price)}
            </span>
          </div>
          <h3 className="font-display text-lg font-bold text-navy mb-2 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-navy/60 text-sm leading-relaxed line-clamp-2">
            {product.shortDescription}
          </p>
          <div className="mt-4">
            <span className="inline-block bg-accent text-white text-sm font-bold px-5 py-2.5 rounded-xl group-hover:bg-accent-dark transition-colors">
              Personalize & Add to Cart
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

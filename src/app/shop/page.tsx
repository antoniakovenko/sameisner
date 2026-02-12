"use client";

import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { SlidersHorizontal, Mail } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

const ageRanges = ["All", "3-5", "4-8", "5-9", "6-10", "7-11"];
const themes = ["All", "Pirate", "Space", "Dinosaur", "Fairy Tale", "Detective", "Ocean"];
const sortOptions = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Newest", value: "newest" },
];

function ageInRange(productRange: string, filterRange: string): boolean {
  if (filterRange === "All") return true;
  const [pMin, pMax] = productRange.split("-").map(Number);
  const [fMin, fMax] = filterRange.split("-").map(Number);
  return pMin <= fMax && pMax >= fMin;
}

export default function ShopPage() {
  const [selectedAge, setSelectedAge] = useState("All");
  const [selectedTheme, setSelectedTheme] = useState("All");
  const [sortBy, setSortBy] = useState("featured");
  const [showFilters, setShowFilters] = useState(false);

  const filteredProducts = useMemo(() => {
    let result = products.filter((p) => {
      if (!ageInRange(p.ageRange, selectedAge)) return false;
      if (selectedTheme !== "All" && p.theme !== selectedTheme) return false;
      return true;
    });

    switch (sortBy) {
      case "price-asc":
        result = [...result].sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result = [...result].sort((a, b) => b.price - a.price);
        break;
      case "newest":
        result = [...result].sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [selectedAge, selectedTheme, sortBy]);

  return (
    <div className="treasure-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-14">
        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="font-display text-3xl md:text-4xl font-bold text-navy">
            Shop Mystery Boxes
          </h1>
          <p className="text-navy/60 mt-3 text-lg">
            Every box is personalized with your child&apos;s name
          </p>
        </div>

        {/* Mobile filter toggle */}
        <button
          className="md:hidden flex items-center gap-2 mb-4 text-primary font-semibold"
          onClick={() => setShowFilters(!showFilters)}
        >
          <SlidersHorizontal className="w-4 h-4" />
          {showFilters ? "Hide Filters" : "Show Filters"}
        </button>

        {/* Filters */}
        <div
          className={cn(
            "mb-8 space-y-4 md:space-y-0 md:flex md:items-center md:gap-6 md:flex-wrap",
            !showFilters && "hidden md:flex"
          )}
        >
          {/* Age Range */}
          <div>
            <label className="block text-xs font-semibold text-navy/50 mb-1.5 uppercase tracking-wide">
              Age Range
            </label>
            <div className="flex flex-wrap gap-2">
              {ageRanges.map((age) => (
                <button
                  key={age}
                  onClick={() => setSelectedAge(age)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors",
                    selectedAge === age
                      ? "bg-primary text-white"
                      : "bg-white text-navy/60 hover:bg-primary/10 border border-navy/10"
                  )}
                >
                  {age === "All" ? "All Ages" : `Ages ${age}`}
                </button>
              ))}
            </div>
          </div>

          {/* Theme */}
          <div>
            <label className="block text-xs font-semibold text-navy/50 mb-1.5 uppercase tracking-wide">
              Theme
            </label>
            <div className="flex flex-wrap gap-2">
              {themes.map((theme) => (
                <button
                  key={theme}
                  onClick={() => setSelectedTheme(theme)}
                  className={cn(
                    "px-3.5 py-1.5 rounded-full text-sm font-semibold transition-colors",
                    selectedTheme === theme
                      ? "bg-secondary text-navy"
                      : "bg-white text-navy/60 hover:bg-secondary/10 border border-navy/10"
                  )}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="md:ml-auto">
            <label className="block text-xs font-semibold text-navy/50 mb-1.5 uppercase tracking-wide">
              Sort By
            </label>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-4 py-2 rounded-xl bg-white border border-navy/10 text-navy text-sm focus:outline-none focus:ring-2 focus:ring-primary/20"
            >
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProducts.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.05}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}

            {/* Coming Soon Card */}
            <ScrollReveal delay={filteredProducts.length * 0.05}>
              <div className="bg-white/50 rounded-2xl border-2 border-dashed border-secondary/40 flex flex-col items-center justify-center p-10 text-center min-h-[350px]">
                <span className="text-4xl mb-4">🔮</span>
                <h3 className="font-display text-lg font-bold text-navy">
                  More Adventures Coming Soon!
                </h3>
                <p className="text-navy/50 text-sm mt-2 mb-4">
                  Secret Agent, Halloween, and more...
                </p>
                <div className="flex gap-2 w-full max-w-xs">
                  <input
                    type="email"
                    placeholder="Get notified"
                    className="flex-1 px-3 py-2 rounded-lg border border-navy/10 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-secondary/30"
                  />
                  <button className="bg-secondary text-navy font-bold px-4 py-2 rounded-lg text-sm hover:bg-secondary-light transition-colors">
                    <Mail className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        ) : (
          <div className="text-center py-20">
            <span className="text-5xl mb-4 block">🔍</span>
            <h3 className="font-display text-xl font-bold text-navy">
              No boxes match your search
            </h3>
            <p className="text-navy/50 mt-2">
              Try adjusting your filters to find the perfect adventure!
            </p>
            <button
              onClick={() => {
                setSelectedAge("All");
                setSelectedTheme("All");
              }}
              className="mt-4 text-accent font-semibold hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

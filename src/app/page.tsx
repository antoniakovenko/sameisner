"use client";

import { useState } from "react";
import Link from "next/link";
import { Compass, Pencil, Sparkles, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { products } from "@/data/products";
import { reviews } from "@/data/reviews";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { motion } from "framer-motion";

export default function HomePage() {
  return (
    <div className="treasure-bg">
      <HeroSection />
      <HowItWorksStrip />
      <FeaturedProducts />
      <PersonalizationShowcase />
      <ReviewsSection />
      <CtaBanner />
    </div>
  );
}

/* ── Hero Section ─────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 px-4">
      {/* Floating elements */}
      <div className="absolute top-20 left-[10%] animate-float-slow text-secondary text-4xl select-none pointer-events-none">
        <Star className="w-8 h-8 fill-secondary text-secondary" />
      </div>
      <div className="absolute top-32 right-[15%] animate-float-delayed text-accent text-3xl select-none pointer-events-none">
        <Sparkles className="w-7 h-7" />
      </div>
      <div className="absolute bottom-20 left-[20%] animate-float text-primary text-2xl select-none pointer-events-none">
        <Star className="w-6 h-6 fill-primary/30 text-primary/30" />
      </div>
      <div className="absolute top-40 right-[8%] animate-float text-secondary/50 select-none pointer-events-none">
        <Star className="w-5 h-5 fill-secondary/50 text-secondary/50" />
      </div>

      <div className="max-w-7xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-navy leading-tight">
            Every Box Tells{" "}
            <span className="text-accent relative">
              THEIR
              <svg
                className="absolute -bottom-2 left-0 w-full"
                viewBox="0 0 200 12"
                preserveAspectRatio="none"
              >
                <path
                  d="M0 8 Q 50 0 100 8 Q 150 16 200 8"
                  fill="none"
                  stroke="#F5A623"
                  strokeWidth="3"
                />
              </svg>
            </span>{" "}
            Story
          </h1>
        </motion.div>

        <motion.p
          className="mt-6 text-lg md:text-xl text-navy/70 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Personalized mystery boxes that turn your child into the hero of their
          own adventure
        </motion.p>

        <motion.div
          className="mt-8 flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Link
            href="/shop"
            className="bg-accent hover:bg-accent-dark text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors bounce-click shadow-lg shadow-accent/25"
          >
            Shop Mystery Boxes
          </Link>
          <Link
            href="/how-it-works"
            className="border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-8 py-4 rounded-xl text-lg transition-colors"
          >
            See How It Works
          </Link>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          className="mt-12 flex flex-wrap justify-center gap-6 md:gap-10 text-sm text-navy/60"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 fill-secondary text-secondary" />
            <span>
              <strong className="text-navy">4.9/5</strong> from 2,000+ happy
              families
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">📦</span>
            <span>Ships in 48 hours</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-lg">🎯</span>
            <span>Personalized with YOUR child&apos;s name</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ── How It Works Strip ───────────────────────── */
function HowItWorksStrip() {
  const steps = [
    {
      icon: <Compass className="w-8 h-8" />,
      title: "Choose Their Adventure",
      desc: "Pick from 6 themed mystery boxes",
    },
    {
      icon: <Pencil className="w-8 h-8" />,
      title: "Add Their Name",
      desc: "Personalize the story and props",
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: "Watch Them Light Up",
      desc: "See their face when they open it!",
    },
  ];

  return (
    <ScrollReveal>
      <section className="py-12 px-4 bg-primary/5">
        <div className="max-w-4xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-4 relative">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center relative">
                <div className="w-16 h-16 rounded-2xl bg-secondary/20 flex items-center justify-center text-secondary mb-4">
                  {step.icon}
                </div>
                <h3 className="font-display text-lg font-bold text-navy">
                  {step.title}
                </h3>
                <p className="text-navy/60 text-sm mt-1">{step.desc}</p>

                {/* Connector arrow */}
                {i < 2 && (
                  <div className="hidden md:block absolute top-8 -right-3 text-secondary/40">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

/* ── Featured Products ────────────────────────── */
function FeaturedProducts() {
  return (
    <ScrollReveal>
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">
              Choose Your Adventure
            </h2>
            <p className="text-navy/60 mt-3 text-lg">
              Each box is personalized with your child&apos;s name
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {products.map((product, i) => (
              <ScrollReveal key={product.id} delay={i * 0.1}>
                <ProductCard product={product} />
              </ScrollReveal>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/shop"
              className="inline-block border-2 border-primary text-primary hover:bg-primary hover:text-white font-bold px-8 py-3 rounded-xl transition-colors"
            >
              View All Mystery Boxes
            </Link>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

/* ── Personalization Showcase ─────────────────── */
function PersonalizationShowcase() {
  const [demoName, setDemoName] = useState("");

  return (
    <ScrollReveal>
      <section className="py-16 md:py-20 px-4 bg-primary/5">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
            {/* Preview mock */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-secondary/20">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8 text-center">
                <p className="text-primary/50 text-sm uppercase tracking-wide mb-2">
                  A MysteryBoxKids Original
                </p>
                <h3 className="font-display text-2xl md:text-3xl text-navy font-bold">
                  Captain{" "}
                  <span className="text-accent">
                    {demoName || "______"}
                  </span>
                  &apos;s
                </h3>
                <h3 className="font-display text-2xl md:text-3xl text-navy font-bold mt-1">
                  Pirate Adventure
                </h3>
                <div className="mt-6 flex justify-center gap-3 text-3xl">
                  <span className="animate-float">🏴‍☠️</span>
                  <span className="animate-float-delayed">🗺️</span>
                  <span className="animate-float-slow">💰</span>
                </div>
                <p className="text-navy/40 text-sm mt-4 italic">
                  {demoName
                    ? `"${demoName} gripped the helm as the ship sailed toward the mysterious island..."`
                    : "Enter a name to see the magic!"}
                </p>
              </div>
            </div>

            {/* Text + input */}
            <div>
              <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">
                Their Name.
                <br />
                Their Adventure.
              </h2>
              <p className="text-navy/60 mt-4 text-lg leading-relaxed">
                Every Mystery Box comes with a personalized storybook where your
                child is the hero. Their name is woven throughout the story,
                printed on certificates, and stamped on badges. It&apos;s not just a
                gift — it&apos;s THEIR story.
              </p>

              <div className="mt-6">
                <label className="block text-sm font-semibold text-navy/70 mb-2">
                  Try it! Enter a child&apos;s name:
                </label>
                <input
                  type="text"
                  value={demoName}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^a-zA-Z\s'-]/g, "");
                    if (val.length <= 20) setDemoName(val);
                  }}
                  placeholder="e.g. Emma"
                  className="w-full max-w-sm px-5 py-3.5 rounded-xl border-2 border-secondary/40 bg-white text-navy text-lg font-display focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20 placeholder:text-navy/30"
                />
              </div>

              <Link
                href="/shop"
                className="inline-block mt-6 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-3.5 rounded-xl transition-colors bounce-click shadow-lg shadow-accent/20"
              >
                Start Personalizing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

/* ── Reviews Section ──────────────────────────── */
function ReviewsSection() {
  const [scrollIndex, setScrollIndex] = useState(0);
  const visibleReviews = reviews.slice(scrollIndex, scrollIndex + 4);
  const canScrollLeft = scrollIndex > 0;
  const canScrollRight = scrollIndex + 4 < reviews.length;

  return (
    <ScrollReveal>
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy">
              Happy Families, Happy Kids
            </h2>
            <p className="text-navy/60 mt-3 text-lg">
              See what parents are saying about MysteryBoxKids
            </p>
          </div>

          <div className="relative">
            {canScrollLeft && (
              <button
                onClick={() => setScrollIndex(Math.max(0, scrollIndex - 1))}
                className="absolute -left-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary/5 transition-colors"
                aria-label="Previous reviews"
              >
                <ChevronLeft className="w-5 h-5 text-navy" />
              </button>
            )}
            {canScrollRight && (
              <button
                onClick={() => setScrollIndex(scrollIndex + 1)}
                className="absolute -right-4 top-1/2 -translate-y-1/2 z-10 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary/5 transition-colors"
                aria-label="Next reviews"
              >
                <ChevronRight className="w-5 h-5 text-navy" />
              </button>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {visibleReviews.map((review, i) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white p-6 rounded-2xl shadow-sm border border-secondary/10"
                >
                  <div className="flex gap-0.5 mb-3">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        className={`w-4 h-4 ${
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
                  <div className="mt-4 flex items-center justify-between">
                    <span className="font-semibold text-navy text-sm">
                      {review.name}
                    </span>
                    <span className="text-xs text-navy/40">
                      Child age: {review.childAge}
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

/* ── CTA Banner ───────────────────────────────── */
function CtaBanner() {
  return (
    <ScrollReveal>
      <section className="py-16 md:py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-r from-primary to-primary-light rounded-3xl p-10 md:p-14 text-center relative overflow-hidden">
            <div className="absolute top-4 left-8 animate-float text-secondary/30">
              <Star className="w-8 h-8 fill-current" />
            </div>
            <div className="absolute bottom-6 right-10 animate-float-delayed text-secondary/20">
              <Sparkles className="w-10 h-10" />
            </div>

            <h2 className="font-display text-3xl md:text-4xl font-bold text-white relative z-10">
              Ready to make their day?
            </h2>
            <p className="text-white/70 mt-3 text-lg relative z-10">
              Choose an adventure, add their name, and create a memory
              they&apos;ll never forget.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-8 bg-accent hover:bg-accent-dark text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors bounce-click shadow-lg shadow-black/20 relative z-10"
            >
              Shop All Boxes
            </Link>
          </div>
        </div>
      </section>
    </ScrollReveal>
  );
}

"use client";

import Link from "next/link";
import { Compass, Pencil, Package, Sparkles, Star } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { ScrollReveal } from "@/components/ScrollReveal";
import { useState } from "react";

export default function HowItWorksPage() {
  const [demoName, setDemoName] = useState("");

  const steps = [
    {
      number: "01",
      icon: <Compass className="w-10 h-10" />,
      title: "Pick Your Adventure",
      description:
        "Browse our collection of themed mystery boxes. From pirate adventures to space missions, each box offers a unique world of imagination. Choose the perfect adventure for your child's interests and age.",
    },
    {
      number: "02",
      icon: <Pencil className="w-10 h-10" />,
      title: "Tell Us Their Name",
      description:
        "Enter your child's first name and watch the magic happen. Their name is woven throughout the story, printed on certificates, and stamped on badges. Adding siblings? Each child gets their own personalized story insert.",
    },
    {
      number: "03",
      icon: <Package className="w-10 h-10" />,
      title: "We Craft Their Box",
      description:
        "Our team carefully assembles each box by hand, ensuring every personalized element is perfect. We print the custom storybook, prepare the props, and pack everything with care. Most orders ship within 48 hours.",
    },
    {
      number: "04",
      icon: <Sparkles className="w-10 h-10" />,
      title: "Watch the Magic",
      description:
        "When the box arrives, your child discovers they're the hero of their own adventure. Watch their face light up as they see their name on the cover of their very own storybook, printed on their explorer badge, and throughout their adventure.",
    },
  ];

  return (
    <div className="treasure-bg min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 text-center">
        <h1 className="font-display text-4xl md:text-5xl font-bold text-navy">
          How It Works
        </h1>
        <p className="text-navy/60 mt-4 text-lg max-w-xl mx-auto">
          Four simple steps to create a personalized adventure your child will never forget
        </p>
      </section>

      {/* Steps */}
      {steps.map((step, i) => (
        <ScrollReveal key={i}>
          <section
            className={`py-16 md:py-20 px-4 ${i % 2 === 0 ? "" : "bg-primary/5"}`}
          >
            <div className="max-w-5xl mx-auto">
              <div
                className={`flex flex-col md:flex-row items-center gap-10 ${
                  i % 2 !== 0 ? "md:flex-row-reverse" : ""
                }`}
              >
                {/* Visual */}
                <div className="flex-1 flex justify-center">
                  <div className="w-48 h-48 md:w-64 md:h-64 rounded-3xl bg-white shadow-lg flex flex-col items-center justify-center relative">
                    <span className="absolute -top-4 -left-4 w-10 h-10 bg-accent text-white font-display font-bold rounded-xl flex items-center justify-center text-sm">
                      {step.number}
                    </span>
                    <div className="text-secondary mb-2">{step.icon}</div>
                    <span className="font-display text-navy font-bold text-center px-4">
                      {step.title}
                    </span>
                  </div>
                </div>

                {/* Text */}
                <div className="flex-1">
                  <h2 className="font-display text-2xl md:text-3xl font-bold text-navy">
                    {step.title}
                  </h2>
                  <p className="text-navy/60 mt-4 text-lg leading-relaxed">
                    {step.description}
                  </p>

                  {/* Interactive demo for step 2 */}
                  {i === 1 && (
                    <div className="mt-6 bg-white rounded-2xl p-6 border border-secondary/20">
                      <label className="block text-sm font-semibold text-navy/70 mb-2">
                        Try it! Enter a name:
                      </label>
                      <input
                        type="text"
                        value={demoName}
                        onChange={(e) => {
                          const val = e.target.value.replace(/[^a-zA-Z\s'-]/g, "");
                          if (val.length <= 20) setDemoName(val);
                        }}
                        placeholder="e.g. Emma"
                        className="w-full max-w-xs px-4 py-3 rounded-xl border-2 border-secondary/30 bg-cream text-navy font-display text-lg focus:outline-none focus:border-secondary focus:ring-2 focus:ring-secondary/20"
                      />
                      {demoName && (
                        <div className="mt-4 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-xl p-4 text-center">
                          <p className="font-display text-xl text-navy font-bold">
                            Captain{" "}
                            <span className="text-accent">{demoName}</span>
                            &apos;s Pirate Adventure
                          </p>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </section>
        </ScrollReveal>
      ))}

      {/* Browse Boxes */}
      <ScrollReveal>
        <section className="py-16 md:py-20 px-4">
          <div className="max-w-7xl mx-auto text-center">
            <h2 className="font-display text-3xl md:text-4xl font-bold text-navy mb-4">
              Choose Your Adventure
            </h2>
            <p className="text-navy/60 text-lg mb-10">
              Pick the perfect theme for your child
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.slice(0, 3).map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            <Link
              href="/shop"
              className="inline-block mt-10 bg-accent hover:bg-accent-dark text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-accent/20"
            >
              View All Mystery Boxes
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}

"use client";

import Link from "next/link";
import { Heart, BookOpen, Users, Sparkles, Star } from "lucide-react";
import { ScrollReveal } from "@/components/ScrollReveal";

export default function AboutPage() {
  return (
    <div className="treasure-bg min-h-screen">
      {/* Hero */}
      <section className="py-16 md:py-24 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-navy">
            About MysteryBoxKids
          </h1>
          <p className="text-navy/60 mt-4 text-lg leading-relaxed">
            We believe every child deserves to be the hero of their own story. That&apos;s
            why we create personalized mystery boxes that spark imagination, inspire
            adventure, and bring families together.
          </p>
        </div>
      </section>

      {/* Mission */}
      <ScrollReveal>
        <section className="py-16 px-4 bg-primary/5">
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-3xl font-bold text-navy">
                Our Mission
              </h2>
              <p className="text-navy/60 mt-4 text-lg leading-relaxed">
                In a world of screens, we&apos;re bringing back the magic of hands-on play
                and storytelling. Every MysteryBoxKids box is designed to pull children away
                from devices and into their own imagination.
              </p>
              <p className="text-navy/60 mt-4 text-lg leading-relaxed">
                When a child sees their name in a storybook, something magical happens.
                They&apos;re no longer a passive reader — they become the hero. That sense of
                wonder and personal connection is what drives everything we do.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: <Heart className="w-6 h-6" />, label: "Made with Love", value: "Every box, every time" },
                { icon: <BookOpen className="w-6 h-6" />, label: "Stories Written", value: "10,000+" },
                { icon: <Users className="w-6 h-6" />, label: "Happy Families", value: "2,000+" },
                { icon: <Sparkles className="w-6 h-6" />, label: "Smiles Created", value: "Countless" },
              ].map((stat, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-5 text-center shadow-sm"
                >
                  <div className="w-12 h-12 bg-secondary/10 rounded-xl flex items-center justify-center mx-auto mb-3 text-secondary">
                    {stat.icon}
                  </div>
                  <p className="font-display font-bold text-navy">
                    {stat.value}
                  </p>
                  <p className="text-navy/40 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* Values */}
      <ScrollReveal>
        <section className="py-16 md:py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="font-display text-3xl font-bold text-navy text-center mb-10">
              What We Stand For
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "Screen-Free Play",
                  desc: "Every box encourages imagination, creativity, and hands-on activities. No batteries required.",
                },
                {
                  title: "Quality & Safety",
                  desc: "All materials are child-safe, non-toxic, and built to last through countless adventures.",
                },
                {
                  title: "Personalization Matters",
                  desc: "A child's name isn't just printed — it's woven into a story that makes them feel truly special.",
                },
              ].map((value, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl p-6 shadow-sm border border-secondary/10 text-center"
                >
                  <div className="w-10 h-10 bg-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <Star className="w-5 h-5 text-accent" />
                  </div>
                  <h3 className="font-display font-bold text-navy text-lg">
                    {value.title}
                  </h3>
                  <p className="text-navy/50 text-sm mt-2 leading-relaxed">
                    {value.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </ScrollReveal>

      {/* CTA */}
      <ScrollReveal>
        <section className="py-16 px-4">
          <div className="max-w-3xl mx-auto text-center bg-gradient-to-r from-primary to-primary-light rounded-3xl p-10 md:p-14">
            <h2 className="font-display text-3xl font-bold text-white">
              Ready to create a memory?
            </h2>
            <p className="text-white/70 mt-3 text-lg">
              Give your child an adventure they&apos;ll never forget.
            </p>
            <Link
              href="/shop"
              className="inline-block mt-6 bg-accent hover:bg-accent-dark text-white font-bold px-10 py-4 rounded-xl text-lg transition-colors shadow-lg shadow-black/20"
            >
              Shop Mystery Boxes
            </Link>
          </div>
        </section>
      </ScrollReveal>
    </div>
  );
}

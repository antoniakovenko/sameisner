"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { ScrollReveal } from "@/components/ScrollReveal";

const faqs = [
  {
    category: "Orders & Shipping",
    questions: [
      {
        q: "How long does shipping take?",
        a: "Most orders ship within 48 hours of being placed. Standard shipping takes 3-5 business days. We also offer expedited shipping options at checkout.",
      },
      {
        q: "Do you offer free shipping?",
        a: "Yes! We offer free standard shipping on all orders over $75. For orders under $75, shipping is a flat rate of $5.99.",
      },
      {
        q: "Can I track my order?",
        a: "You'll receive a tracking number via email as soon as your order ships. You can use this number to track your package.",
      },
    ],
  },
  {
    category: "Personalization",
    questions: [
      {
        q: "How does the name personalization work?",
        a: "When you order a mystery box, you enter your child's first name. We weave their name throughout the storybook, print it on certificates and badges, and include it on any personalized items in the box.",
      },
      {
        q: "Can I order for multiple children?",
        a: "Each additional child's name is $9.99 and they receive their own personalized story insert in the same box. Simply click 'Add Another Child' on the product page.",
      },
      {
        q: "What if I spell the name wrong?",
        a: "Please double-check the spelling at checkout! Since each box is custom-made, we cannot make changes after the order is placed. Contact us within 1 hour of ordering and we'll do our best to help.",
      },
      {
        q: "Are there any character limits for names?",
        a: "Names can be up to 20 characters long and should contain only letters, spaces, hyphens, and apostrophes.",
      },
    ],
  },
  {
    category: "Products",
    questions: [
      {
        q: "What age range are the boxes for?",
        a: "We have boxes suitable for children ages 3-11. Each product page shows the recommended age range. The content is age-appropriate and designed to be engaging for that specific range.",
      },
      {
        q: "Are the materials safe for children?",
        a: "All our materials are child-safe, non-toxic, and comply with CPSIA safety standards. We carefully select every item in our boxes with your child's safety in mind.",
      },
      {
        q: "What's inside a mystery box?",
        a: "Each box contains a personalized storybook (24-28 pages), themed props and accessories, activity materials, and surprise elements. The exact contents vary by theme — check each product page for the full list!",
      },
    ],
  },
  {
    category: "Returns & Refunds",
    questions: [
      {
        q: "What is your return policy?",
        a: "Because each box is personalized, we cannot accept returns. However, if your box arrives damaged or if there's an error in personalization, please contact us within 7 days and we'll make it right.",
      },
      {
        q: "What if my box arrives damaged?",
        a: "We're sorry to hear that! Please email us with photos of the damage within 7 days of delivery. We'll send a replacement box at no cost.",
      },
    ],
  },
];

function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="border-b border-navy/5 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-4 text-left"
      >
        <span className="font-semibold text-navy pr-4">{question}</span>
        {open ? (
          <ChevronUp className="w-5 h-5 text-navy/40 shrink-0" />
        ) : (
          <ChevronDown className="w-5 h-5 text-navy/40 shrink-0" />
        )}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="text-navy/60 text-sm leading-relaxed pb-4">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="treasure-bg min-h-screen">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 md:py-16">
        <div className="text-center mb-12">
          <h1 className="font-display text-4xl font-bold text-navy">
            Frequently Asked Questions
          </h1>
          <p className="text-navy/60 mt-3 text-lg">
            Everything you need to know about MysteryBoxKids
          </p>
        </div>

        <div className="space-y-8">
          {faqs.map((section, i) => (
            <ScrollReveal key={i} delay={i * 0.1}>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-secondary/10">
                <h2 className="font-display text-lg font-bold text-primary mb-4">
                  {section.category}
                </h2>
                {section.questions.map((faq, j) => (
                  <FAQItem key={j} question={faq.q} answer={faq.a} />
                ))}
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal>
          <div className="mt-12 text-center bg-primary/5 rounded-2xl p-8">
            <h3 className="font-display text-xl font-bold text-navy">
              Still have questions?
            </h3>
            <p className="text-navy/50 mt-2">
              We&apos;re here to help! Reach out to our friendly support team.
            </p>
            <Link
              href="/contact"
              className="inline-block mt-4 bg-accent hover:bg-accent-dark text-white font-bold px-8 py-3 rounded-xl transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

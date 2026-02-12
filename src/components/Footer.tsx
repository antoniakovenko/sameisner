"use client";

import Link from "next/link";
import { Package, Mail } from "lucide-react";
import { useState } from "react";

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
    }
  };

  return (
    <footer className="bg-primary text-white">
      {/* Newsletter */}
      <div className="bg-secondary/10 border-t border-secondary/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-display text-xl text-secondary font-bold">
                Join the Adventure Club!
              </h3>
              <p className="text-white/80 mt-1">
                Get 10% off your first box + sneak peeks at new adventures.
              </p>
            </div>
            {subscribed ? (
              <p className="text-secondary font-semibold">
                You&apos;re in! Check your inbox for your discount code.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                className="flex gap-2 w-full md:w-auto"
              >
                <div className="relative flex-1 md:w-72">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-navy/40" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    className="w-full pl-10 pr-4 py-3 rounded-xl bg-white text-navy text-sm focus:outline-none focus:ring-2 focus:ring-secondary"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="bg-accent hover:bg-accent-dark text-white font-bold px-6 py-3 rounded-xl transition-colors bounce-click whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Shop */}
          <div>
            <h4 className="font-display text-secondary font-bold mb-4">
              Shop
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/shop"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  All Mystery Boxes
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?theme=Pirate"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Pirate Adventure
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?theme=Space"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Space Explorer
                </Link>
              </li>
              <li>
                <Link
                  href="/shop?theme=Dinosaur"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Dinosaur Discovery
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-display text-secondary font-bold mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/about"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/how-it-works"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  How It Works
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-display text-secondary font-bold mb-4">
              Support
            </h4>
            <ul className="space-y-2">
              <li>
                <Link
                  href="/faq"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Shipping Info
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Returns & Refunds
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="text-white/70 hover:text-secondary transition-colors text-sm"
                >
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-display text-secondary font-bold mb-4">
              Connect
            </h4>
            <ul className="space-y-2">
              <li>
                <span className="text-white/70 text-sm">Instagram</span>
              </li>
              <li>
                <span className="text-white/70 text-sm">Facebook</span>
              </li>
              <li>
                <span className="text-white/70 text-sm">TikTok</span>
              </li>
              <li>
                <span className="text-white/70 text-sm">Pinterest</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <Package className="w-5 h-5 text-secondary" />
              <span className="font-display text-sm text-white/80">
                MysteryBoxKids
              </span>
            </div>
            <p className="text-white/50 text-xs text-center">
              &copy; {new Date().getFullYear()} MysteryBoxKids. All rights
              reserved. Made with love for curious kids.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

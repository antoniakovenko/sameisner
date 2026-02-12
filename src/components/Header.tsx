"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ShoppingCart, Search, User, Menu, X, Package } from "lucide-react";
import { useCartStore } from "@/lib/store";
import { cn } from "@/lib/utils";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const itemCount = useCartStore((s) => s.itemCount());

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { href: "/shop", label: "Shop" },
    { href: "/how-it-works", label: "How It Works" },
    { href: "/about", label: "About" },
  ];

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-secondary text-navy text-center py-2 px-4 text-sm font-semibold">
        FREE SHIPPING on orders over $75! Gift-wrap available at checkout.
      </div>

      {/* Main Header */}
      <header
        className={cn(
          "sticky top-0 z-50 bg-cream/95 backdrop-blur-sm transition-all duration-300 border-b border-secondary/20",
          isScrolled && "shadow-md py-1"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={cn(
              "flex items-center justify-between transition-all duration-300",
              isScrolled ? "h-14" : "h-16"
            )}
          >
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
              <Package
                className="w-7 h-7 text-accent group-hover:rotate-12 transition-transform"
                strokeWidth={2.5}
              />
              <span className="font-display text-xl sm:text-2xl font-bold text-primary">
                Mystery<span className="text-accent">Box</span>Kids
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-display text-navy hover:text-accent transition-colors relative after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-accent after:transition-all hover:after:w-full"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Right Icons */}
            <div className="flex items-center gap-3">
              <button
                aria-label="Search"
                className="hidden sm:flex p-2 rounded-xl hover:bg-primary/5 transition-colors"
              >
                <Search className="w-5 h-5 text-navy" />
              </button>
              <Link
                href="/cart"
                className="relative p-2 rounded-xl hover:bg-primary/5 transition-colors"
                aria-label={`Cart with ${itemCount} items`}
              >
                <ShoppingCart className="w-5 h-5 text-navy" />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 bg-accent text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center animate-bounce">
                    {itemCount}
                  </span>
                )}
              </Link>
              <button
                aria-label="Account"
                className="hidden sm:flex p-2 rounded-xl hover:bg-primary/5 transition-colors"
              >
                <User className="w-5 h-5 text-navy" />
              </button>

              {/* Mobile Menu Toggle */}
              <button
                className="md:hidden p-2 rounded-xl hover:bg-primary/5 transition-colors"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label="Toggle menu"
              >
                {mobileMenuOpen ? (
                  <X className="w-5 h-5 text-navy" />
                ) : (
                  <Menu className="w-5 h-5 text-navy" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Wavy Divider */}
        <div className="wavy-divider" />

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-cream border-t border-secondary/20 shadow-lg">
            <nav className="flex flex-col px-6 py-4 gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="font-display text-lg text-navy hover:text-accent transition-colors py-2"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}

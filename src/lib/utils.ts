import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return `$${price.toFixed(2)}`;
}

export function calculateItemTotal(
  basePrice: number,
  personalizationCount: number,
  quantity: number
): number {
  const additionalChildrenCost = Math.max(0, personalizationCount - 1) * 9.99;
  return (basePrice + additionalChildrenCost) * quantity;
}

export function validateChildName(name: string): {
  valid: boolean;
  error?: string;
} {
  if (!name.trim()) {
    return { valid: false, error: "Name is required" };
  }
  if (!/^[a-zA-Z\s'-]+$/.test(name)) {
    return { valid: false, error: "Letters, spaces, hyphens and apostrophes only" };
  }
  if (name.length > 20) {
    return { valid: false, error: "Maximum 20 characters" };
  }
  return { valid: true };
}

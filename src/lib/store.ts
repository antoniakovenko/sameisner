import { create } from "zustand";
import { CartItem, PersonalizationData, Product } from "./types";

interface CartStore {
  items: CartItem[];
  isCartOpen: boolean;
  addItem: (product: Product, personalization: PersonalizationData[]) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updatePersonalization: (productId: string, personalization: PersonalizationData[]) => void;
  clearCart: () => void;
  toggleCart: () => void;
  setCartOpen: (open: boolean) => void;
  itemCount: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartStore>((set, get) => ({
  items: [],
  isCartOpen: false,

  addItem: (product, personalization) => {
    set((state) => {
      const existingIndex = state.items.findIndex(
        (item) => item.product.id === product.id
      );
      if (existingIndex >= 0) {
        const newItems = [...state.items];
        newItems[existingIndex] = {
          ...newItems[existingIndex],
          quantity: newItems[existingIndex].quantity + 1,
          personalization,
        };
        return { items: newItems };
      }
      return {
        items: [...state.items, { product, quantity: 1, personalization }],
      };
    });
  },

  removeItem: (productId) => {
    set((state) => ({
      items: state.items.filter((item) => item.product.id !== productId),
    }));
  },

  updateQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      get().removeItem(productId);
      return;
    }
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      ),
    }));
  },

  updatePersonalization: (productId, personalization) => {
    set((state) => ({
      items: state.items.map((item) =>
        item.product.id === productId ? { ...item, personalization } : item
      ),
    }));
  },

  clearCart: () => set({ items: [] }),
  toggleCart: () => set((state) => ({ isCartOpen: !state.isCartOpen })),
  setCartOpen: (open) => set({ isCartOpen: open }),

  itemCount: () => {
    return get().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  subtotal: () => {
    return get().items.reduce((sum, item) => {
      const additionalChildren = Math.max(0, item.personalization.length - 1);
      const itemPrice = item.product.price + additionalChildren * 9.99;
      return sum + itemPrice * item.quantity;
    }, 0);
  },
}));

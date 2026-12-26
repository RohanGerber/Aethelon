import { useSyncExternalStore } from 'react';
import { Product, CartItem } from '../types';

const CART_STORAGE_KEY = 'rg-cart';

function readCartFromStorage(): CartItem[] {
  try {
    const saved = localStorage.getItem(CART_STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        Boolean(item) &&
        typeof item.id === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        Number.isFinite(item.price) &&
        typeof item.quantity === 'number' &&
        Number.isInteger(item.quantity) &&
        item.quantity > 0 &&
        Array.isArray(item.images)
    );
  } catch {
    return [];
  }
}

let cartSnapshot: CartItem[] = readCartFromStorage();
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function updateCartSnapshot(updater: (prev: CartItem[]) => CartItem[]) {
  cartSnapshot = updater(cartSnapshot);
  try {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartSnapshot));
  } catch {
    // Ignore storage write errors
  }
  notifyListeners();
}

function subscribe(listener: () => void) {
  listeners.add(listener);

  const handleStorage = (event: StorageEvent) => {
    if (event.key === CART_STORAGE_KEY) {
      cartSnapshot = readCartFromStorage();
      notifyListeners();
    }
  };

  if (typeof window !== 'undefined') {
    window.addEventListener('storage', handleStorage);
  }

  return () => {
    listeners.delete(listener);
    if (typeof window !== 'undefined') {
      window.removeEventListener('storage', handleStorage);
    }
  };
}

function getSnapshot() {
  return cartSnapshot;
}

export function useCart() {
  const cart = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);

  const addToCart = (product: Product) => {
    updateCartSnapshot((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    updateCartSnapshot((prev) => prev.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (!Number.isFinite(quantity)) return;
    const normalizedQuantity = Math.floor(quantity);
    if (normalizedQuantity <= 0) {
      removeFromCart(productId);
      return;
    }
    updateCartSnapshot((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, quantity: normalizedQuantity } : item
      )
    );
  };

  const clearCart = () => {
    updateCartSnapshot(() => []);
  };

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  const totalPrice = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return {
    cart,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    totalItems,
    totalPrice,
  };
}

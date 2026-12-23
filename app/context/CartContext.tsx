"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { FaCheckCircle } from "react-icons/fa";
import type { Product } from "../data/products";

export interface CartItem {
  product: Product;
  quantity: number;
  selectedColor?: string;
}

interface CartContextValue {
  items: CartItem[];
  wishlistIds: number[];
  totalItems: number;
  subtotal: number;
  addToCart: (product: Product, quantity?: number, selectedColor?: string) => void;
  removeFromCart: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (product: Product) => void;
  isInWishlist: (productId: number) => boolean;
  isHydrated: boolean;
}

const CART_STORAGE_KEY = "tech-store-cart-v1";
const WISHLIST_STORAGE_KEY = "tech-store-wishlist-v1";

interface StoreSnapshot {
  items: CartItem[];
  wishlistIds: number[];
}

const EMPTY_SNAPSHOT: StoreSnapshot = { items: [], wishlistIds: [] };
let cachedRawCart: string | null = null;
let cachedRawWishlist: string | null = null;
let cachedSnapshot: StoreSnapshot = EMPTY_SNAPSHOT;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === CART_STORAGE_KEY || e.key === WISHLIST_STORAGE_KEY) {
      listener();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", handleStorage);
  }
  return () => {
    listeners.delete(listener);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", handleStorage);
    }
  };
}

function getSnapshot(): StoreSnapshot {
  if (typeof window === "undefined") return EMPTY_SNAPSHOT;
  try {
    const rawCart = window.localStorage.getItem(CART_STORAGE_KEY);
    const rawWishlist = window.localStorage.getItem(WISHLIST_STORAGE_KEY);
    if (rawCart === cachedRawCart && rawWishlist === cachedRawWishlist) {
      return cachedSnapshot;
    }
    cachedRawCart = rawCart;
    cachedRawWishlist = rawWishlist;

    const parsedCart = rawCart ? (JSON.parse(rawCart) as CartItem[]) : [];
    const parsedWishlist = rawWishlist ? (JSON.parse(rawWishlist) as number[]) : [];

    cachedSnapshot = {
      items: Array.isArray(parsedCart) ? parsedCart : [],
      wishlistIds: Array.isArray(parsedWishlist) ? parsedWishlist : [],
    };
    return cachedSnapshot;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

function getServerSnapshot(): StoreSnapshot {
  return EMPTY_SNAPSHOT;
}

function writeCart(nextItems: CartItem[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(nextItems);
    window.localStorage.setItem(CART_STORAGE_KEY, serialized);
    cachedRawCart = serialized;
    cachedSnapshot = { ...cachedSnapshot, items: nextItems };
  } catch {
    cachedSnapshot = { ...cachedSnapshot, items: nextItems };
  }
  emitChange();
}

function writeWishlist(nextIds: number[]) {
  if (typeof window === "undefined") return;
  try {
    const serialized = JSON.stringify(nextIds);
    window.localStorage.setItem(WISHLIST_STORAGE_KEY, serialized);
    cachedRawWishlist = serialized;
    cachedSnapshot = { ...cachedSnapshot, wishlistIds: nextIds };
  } catch {
    cachedSnapshot = { ...cachedSnapshot, wishlistIds: nextIds };
  }
  emitChange();
}

const subscribeHydration = () => () => {};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const snapshot = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const isHydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false
  );
  const [toast, setToast] = useState<string | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  const addToCart = useCallback(
    (product: Product, quantity = 1, selectedColor?: string) => {
      const current = getSnapshot().items;
      const existingIndex = current.findIndex((item) => item.product.id === product.id);
      let next: CartItem[];
      if (existingIndex >= 0) {
        next = [...current];
        next[existingIndex] = {
          ...next[existingIndex],
          quantity: next[existingIndex].quantity + quantity,
          selectedColor: selectedColor ?? next[existingIndex].selectedColor,
        };
      } else {
        next = [
          ...current,
          {
            product,
            quantity,
            selectedColor: selectedColor ?? product.colorOptions?.[0]?.name,
          },
        ];
      }
      writeCart(next);
      showToast(
        `Added "${product.name.slice(0, 38)}${product.name.length > 38 ? "…" : ""}" to cart`
      );
    },
    [showToast]
  );

  const removeFromCart = useCallback(
    (productId: number) => {
      const next = getSnapshot().items.filter((item) => item.product.id !== productId);
      writeCart(next);
      showToast("Item removed from cart");
    },
    [showToast]
  );

  const updateQuantity = useCallback((productId: number, quantity: number) => {
    const current = getSnapshot().items;
    const next =
      quantity <= 0
        ? current.filter((item) => item.product.id !== productId)
        : current.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          );
    writeCart(next);
  }, []);

  const clearCart = useCallback(() => {
    writeCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      const current = getSnapshot().wishlistIds;
      const exists = current.includes(product.id);
      const next = exists
        ? current.filter((id) => id !== product.id)
        : [...current, product.id];
      writeWishlist(next);
      showToast(exists ? "Removed from wishlist" : "Saved to wishlist");
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (productId: number) => snapshot.wishlistIds.includes(productId),
    [snapshot.wishlistIds]
  );

  const totalItems = useMemo(
    () => snapshot.items.reduce((sum, item) => sum + item.quantity, 0),
    [snapshot.items]
  );

  const subtotal = useMemo(
    () =>
      snapshot.items.reduce(
        (sum, item) => sum + item.product.price * item.quantity,
        0
      ),
    [snapshot.items]
  );

  const value = useMemo(
    () => ({
      items: snapshot.items,
      wishlistIds: snapshot.wishlistIds,
      totalItems,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      isHydrated,
    }),
    [
      snapshot.items,
      snapshot.wishlistIds,
      totalItems,
      subtotal,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      toggleWishlist,
      isInWishlist,
      isHydrated,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="animate-slide-up fixed bottom-5 right-5 z-50 flex max-w-sm items-center gap-2.5 rounded-lg bg-[#020203] px-4 py-3 text-[13px] font-medium text-white shadow-xl"
        >
          <FaCheckCircle className="h-4 w-4 shrink-0 text-[#78A962]" />
          <span>{toast}</span>
        </div>
      )}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { RouteId, RouteState } from '../data/brand';
import { PRODUCTS, ProductItem } from '../data/catalog';

export interface CartItem {
  productId: string;
  variant: string;
  quantity: number;
}

interface ToastState {
  message: string;
  id: number;
}

interface StoreContextValue {
  routeState: RouteState;
  navigate: (next: RouteState | RouteId, scrollToTop?: boolean) => void;
  cart: CartItem[];
  cartCount: number;
  addToCart: (product: ProductItem, variant?: string, quantity?: number, openDrawer?: boolean) => void;
  updateCartQty: (productId: string, variant: string, quantity: number) => void;
  removeFromCart: (productId: string, variant: string) => void;
  clearCart: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  recentlyViewed: string[];
  recordView: (productId: string) => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  toast: ToastState | null;
  dismissToast: () => void;
  showToast: (message: string) => void;
  getProductById: (id: string) => ProductItem | undefined;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_KEY = 'sth_cart_v1';
const WISHLIST_KEY = 'sth_wishlist_v1';
const RECENT_KEY = 'sth_recent_v1';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [routeState, setRouteState] = useState<RouteState>({ route: 'home' });
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() => readStorage<string[]>(WISHLIST_KEY, []));
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage<string[]>(RECENT_KEY, ['prod-airsense-11', 'prod-inogen-g5'])
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage errors in private browsing
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(RECENT_KEY, JSON.stringify(recentlyViewed));
    } catch {
      // Ignore storage errors
    }
  }, [recentlyViewed]);

  const showToast = useCallback((message: string) => {
    setToast({ message, id: Date.now() });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const navigate = useCallback((next: RouteState | RouteId, scrollToTop = true) => {
    const resolved: RouteState = typeof next === 'string' ? { route: next } : next;
    setRouteState(resolved);
    setIsSearchOpen(false);
    if (scrollToTop) {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, []);

  const recordView = useCallback((productId: string) => {
    setRecentlyViewed((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 6));
  }, []);

  const addToCart = useCallback(
    (product: ProductItem, variant?: string, quantity = 1, openDrawer = true) => {
      if (product.cardState === 'out-of-stock') {
        showToast('This item is currently unavailable in the preview.');
        return;
      }
      const chosenVariant = variant || product.variants[0] || 'Standard';
      setCart((prev) => {
        const idx = prev.findIndex((i) => i.productId === product.id && i.variant === chosenVariant);
        if (idx >= 0) {
          const copy = [...prev];
          copy[idx] = { ...copy[idx], quantity: Math.min(20, copy[idx].quantity + quantity) };
          return copy;
        }
        return [...prev, { productId: product.id, variant: chosenVariant, quantity }];
      });
      showToast(`Added ${product.name} to cart.`);
      if (openDrawer) setIsCartOpen(true);
    },
    [showToast]
  );

  const updateCartQty = useCallback((productId: string, variant: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((i) => !(i.productId === productId && i.variant === variant)));
      return;
    }
    setCart((prev) =>
      prev.map((i) =>
        i.productId === productId && i.variant === variant ? { ...i, quantity: Math.min(20, quantity) } : i
      )
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string, variant: string) => {
      setCart((prev) => prev.filter((i) => !(i.productId === productId && i.variant === variant)));
      showToast('Item removed from cart.');
    },
    [showToast]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        showToast(exists ? 'Removed from saved items.' : 'Saved to wishlist.');
        return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      });
    },
    [showToast]
  );

  const getProductById = useCallback((id: string) => PRODUCTS.find((p) => p.id === id), []);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        routeState,
        navigate,
        cart,
        cartCount,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlist,
        toggleWishlist,
        recentlyViewed,
        recordView,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        toast,
        dismissToast,
        showToast,
        getProductById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}

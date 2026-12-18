"use client";

import { MotionConfig } from "motion/react";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getFinish, getProduct, type ProductId } from "@/lib/catalog";
import {
  buildLines,
  computeTotals,
  couponStatus,
  sanitizeItems,
  type CartItem,
  type CartLine,
  type Totals,
} from "@/lib/commerce";
import { CartDrawer } from "./cart-drawer";

const STORAGE_KEY = "casadarte:cart:v1";

interface CartContextValue {
  items: CartItem[];
  lines: CartLine[];
  count: number;
  totals: Totals;
  coupon: string | null;
  couponValid: boolean;
  hydrated: boolean;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
  addItem: (productId: ProductId, finishId: string, qty?: number, options?: { open?: boolean }) => void;
  setQty: (productId: ProductId, finishId: string, qty: number) => void;
  removeItem: (productId: ProductId, finishId: string) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [coupon, setCoupon] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const lastFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as { items?: unknown; coupon?: unknown };
        const valid = sanitizeItems(parsed.items);
        if (valid) setItems(valid);
        if (typeof parsed.coupon === "string" && couponStatus(parsed.coupon, 0).normalized) {
          setCoupon(parsed.coupon.trim().toUpperCase());
        }
      }
    } catch {
      // ignora dados corrompidos
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ items, coupon }));
    } catch {
      // armazenamento indisponível
    }
  }, [items, coupon, hydrated]);

  const lines = useMemo(() => buildLines(items), [items]);
  const totals = useMemo(
    () => computeTotals(lines, { couponCode: coupon, country: "PT", method: "standard" }),
    [lines, coupon],
  );

  const openCart = useCallback(() => {
    lastFocus.current = document.activeElement as HTMLElement | null;
    setIsOpen(true);
  }, []);
  const closeCart = useCallback(() => {
    setIsOpen(false);
    lastFocus.current?.focus?.();
  }, []);

  const addItem = useCallback<CartContextValue["addItem"]>((productId, finishId, qty = 1, options) => {
    const product = getProduct(productId);
    const finish = getFinish(finishId);
    if (!product || !finish || product.finishCollection !== finish.collection) return;
    const amount = Math.max(1, Math.min(200, Math.floor(qty)));
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.productId === productId && i.finishId === finishId);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], qty: Math.min(200, next[idx].qty + amount) };
        return next;
      }
      return [...prev, { productId, finishId, qty: amount }];
    });
    if (options?.open !== false) openCart();
  }, [openCart]);

  const setQty = useCallback<CartContextValue["setQty"]>((productId, finishId, qty) => {
    setItems((prev) => {
      if (qty <= 0) return prev.filter((i) => !(i.productId === productId && i.finishId === finishId));
      return prev.map((i) =>
        i.productId === productId && i.finishId === finishId ? { ...i, qty: Math.min(200, Math.floor(qty)) } : i,
      );
    });
  }, []);

  const removeItem = useCallback<CartContextValue["removeItem"]>((productId, finishId) => {
    setItems((prev) => prev.filter((i) => !(i.productId === productId && i.finishId === finishId)));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCoupon(null);
  }, []);

  const applyCoupon = useCallback(
    (code: string) => {
      const subtotal = lines.reduce((sum, l) => sum + l.lineCents, 0);
      const status = couponStatus(code, subtotal);
      if (!status.valid) return false;
      setCoupon(status.normalized);
      return true;
    },
    [lines],
  );

  const removeCoupon = useCallback(() => setCoupon(null), []);

  const value: CartContextValue = {
    items,
    lines,
    count: items.reduce((sum, i) => sum + i.qty, 0),
    totals,
    coupon,
    couponValid: Boolean(coupon && totals.couponValid),
    hydrated,
    isOpen,
    openCart,
    closeCart,
    addItem,
    setQty,
    removeItem,
    clearCart,
    applyCoupon,
    removeCoupon,
  };

  return (
    <CartContext.Provider value={value}>
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <CartDrawer />
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart deve ser usado dentro de CartProvider");
  return ctx;
}

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { Product } from "../data/products";

export type CartItem = {
  product: Product;
  qty: number;
};

type CartCtx = {
  items: CartItem[];
  add: (p: Product, qty?: number) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  count: number;
  subtotal: number;
  // First-time user discount
  isFirstTimeUser: boolean;
  firstTimeDiscountPct: number; // e.g. 10 for 10%
  discountAmount: number;
  applyFirstTimeCode: () => void;
  firstTimeCodeApplied: boolean;
  markOrderPlaced: () => void; // called after successful checkout
};

const CartContext = createContext<CartCtx | null>(null);

const STORAGE_KEY = "fyf_cart_v1";
const ORDERS_KEY = "fyf_orders_placed";
const CODE_KEY = "fyf_first_code_applied";
const FIRST_TIME_DISCOUNT_PCT = 10;

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [ordersPlaced, setOrdersPlaced] = useState<number>(() => {
    const raw = localStorage.getItem(ORDERS_KEY);
    return raw ? Number(raw) || 0 : 0;
  });

  const [firstTimeCodeApplied, setFirstTimeCodeApplied] = useState<boolean>(() =>
    localStorage.getItem(CODE_KEY) === "1",
  );

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(ORDERS_KEY, String(ordersPlaced));
  }, [ordersPlaced]);

  useEffect(() => {
    localStorage.setItem(CODE_KEY, firstTimeCodeApplied ? "1" : "0");
  }, [firstTimeCodeApplied]);

  const add: CartCtx["add"] = (product, qty = 1) => {
    setItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id ? { ...i, qty: i.qty + qty } : i,
        );
      }
      return [...prev, { product, qty }];
    });
  };

  const remove: CartCtx["remove"] = (id) =>
    setItems((prev) => prev.filter((i) => i.product.id !== id));

  const setQty: CartCtx["setQty"] = (id, qty) => {
    if (qty <= 0) return remove(id);
    setItems((prev) =>
      prev.map((i) => (i.product.id === id ? { ...i, qty } : i)),
    );
  };

  const clear = () => setItems([]);

  const isFirstTimeUser = ordersPlaced === 0;
  const applyFirstTimeCode = () => setFirstTimeCodeApplied(true);
  const markOrderPlaced = () => setOrdersPlaced((n) => n + 1);

  const value = useMemo<CartCtx>(() => {
    const count = items.reduce((s, i) => s + i.qty, 0);
    const subtotal = items.reduce((s, i) => s + i.qty * i.product.price, 0);
    // Discount only applies to first-time users when the code has been applied
    const discountAmount = isFirstTimeUser && firstTimeCodeApplied
      ? +(subtotal * (FIRST_TIME_DISCOUNT_PCT / 100)).toFixed(2)
      : 0;

    return {
      items,
      add,
      remove,
      setQty,
      clear,
      count,
      subtotal,
      isFirstTimeUser,
      firstTimeDiscountPct: FIRST_TIME_DISCOUNT_PCT,
      discountAmount,
      applyFirstTimeCode,
      firstTimeCodeApplied,
      markOrderPlaced,
    };
  }, [items, ordersPlaced, firstTimeCodeApplied]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { getStore, type Product, type Store } from "./stores";
import type { Currency } from "./checkout";

export type CartItem = { key: string; productId: string; options: Record<string, string>; qty: number };

type ShopState = {
  store: Store;
  setStoreId: (id: string) => void;
  currency: Currency;
  setCurrency: (c: Currency) => void;
  items: (CartItem & { product: Product })[];
  count: number;
  subtotal: number;
  add: (product: Product, options: Record<string, string>, qty: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  cartOpen: boolean;
  setCartOpen: (o: boolean) => void;
  viewing: Product | null;
  setViewing: (p: Product | null) => void;
  search: string;
  setSearch: (s: string) => void;
  category: string;
  setCategory: (c: string) => void;
};

const Ctx = createContext<ShopState | null>(null);
const KEY = "shop-state-v1";

export function ShopProvider({ children }: { children: ReactNode }) {
  const [storeId, setStoreIdRaw] = useState("veloce");
  const [currency, setCurrency] = useState<Currency>("USD");
  const [carts, setCarts] = useState<Record<string, CartItem[]>>({});
  const [loaded, setLoaded] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [viewing, setViewing] = useState<Product | null>(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) {
        const s = JSON.parse(raw) as { storeId?: string; currency?: Currency; carts?: Record<string, CartItem[]> };
        if (s.storeId) setStoreIdRaw(s.storeId);
        if (s.currency) setCurrency(s.currency);
        if (s.carts) setCarts(s.carts);
      }
    } catch {
      /* ignore */
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (loaded) localStorage.setItem(KEY, JSON.stringify({ storeId, currency, carts }));
  }, [loaded, storeId, currency, carts]);

  const store = getStore(storeId);
  const cart = carts[store.id] ?? [];

  const updateCart = useCallback(
    (fn: (c: CartItem[]) => CartItem[]) => setCarts((all) => ({ ...all, [store.id]: fn(all[store.id] ?? []) })),
    [store.id],
  );

  const value = useMemo<ShopState>(() => {
    const items = cart
      .map((i) => ({ ...i, product: store.products.find((p) => p.id === i.productId) }))
      .filter((i): i is CartItem & { product: Product } => !!i.product);
    return {
      store,
      setStoreId: (id) => {
        setStoreIdRaw(id);
        setSearch("");
        setCategory("All");
        setViewing(null);
      },
      currency,
      setCurrency,
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.product.price, 0),
      add: (product, options, qty) => {
        const key = product.id + "|" + Object.values(options).join("|");
        updateCart((c) => {
          const ex = c.find((i) => i.key === key);
          if (ex) return c.map((i) => (i.key === key ? { ...i, qty: Math.min(i.qty + qty, product.stock) } : i));
          return [...c, { key, productId: product.id, options, qty }];
        });
      },
      setQty: (key, qty) => updateCart((c) => c.map((i) => (i.key === key ? { ...i, qty: Math.max(1, qty) } : i))),
      remove: (key) => updateCart((c) => c.filter((i) => i.key !== key)),
      clear: () => updateCart(() => []),
      cartOpen,
      setCartOpen,
      viewing,
      setViewing,
      search,
      setSearch,
      category,
      setCategory,
    };
  }, [store, cart, currency, cartOpen, viewing, search, category, updateCart]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useShop() {
  const v = useContext(Ctx);
  if (!v) throw new Error("useShop must be used within ShopProvider");
  return v;
}

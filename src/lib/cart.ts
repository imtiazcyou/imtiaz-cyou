import { useSyncExternalStore } from "react";

export type CartItem = {
  product_id: string;
  slug: string;
  title: string;
  price: number;
  image_url?: string;
  quantity: number;
};

const KEY = "imtiaz-cart-v1";
const listeners = new Set<() => void>();
let cache: CartItem[] | null = null;
const empty: CartItem[] = [];

function read(): CartItem[] {
  if (typeof window === "undefined") return empty;
  if (cache) return cache;
  try {
    const parsed = JSON.parse(localStorage.getItem(KEY) || "[]");
    cache = Array.isArray(parsed) ? parsed : [];
  } catch {
    cache = [];
  }
  return cache!;
}

function write(items: CartItem[]) {
  cache = items;
  localStorage.setItem(KEY, JSON.stringify(items));
  listeners.forEach((fn) => fn());
}

export const cart = {
  add(item: Omit<CartItem, "quantity">, qty = 1) {
    const items = [...read()];
    const i = items.findIndex((x) => x.product_id === item.product_id);
    if (i >= 0) items[i] = { ...items[i], quantity: Math.min(20, items[i].quantity + qty) };
    else items.push({ ...item, quantity: qty });
    write(items);
  },
  setQty(productId: string, qty: number) {
    write(read().map((x) => (x.product_id === productId ? { ...x, quantity: Math.max(1, Math.min(20, qty)) } : x)));
  },
  remove(productId: string) {
    write(read().filter((x) => x.product_id !== productId));
  },
  clear() {
    write([]);
  },
};

export function useCart() {
  return useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    read,
    () => empty,
  );
}

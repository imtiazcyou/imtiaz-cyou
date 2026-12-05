import { useSyncExternalStore } from "react";

export type User = { id: string; email: string };

const USER_KEY = "imtiaz-preview-user";
const USERS_KEY = "imtiaz-preview-users";
const ORDERS_KEY = "imtiaz-preview-orders";

const listeners = new Set<() => void>();
let cache: User | null | undefined;

function emit() {
  listeners.forEach((fn) => fn());
}

function readUser(): User | null {
  if (typeof window === "undefined") return null;
  if (cache !== undefined) return cache;
  try {
    cache = JSON.parse(localStorage.getItem(USER_KEY) || "null");
  } catch {
    cache = null;
  }
  return cache ?? null;
}

function writeUser(user: User | null) {
  cache = user;
  if (user) localStorage.setItem(USER_KEY, JSON.stringify(user));
  else localStorage.removeItem(USER_KEY);
  emit();
}

function getUsers(): { email: string; password: string; id: string }[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(USERS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const auth = {
  signIn(email: string, password: string) {
    const users = getUsers();
    const found = users.find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (!found) throw new Error("Invalid email or password");
    writeUser({ id: found.id, email: found.email });
  },
  signUp(email: string, password: string) {
    const users = getUsers();
    if (users.some((u) => u.email.toLowerCase() === email.toLowerCase())) {
      throw new Error("An account with this email already exists");
    }
    const user = { id: crypto.randomUUID(), email, password };
    localStorage.setItem(USERS_KEY, JSON.stringify([...users, user]));
    writeUser({ id: user.id, email: user.email });
  },
  signOut() {
    writeUser(null);
  },
  requestReset(_email: string) {
    // Preview-only: no email is sent because this recreation is not connected to the live backend.
  },
};

export function useUser() {
  const user = useSyncExternalStore(
    (fn) => {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    readUser,
    () => null,
  );
  return { user, isAdmin: false };
}

export type OrderStatus =
  | "pending_verification"
  | "approved"
  | "rejected"
  | "completed"
  | "cancelled";

export const orderStatusLabel: Record<OrderStatus, string> = {
  pending_verification: "Pending Payment Verification",
  approved: "Payment Approved",
  rejected: "Payment Rejected",
  completed: "Completed",
  cancelled: "Cancelled",
};

export type OrderItem = {
  product_id: string;
  title: string;
  price: number;
  quantity: number;
};

export type Order = {
  id: string;
  user_id: string;
  order_number: string;
  status: OrderStatus;
  total: number;
  name: string;
  email: string;
  phone: string;
  note: string;
  sender: string;
  trx: string;
  created_at: string;
  items: OrderItem[];
};

function readOrders(): Order[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(ORDERS_KEY) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function getOrdersForUser(userId: string) {
  return readOrders()
    .filter((o) => o.user_id === userId)
    .sort((a, b) => +new Date(b.created_at) - +new Date(a.created_at));
}

export function getOrder(id: string) {
  return readOrders().find((o) => o.id === id);
}

export function placeLocalOrder(input: Omit<Order, "id" | "order_number" | "status" | "created_at">) {
  const orders = readOrders();
  const n = String(orders.length + 1).padStart(4, "0");
  const order: Order = {
    ...input,
    id: crypto.randomUUID(),
    order_number: `IMT-${n}`,
    status: "pending_verification",
    created_at: new Date().toISOString(),
  };
  localStorage.setItem(ORDERS_KEY, JSON.stringify([order, ...orders]));
  return order;
}

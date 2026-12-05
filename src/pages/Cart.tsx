import { Link } from "react-router-dom";
import { Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ProductImage";
import { PageTitle } from "@/components/PageTitle";
import { cart, useCart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

export default function Cart() {
  const items = useCart();
  const total = items.reduce((n, i) => n + i.price * i.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <PageTitle title="Your cart — IMTIAZ" />
        <ShoppingBag className="mx-auto h-12 w-12 text-muted-foreground" />
        <h1 className="mt-4 text-2xl font-bold">Your cart is empty</h1>
        <Button asChild variant="hero" className="mt-6">
          <Link to="/shop">Browse products</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <PageTitle title="Your cart — IMTIAZ" />
      <h1 className="text-3xl font-bold">Your cart</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_320px]">
        <ul className="space-y-3">
          {items.map((item) => (
            <li key={item.product_id} className="glass flex items-center gap-4 rounded-2xl p-4">
              <div className="h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-secondary">
                <ProductImage src={item.image_url} slug={item.slug} alt={item.title} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0 flex-1">
                <Link to={`/product/${item.slug}`} className="line-clamp-1 font-semibold">
                  {item.title}
                </Link>
                <p className="text-sm text-muted-foreground">{formatPrice(item.price)}</p>
                <div className="mt-2 flex items-center gap-1">
                  <Button
                    size="icon"
                    variant="glass"
                    className="h-8 w-8"
                    aria-label="Decrease"
                    onClick={() => cart.setQty(item.product_id, item.quantity - 1)}
                  >
                    <Minus />
                  </Button>
                  <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                  <Button
                    size="icon"
                    variant="glass"
                    className="h-8 w-8"
                    aria-label="Increase"
                    onClick={() => cart.setQty(item.product_id, item.quantity + 1)}
                  >
                    <Plus />
                  </Button>
                </div>
              </div>
              <div className="text-right">
                <p className="font-display font-semibold">{formatPrice(item.price * item.quantity)}</p>
                <Button size="icon" variant="ghost" aria-label="Remove" onClick={() => cart.remove(item.product_id)}>
                  <Trash2 />
                </Button>
              </div>
            </li>
          ))}
        </ul>
        <aside className="glass h-fit rounded-2xl p-6">
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Items</span>
            <span>{items.length}</span>
          </div>
          <div className="mt-3 flex justify-between font-display text-xl font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <p className="mt-2 text-xs text-muted-foreground">Final price is confirmed at checkout.</p>
          <Button asChild variant="hero" size="lg" className="mt-6 w-full">
            <Link to="/checkout">Checkout with bKash</Link>
          </Button>
        </aside>
      </div>
    </div>
  );
}

import { Link } from "react-router-dom";
import { Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusBadge } from "@/components/StatusBadge";
import { PageTitle } from "@/components/PageTitle";
import { formatPrice } from "@/lib/utils";
import { getOrdersForUser, useUser } from "@/lib/auth";

export default function Account() {
  const { user } = useUser();
  const orders = user ? getOrdersForUser(user.id) : [];

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <PageTitle title="My account — IMTIAZ" />
      <h1 className="text-3xl font-bold">My orders</h1>
      <p className="mt-1 text-sm text-muted-foreground">Signed in as {user?.email}</p>
      <div className="mt-8 space-y-3">
        {orders.length === 0 && (
          <div className="glass rounded-2xl p-10 text-center">
            <Package className="mx-auto h-10 w-10 text-muted-foreground" />
            <p className="mt-3 text-muted-foreground">No orders yet.</p>
            <Button asChild variant="hero" className="mt-5">
              <Link to="/shop">Browse products</Link>
            </Button>
          </div>
        )}
        {orders.map((order) => (
          <Link
            key={order.id}
            to={`/orders/${order.id}`}
            className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl p-5 transition-colors hover:border-primary/40"
          >
            <div>
              <p className="font-display font-semibold">{order.order_number}</p>
              <p className="text-xs text-muted-foreground">{new Date(order.created_at).toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-4">
              <StatusBadge status={order.status} />
              <span className="font-display font-bold">{formatPrice(order.total)}</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

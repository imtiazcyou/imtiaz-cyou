import { Link, useParams } from "react-router-dom";
import { ArrowLeft, Check, Clock, ShieldCheck, X } from "lucide-react";
import { StatusBadge } from "@/components/StatusBadge";
import { PageTitle } from "@/components/PageTitle";
import { formatPrice } from "@/lib/utils";
import { settings } from "@/data/store";
import { getOrder } from "@/lib/auth";

export default function OrderDetail() {
  const { id } = useParams();
  const order = id ? getOrder(id) : undefined;

  if (!order) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <PageTitle title="Order details — IMTIAZ" />
        <h1 className="text-2xl font-bold">Order not found.</h1>
        <Link to="/account" className="mt-6 inline-flex items-center gap-1.5 text-sm text-primary">
          <ArrowLeft className="h-4 w-4" /> My orders
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <PageTitle title="Order details — IMTIAZ" />
      <Link to="/account" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> My orders
      </Link>
      <div className="mt-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold">{order.order_number}</h1>
          <p className="mt-1 text-sm text-muted-foreground">Placed {new Date(order.created_at).toLocaleString()}</p>
        </div>
        <StatusBadge status={order.status} />
      </div>
      <div className="glass mt-6 rounded-2xl p-6">
        {order.status === "pending_verification" && (
          <p className="flex items-start gap-2 text-sm text-muted-foreground">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-warning" />
            We received your Transaction ID and will verify your bKash payment manually. You'll see delivery details here once approved.
          </p>
        )}
        {order.status === "approved" && (
          <p className="flex items-start gap-2 text-sm">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> Payment verified
          </p>
        )}
        {(order.status === "approved" || order.status === "completed") && (
          <div className="mt-4">
            <h2 className="font-semibold">Delivery details</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              Delivery details will be sent to {order.email}
            </p>
          </div>
        )}
        {order.status === "rejected" && (
          <p className="flex items-start gap-2 text-sm text-destructive">
            <X className="mt-0.5 h-4 w-4 shrink-0" />
            We couldn't verify this payment. Please contact support with your order number.
          </p>
        )}
      </div>
      <div className="glass mt-6 rounded-2xl p-6">
        <h2 className="font-semibold">Items</h2>
        <ul className="mt-4 space-y-3 text-sm">
          {order.items.map((item) => (
            <li key={item.product_id} className="flex justify-between gap-3">
              <span className="text-muted-foreground">
                {item.title} × {item.quantity}
              </span>
              <span className="font-semibold">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>
        <div className="mt-4 flex justify-between border-t border-border pt-4 font-display text-lg font-bold">
          <span>Total</span>
          <span>{formatPrice(order.total)}</span>
        </div>
        <div className="mt-4 space-y-1 text-sm text-muted-foreground">
          <p>
            Paid from <span className="text-foreground">{order.sender}</span>
          </p>
          <p>
            Transaction ID <span className="text-foreground">{order.trx}</span>
          </p>
        </div>
      </div>
      <p className="mt-6 flex items-center gap-2 text-xs text-muted-foreground">
        <ShieldCheck className="h-4 w-4 text-accent" /> {settings.store_name}
      </p>
    </div>
  );
}

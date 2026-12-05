import { useState, type ChangeEvent, type ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Copy, ShieldCheck, TriangleAlert } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PageTitle } from "@/components/PageTitle";
import { settings, getProduct } from "@/data/store";
import { cart, useCart } from "@/lib/cart";
import { placeLocalOrder, useUser } from "@/lib/auth";
import { formatPrice } from "@/lib/utils";

type FormState = {
  name: string;
  email: string;
  phone: string;
  sender: string;
  trx: string;
  note: string;
};

function validate(form: FormState) {
  const name = form.name.trim();
  if (name.length < 2) return "Enter your full name";
  if (name.length > 100) return "Enter your full name";
  const email = form.email.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 255) return "Enter a valid email";
  const phone = form.phone.trim();
  if (phone.length < 6 || phone.length > 20) return "Enter a valid phone number";
  const sender = form.sender.trim().replace(/[^0-9+]/g, "");
  if (!/^(\+?88)?01[3-9]\d{8}$/.test(sender)) return "Enter the bKash number you paid from (01XXXXXXXXX)";
  const trx = form.trx.replace(/\s/g, "").toUpperCase();
  if (!/^[A-Z0-9]{8,12}$/.test(trx)) return "Transaction ID should be 8–12 letters or numbers";
  if (form.note.length > 1000) return "Note is too long";
  return { ...form, name, email, phone, sender, trx, note: form.note };
}

export default function Checkout() {
  const items = useCart();
  const { user } = useUser();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormState>({
    name: "",
    email: user?.email ?? "",
    phone: "",
    sender: "",
    trx: "",
    note: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const priced = items.map((item) => {
    const live = getProduct(item.slug);
    return { ...item, livePrice: live ? Number(live.price) : item.price, missing: !live };
  });
  const total = priced.reduce((n, i) => n + i.livePrice * i.quantity, 0);
  const missing = priced.filter((i) => i.missing);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-lg px-4 py-24 text-center">
        <PageTitle title="Checkout — IMTIAZ" />
        <h1 className="text-2xl font-bold">Your cart is empty</h1>
        <Button asChild variant="hero" className="mt-6">
          <Link to="/shop">Browse products</Link>
        </Button>
      </div>
    );
  }

  const onChange = (key: keyof FormState) => (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageTitle title="Checkout — IMTIAZ" />
      <h1 className="text-3xl font-bold">Checkout</h1>
      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_380px]">
        <form
          className="space-y-6"
          onSubmit={(e) => {
            e.preventDefault();
            const result = validate(form);
            if (typeof result === "string") {
              toast.error(result);
              return;
            }
            if (missing.length) {
              toast.error("Remove unavailable items from your cart first");
              return;
            }
            if (!user) return;
            setSubmitting(true);
            const order = placeLocalOrder({
              user_id: user.id,
              total,
              name: result.name,
              email: result.email,
              phone: result.phone,
              note: result.note ?? "",
              sender: result.sender,
              trx: result.trx,
              items: priced.map((i) => ({
                product_id: i.product_id,
                title: i.title,
                price: i.livePrice,
                quantity: i.quantity,
              })),
            });
            cart.clear();
            toast.success(`Order ${order.order_number} submitted`, {
              description: "Pending Payment Verification",
            });
            navigate(`/orders/${order.id}`);
            setSubmitting(false);
          }}
        >
          <section className="glass rounded-2xl p-6">
            <h2 className="font-semibold">1. Pay with bKash Send Money</h2>
            <div className="mt-4 rounded-xl border border-bkash/40 bg-bkash/10 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Send exactly</p>
              <p className="font-display text-3xl font-bold">{formatPrice(total)}</p>
              <p className="mt-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                To bKash {settings.bkash_account_type}
              </p>
              <div className="flex items-center gap-2">
                <p className="font-display text-2xl font-bold">{settings.bkash_number}</p>
                <Button
                  type="button"
                  size="icon"
                  variant="ghost"
                  onClick={() => {
                    navigator.clipboard.writeText(settings.bkash_number).then(() => toast.success("Number copied"));
                  }}
                  aria-label="Copy number"
                >
                  <Copy />
                </Button>
              </div>
            </div>
            {settings.payment_instructions && (
              <p className="mt-4 whitespace-pre-line text-sm text-muted-foreground">{settings.payment_instructions}</p>
            )}
          </section>
          <section className="glass space-y-4 rounded-2xl p-6">
            <h2 className="font-semibold">2. Your details</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="name" label="Full name">
                <Input id="name" value={form.name} onChange={onChange("name")} maxLength={100} required />
              </Field>
              <Field id="phone" label="Phone number">
                <Input id="phone" type="tel" value={form.phone} onChange={onChange("phone")} maxLength={20} required />
              </Field>
            </div>
            <Field id="email" label="Email for delivery">
              <Input id="email" type="email" value={form.email} onChange={onChange("email")} maxLength={255} required />
            </Field>
          </section>
          <section className="glass space-y-4 rounded-2xl p-6">
            <h2 className="font-semibold">3. Payment proof</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="sender" label="bKash number you paid from">
                <Input
                  id="sender"
                  inputMode="tel"
                  placeholder="01XXXXXXXXX"
                  value={form.sender}
                  onChange={onChange("sender")}
                  maxLength={16}
                  required
                />
              </Field>
              <Field id="trx" label="Transaction ID (TrxID)">
                <Input
                  id="trx"
                  placeholder="e.g. 9A7B6C5D4E"
                  value={form.trx}
                  onChange={onChange("trx")}
                  maxLength={14}
                  className="uppercase"
                  required
                />
              </Field>
            </div>
            <Field id="note" label="Note (optional)">
              <Textarea id="note" value={form.note} onChange={onChange("note")} maxLength={1000} rows={3} />
            </Field>
            <p className="flex items-start gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
              Your order will be marked “Pending Payment Verification” until we manually confirm this transaction. Submitting a TrxID does not approve payment automatically.
            </p>
            <Button type="submit" variant="hero" size="lg" className="w-full" disabled={submitting}>
              {submitting ? "Submitting…" : `Submit order · ${formatPrice(total)}`}
            </Button>
          </section>
        </form>
        <aside className="glass h-fit rounded-2xl p-6">
          <h2 className="font-semibold">Order summary</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {priced.map((item) => (
              <li key={item.product_id} className="flex justify-between gap-3">
                <span className="text-muted-foreground">
                  {item.title} × {item.quantity}
                </span>
                <span className="font-semibold">{formatPrice(item.livePrice * item.quantity)}</span>
              </li>
            ))}
          </ul>
          {missing.length > 0 && (
            <p className="mt-4 flex gap-2 text-xs text-destructive">
              <TriangleAlert className="h-4 w-4" /> Some items are no longer available.{" "}
              <Link to="/cart" className="underline">
                Edit cart
              </Link>
            </p>
          )}
          <div className="mt-4 flex justify-between border-t border-border pt-4 font-display text-lg font-bold">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </aside>
      </div>
    </div>
  );
}

function Field({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <div className="space-y-1.5">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}

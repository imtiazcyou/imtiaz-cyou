import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { PageTitle } from "@/components/PageTitle";
import { settings } from "@/data/store";

const steps = [
  ["Add to cart", "Pick your products and go to checkout. You'll need to sign in."],
  [
    "Send Money with bKash",
    "In the bKash app, choose Send Money and send the exact total to the number shown at checkout.",
  ],
  [
    "Submit your TrxID",
    "Enter the bKash number you paid from and the Transaction ID from your confirmation SMS.",
  ],
  [
    "Wait for verification",
    "Your order shows “Pending Payment Verification” until MD IMTIAZ checks the payment by hand.",
  ],
  ["Get your delivery", "Once approved, delivery details appear in your account under My orders."],
] as const;

export default function HowToPay() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <PageTitle title="How to pay with bKash — IMTIAZ" />
      <h1 className="text-3xl font-bold sm:text-4xl">
        How to pay with <span className="text-bkash">bKash</span>
      </h1>
      <p className="mt-3 text-muted-foreground">
        Payments are made with bKash Send Money and verified manually — never automatically.
      </p>
      <div className="glass mt-8 rounded-2xl border-bkash/40 p-6">
        <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Send money to</p>
        <p className="mt-1 font-display text-2xl font-bold">{settings.bkash_number}</p>
        <p className="text-sm text-bkash">bKash {settings.bkash_account_type} account</p>
      </div>
      <ol className="mt-8 space-y-4">
        {steps.map(([title, text], i) => (
          <li key={title} className="glass flex gap-4 rounded-2xl p-5">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-brand font-display font-bold text-primary-foreground">
              {i + 1}
            </span>
            <div>
              <p className="font-semibold">{title}</p>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </div>
          </li>
        ))}
      </ol>
      <Button asChild variant="hero" size="lg" className="mt-8">
        <Link to="/shop">Start shopping</Link>
      </Button>
    </div>
  );
}

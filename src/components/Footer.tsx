import { Link } from "react-router-dom";
import { BadgeCheck } from "lucide-react";
import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-border/60 bg-secondary/20">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo />
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Premium digital products, subscriptions and technology services by MD IMTIAZ. Pay securely with bKash — every payment is verified manually.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 text-xs text-accent">
            <BadgeCheck className="h-4 w-4" /> Manually verified bKash payments
          </p>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Store</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/shop" className="hover:text-foreground">
                All products
              </Link>
            </li>
            <li>
              <Link to="/#categories" className="hover:text-foreground">
                Categories
              </Link>
            </li>
            <li>
              <Link to="/cart" className="hover:text-foreground">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/account" className="hover:text-foreground">
                My orders
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="text-sm font-semibold">Help</h4>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            <li>
              <Link to="/how-to-pay" className="hover:text-foreground">
                How to pay
              </Link>
            </li>
            <li>
              <Link to="/support" className="hover:text-foreground">
                Support
              </Link>
            </li>
            <li>
              <a
                href="https://wa.me/8801878567134"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-foreground"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/60 py-5 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} MD IMTIAZ · imtiaz.cyou
      </div>
    </footer>
  );
}

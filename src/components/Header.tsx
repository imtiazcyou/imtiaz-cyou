import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { LogOut, Menu, ShoppingBag, Shield, User, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Button } from "@/components/ui/button";
import { useCart } from "@/lib/cart";
import { auth, useUser } from "@/lib/auth";

const nav = [
  { to: "/", label: "Home" },
  { to: "/shop", label: "Shop" },
  { to: "/how-to-pay", label: "How to pay" },
  { to: "/support", label: "Support" },
];

export function Header() {
  const count = useCart().reduce((n, i) => n + i.quantity, 0);
  const { user, isAdmin } = useUser();
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const signOut = async () => {
    auth.signOut();
    navigate("/");
  };

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition-colors hover:text-foreground ${
      isActive ? "text-primary" : "text-muted-foreground"
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/70 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <Logo />
        <nav className="hidden items-center gap-1 md:flex">
          {nav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.to === "/"} className={linkClass}>
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/#categories"
            className="rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Categories
          </Link>
        </nav>
        <div className="flex items-center gap-1.5">
          {isAdmin && (
            <Button asChild variant="ghost" size="sm" className="hidden sm:inline-flex">
              <Link to="/admin">
                <Shield /> Admin
              </Link>
            </Button>
          )}
          {user ? (
            <>
              <Button asChild variant="ghost" size="icon" aria-label="My account">
                <Link to="/account">
                  <User />
                </Link>
              </Button>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Sign out"
                onClick={signOut}
                className="hidden sm:inline-flex"
              >
                <LogOut />
              </Button>
            </>
          ) : (
            <Button asChild variant="ghost" size="sm">
              <Link to="/auth">Sign in</Link>
            </Button>
          )}
          <Button asChild variant="glass" size="icon" aria-label="Cart" className="relative">
            <Link to="/cart">
              <ShoppingBag />
              {count > 0 && (
                <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-accent px-1 text-[10px] font-bold text-accent-foreground">
                  {count}
                </span>
              )}
            </Link>
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X /> : <Menu />}
          </Button>
        </div>
      </div>
      {open && (
        <nav className="border-t border-border/60 px-4 py-3 md:hidden">
          {nav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-secondary"
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/#categories"
            onClick={() => setOpen(false)}
            className="block rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-secondary"
          >
            Categories
          </Link>
          {isAdmin && (
            <Link
              to="/admin"
              onClick={() => setOpen(false)}
              className="block rounded-lg px-3 py-2.5 text-sm font-medium text-primary hover:bg-secondary"
            >
              Admin dashboard
            </Link>
          )}
          {user && (
            <Button
              variant="ghost"
              onClick={() => {
                setOpen(false);
                signOut();
              }}
              className="w-full justify-start"
            >
              Sign out
            </Button>
          )}
        </nav>
      )}
    </header>
  );
}

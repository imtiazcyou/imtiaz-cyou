import { useEffect, useState, type FormEvent } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageTitle } from "@/components/PageTitle";
import { auth, useUser } from "@/lib/auth";

type Mode = "signin" | "signup" | "reset";

export default function Auth() {
  const { user } = useUser();
  const [params] = useSearchParams();
  const redirect = params.get("redirect") || "/account";
  const navigate = useNavigate();
  const [mode, setMode] = useState<Mode>("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [pending, setPending] = useState(false);

  useEffect(() => {
    if (user && mode !== "reset") navigate(redirect, { replace: true });
  }, [user, mode, navigate, redirect]);

  const title =
    mode === "signin" ? "Welcome back" : mode === "signup" ? "Create your account" : "Reset password";
  const subtitle =
    mode === "reset"
      ? "We'll email you a reset link."
      : "Sign in to place orders and track deliveries.";

  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      toast.error("Enter a valid email");
      return;
    }
    if (mode !== "reset" && password.length < 8) {
      toast.error("Password must be at least 8 characters");
      return;
    }
    setPending(true);
    try {
      if (mode === "signin") {
        auth.signIn(email.trim(), password);
        navigate(redirect);
      } else if (mode === "signup") {
        auth.signUp(email.trim(), password);
        toast.success("Check your email to confirm your account, then sign in.");
        navigate(redirect);
      } else {
        auth.requestReset(email.trim());
        toast.success("Check your email for a reset link");
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="mx-auto flex max-w-md px-4 py-16 sm:px-6">
      <PageTitle title="Sign in — IMTIAZ" />
      <div className="glass w-full rounded-3xl p-7 shadow-card sm:p-8">
        <h1 className="text-2xl font-bold">{title}</h1>
        <p className="mt-2 text-sm text-muted-foreground">{subtitle}</p>
        {mode !== "reset" && (
          <>
            <Button
              type="button"
              variant="outline"
              className="mt-6 h-11 w-full"
              onClick={() => toast.error("Google sign-in failed")}
            >
              Continue with Google
            </Button>
            <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
              <span className="h-px flex-1 bg-border" />
              or
              <span className="h-px flex-1 bg-border" />
            </div>
          </>
        )}
        <form onSubmit={submit} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="email">Email</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          {mode !== "reset" && (
            <div className="space-y-1.5">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>
          )}
          <Button type="submit" variant="hero" className="w-full" disabled={pending}>
            {pending
              ? "Please wait…"
              : mode === "signin"
                ? "Sign in"
                : mode === "signup"
                  ? "Create account"
                  : "Send reset link"}
          </Button>
        </form>
        <div className="mt-5 flex justify-between text-sm">
          {mode === "signin" ? (
            <>
              <button type="button" className="text-primary hover:underline" onClick={() => setMode("signup")}>
                Create an account
              </button>
              <button type="button" className="text-muted-foreground hover:underline" onClick={() => setMode("reset")}>
                Forgot password?
              </button>
            </>
          ) : (
            <button type="button" className="text-primary hover:underline" onClick={() => setMode("signin")}>
              Back to sign in
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

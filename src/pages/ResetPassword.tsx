import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PageTitle } from "@/components/PageTitle";

export default function ResetPassword() {
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  return (
    <div className="mx-auto flex max-w-md px-4 py-16 sm:px-6">
      <PageTitle title="Set a new password — IMTIAZ" />
      <form
        className="glass w-full space-y-4 rounded-3xl p-8"
        onSubmit={(e) => {
          e.preventDefault();
          if (password.length < 8) {
            toast.error("Password must be at least 8 characters");
            return;
          }
          toast.success("Password updated");
          navigate("/account");
        }}
      >
        <h1 className="text-2xl font-bold">Set a new password</h1>
        <div className="space-y-1.5">
          <Label htmlFor="password">New password</Label>
          <Input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>
        <Button type="submit" variant="hero" className="w-full">
          Update password
        </Button>
      </form>
    </div>
  );
}

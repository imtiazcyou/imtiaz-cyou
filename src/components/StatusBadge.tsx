import { cn } from "@/lib/utils";
import { orderStatusLabel, type OrderStatus } from "@/lib/auth";

const styles: Record<OrderStatus, string> = {
  pending_verification: "border-warning/40 bg-warning/10 text-warning",
  approved: "border-accent/40 bg-accent/10 text-accent",
  completed: "border-primary/40 bg-primary/10 text-primary",
  rejected: "border-destructive/40 bg-destructive/10 text-destructive",
  cancelled: "border-border bg-muted text-muted-foreground",
};

export function StatusBadge({ status }: { status: OrderStatus }) {
  return (
    <span className={cn("inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold", styles[status])}>
      {orderStatusLabel[status]}
    </span>
  );
}

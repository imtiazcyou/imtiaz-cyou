import { useMemo, useState, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { ProductCard } from "@/components/ProductCard";
import { PageTitle } from "@/components/PageTitle";
import { categories, getCategory, getProducts } from "@/data/store";

export default function Shop() {
  const [params] = useSearchParams();
  const category = params.get("category") || undefined;
  const list = getProducts(category);
  const [query, setQuery] = useState("");
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (p) => p.title.toLowerCase().includes(q) || p.short_description.toLowerCase().includes(q),
    );
  }, [list, query]);
  const current = category ? getCategory(category) : undefined;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
      <PageTitle title="Shop — IMTIAZ Digital Store" />
      <p className="eyebrow mb-3">THE IMTIAZ COLLECTION</p>
      <h1 className="text-3xl font-semibold sm:text-5xl">
        {current ? current.name : "Your next digital advantage."}
      </h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">
        {current ? current.description : "Everything available in the IMTIAZ store."}
      </p>
      <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
          <Chip to={undefined} active={!category}>
            All
          </Chip>
          {categories.map((c) => (
            <Chip key={c.id} to={c.slug} active={c.slug === category}>
              {c.name}
            </Chip>
          ))}
        </div>
        <div className="relative w-full lg:w-72">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products"
            className="h-11 pl-9"
            maxLength={80}
          />
        </div>
      </div>
      <div className="mt-9 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <ProductCard key={p.id} p={p} />
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="glass mt-8 rounded-2xl p-10 text-center text-muted-foreground">No products found.</div>
      )}
    </div>
  );
}

function Chip({ to, active, children }: { to?: string; active: boolean; children: ReactNode }) {
  const search = to ? `?category=${to}` : "";
  return (
    <Link
      to={`/shop${search}`}
      className={cn(
        "shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition-colors",
        active ? "border-primary bg-primary/15 text-primary" : "border-border text-muted-foreground hover:text-foreground",
      )}
    >
      {children}
    </Link>
  );
}

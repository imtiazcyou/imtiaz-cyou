import { Link } from "react-router-dom";
import { ArrowUpRight, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ProductImage";
import { type Product, productCardMeta, productTypeLabel } from "@/data/store";
import { cart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ p }: { p: Product }) {
  const discount =
    p.compare_at_price && Number(p.compare_at_price) > Number(p.price)
      ? Math.round((1 - Number(p.price) / Number(p.compare_at_price)) * 100)
      : 0;
  const meta = productCardMeta[p.slug];

  return (
    <article className="group product-card relative flex flex-col overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_0_32px_-8px_var(--accent)]">
      <Link to={`/product/${p.slug}`} className="relative block aspect-[4/3] overflow-hidden">
        <ProductImage
          src={p.image_url}
          slug={p.slug}
          category={p.categories?.slug}
          alt={p.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full border border-border bg-background/70 px-2.5 py-1 text-[11px] font-semibold backdrop-blur">
          {meta?.badge ?? productTypeLabel[p.product_type] ?? p.product_type}
        </span>
        {meta ? (
          <span className="absolute right-3 top-3 rounded-full border border-accent/40 bg-background/70 px-2.5 py-1 text-[10px] font-bold tracking-wider text-accent backdrop-blur">
            {meta.tag}
          </span>
        ) : (
          discount > 0 && (
            <span className="absolute right-3 top-3 rounded-full bg-accent px-2.5 py-1 text-[11px] font-bold text-accent-foreground">
              -{discount}%
            </span>
          )
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        {(meta || p.categories) && (
          <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
            {meta?.category ?? p.categories?.name}
          </p>
        )}
        <Link to={`/product/${p.slug}`}>
          <h3 className="mt-1.5 line-clamp-2 text-lg font-semibold leading-snug">{p.title}</h3>
        </Link>
        <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted-foreground">{p.short_description}</p>
        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
          <div>
            <p className="font-display text-xl font-bold">
              {formatPrice(p.price)}
              {p.billing_period && (
                <span className="text-sm font-medium text-muted-foreground"> / {p.billing_period}</span>
              )}
            </p>
            {discount > 0 && (
              <p className="text-xs text-muted-foreground line-through">{formatPrice(p.compare_at_price!)}</p>
            )}
          </div>
          <div className="flex gap-1.5">
            <Button
              size="icon"
              variant="hero"
              aria-label={`Add ${p.title} to cart`}
              onClick={() => {
                cart.add({
                  product_id: p.id,
                  slug: p.slug,
                  title: p.title,
                  price: Number(p.price),
                  image_url: p.image_url,
                });
                toast.success("Added to cart", { description: p.title });
              }}
            >
              <ShoppingBag />
            </Button>
            <Button asChild size="sm" variant="glass" aria-label={`View ${p.title} details`}>
              <Link to={`/product/${p.slug}`}>
                Details <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
        <p className="mt-4 flex items-center gap-1.5 border-t border-border pt-3 text-[11px] text-muted-foreground">
          <span className="h-1 w-1 rounded-full bg-accent" />
          Instant delivery / WhatsApp direct consultation available.
        </p>
      </div>
    </article>
  );
}

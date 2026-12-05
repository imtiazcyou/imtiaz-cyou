import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Check, ShieldCheck, ShoppingBag } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ProductImage } from "@/components/ProductImage";
import { PageTitle } from "@/components/PageTitle";
import { getProduct, productTypeLabel } from "@/data/store";
import { cart } from "@/lib/cart";
import { formatPrice } from "@/lib/utils";

export default function Product() {
  const { slug } = useParams();
  const product = slug ? getProduct(slug) : undefined;
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="mx-auto max-w-xl px-4 py-24 text-center">
        <PageTitle title="Product details — IMTIAZ" />
        <h1 className="text-2xl font-bold">Product not found</h1>
        <Button asChild variant="hero" className="mt-6">
          <Link to="/shop">Back to shop</Link>
        </Button>
      </div>
    );
  }

  const add = (goCart?: boolean) => {
    cart.add({
      product_id: product.id,
      slug: product.slug,
      title: product.title,
      price: Number(product.price),
      image_url: product.image_url,
    });
    if (goCart) navigate("/cart");
    else toast.success("Added to cart", { description: product.title });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <PageTitle title="Product details — IMTIAZ" />
      <Link to="/shop" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to shop
      </Link>
      <div className="mt-6 grid gap-10 lg:grid-cols-2">
        <div className="glass overflow-hidden rounded-3xl">
          <ProductImage
            src={product.image_url}
            slug={product.slug}
            category={product.categories?.slug}
            alt={product.title}
            eager
            className="aspect-[4/3] w-full object-cover"
          />
        </div>
        <div>
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            <span className="rounded-full border border-primary/30 bg-primary/10 px-2.5 py-1 text-primary">
              {productTypeLabel[product.product_type]}
            </span>
            {product.categories && (
              <span className="rounded-full border border-border px-2.5 py-1 text-muted-foreground">
                {product.categories.name}
              </span>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-bold sm:text-4xl">{product.title}</h1>
          <p className="mt-3 text-muted-foreground">{product.short_description}</p>
          <div className="mt-6 flex items-baseline gap-3">
            <span className="font-display text-4xl font-bold">{formatPrice(product.price)}</span>
            {product.billing_period && <span className="text-muted-foreground">/ {product.billing_period}</span>}
            {product.compare_at_price && Number(product.compare_at_price) > Number(product.price) && (
              <span className="text-lg text-muted-foreground line-through">
                {formatPrice(product.compare_at_price)}
              </span>
            )}
          </div>
          {product.features.length > 0 && (
            <ul className="mt-6 space-y-2">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2 text-sm">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" /> {f}
                </li>
              ))}
            </ul>
          )}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button variant="hero" size="lg" onClick={() => add(true)}>
              Buy now with bKash
            </Button>
            <Button variant="glass" size="lg" onClick={() => add()}>
              <ShoppingBag /> Add to cart
            </Button>
          </div>
          <p className="mt-5 flex items-center gap-2 text-xs text-muted-foreground">
            <ShieldCheck className="h-4 w-4 text-accent" /> Delivery details are shared after your bKash payment is verified.
          </p>
        </div>
      </div>
      {product.description && (
        <section className="glass mt-12 rounded-3xl p-6 sm:p-8">
          <h2 className="text-xl font-semibold">Description</h2>
          <p className="mt-4 whitespace-pre-line leading-relaxed text-muted-foreground">{product.description}</p>
        </section>
      )}
    </div>
  );
}

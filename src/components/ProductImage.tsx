import { categoryImages } from "@/data/store";

export function ProductImage({
  src,
  slug,
  category,
  alt,
  className,
  eager = false,
}: {
  src?: string;
  slug?: string;
  category?: string;
  alt: string;
  className?: string;
  eager?: boolean;
}) {
  const fallback =
    (slug &&
      {
        "social-growth-kit": categoryImages["digital-marketing"],
        "website-security-audit": categoryImages.cybersecurity,
        "business-automation-setup": categoryImages["automation-coding"],
        "productivity-suite-monthly": categoryImages["software-subscriptions"],
        "nova-landing-template": categoryImages["digital-products"],
        "business-website-setup": categoryImages["business-solutions"],
      }[slug]) ||
    categoryImages[category ?? ""] ||
    categoryImages["business-solutions"];
  const image = src || fallback;
  return (
    <img
      src={image}
      alt={alt}
      width={1200}
      height={912}
      loading={eager ? "eager" : "lazy"}
      decoding="async"
      className={className}
    />
  );
}

export { categoryImages };

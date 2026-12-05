import { Link } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Layers,
  Megaphone,
  Send,
  ShieldCheck,
  Code2,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/ProductCard";
import { CategoryIcon } from "@/components/CategoryIcon";
import { PageTitle } from "@/components/PageTitle";
import { categories, getFeaturedProducts, images, categoryImages } from "@/data/store";

const features = [
  { icon: Layers, title: "Curated digital resources", text: "Tools for your next idea" },
  { icon: ShieldCheck, title: "Manual bKash verification", text: "No automatic payment approval" },
  { icon: BadgeCheck, title: "Private order access", text: "Delivery after approval" },
  { icon: Send, title: "Direct founder support", text: "A real person behind the store" },
];

const services = [
  {
    icon: Megaphone,
    number: "01",
    title: "Digital marketing & creative",
    text: "Social media strategy, paid campaigns, AI image and video creation, and brand-focused ad creatives.",
    category: "digital-marketing",
  },
  {
    icon: ShieldCheck,
    number: "02",
    title: "Security & digital products",
    text: "Digital security resources, software subscriptions, and website security reviews for authorized systems.",
    category: "cybersecurity",
  },
  {
    icon: Code2,
    number: "03",
    title: "Websites & automation",
    text: "Custom websites, connected workflows, and digital product setup shaped around your business.",
    category: "automation-coding",
  },
];

export default function Home() {
  const featured = getFeaturedProducts();

  return (
    <>
      <PageTitle title="MD IMTIAZ — Smart Digital Solutions for Your Digital Growth" />
      <section className="home-hero relative overflow-hidden">
        <div className="hero-inner mx-auto max-w-7xl px-5 sm:px-8">
          <div className="hero-copy relative z-10 animate-rise">
            <p className="eyebrow flex items-center gap-2.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" /> THE MD IMTIAZ DIGITAL MARKETPLACE
            </p>
            <h1 className="mt-6 max-w-xl font-display text-4xl font-semibold leading-[1.08] sm:text-5xl lg:text-6xl">
              Smart Digital Solutions
              <br />
              for Your Digital Growth
            </h1>
            <h2 className="mt-6 max-w-lg text-xl font-medium leading-relaxed sm:text-2xl">
              Change Your Digital World.
              <br className="hidden sm:block" />{" "}
              <span className="text-primary">Elevated.</span>
            </h2>
            <p className="mt-4 max-w-lg text-sm leading-7 text-muted-foreground sm:text-base">
              Explore digital tools, creative resources, software subscriptions, and technology services curated by MD IMTIAZ.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button asChild variant="hero" size="lg" className="rounded-md">
                <Link to="/shop">
                  Explore the Store <ArrowUpRight />
                </Link>
              </Button>
              <Button asChild variant="glass" size="lg" className="rounded-md">
                <a href="#services">
                  Explore Our Services <ArrowRight />
                </a>
              </Button>
            </div>
            <p className="mt-7 flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-accent" /> Personal service. Manually verified bKash payments.
            </p>
          </div>
          <div className="hero-portrait relative">
            <img
              src={images.hero}
              alt="MD IMTIAZ in a black blazer"
              width={843}
              height={1264}
              fetchPriority="high"
              className="hero-portrait-image"
            />
            <div className="hero-signature">
              <span className="mb-2 block text-[10px] uppercase text-primary">THE PERSON BEHIND THE BRAND</span>
              <p className="font-display text-xl font-semibold">MD IMTIAZ</p>
              <p className="mt-1 text-xs text-muted-foreground">Digital marketing · Smart technology</p>
            </div>
            <div className="hero-seal">
              <Layers className="h-5 w-5 text-primary" />
              <span>
                Tools. Ideas.
                <br />
                Possibilities.
              </span>
            </div>
          </div>
        </div>
        <div className="mx-auto max-w-7xl px-5 pb-12 sm:px-8">
          <div className="photo-frame group overflow-hidden rounded-2xl border border-primary/30">
            <img
              src={images.banner}
              alt="MD IMTIAZ — AI Content & Digital Marketing | Cybersecurity"
              width={1280}
              height={471}
              fetchPriority="high"
              className="photo-zoom aspect-[1280/471] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <div className="border-y border-border bg-secondary/20">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-5 py-6 sm:px-8 lg:grid-cols-4">
          {features.map((f) => (
            <div key={f.title} className="flex gap-3">
              <f.icon className="mt-1 h-5 w-5 shrink-0 text-primary" />
              <div>
                <p className="text-xs font-semibold sm:text-sm">{f.title}</p>
                <p className="mt-1 text-[11px] text-muted-foreground sm:text-xs">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <section className="section-space mx-auto max-w-7xl px-5 sm:px-8" id="featured">
        <div className="section-heading">
          <div>
            <span className="inline-flex rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-[11px] font-semibold tracking-wider text-accent">
              CURATED DIGITAL SERVICES & ASSETS
            </span>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
              Scale, Secure, and Automate Your Digital Presence.
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-7 text-muted-foreground">
              Premium verified business assets, instant cybersecurity assistance, and workflow automation tailored for modern entrepreneurs.
            </p>
          </div>
          <Button asChild variant="glass">
            <Link to="/shop">
              View All Services <ArrowRight />
            </Link>
          </Button>
        </div>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((p) => (
            <ProductCard key={p.id} p={p} />
          ))}
        </div>
      </section>

      <section className="section-space border-y border-border bg-secondary/20" id="categories">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FIND YOUR NEXT ADVANTAGE</p>
              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">A world of possibilities.</h2>
            </div>
            <p className="max-w-xs text-sm leading-6 text-muted-foreground">
              From a better workflow to your next business idea. Find the right place to start.
            </p>
          </div>
          <div className="mt-9 grid grid-cols-2 gap-4 lg:grid-cols-3">
            {categories.map((cat, n) => (
              <Link
                key={cat.id}
                to={`/shop?category=${cat.slug}`}
                className="category-tile group relative overflow-hidden rounded-lg border border-border"
              >
                <img
                  src={categoryImages[cat.slug]}
                  alt=""
                  loading="lazy"
                  width={1000}
                  height={760}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="category-shade absolute inset-0" />
                <div className="relative flex h-full flex-col justify-between p-4 sm:p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-muted-foreground">0{n + 1}</span>
                    <CategoryIcon name={cat.icon} className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex items-end justify-between gap-2">
                    <h3 className="max-w-48 text-sm font-semibold sm:text-lg">{cat.name}</h3>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-primary" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-space mx-auto max-w-7xl px-5 sm:px-8" id="services">
        <div className="section-heading">
          <div>
            <p className="eyebrow">MORE THAN A MARKETPLACE</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              Smart solutions.
              <br />
              A personal approach.
            </h2>
          </div>
          <Button asChild variant="glass">
            <Link to="/support">
              Discuss your project <ArrowUpRight />
            </Link>
          </Button>
        </div>
        <div className="mt-9 grid gap-0 lg:grid-cols-3">
          {services.map((s) => (
            <div key={s.number} className="service-column border-t border-border py-8 lg:pr-8">
              <div className="flex justify-between">
                <s.icon className="h-7 w-7 text-primary" />
                <span className="font-display text-xs text-muted-foreground">/{s.number}</span>
              </div>
              <h3 className="mt-6 text-xl font-semibold">{s.title}</h3>
              <p className="mt-3 max-w-sm text-sm leading-7 text-muted-foreground">{s.text}</p>
              <Button asChild variant="link" className="mt-4 px-0">
                <Link to={`/shop?category=${s.category}`}>
                  Explore services <ArrowRight />
                </Link>
              </Button>
            </div>
          ))}
        </div>
      </section>

      <section className="section-space border-y border-border bg-secondary/20" id="about">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div className="about-photo photo-frame group relative overflow-hidden rounded-2xl border border-primary/30">
            <img
              src={images.bluesuit}
              alt="MD IMTIAZ in a light blue suit"
              loading="lazy"
              width={1000}
              height={1000}
              className="photo-zoom aspect-square h-full w-full object-cover"
            />
            <span className="about-caption absolute bottom-5 left-5 border-l-2 border-primary pl-4 text-sm">
              Ideas become better
              <br />
              <strong>when we build them together.</strong>
            </span>
          </div>
          <div>
            <p className="eyebrow">ABOUT ME</p>
            <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">
              Hi, I'm Imtiaz.
              <br />
              <span className="text-primary">Let's build what’s next.</span>
            </h2>
            <p className="mt-6 text-base leading-8 text-muted-foreground">
              I'm MD IMTIAZ, a digital marketing and AI-powered content specialist working with creative resources, cybersecurity digital products, and technology solutions.
            </p>
            <p className="mt-4 text-sm leading-7 text-muted-foreground">
              My work brings together digital marketing, AI image and video creation, ad creatives, and digital product setup. This marketplace brings those tools and services into one place, with direct support from the person behind the brand.
            </p>
            <div className="mt-7 flex flex-wrap gap-x-5 gap-y-3 text-xs">
              {["Digital marketing", "AI-powered creative", "Technology solutions"].map((label) => (
                <span key={label} className="flex items-center gap-2">
                  <Check className="h-3 w-3 text-accent" />
                  {label}
                </span>
              ))}
            </div>
            <Button asChild variant="hero" className="mt-8">
              <Link to="/support">
                Connect with me <ArrowUpRight />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      <section className="section-space mx-auto max-w-7xl px-5 sm:px-8" id="gallery">
        <p className="eyebrow">PROFILE SHOWCASE</p>
        <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">MD IMTIAZ</h2>
        <div className="mt-9 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {[
            { src: images.poster, alt: "MD IMTIAZ digital marketing and cybersecurity poster", w: 900, h: 1260 },
            { src: images.white, alt: "MD IMTIAZ in a white outfit outdoors", w: 900, h: 1209 },
            { src: images.about, alt: "MD IMTIAZ seated at his desk", w: 995, h: 1280 },
          ].map((img) => (
            <div key={img.src} className="photo-frame group overflow-hidden rounded-2xl border border-primary/30">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                width={img.w}
                height={img.h}
                className="photo-zoom aspect-[3/4] w-full object-cover object-top"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="section-space mx-auto max-w-7xl px-5 sm:px-8" id="brand-story">
        <div className="grid items-center gap-9 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">THE STORY BEHIND IMTIAZ</p>
            <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
              One name.
              <br />
              A connected digital world.
            </h2>
            <p className="mt-5 text-sm leading-7 text-muted-foreground">
              IMTIAZ brings creative work, digital products, and practical technology together. From the first conversation to product setup and delivery, there’s a real person behind every interaction.
            </p>
            <p className="mt-6 font-display text-lg text-primary">
              MD IMTIAZ <span className="ml-2 text-xs text-muted-foreground">Founder, IMTIAZ.CYOU</span>
            </p>
          </div>
          <img
            src={images.founder}
            alt="MD IMTIAZ at his technology workstation"
            loading="lazy"
            width={1280}
            height={714}
            className="aspect-[16/9] w-full rounded-lg object-cover"
          />
        </div>
      </section>

      <section className="border-y border-border bg-secondary/20 py-12">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-5 sm:px-8 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="eyebrow text-accent">SIMPLE. TRANSPARENT. PERSONAL.</p>
            <h2 className="mt-3 text-3xl font-semibold">
              Pay with bKash.
              <br />
              Verified by a real person.
            </h2>
            <Button asChild variant="link" className="mt-3 px-0">
              <Link to="/how-to-pay">
                How to pay <ArrowRight />
              </Link>
            </Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { n: "01", title: "Choose your product", text: "Add your digital tools or services to the cart." },
              { n: "02", title: "Send your payment", text: "Use bKash Send Money and submit your TrxID." },
              { n: "03", title: "Get verified access", text: "An admin checks your payment before sharing delivery details." },
            ].map((s) => (
              <div key={s.n}>
                <span className="font-display text-sm text-primary">{s.n}</span>
                <h3 className="mt-3 text-sm font-semibold">{s.title}</h3>
                <p className="mt-2 text-xs leading-6 text-muted-foreground">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 text-center sm:px-8">
        <p className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</p>
        <h2 className="mt-4 text-4xl font-semibold sm:text-5xl">Make your next move digital.</h2>
        <p className="mt-4 text-sm text-muted-foreground">The right resources. The right support. All in one place.</p>
        <Button asChild variant="hero" size="lg" className="mt-7">
          <Link to="/shop">
            Explore the Store <ArrowUpRight />
          </Link>
        </Button>
      </section>
    </>
  );
}

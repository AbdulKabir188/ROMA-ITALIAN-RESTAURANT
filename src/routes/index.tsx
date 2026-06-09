import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Star,
  Phone,
  MapPin,
  Clock,
  UtensilsCrossed,
  Home,
  Truck,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout, SectionEyebrow } from "@/components/site/SiteLayout";
import { IMAGES, MENU, REVIEWS, GALLERY } from "@/lib/restaurant-data";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Roma Italian Restaurant — Authentic Italian Dining in Clarksville, TN" },
      { name: "description", content: "Handcrafted Italian dishes, exceptional hospitality, and unforgettable dining experiences in Clarksville, Tennessee. Reserve your table today." },
      { property: "og:title", content: "Roma Italian Restaurant — Clarksville, TN" },
      { property: "og:description", content: "Authentic Italian cuisine, 4.9★ rated. Dine-in, takeout & delivery." },
      { property: "og:image", content: IMAGES.hero },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Restaurant",
          name: "Roma Italian Restaurant",
          servesCuisine: "Italian",
          priceRange: "$$",
          address: {
            "@type": "PostalAddress",
            streetAddress: "3402 Cainlo Dr Suite 500",
            addressLocality: "Clarksville",
            addressRegion: "TN",
            postalCode: "37042",
            addressCountry: "US",
          },
          telephone: "+1-931-802-2011",
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: "4.9",
            reviewCount: "212",
          },
        }),
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <SiteLayout>
      <Hero />
      <AboutPreview />
      <MenuPreview />
      <WhyRoma />
      <ReviewsPreview />
      <GalleryPreview />
      <ReservePreview />
      <ContactPreview />
    </SiteLayout>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={IMAGES.hero} alt="Italian dining table at Roma" className="h-full w-full object-cover" width={1920} height={1080} />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/80 via-charcoal/60 to-charcoal/85" />
      </div>
      <div className="mx-auto flex min-h-[92vh] max-w-7xl flex-col items-center justify-center px-6 py-32 text-center text-cream">
        <span className="gold-eyebrow">Clarksville · Tennessee</span>
        <h1 className="mt-6 max-w-4xl font-display text-5xl leading-[1.05] text-balance md:text-7xl">
          Experience Authentic <span className="italic text-gold">Italian Dining</span> in Clarksville
        </h1>
        <p className="mt-6 max-w-2xl text-balance text-base text-cream/85 md:text-lg">
          Handcrafted Italian dishes, exceptional hospitality, and unforgettable dining experiences — served daily with the warmth of home.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="bg-primary px-8 text-primary-foreground hover:bg-primary/90">
            <Link to="/reserve">Reserve a Table</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="border-gold/70 bg-transparent px-8 text-cream hover:bg-gold hover:text-charcoal">
            <Link to="/menu">View Menu</Link>
          </Button>
        </div>
        <div className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-xl border border-cream/15 bg-cream/10 text-sm backdrop-blur-md md:grid-cols-4">
          {[
            { k: "4.9★", v: "Guest Rating" },
            { k: "212+", v: "Reviews" },
            { k: "Open Daily", v: "Until 9 PM" },
            { k: "Dine-In", v: "Takeout · Delivery" },
          ].map((s) => (
            <div key={s.v} className="bg-charcoal/40 px-4 py-5">
              <div className="font-display text-xl text-gold">{s.k}</div>
              <div className="mt-1 text-xs uppercase tracking-wider text-cream/70">{s.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ViewMoreLink({ to, children }: { to: string; children: React.ReactNode }) {
  return (
    <Button asChild variant="outline" className="border-gold text-foreground hover:bg-gold hover:text-charcoal">
      <Link to={to}>
        {children} <ArrowRight className="ml-1 h-4 w-4" />
      </Link>
    </Button>
  );
}

function AboutPreview() {
  return (
    <section className="relative bg-background py-24 md:py-32">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center">
        <div className="relative">
          <img src={IMAGES.chef} alt="Roma chef finishing a plate of pasta" loading="lazy" className="w-full rounded-lg object-cover shadow-2xl" />
          <div className="absolute -bottom-8 -right-4 hidden w-64 rounded-lg border border-gold/40 bg-cream p-6 shadow-xl md:block">
            <div className="font-display text-3xl text-primary">Since Day One</div>
            <p className="mt-2 text-sm text-muted-foreground">Family-rooted recipes from Rome, prepared fresh every service.</p>
          </div>
        </div>
        <div>
          <SectionEyebrow>Our Story</SectionEyebrow>
          <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">
            A Taste of Italy, Right Here in <span className="italic text-primary">Clarksville</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-muted-foreground">
            At Roma, every dish carries a story — recipes handed down through generations, simmered slowly, plated with care. We bring the soul of the Italian table to Tennessee.
          </p>
          <div className="mt-8">
            <ViewMoreLink to="/about">Read Our Story</ViewMoreLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function MenuPreview() {
  const featured = [
    { ...MENU.Pasta.items[0], image: MENU.Pasta.image },
    { ...MENU.Pasta.items[2], image: MENU.Pasta.image },
    { ...MENU.Pizza.items[0], image: MENU.Pizza.image },
  ];
  return (
    <section className="bg-secondary/50 py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <SectionEyebrow>Featured Menu</SectionEyebrow>
          <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">
            A Menu <span className="italic text-primary">Crafted with Love</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            A taste of what's on our table — explore the full menu for every dish.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((item) => (
            <article key={item.name} className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={item.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-xl">{item.name}</h3>
                  <span className="font-display text-lg text-primary">{item.price}</span>
                </div>
                <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <ViewMoreLink to="/menu">View Full Menu</ViewMoreLink>
        </div>
      </div>
    </section>
  );
}

function WhyRoma() {
  const items = [
    { Icon: UtensilsCrossed, title: "Authentic Italian Cuisine", desc: "Traditional recipes prepared by Italian-trained chefs." },
    { Icon: Star, title: "Exceptional Service", desc: "Attentive, warm, and never rushed — the way it should be." },
    { Icon: Home, title: "Warm Atmosphere", desc: "Candlelit tables and Old-World comfort, every evening." },
    { Icon: Truck, title: "Dine-In · Takeout · Delivery", desc: "Enjoy Roma at our table or yours — we'll bring the warmth." },
  ];
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <SectionEyebrow>Why Choose Roma</SectionEyebrow>
          <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">More Than a Meal</h2>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ Icon, title, desc }) => (
            <div key={title} className="group rounded-xl border border-border bg-card p-8 text-center transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-xl">
              <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 font-display text-xl">{title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ReviewsPreview() {
  const featured = REVIEWS.slice(0, 3);
  return (
    <section className="relative isolate overflow-hidden bg-charcoal py-24 text-cream md:py-32">
      <div className="absolute inset-0 -z-10 opacity-15">
        <img src={IMAGES.interior} alt="" className="h-full w-full object-cover" loading="lazy" />
      </div>
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <SectionEyebrow>Guest Reviews</SectionEyebrow>
          <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl text-cream">
            Loved by <span className="italic text-gold">Clarksville</span>
          </h2>
        </div>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {featured.map((r) => (
            <article key={r.name} className="rounded-2xl border border-cream/15 bg-cream/[0.04] p-8 backdrop-blur-md">
              <div className="flex gap-1 text-gold">
                {Array.from({ length: r.rating }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-4 font-serif text-lg italic leading-relaxed text-cream/95">
                "{r.text}"
              </blockquote>
              <div className="mt-5 font-display text-base text-gold">— {r.name}</div>
            </article>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="outline" className="border-gold/70 bg-transparent text-cream hover:bg-gold hover:text-charcoal">
            <Link to="/reviews">Read All Reviews <ArrowRight className="ml-1 h-4 w-4" /></Link>
          </Button>
        </div>
      </div>
    </section>
  );
}

function GalleryPreview() {
  const featured = GALLERY.slice(0, 4);
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <SectionEyebrow>Gallery</SectionEyebrow>
          <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">Moments at Roma</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {featured.map((src, i) => (
            <Link key={i} to="/gallery" className="block overflow-hidden rounded-lg">
              <img
                src={src}
                alt={`Roma gallery ${i + 1}`}
                loading="lazy"
                className="aspect-square w-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </Link>
          ))}
        </div>
        <div className="mt-12 text-center">
          <ViewMoreLink to="/gallery">View Full Gallery</ViewMoreLink>
        </div>
      </div>
    </section>
  );
}

function ReservePreview() {
  return (
    <section className="relative isolate overflow-hidden bg-secondary/40 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center">
        <div className="overflow-hidden rounded-xl shadow-xl">
          <img src={IMAGES.interior} alt="Roma dining room" className="h-80 w-full object-cover" loading="lazy" />
        </div>
        <div>
          <SectionEyebrow>Reservations</SectionEyebrow>
          <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">
            Reserve Your <span className="italic text-primary">Table</span>
          </h2>
          <p className="mt-6 text-muted-foreground">
            Whether it's a quiet date night, a family celebration, or a special occasion — we'll save the perfect seat for you.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/reserve">Reserve a Table</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-gold text-foreground hover:bg-gold hover:text-charcoal">
              <a href="tel:+19318022011"><Phone className="mr-2 h-4 w-4" /> Call (931) 802-2011</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactPreview() {
  return (
    <section className="bg-background py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6">
        <div className="text-center">
          <SectionEyebrow>Visit Us</SectionEyebrow>
          <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">Come Find Us</h2>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-3">
          {[
            { Icon: MapPin, title: "Address", lines: ["3402 Cainlo Dr Suite 500", "Clarksville, TN 37042"] },
            { Icon: Phone, title: "Phone", lines: ["+1 (931) 802-2011"] },
            { Icon: Clock, title: "Hours", lines: ["Open Daily", "Closes at 9 PM"] },
          ].map(({ Icon, title, lines }) => (
            <div key={title} className="flex gap-4 rounded-xl border border-border bg-card p-6">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div>
                <div className="font-display text-lg">{title}</div>
                {lines.map((l) => <div key={l} className="text-sm text-muted-foreground">{l}</div>)}
              </div>
            </div>
          ))}
        </div>
        <div className="mt-10 text-center">
          <ViewMoreLink to="/contact">View Map & Directions</ViewMoreLink>
        </div>
      </div>
    </section>
  );
}
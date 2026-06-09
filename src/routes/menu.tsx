import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { MENU, IMAGES, type MenuCategory } from "@/lib/restaurant-data";

export const Route = createFileRoute("/menu")({
  head: () => ({
    meta: [
      { title: "Menu — Roma Italian Restaurant, Clarksville TN" },
      { name: "description", content: "Browse our full menu: appetizers, handmade pasta, wood-fired pizza, desserts and drinks — crafted with authentic Italian recipes." },
      { property: "og:title", content: "Roma Menu — Authentic Italian in Clarksville" },
      { property: "og:description", content: "Handmade pasta, wood-fired pizza, classic Italian appetizers and desserts." },
      { property: "og:image", content: IMAGES.pasta },
    ],
  }),
  component: MenuPage,
});

function MenuPage() {
  const categories = Object.keys(MENU) as MenuCategory[];
  const [active, setActive] = useState<MenuCategory>("Pasta");
  const data = MENU[active];
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Our Menu"
        title={<>A Menu <span className="italic text-gold">Crafted with Love</span></>}
        subtitle="From rustic appetizers to slow-cooked classics — explore every dish on our table."
        image={IMAGES.pasta}
      />
      <section className="bg-secondary/50 py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((c) => (
              <button
                key={c}
                onClick={() => setActive(c)}
                className={`rounded-full border px-5 py-2 text-sm font-medium transition-all ${
                  active === c
                    ? "border-primary bg-primary text-primary-foreground"
                    : "border-border bg-background text-foreground hover:border-gold"
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {data.items.map((item) => (
              <article key={item.name} className="group overflow-hidden rounded-xl border border-border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={data.image} alt={item.name} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
                <div className="p-6">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl">{item.name}</h3>
                    <span className="font-display text-lg text-primary">{item.price}</span>
                  </div>
                  <p className="mt-2 text-sm text-muted-foreground">{item.desc}</p>
                  <Button
                    variant="ghost"
                    className="mt-4 h-auto p-0 text-sm font-medium text-primary hover:bg-transparent hover:text-primary/80"
                    onClick={() => toast.success(`${item.name} added — finish your order at checkout.`)}
                  >
                    Order →
                  </Button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 text-center">
            <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
              <Link to="/reserve">Reserve a Table</Link>
            </Button>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

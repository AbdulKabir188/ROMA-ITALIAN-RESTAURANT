import { createFileRoute } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { REVIEWS, IMAGES } from "@/lib/restaurant-data";

export const Route = createFileRoute("/reviews")({
  head: () => ({
    meta: [
      { title: "Reviews — Roma Italian Restaurant, Clarksville TN" },
      { name: "description", content: "Read what guests love about Roma Italian Restaurant — 4.9★ average from 200+ reviews in Clarksville, TN." },
      { property: "og:title", content: "Reviews — Roma Italian Restaurant" },
      { property: "og:description", content: "4.9★ from 200+ guests — authentic flavor, warm hospitality." },
      { property: "og:image", content: IMAGES.interior },
    ],
  }),
  component: ReviewsPage,
});

function ReviewsPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Guest Reviews"
        title={<>Loved by <span className="italic text-gold">Clarksville</span></>}
        subtitle="4.9★ across 200+ reviews — here's what our guests are saying."
        image={IMAGES.interior}
      />
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {REVIEWS.map((r) => (
              <article key={r.name} className="rounded-2xl border border-border bg-card p-8 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl">
                <div className="flex gap-1 text-gold">
                  {Array.from({ length: r.rating }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-5 font-serif text-lg italic leading-relaxed text-foreground/90">
                  "{r.text}"
                </blockquote>
                <div className="mt-5 font-display text-base text-primary">— {r.name}</div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
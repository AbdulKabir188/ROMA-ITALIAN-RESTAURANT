import { createFileRoute, Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { SiteLayout, PageHeader, SectionEyebrow } from "@/components/site/SiteLayout";
import { IMAGES } from "@/lib/restaurant-data";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Roma Italian Restaurant — Clarksville, TN" },
      { name: "description", content: "Our story: family-rooted Italian recipes, fresh pasta rolled in-house, and warm hospitality in Clarksville, TN." },
      { property: "og:title", content: "About Roma Italian Restaurant" },
      { property: "og:description", content: "Traditions from Rome, plated daily in Clarksville, Tennessee." },
      { property: "og:image", content: IMAGES.chef },
    ],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Our Story"
        title={<>A Taste of Italy, Right Here in <span className="italic text-gold">Clarksville</span></>}
        subtitle="Family-rooted recipes from Rome, prepared fresh every service."
        image={IMAGES.interior}
      />
      <section className="bg-background py-24 md:py-32">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:items-center">
          <div className="relative">
            <img src={IMAGES.chef} alt="Roma chef plating pasta" className="w-full rounded-lg object-cover shadow-2xl" />
            <div className="absolute -bottom-8 -right-4 hidden w-64 rounded-lg border border-gold/40 bg-cream p-6 shadow-xl md:block">
              <div className="font-display text-3xl text-primary">Since Day One</div>
              <p className="mt-2 text-sm text-muted-foreground">Family-rooted recipes from Rome, prepared fresh every service.</p>
            </div>
          </div>
          <div>
            <SectionEyebrow>Who We Are</SectionEyebrow>
            <h2 className="mt-5 font-display text-4xl text-balance md:text-5xl">More than a restaurant — a <span className="italic text-primary">family table</span></h2>
            <p className="mt-6 text-base leading-relaxed text-muted-foreground">
              At Roma, every dish carries a story — recipes handed down through generations, simmered slowly, plated with care. We bring the soul of the Italian table to Tennessee: fresh pasta rolled in-house, sauces built from sun-ripened tomatoes, and warm hospitality that makes you feel at home from the first hello.
            </p>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Our chefs trained in Italy, and our service team treats every guest like family. Whether it's a quiet weeknight dinner or a celebration with loved ones, we're honored to be part of your story.
            </p>
            <div className="mt-10 grid grid-cols-2 gap-6">
              {[
                { t: "Authentic Recipes", d: "Traditions from Rome, plated daily." },
                { t: "Fresh Ingredients", d: "Sourced locally and from Italy." },
                { t: "Family Atmosphere", d: "Warm, welcoming, unhurried." },
                { t: "Skilled Culinary Team", d: "Italian-trained chefs at the helm." },
              ].map((f) => (
                <div key={f.t} className="border-l-2 border-gold/70 pl-4">
                  <div className="font-display text-lg">{f.t}</div>
                  <p className="mt-1 text-sm text-muted-foreground">{f.d}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90"><Link to="/reserve">Reserve a Table</Link></Button>
              <Button asChild variant="outline" className="border-gold text-foreground hover:bg-gold hover:text-charcoal"><Link to="/menu">View Menu</Link></Button>
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}

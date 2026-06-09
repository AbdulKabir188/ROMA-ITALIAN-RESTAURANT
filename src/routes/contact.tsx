import { createFileRoute } from "@tanstack/react-router";
import { MapPin, Phone, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { IMAGES } from "@/lib/restaurant-data";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact & Location — Roma Italian Restaurant, Clarksville TN" },
      { name: "description", content: "Find Roma Italian Restaurant in Clarksville, TN. Address, phone, hours, and directions." },
      { property: "og:title", content: "Contact — Roma Italian Restaurant" },
      { property: "og:description", content: "3402 Cainlo Dr Suite 500, Clarksville, TN. Open daily until 9 PM." },
      { property: "og:image", content: IMAGES.interior },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="Visit Us" title={<>Come Find <span className="italic text-gold">Us</span></>} subtitle="3402 Cainlo Dr Suite 500 · Clarksville, TN 37042" image={IMAGES.interior} />
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-3">
            <div className="lg:col-span-1 space-y-6">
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
              <div className="flex gap-3">
                <Button asChild className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90">
                  <a href="tel:+19318022011"><Phone className="mr-2 h-4 w-4" /> Call</a>
                </Button>
                <Button asChild variant="outline" className="flex-1 border-gold text-foreground hover:bg-gold hover:text-charcoal">
                  <a href="https://maps.google.com/?q=3402+Cainlo+Dr+Suite+500+Clarksville+TN+37042" target="_blank" rel="noreferrer">
                    <MapPin className="mr-2 h-4 w-4" /> Directions
                  </a>
                </Button>
              </div>
            </div>
            <div className="overflow-hidden rounded-xl border border-border shadow-lg lg:col-span-2 min-h-[400px]">
              <iframe
                title="Roma Italian Restaurant location"
                src="https://www.google.com/maps?q=3402+Cainlo+Dr+Suite+500+Clarksville+TN+37042&output=embed"
                loading="lazy"
                className="h-full min-h-[400px] w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { GALLERY, IMAGES } from "@/lib/restaurant-data";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Roma Italian Restaurant, Clarksville TN" },
      { name: "description", content: "Photos of our dining room, chef-crafted dishes, and warm moments at Roma Italian Restaurant in Clarksville, TN." },
      { property: "og:title", content: "Gallery — Roma Italian Restaurant" },
      { property: "og:description", content: "A look inside Roma — food, room, and the people who make it home." },
      { property: "og:image", content: IMAGES.interior },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <SiteLayout>
      <PageHeader eyebrow="Gallery" title={<>Moments at <span className="italic text-gold">Roma</span></>} subtitle="A look inside our dining room and onto our plates." image={IMAGES.interior} />
      <section className="bg-background py-20 md:py-28">
        <div className="mx-auto max-w-7xl px-6">
          <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
            {GALLERY.map((src, i) => (
              <button
                key={i}
                onClick={() => setOpen(src)}
                className="mb-4 block w-full overflow-hidden rounded-lg break-inside-avoid focus:outline-none focus:ring-2 focus:ring-gold"
              >
                <img
                  src={src}
                  alt={`Roma gallery ${i + 1}`}
                  loading="lazy"
                  className={`w-full object-cover transition-transform duration-700 hover:scale-105 ${i % 3 === 0 ? "aspect-[3/4]" : i % 3 === 1 ? "aspect-square" : "aspect-[4/5]"}`}
                />
              </button>
            ))}
          </div>
        </div>
        <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
          <DialogContent className="max-w-4xl border-none bg-charcoal p-0">
            {open && <img src={open} alt="Gallery preview" className="w-full rounded-lg object-contain" />}
          </DialogContent>
        </Dialog>
      </section>
    </SiteLayout>
  );
}
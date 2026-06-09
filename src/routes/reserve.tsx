import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { SiteLayout, PageHeader } from "@/components/site/SiteLayout";
import { IMAGES } from "@/lib/restaurant-data";

export const Route = createFileRoute("/reserve")({
  head: () => ({
    meta: [
      { title: "Reservations — Roma Italian Restaurant, Clarksville TN" },
      { name: "description", content: "Reserve your table at Roma Italian Restaurant in Clarksville, TN. Date night, family dinners, and celebrations welcome." },
      { property: "og:title", content: "Reserve a Table — Roma Italian" },
      { property: "og:description", content: "We'll save the perfect seat for you." },
      { property: "og:image", content: IMAGES.interior },
    ],
  }),
  component: ReservePage,
});

function Field({ label, id, full, children }: { label: string; id: string; full?: boolean; children: React.ReactNode }) {
  return (
    <div className={full ? "md:col-span-2" : ""}>
      <Label htmlFor={id} className="text-xs uppercase tracking-wider text-muted-foreground">{label}</Label>
      <div className="mt-2">{children}</div>
    </div>
  );
}

function ReservePage() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", date: "", time: "", guests: "2", notes: "" });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.date || !form.time) {
      toast.error("Please fill in name, phone, date, and time.");
      return;
    }
    toast.success(`Thank you, ${form.name}! Your table for ${form.guests} on ${form.date} at ${form.time} is requested. We'll confirm shortly.`);
    setForm({ name: "", phone: "", email: "", date: "", time: "", guests: "2", notes: "" });
  };
  const upd = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm({ ...form, [k]: e.target.value });

  return (
    <SiteLayout>
      <PageHeader
        eyebrow="Reservations"
        title={<>Reserve Your <span className="italic text-gold">Table</span></>}
        subtitle="Whether it's a quiet date night, a family celebration, or a special occasion — we'll save the perfect seat for you."
        image={IMAGES.interior}
      />
      <section className="bg-secondary/40 py-20 md:py-28">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-xl shadow-xl">
            <img src={IMAGES.interior} alt="Roma dining room" className="h-full max-h-[520px] w-full object-cover" loading="lazy" />
          </div>
          <form onSubmit={submit} className="rounded-2xl border border-border bg-card p-8 shadow-xl md:p-10">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <Field label="Name" id="name"><Input id="name" value={form.name} onChange={upd("name")} placeholder="Your name" required /></Field>
              <Field label="Phone" id="phone"><Input id="phone" type="tel" value={form.phone} onChange={upd("phone")} placeholder="(931) 555-0000" required /></Field>
              <Field label="Email" id="email" full><Input id="email" type="email" value={form.email} onChange={upd("email")} placeholder="you@example.com" /></Field>
              <Field label="Date" id="date"><Input id="date" type="date" value={form.date} onChange={upd("date")} required /></Field>
              <Field label="Time" id="time"><Input id="time" type="time" value={form.time} onChange={upd("time")} required /></Field>
              <Field label="Guests" id="guests" full>
                <Input id="guests" type="number" min="1" max="20" value={form.guests} onChange={upd("guests")} />
              </Field>
              <Field label="Special Requests" id="notes" full>
                <Textarea id="notes" value={form.notes} onChange={upd("notes")} placeholder="Allergies, occasion, seating preferences…" rows={3} />
              </Field>
            </div>
            <Button type="submit" size="lg" className="mt-6 w-full bg-primary text-primary-foreground hover:bg-primary/90">
              Confirm Reservation
            </Button>
          </form>
        </div>
      </section>
    </SiteLayout>
  );
}
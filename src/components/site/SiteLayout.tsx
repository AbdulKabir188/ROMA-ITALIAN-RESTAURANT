import { useState, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Phone, Menu as MenuIcon, X, Instagram, Facebook, Twitter, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";
import { NAV } from "@/lib/restaurant-data";

export function Logo({ className = "", dark = false }: { className?: string; dark?: boolean }) {
  return (
    <Link to="/" className={`flex items-center gap-2 ${className}`}>
      <span className="grid h-10 w-10 place-items-center rounded-full border border-gold/60 text-gold font-display text-lg italic">R</span>
      <span className={`font-display text-xl tracking-wide ${dark ? "text-cream" : ""}`}>
        Roma <span className="text-gold italic">Italian Restaurant</span>
      </span>
    </Link>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 lg:flex">
          {NAV.map((n) => (
            <Link
              key={n.to}
              to={n.to}
              className="text-sm font-medium text-foreground/80 transition-colors hover:text-primary"
              activeProps={{ className: "text-primary" }}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-3 lg:flex">
          <a href="tel:+19318022011" className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-primary">
            <Phone className="h-4 w-4" /> (931) 802-2011
          </a>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90">
            <Link to="/reserve">Reserve</Link>
          </Button>
        </div>
        <button className="lg:hidden text-foreground" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X /> : <MenuIcon />}
        </button>
      </div>
      {open && (
        <div className="border-t border-border bg-background lg:hidden">
          <div className="flex flex-col gap-1 px-6 py-4">
            {NAV.map((n) => (
              <Link key={n.to} to={n.to} onClick={() => setOpen(false)} className="rounded-md py-2 text-foreground/80 hover:text-primary">
                {n.label}
              </Link>
            ))}
            <Button asChild className="mt-3 bg-primary text-primary-foreground">
              <Link to="/reserve" onClick={() => setOpen(false)}>Reserve a Table</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}

function Footer() {
  const [email, setEmail] = useState("");
  return (
    <footer className="border-t border-border/60 bg-charcoal text-cream/85">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-6 py-16 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo dark />
          <p className="mt-4 max-w-xs text-sm text-cream/70">
            Authentic Italian dining in the heart of Clarksville, Tennessee. Where every guest is family.
          </p>
          <div className="mt-5 flex gap-3">
            {[Instagram, Facebook, Twitter].map((I, i) => (
              <a key={i} href="#" className="grid h-9 w-9 place-items-center rounded-full border border-cream/20 transition-colors hover:bg-gold hover:text-charcoal" aria-label="social">
                <I className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
        <div>
          <div className="font-display text-lg text-cream">Quick Links</div>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.to}>
                <Link to={n.to} className="hover:text-gold">{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="font-display text-lg text-cream">Contact</div>
          <ul className="mt-4 space-y-2 text-sm text-cream/70">
            <li>3402 Cainlo Dr Suite 500</li>
            <li>Clarksville, TN 37042</li>
            <li><a href="tel:+19318022011" className="hover:text-gold">+1 (931) 802-2011</a></li>
            <li>Open Daily · Closes 9 PM</li>
          </ul>
        </div>
        <div>
          <div className="font-display text-lg text-cream">Newsletter</div>
          <p className="mt-4 text-sm text-cream/70">Seasonal specials and chef's picks, monthly.</p>
          <form
            onSubmit={(e) => { e.preventDefault(); if (!email) return; toast.success("Grazie! You're on the list."); setEmail(""); }}
            className="mt-4 flex gap-2"
          >
            <Input value={email} onChange={(e) => setEmail(e.target.value)} type="email" placeholder="you@example.com" className="border-cream/20 bg-cream/5 text-cream placeholder:text-cream/40" />
            <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">Join</Button>
          </form>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 py-6 text-xs text-cream/60 md:flex-row">
          <div>© {new Date().getFullYear()} Roma Italian Restaurant. All rights reserved.</div>
          <div className="flex items-center gap-1">Made with <Heart className="h-3 w-3 fill-primary text-primary" /> in Clarksville</div>
        </div>
      </div>
    </footer>
  );
}

export function SectionEyebrow({ children }: { children: ReactNode }) {
  return <span className="gold-eyebrow">{children}</span>;
}

export function PageHeader({ eyebrow, title, subtitle, image }: { eyebrow: string; title: ReactNode; subtitle?: string; image: string }) {
  return (
    <section className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img src={image} alt="" className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/85 via-charcoal/70 to-charcoal/90" />
      </div>
      <div className="mx-auto max-w-5xl px-6 py-28 text-center text-cream md:py-36">
        <SectionEyebrow>{eyebrow}</SectionEyebrow>
        <h1 className="mt-5 font-display text-5xl text-balance md:text-6xl">{title}</h1>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-base text-cream/80 md:text-lg">{subtitle}</p>}
      </div>
    </section>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Toaster richColors position="top-center" />
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}

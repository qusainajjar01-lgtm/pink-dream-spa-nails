import { Phone, Navigation } from "lucide-react"
import { salon } from "@/lib/salon-data"

const quickLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function Footer() {
  return (
    <footer className="border-t border-white/40 bg-luxe-soft">
      <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
        <div className="mx-auto mb-12 h-px max-w-xs hairline" />
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5 font-serif text-2xl font-semibold text-foreground">
              <span className="relative grid size-9 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-[0_6px_18px_-6px_rgba(200,90,135,0.7)]">
                P
                <span className="absolute inset-0 rounded-full border border-white/40" />
              </span>
              {salon.name}
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Nails, pedicures, lashes, waxing, and facials in a soft pink Tyler salon.
            </p>
            <p className="mt-5 font-serif text-lg italic text-primary">{salon.tagline}</p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Quick Links</p>
            <ul className="mt-4 flex flex-col gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-sm text-muted-foreground transition-colors hover:text-primary">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Get in Touch</p>
            <div className="mt-4 flex flex-wrap gap-3">
              <a
                href={salon.phoneHref}
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-[1.02]"
              >
                <Phone className="size-4" />
                {salon.phoneDisplay}
              </a>
              <a
                href={salon.googleDirections}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-card/70 px-6 py-3 text-sm font-semibold text-foreground transition-all hover:border-primary/40"
              >
                <Navigation className="size-4" />
                Directions
              </a>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">{salon.addressLine1}</p>
            <p className="text-sm text-muted-foreground">{salon.addressLine2}</p>
            <p className="mt-1 text-sm text-muted-foreground">{salon.hours}</p>
          </div>
        </div>

        <div className="mt-12 border-t border-border/60 pt-6 text-center text-xs text-muted-foreground">
          &copy; {new Date().getFullYear()} {salon.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

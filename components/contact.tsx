import { Phone, MapPin, Clock, Navigation } from "lucide-react"
import { salon } from "@/lib/salon-data"
import { Reveal } from "@/components/reveal"

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow center justify-center text-primary">Visit Us</p>
          <h2 className="mt-5 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground text-balance sm:text-5xl">
            Come Say <span className="italic rose-text">Hello</span>
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Stop by on South Broadway or call ahead before you come in.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <Reveal>
            <div className="flex h-full flex-col gap-5 rounded-[2rem] glass-pink p-8">
              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-card text-primary shadow-sm">
                  <Phone className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Phone</p>
                  <a href={salon.phoneHref} className="font-serif text-2xl font-semibold text-foreground hover:text-primary">
                    {salon.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-card text-primary shadow-sm">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Address</p>
                  <p className="text-lg font-medium text-foreground">{salon.addressLine1}</p>
                  <p className="text-lg font-medium text-foreground">{salon.addressLine2}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-card text-primary shadow-sm">
                  <Clock className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">Hours</p>
                  <p className="text-lg font-medium text-foreground">{salon.hours}</p>
                  <p className="mt-1 text-sm text-muted-foreground">Walk-ins and appointments welcome.</p>
                </div>
              </div>

              <div className="mt-auto flex flex-col gap-3 pt-2 sm:flex-row">
                <a
                  href={salon.phoneHref}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg transition-all hover:scale-[1.02]"
                >
                  <Phone className="size-4" />
                  Call Now
                </a>
                <a
                  href={salon.googleDirections}
                  target="_blank"
                  rel="noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-full border border-border bg-card/70 px-6 py-3.5 text-sm font-semibold text-foreground backdrop-blur transition-colors hover:border-primary/40"
                >
                  <Navigation className="size-4" />
                  Directions
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <div className="relative h-full min-h-[22rem] overflow-hidden rounded-[2rem] border border-border/70 bg-secondary/30 shadow-sm">
              <iframe
                title="Map to Pink Dream Spa & Nails"
                src={salon.googleMapEmbed}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[22rem] w-full border-0 grayscale-[10%]"
              />
              <div className="pointer-events-none absolute inset-x-4 bottom-4 rounded-2xl bg-card/85 p-4 text-center shadow-lg backdrop-blur">
                <p className="font-serif text-lg font-semibold text-foreground">Pink Dream Spa &amp; Nails</p>
                <p className="text-xs text-muted-foreground">{salon.address}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

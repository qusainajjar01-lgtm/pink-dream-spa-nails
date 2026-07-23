import Image from "next/image"
import { Phone, Sparkles, Calendar, MapPin, Navigation } from "lucide-react"
import { salon } from "@/lib/salon-data"
import { Reveal } from "@/components/reveal"

const trustBadges = [
  { icon: Sparkles, label: "Nails • Spa • Beauty" },
  { icon: Calendar, label: "Walk-ins Welcome" },
  { icon: MapPin, label: "Tyler, TX" },
]

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-luxe pt-32 pb-20 sm:pt-40 lg:pb-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-28 top-4 size-80 rounded-full bg-blush/35 blur-3xl animate-drift" />
        <div className="absolute right-0 top-24 size-[26rem] rounded-full bg-secondary/45 blur-3xl animate-float-soft [animation-delay:2s]" />
        <div className="absolute bottom-0 left-1/3 size-80 rounded-full bg-rosegold/25 blur-3xl animate-drift [animation-delay:4s]" />
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, color-mix(in oklch, var(--deep-rose) 10%, transparent) 1px, transparent 0)",
            backgroundSize: "26px 26px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 30%, black, transparent 75%)",
          }}
        />
      </div>

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1.02fr_0.98fr] lg:gap-12 lg:px-8">
        <div className="text-center lg:text-left">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full glass-pink px-5 py-2.5 text-xs font-semibold tracking-wide text-primary glow-soft">
              <Sparkles className="size-4" />
              Pink, polished, and ready for you
            </span>
          </Reveal>

          <Reveal delay={100}>
            <h1 className="mt-7 font-serif text-[2.85rem] font-medium leading-[1.02] tracking-[-0.02em] text-foreground text-balance sm:text-6xl lg:text-[5.15rem]">
              Step Into Your
              <span className="mt-1 block">
                <span className="gold-text italic">Pink Dream</span>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="mx-auto mt-7 max-w-xl text-pretty text-lg leading-relaxed text-muted-foreground lg:mx-0">
              A pretty Tyler nail salon for clean manicures, spa pedicures, acrylic sets, lashes, waxing, and a calm
              beauty break on South Broadway.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="mt-9 flex flex-col items-center gap-3 sm:flex-row lg:items-start lg:justify-start sm:justify-center">
              <a
                href={salon.phoneHref}
                className="group flex w-full items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-[0_18px_40px_-12px_rgba(200,90,135,0.65)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_22px_55px_-12px_rgba(200,90,135,0.75)] sm:w-auto"
              >
                <Phone className="size-5 transition-transform duration-300 group-hover:-rotate-12" />
                Call {salon.phoneDisplay}
              </a>
              <a
                href={salon.googleDirections}
                target="_blank"
                rel="noreferrer"
                className="group flex w-full items-center justify-center gap-2 rounded-full border border-primary/25 bg-card/70 px-8 py-4 text-base font-semibold text-foreground backdrop-blur transition-all duration-300 hover:border-primary/50 hover:bg-card sm:w-auto"
              >
                <Navigation className="size-5 text-primary transition-transform duration-300 group-hover:translate-x-0.5" />
                Directions
              </a>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-9 flex flex-wrap justify-center gap-3 lg:justify-start">
              {trustBadges.map((badge) => (
                <span
                  key={badge.label}
                  className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/65 px-4 py-2 text-sm font-medium text-muted-foreground shadow-sm backdrop-blur"
                >
                  <badge.icon className="size-4 text-primary" />
                  {badge.label}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={500}>
            <div className="mt-10 max-w-xl rounded-3xl border border-primary/15 bg-white/55 p-4 text-left shadow-sm backdrop-blur lg:max-w-lg">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-2xl bg-blush/35 text-primary">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-foreground">Now in Tyler</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {salon.addressLine1}<br />
                    {salon.addressLine2}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={250} className="relative">
          <div className="relative mx-auto max-w-sm lg:max-w-[85%]">
            <div className="pointer-events-none absolute -inset-5 -z-10 rounded-[3rem] border border-primary/15 animate-spin-slow" />
            <div className="pointer-events-none absolute -right-6 -top-6 size-24 rounded-full border border-rosegold/30 animate-float-soft" />

            <div className="group overflow-hidden rounded-[2.75rem] border border-white/70 bg-blush/20 p-3 shadow-[0_28px_60px_-20px_rgba(200,90,135,0.45)] glow-rose">
              <Image
                src="/images/hero-nails-pink.jpeg"
                alt="Pink Dream Spa & Nails manicure preview"
                width={736}
                height={1104}
                priority
                className="aspect-[3/4] w-full rounded-[2rem] object-contain transition-transform duration-[1200ms] group-hover:scale-[1.035]"
              />
            </div>

            <div className="absolute -bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-3 rounded-3xl glass px-5 py-4 shadow-xl sm:left-10 sm:translate-x-0">
              <span className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground">
                <Sparkles className="size-5" />
              </span>
              <div>
                <p className="font-serif text-lg font-semibold leading-none text-foreground">Fresh Sets Daily</p>
                <p className="mt-1 text-xs text-muted-foreground">Bring your inspo or choose your shade</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import Image from "next/image"
import { Sparkles, ShieldCheck, Flower2, Heart, Star, MapPin } from "lucide-react"
import { Reveal } from "@/components/reveal"
import { salon } from "@/lib/salon-data"

const reasons = [
  { icon: ShieldCheck, title: "Clean, Comfortable Salon" },
  { icon: Sparkles, title: "Careful Nail Work" },
  { icon: Flower2, title: "Relaxing Pedicure Options" },
  { icon: Heart, title: "Friendly Service" },
  { icon: Star, title: "Pretty Everyday Results" },
  { icon: MapPin, title: "Easy Tyler Location" },
]

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="relative">
              <div className="group overflow-hidden rounded-[2.5rem] border border-card/60 glow-rose">
                <Image
                  src="/images/about-salon.png"
                  alt="Pink Dream Spa & Nails storefront in Tyler"
                  width={720}
                  height={780}
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                />
              </div>
              <div className="absolute -right-3 -top-3 rounded-3xl glass-pink px-5 py-4 shadow-xl sm:-right-6">
                <p className="font-serif text-3xl font-semibold text-primary">Tyler</p>
                <p className="text-xs font-medium text-muted-foreground">South Broadway</p>
              </div>
            </div>
          </Reveal>

          <Reveal delay={150}>
            <p className="eyebrow text-primary">About Us</p>
            <h2 className="mt-5 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground text-balance sm:text-5xl">
              Welcome to <span className="italic gold-text">Pink Dream</span> Spa &amp; Nails
            </h2>
            <div className="mt-6 hairline w-24" />
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              Pink Dream Spa &amp; Nails is a local Tyler beauty salon for nails, pedicures, lashes, waxing,
              and facials. The look is soft and pink, but the feeling is simple: friendly service, clean work,
              and a calm place to take care of yourself.
            </p>
            <p className="mt-4 text-pretty text-base leading-relaxed text-muted-foreground">
              You can find us at <span className="font-semibold text-foreground">{salon.address}</span>.
            </p>

            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              {reasons.map((reason) => (
                <div
                  key={reason.title}
                  className="flex items-center gap-3 rounded-2xl border border-border/70 bg-card/60 px-4 py-3.5 backdrop-blur transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_16px_35px_-24px_rgba(200,90,135,0.5)]"
                >
                  <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-blush/35 text-primary">
                    <reason.icon className="size-4.5" />
                  </span>
                  <span className="text-sm font-medium text-foreground">{reason.title}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

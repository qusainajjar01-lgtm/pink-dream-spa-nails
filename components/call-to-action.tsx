import { Phone, Navigation } from "lucide-react"
import { salon } from "@/lib/salon-data"
import { Reveal } from "@/components/reveal"

export function CallToAction() {
  return (
    <section className="relative px-5 py-16 lg:px-8 lg:py-24">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-primary px-6 py-16 text-center shadow-2xl sm:px-12">
          <div className="pointer-events-none absolute inset-0">
            <div className="absolute -left-16 -top-16 size-64 rounded-full bg-blush/40 blur-3xl animate-float-soft" />
            <div className="absolute -bottom-20 -right-10 size-72 rounded-full bg-rosegold/40 blur-3xl animate-drift" />
          </div>

          <div className="relative mx-auto max-w-2xl rounded-[2rem] glass px-6 py-12 sm:px-10">
            <p className="eyebrow center justify-center text-primary">Ready When You Are</p>
            <h2 className="mt-5 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground text-balance sm:text-5xl">
              Need a fresh set or a <span className="italic gold-text">pink reset?</span>
            </h2>
            <p className="mt-5 text-pretty text-lg leading-relaxed text-muted-foreground">
              Call the salon or get directions to our Tyler location.
            </p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={salon.phoneHref}
                className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-[0_18px_45px_-12px_rgba(200,90,135,0.7)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_24px_55px_-12px_rgba(200,90,135,0.8)]"
              >
                <Phone className="size-5 transition-transform duration-300 group-hover:-rotate-12" />
                Call {salon.phoneDisplay}
              </a>
              <a
                href={salon.googleDirections}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-full border border-primary/20 bg-card/70 px-8 py-4 text-base font-semibold text-foreground transition-all duration-300 hover:border-primary/45 hover:bg-card"
              >
                <Navigation className="size-5 text-primary" />
                Directions
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { salon } from "@/lib/salon-data"
import { Reveal } from "@/components/reveal"

const features = [
  {
    title: "Spa Pedicures",
    copy: "Relaxing foot care, warm soak moments, polish, and the softer spa feeling clients come back for.",
    image: "/images/signature-pedicure.png",
  },
  {
    title: "Acrylic & Gel Sets",
    copy: "Length, shape, color, and details finished to match your style.",
    image: "/images/signature-acrylic.png",
  },
  {
    title: "Lashes & Beauty",
    copy: "Lash lifts, beauty services, waxing, and facials for a polished finishing touch.",
    image: "/images/signature-lash.png",
  },
]

export function Signature() {
  return (
    <section className="relative overflow-hidden bg-luxe-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow center justify-center text-primary">Featured</p>
          <h2 className="mt-5 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground text-balance sm:text-5xl">
            Choose Your <span className="italic gold-text">Pink Dream</span> Moment
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Real nail work, relaxing spa care, and beauty details from our Tyler salon.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {features.map((feature, i) => (
            <Reveal key={feature.title} delay={i * 120}>
              <article className="group relative h-[26rem] overflow-hidden rounded-[2rem] border border-card/60 shadow-lg transition-all duration-500 hover:-translate-y-1.5 hover:shadow-[0_28px_70px_-26px_rgba(200,90,135,0.55)]">
                <Image
                  src={feature.image || "/placeholder.svg"}
                  alt={feature.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/78 via-foreground/20 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-7 text-card">
                  <h3 className="font-serif text-2xl font-semibold text-balance">{feature.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-card/85">{feature.copy}</p>
                  <a
                    href={salon.phoneHref}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-card/95 px-5 py-2.5 text-sm font-semibold text-foreground transition-all duration-300 hover:gap-3 hover:bg-card"
                  >
                    Call to Book
                    <ArrowRight className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

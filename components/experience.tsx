import { Gem, Waves, Sparkles, HeartHandshake } from "lucide-react"
import { Reveal } from "@/components/reveal"

const cards = [
  {
    icon: Gem,
    title: "Dreamy Nail Designs",
    copy: "From soft everyday sets to bold statement art, finished with flawless detail.",
  },
  {
    icon: Waves,
    title: "Relaxing Pedicures",
    copy: "Sink into spa comfort with warm soaks, scrubs, and soothing massage.",
  },
  {
    icon: Sparkles,
    title: "Spa-Level Care",
    copy: "Premium products and gentle techniques for results that feel as good as they look.",
  },
  {
    icon: HeartHandshake,
    title: "Friendly Professional Team",
    copy: "A warm, welcoming team dedicated to making every visit personal.",
  },
]

export function Experience() {
  return (
    <section className="relative bg-luxe-soft py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow center justify-center text-primary">Why Pink Dream</p>
          <h2 className="mt-5 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground text-balance sm:text-5xl">
            Beauty That Feels <span className="italic rose-text">Effortless</span>
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-pretty leading-relaxed text-muted-foreground">
            Every service is a small ritual — thoughtfully designed to leave you polished, relaxed, and glowing.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, i) => (
            <Reveal key={card.title} delay={i * 120}>
              <article className="group relative h-full overflow-hidden rounded-[1.75rem] glass-pink p-7 transition-all duration-500 hover:-translate-y-2.5 hover:shadow-[0_30px_60px_-22px_rgba(200,90,135,0.5)]">
                <span className="pointer-events-none absolute right-5 top-4 font-serif text-5xl font-semibold text-primary/10 transition-colors duration-500 group-hover:text-primary/20">
                  0{i + 1}
                </span>
                <span className="grid size-14 place-items-center rounded-2xl bg-card text-primary shadow-sm transition-all duration-500 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                  <card.icon className="size-7" />
                </span>
                <h3 className="mt-6 font-serif text-2xl font-semibold text-foreground">{card.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{card.copy}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

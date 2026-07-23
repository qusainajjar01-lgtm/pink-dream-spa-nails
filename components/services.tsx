"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { serviceCategories } from "@/lib/salon-data"
import { Reveal } from "@/components/reveal"

export function Services() {
  const [active, setActive] = useState(serviceCategories[0].id)
  const category = serviceCategories.find((c) => c.id === active) ?? serviceCategories[0]

  return (
    <section id="services" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-20 size-96 -translate-x-1/2 rounded-full bg-secondary/30 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow center justify-center text-primary">Our Menu</p>
          <h2 className="mt-5 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground text-balance sm:text-5xl">
            Services, Prices &amp; <span className="italic rose-text">Beauty</span> Options
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            Tap a category to browse our nail, spa, lash, waxing, and facial services.
          </p>
        </Reveal>

        {/* Category tabs */}
        <Reveal delay={100}>
          <div className="mt-12 flex flex-wrap justify-center gap-2.5">
            {serviceCategories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActive(cat.id)}
                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-300 ${
                  active === cat.id
                    ? "bg-primary text-primary-foreground shadow-[0_12px_28px_-10px_rgba(200,90,135,0.7)] scale-105"
                    : "glass text-muted-foreground hover:text-primary hover:-translate-y-0.5"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Service cards */}
        <div className="mx-auto mt-10 max-w-4xl">
          <p className="text-center font-serif text-2xl font-medium text-foreground">{category.label}</p>
          <p className="mt-1 text-center text-sm text-muted-foreground">{category.blurb}</p>

          {(() => {
            // Group items by their optional `group` field. Items without a group
            // render under a single unlabeled group (backward-compatible).
            const groups: { label: string | null; items: typeof category.items }[] = []
            for (const item of category.items) {
              const label = item.group ?? null
              const existing = groups.find((g) => g.label === label)
              if (existing) existing.items.push(item)
              else groups.push({ label, items: [item] })
            }

            return groups.map((groupBlock, gi) => (
              <div key={groupBlock.label ?? `group-${gi}`} className={gi === 0 ? "mt-8" : "mt-10"}>
                {groupBlock.label && (
                  <h4 className="mb-4 text-center font-serif text-xl font-medium rose-text">{groupBlock.label}</h4>
                )}
                <div className="grid gap-4 sm:grid-cols-2">
                  {groupBlock.items.map((item, i) => (
                    <article
                      key={`${groupBlock.label ?? "x"}-${item.name}-${i}`}
                      className="reveal is-visible group flex items-start justify-between gap-4 rounded-2xl border border-border/70 bg-card/70 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_-22px_rgba(200,90,135,0.5)]"
                      style={{ animationDelay: `${i * 60}ms` }}
                    >
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-medium text-foreground">{item.name}</h3>
                          {item.popular && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-blush/40 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                              <Star className="size-3 fill-current" />
                              Popular
                            </span>
                          )}
                        </div>
                        {item.description && (
                          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                        )}
                      </div>
                      <span className="shrink-0 font-serif text-xl font-semibold text-primary">{item.price}</span>
                    </article>
                  ))}
                </div>
              </div>
            ))
          })()}
        </div>
      </div>
    </section>
  )
}

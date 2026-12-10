"use client"

import { useEffect, useState } from "react"
import { Gift, Phone, X } from "lucide-react"

const STORAGE_KEY = "pinkdream_christmas_offer_dismissed_at"
const ONE_DAY_MS = 24 * 60 * 60 * 1000

export function HappyHourPopup() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Show the Christmas offer again after the 24-hour dismissal cooldown.
    let shouldShow = true
    try {
      const last = localStorage.getItem(STORAGE_KEY)
      if (last && Date.now() - Number.parseInt(last, 10) < ONE_DAY_MS) {
        shouldShow = false
      }
    } catch {
      // localStorage unavailable — fall back to showing once this session.
    }

    if (!shouldShow) return

    const timer = setTimeout(() => {
      setOpen(true)
      requestAnimationFrame(() => setMounted(true))
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  function dismiss() {
    setMounted(false)
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()))
    } catch {
      // Ignore write failures.
    }
    // Let the exit transition play before unmounting.
    setTimeout(() => setOpen(false), 300)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="christmas-offer-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-5"
    >
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close promotion"
        onClick={dismiss}
        className={`absolute inset-0 bg-foreground/40 backdrop-blur-sm transition-opacity duration-300 ${
          mounted ? "opacity-100" : "opacity-0"
        }`}
      />

      {/* Promotion card */}
      <div
        className={`relative w-full max-w-sm overflow-hidden rounded-[2rem] bg-card text-center shadow-[0_40px_120px_-30px_rgba(200,90,135,0.45)] ring-1 ring-primary/15 transition-all duration-300 ${
          mounted ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-95 opacity-0"
        }`}
      >
        {/* Soft pink background accents */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-14 -top-16 size-52 rounded-full bg-blush/40 blur-3xl" />
          <div className="absolute -bottom-16 -right-12 size-52 rounded-full bg-primary/10 blur-3xl" />
        </div>

        {/* Close button */}
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close"
          className="absolute right-4 top-4 z-10 grid size-9 place-items-center rounded-full bg-background/70 text-muted-foreground ring-1 ring-primary/15 transition-colors duration-200 hover:bg-background hover:text-primary"
        >
          <X className="size-4" />
        </button>

        <div className="relative px-7 py-10 sm:px-8">
          <div className="mx-auto mb-4 grid size-12 place-items-center rounded-full bg-blush/60 text-primary">
            <Gift className="size-6" aria-hidden="true" />
          </div>

          <p className="eyebrow center justify-center text-primary">
            A Little Holiday Magic
          </p>

          <h2
            id="christmas-offer-title"
            className="mt-3 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground"
          >
            Christmas Special
          </h2>

          <div className="mt-6 flex flex-col items-center">
            <span className="font-serif text-6xl font-semibold leading-none text-primary">
              $60
            </span>
            <span className="mt-3 max-w-[15rem] text-sm font-semibold uppercase leading-relaxed tracking-[0.16em] text-foreground">
              Basic Acrylic Set + Pedicure
            </span>
          </div>

          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary/45 to-transparent" />

          <p className="mx-auto mt-5 max-w-xs text-pretty text-sm leading-relaxed text-muted-foreground">
            Get holiday-ready with this festive nail combo, all for one sweet price.
          </p>

          <p className="mt-3 font-serif text-lg italic text-primary">
            Treat yourself this season.
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="tel:+14304357515"
              onClick={dismiss}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-[0_18px_45px_-12px_rgba(200,90,135,0.45)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_24px_55px_-12px_rgba(200,90,135,0.55)]"
            >
              <Phone className="size-5 transition-transform duration-300 group-hover:-rotate-12" />
              Call to Book
            </a>
            <button
              type="button"
              onClick={dismiss}
              className="inline-flex items-center justify-center rounded-full border border-primary/20 bg-card/70 px-8 py-3.5 text-base font-semibold text-foreground transition-all duration-300 hover:border-primary/45 hover:bg-card"
            >
              Maybe Later
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

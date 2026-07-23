"use client"

import { useEffect, useState } from "react"
import { Phone, X } from "lucide-react"

const STORAGE_KEY = "pinkdream_happyhour_dismissed_at"
const ONE_DAY_MS = 24 * 60 * 60 * 1000

export function HappyHourPopup() {
  const [open, setOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Respect the 24-hour cooldown stored in localStorage.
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
      // Trigger the enter animation on the next frame.
      requestAnimationFrame(() => setMounted(true))
    }, 1500)

    return () => clearTimeout(timer)
  }, [])

  function dismiss() {
    setMounted(false)
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()))
    } catch {
      // ignore write failures
    }
    // Let the exit transition play before unmounting.
    setTimeout(() => setOpen(false), 300)
  }

  if (!open) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="happy-hour-title"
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

      {/* Card */}
      <div
        className={`relative w-full max-w-sm overflow-hidden rounded-[2rem] bg-card text-center shadow-[0_40px_120px_-30px_rgba(200,90,135,0.7)] ring-1 ring-primary/15 transition-all duration-300 ${
          mounted ? "translate-y-0 scale-100 opacity-100" : "translate-y-4 scale-95 opacity-0"
        }`}
      >
        {/* Soft pink glows */}
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -left-14 -top-16 size-52 rounded-full bg-blush/40 blur-3xl" />
          <div className="absolute -bottom-16 -right-12 size-52 rounded-full bg-rosegold/35 blur-3xl" />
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

        <div className="relative px-8 py-10">
          <p className="eyebrow center justify-center text-primary">Limited Time</p>

          <h2
            id="happy-hour-title"
            className="mt-4 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground"
          >
            Happy Hour
          </h2>

          <div className="mt-6 flex flex-col items-center">
            <span className="font-serif text-6xl font-semibold leading-none gold-text">$5 OFF</span>
            <span className="mt-2 text-lg font-semibold uppercase tracking-[0.28em] text-primary">
              Pedicures
            </span>
          </div>

          <div className="mx-auto mt-6 h-px w-24 bg-gradient-to-r from-transparent via-primary/45 to-transparent" />

          <div className="mt-5 space-y-1">
            <p className="text-base font-semibold text-foreground">Until 3:00 PM</p>
            <p className="text-sm text-muted-foreground">Sunday&ndash;Thursday</p>
          </div>

          <p className="mt-5 text-pretty text-base italic text-muted-foreground">
            Relax. Refresh. Save. <span className="not-italic">&#128151;</span>
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href="tel:9035212801"
              onClick={dismiss}
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground shadow-[0_18px_45px_-12px_rgba(200,90,135,0.7)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_24px_55px_-12px_rgba(200,90,135,0.8)]"
            >
              <Phone className="size-5 transition-transform duration-300 group-hover:-rotate-12" />
              Call Now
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

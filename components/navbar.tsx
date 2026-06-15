"use client"

import { useEffect, useState } from "react"
import { Phone, Menu, X } from "lucide-react"
import { salon } from "@/lib/salon-data"

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "glass border-b border-white/50 py-3 shadow-[0_10px_40px_-20px_rgba(200,90,135,0.45)]" : "py-5"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 lg:px-8">
        <a
          href="#home"
          className="group flex items-center gap-2.5 font-serif text-xl font-semibold tracking-tight text-foreground sm:text-2xl"
        >
          <span className="relative grid size-9 place-items-center rounded-full bg-primary text-primary-foreground text-sm font-bold shadow-[0_6px_18px_-6px_rgba(200,90,135,0.7)] transition-transform duration-300 group-hover:scale-110">
            P
            <span className="absolute inset-0 rounded-full border border-white/40" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-balance">{salon.name}</span>
            <span className="mt-0.5 text-[0.6rem] font-sans font-medium uppercase tracking-[0.3em] text-muted-foreground">
              Spa &amp; Nails
            </span>
          </span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative text-sm font-medium text-muted-foreground transition-colors hover:text-primary after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-primary after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={salon.phoneHref}
            className="hidden items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-[0_10px_28px_-10px_rgba(200,90,135,0.7)] transition-all duration-300 hover:scale-[1.04] hover:shadow-[0_14px_34px_-8px_rgba(200,90,135,0.8)] sm:flex"
          >
            <Phone className="size-4" />
            Call Now
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="grid size-10 place-items-center rounded-full glass text-foreground lg:hidden"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden px-5 transition-all duration-500 lg:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="mt-4 flex flex-col gap-1 rounded-3xl glass p-3">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block rounded-2xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-secondary/60"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={salon.phoneHref}
              className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-primary px-4 py-3 text-base font-semibold text-primary-foreground"
            >
              <Phone className="size-4" />
              Call {salon.phoneDisplay}
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}

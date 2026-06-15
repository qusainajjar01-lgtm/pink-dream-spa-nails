import { Phone } from "lucide-react"
import { salon } from "@/lib/salon-data"

export function MobileCallBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 pt-6 lg:hidden">
      {/* fade so content scrolls cleanly behind the bar */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent" />
      <a
        href={salon.phoneHref}
        className="relative flex items-center justify-between gap-3 rounded-full bg-primary py-2.5 pl-3 pr-5 text-primary-foreground shadow-[0_-8px_36px_-10px_rgba(200,90,135,0.65)]"
      >
        <span className="flex items-center gap-3">
          <span className="relative grid size-11 place-items-center rounded-full bg-primary-foreground/15">
            <span className="absolute inset-0 rounded-full animate-pulse-ring" />
            <Phone className="size-5" />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-[0.7rem] font-medium uppercase tracking-[0.18em] text-primary-foreground/75">
              Book Your Visit
            </span>
            <span className="font-serif text-lg font-semibold">{salon.phoneDisplay}</span>
          </span>
        </span>
        <span className="rounded-full bg-primary-foreground/15 px-4 py-2 text-sm font-semibold">Call</span>
      </a>
    </div>
  )
}

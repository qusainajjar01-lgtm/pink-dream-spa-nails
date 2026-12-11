"use client"

import { useEffect, useState } from "react"
import { HappyHourPopup } from "@/components/happy-hour-popup"
import { ChristmasPopup } from "@/components/christmas-popup"

type Promotion = "happy-hour" | "christmas"

const ROTATION_KEY = "pinkdream_promotion_last_shown"

export function PromotionPopupRotator() {
  const [promotion, setPromotion] = useState<Promotion | null>(null)

  useEffect(() => {
    // Alternate between the offers on each full page load.
    let previous: string | null = null

    try {
      previous = window.localStorage.getItem(ROTATION_KEY)
    } catch {
      // Storage may be unavailable; default to showing the Christmas offer.
    }

    const next: Promotion = previous === "christmas" ? "happy-hour" : "christmas"

    try {
      window.localStorage.setItem(ROTATION_KEY, next)
    } catch {
      // The selected promotion still displays even if storage is unavailable.
    }

    setPromotion(next)
  }, [])

  if (promotion === "christmas") return <ChristmasPopup />
  if (promotion === "happy-hour") return <HappyHourPopup />

  return null
}

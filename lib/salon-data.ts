// Salon configuration — edit here first when phone/address/hours change.
export const salon = {
  name: "Pink Dream Spa & Nails",
  phoneDisplay: "903-521-2801",
  phoneHref: "tel:+19035212801",
  tagline: "Soft. Clean. Pretty.",
  address: "4601 S Broadway Ave Ste A04A, Tyler, TX 75703",
  addressLine1: "4601 S Broadway Ave Ste A04A",
  addressLine2: "Tyler, TX 75703",
  hours: "Mon–Sat: 9:00 AM–8:00 PM • Sunday: 11:00 AM–6:00 PM",
  googleDirections:
    "https://www.google.com/maps/dir/?api=1&destination=4601%20S%20Broadway%20Ave%20Ste%20A04A%2C%20Tyler%2C%20TX%2075703",
  googleMapEmbed:
    "https://www.google.com/maps?q=4601%20S%20Broadway%20Ave%20Ste%20A04A%2C%20Tyler%2C%20TX%2075703&output=embed",
}

export type Service = {
  name: string
  price: string
  description?: string
  popular?: boolean
  group?: string
}

export type ServiceCategory = {
  id: string
  label: string
  blurb: string
  items: Service[]
}

// These are starter prices from the v0 draft. Replace with the real Pink Dream menu when ready.
export const serviceCategories: ServiceCategory[] = [
  {
    id: "pedicures",
    label: "Pedicures",
    blurb: "Foot care, polish, massage, and spa add-ons.",
    items: [
  {
    name: "Spa Pedicure",
    price: "$35",
    description: "Nail cutting, shaping & filing, lemon scrub, massage oil, cuticle grooming & trimming, foot cleaning & heel pumice, and a light massage.",
  },
  {
    name: "Deluxe Pedicure",
    price: "$45",
    description: "Pure sugar scrub, moisturizing mint mud mask, hot towel wrap, hot stone, callus removal, and massage.",
  },
  {
    name: "Premier Pedicure",
    price: "$55",
    description: "Sea salt soak, luxurious sugar scrub exfoliation, organic cream & mud masque, massage butter, hot stone, hot towel wrap, longer massage, and callus removal.",
  },
  {
    name: "Organic Deluxe Pedicure",
    price: "$65",
    description: "Therapeutic clay masque, hot stone, hot towel wrap, longer massage, callus removal, pure organic scrub, and paraffin wax.",
  },
  {
    name: "Luxury Pedicure",
    price: "$75",
    description: "CBD detox volcano crystals, CBD exfoliating sugar scrub, CBD collagen cream mask, CBD collagen massage lotion, disposable spa liner set, paraffin wax, hot towel wrap, longer massage, and callus removal.",
  },
],
  },
  {
    id: "manicures",
    label: "Manicures",
    blurb: "Simple, clean, polished hands for everyday or events.",
    items: [
      { name: "Classic Manicure", price: "$20", description: "Shape, cuticle care, massage, and polish." },
      { name: "Gel Manicure", price: "$35", description: "High-shine gel color.", popular: true },
      { name: "Spa Manicure", price: "$30", description: "A softer manicure with extra care." },
      { name: "Polish Change", price: "$12" },
    ],
  },
  {
    id: "acrylic",
    label: "Acrylic Nails",
    blurb: "Length, shape, color, and designs customized for you.",
    items: [
      { name: "Full Set Acrylic", price: "$40", popular: true },
      { name: "Acrylic Fill", price: "$30" },
      { name: "Pink & White Full Set", price: "$55" },
      { name: "Ombre Full Set", price: "$60" },
    ],
  },
  {
    id: "dip",
    label: "Dip Powder",
    blurb: "Lightweight color with a durable finish.",
    items: [
      { name: "Dip Powder Full Set", price: "$45", popular: true },
      { name: "Dip with Tips", price: "$50" },
      { name: "Dip Ombre", price: "$55" },
      { name: "Dip Removal", price: "$10" },
    ],
  },
  {
    id: "gelx",
    label: "Gel-X / Builder",
    blurb: "Modern extensions and overlays with a natural feel.",
    items: [
      { name: "Gel-X Full Set", price: "$55", popular: true },
      { name: "Builder Gel Overlay", price: "$45" },
      { name: "Gel-X Fill", price: "$40" },
      { name: "Gel-X Removal", price: "$15" },
    ],
  },
  {
    id: "addons",
    label: "Add-ons",
    blurb: "Small upgrades that make the set feel personal.",
    items: [
      { name: "Nail Art", price: "$5+" },
      { name: "Chrome / Cat Eye", price: "$10" },
      { name: "French Tip", price: "$10" },
      { name: "Rhinestones", price: "$8+" },
    ],
  },
  {
    id: "kids",
    label: "Kids Services",
    blurb: "Simple, sweet services for kids 10 and under.",
    items: [
      { name: "Kids Manicure", price: "$15" },
      { name: "Kids Pedicure", price: "$20", popular: true },
      { name: "Kids Mani + Pedi", price: "$30" },
      { name: "Polish Change", price: "$8" },
    ],
  },
  {
    id: "waxing",
    label: "Waxing",
    blurb: "Quick beauty maintenance with a clean finish.",
    items: [
      { name: "Eyebrow Wax", price: "$12", popular: true },
      { name: "Lip or Chin", price: "$8" },
      { name: "Full Face", price: "$35" },
      { name: "Underarm", price: "$20" },
    ],
  },
  {
    id: "lashes",
    label: "Eyelash Extensions",
    blurb: "Soft, pretty lashes for everyday confidence.",
    items: [
      { name: "Classic", price: "$75", group: "Cluster Eyelash Extensions" },
      { name: "Hybrid", price: "$85", group: "Cluster Eyelash Extensions" },
      { name: "Volume", price: "$125", group: "Cluster Eyelash Extensions" },
      { name: "Classic", price: "$125", group: "Individual Eyelash Extensions" },
      { name: "Hybrid", price: "$150", group: "Individual Eyelash Extensions" },
      { name: "Volume", price: "$175", group: "Individual Eyelash Extensions" },
    ],
  },
  {
    id: "facials",
    label: "Facials",
    blurb: "A fresh reset for your skin.",
    items: [
      { name: "Express Facial", price: "$40" },
      { name: "Signature Glow Facial", price: "$65", popular: true },
      { name: "Hydrating Facial", price: "$70" },
      { name: "Anti-Aging Facial", price: "$85" },
    ],
  },
]

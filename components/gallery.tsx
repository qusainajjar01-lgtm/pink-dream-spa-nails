import Image from "next/image"
import { Reveal } from "@/components/reveal"

const photos = [
  { src: "/images/gallery-1.png", alt: "Blue daisy acrylic set", span: "sm:col-span-2 sm:row-span-2" },
  { src: "/images/gallery-3.png", alt: "Red crystal nail art", span: "" },
  { src: "/images/gallery-2.png", alt: "Red French stiletto nails", span: "" },
  { src: "/images/gallery-6.png", alt: "Green French acrylic set", span: "" },
  { src: "/images/gallery-4.png", alt: "Blue and white acrylic design", span: "sm:row-span-2" },
  { src: "/images/gallery-5.png", alt: "Black and red crystal nails", span: "sm:col-span-2" },
  {
    src: "/images/gallery-7.jpg",
    alt: "Before and after lash extensions",
    span: "sm:col-span-2 sm:row-span-2",
  },
]

export function Gallery() {
  return (
    <section id="gallery" className="relative scroll-mt-24 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="eyebrow center justify-center text-primary">Gallery</p>
          <h2 className="mt-5 font-serif text-4xl font-medium tracking-[-0.02em] text-foreground text-balance sm:text-5xl">
            Made to Be <span className="italic rose-text">Seen</span>
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
            A few real sets from Pink Dream Spa & Nails — from soft everyday looks to bold statement designs.
          </p>
        </Reveal>

        <Reveal delay={100}>
          <div className="mt-12 grid auto-rows-[200px] grid-cols-2 gap-4 sm:grid-cols-4">
            {photos.map((photo) => (
              <div
                key={photo.src}
                className={`group relative overflow-hidden rounded-3xl border border-white/50 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_24px_50px_-24px_rgba(200,90,135,0.55)] ${photo.span}`}
              >
                <Image
                  src={photo.src || "/placeholder.svg"}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 640px) 50vw, 25vw"
                  className="object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/55 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <span className="absolute bottom-4 left-4 right-4 translate-y-3 text-sm font-medium text-card opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  {photo.alt}
                </span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}

import { useCallback, useEffect, useState } from "react"
import { Reveal } from "@/components/site/Reveal"
import { Container } from "@/components/site/Container"
import { GradientBackdrop } from "@/components/site/GradientBackdrop"
import { useT } from "@/lib/i18n"
import { useUi } from "@/content/ui"
import { useSeo } from "@/lib/useSeo"
import { galerie } from "@/content/galerie"

export default function Galerie() {
  const t = useT()
  const ui = useUi()
  useSeo({
    title: ui.gallery.title,
    description:
      "Einblicke in die Praxis von Dr. med. univ. (Wien) Dost Mohammad in Landshut mit Sprechzimmer, Behandlungsräumen und moderner medizinischer Ausstattung.",
    keywords: ["Praxis Galerie", "Praxisräume Landshut"],
  })

  const [active, setActive] = useState<number | null>(null)
  const close = useCallback(() => setActive(null), [])
  const show = useCallback(
    (dir: number) =>
      setActive((i) => (i === null ? i : (i + dir + galerie.length) % galerie.length)),
    [],
  )

  useEffect(() => {
    if (active === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      else if (e.key === "ArrowRight") show(1)
      else if (e.key === "ArrowLeft") show(-1)
    }
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", onKey)
    return () => {
      document.body.style.overflow = ""
      window.removeEventListener("keydown", onKey)
    }
  }, [active, close, show])

  return (
    <main className="relative overflow-hidden pt-24">
      <GradientBackdrop />
      <Container>
        <div className="py-14">
          <Reveal>
            <p className="text-base font-semibold uppercase tracking-[0.2em] text-brand">
              {ui.gallery.eyebrow}
            </p>
            <h1 className="mt-3 text-5xl font-extrabold md:text-6xl">{ui.gallery.title}</h1>
            <p className="mt-4 max-w-2xl text-xl text-body">{ui.gallery.intro}</p>
          </Reveal>

          <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3">
            {galerie.map((img, i) => (
              <Reveal key={img.src} delay={(i % 3) * 0.08} className="mb-5 break-inside-avoid">
                <button
                  type="button"
                  onClick={() => setActive(i)}
                  className="group block w-full overflow-hidden rounded-2xl border border-neutral-200/70 bg-white shadow-sm transition-all duration-300 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                >
                  <img
                    src={img.src}
                    alt={t(img.alt)}
                    loading="lazy"
                    className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>

      {active !== null && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={ui.gallery.dialog}
          onClick={close}
        >
          <button
            type="button"
            aria-label={ui.gallery.close}
            onClick={close}
            className="absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-2xl text-white transition-colors hover:bg-white/20"
          >
            ✕
          </button>
          <button
            type="button"
            aria-label={ui.gallery.prev}
            onClick={(e) => {
              e.stopPropagation()
              show(-1)
            }}
            className="absolute left-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition-colors hover:bg-white/20 sm:left-6"
          >
            ‹
          </button>
          <img
            src={galerie[active].src}
            alt={t(galerie[active].alt)}
            className="max-h-[88vh] max-w-[92vw] rounded-lg object-contain shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            aria-label={ui.gallery.next}
            onClick={(e) => {
              e.stopPropagation()
              show(1)
            }}
            className="absolute right-2 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition-colors hover:bg-white/20 sm:right-6"
          >
            ›
          </button>
        </div>
      )}
    </main>
  )
}

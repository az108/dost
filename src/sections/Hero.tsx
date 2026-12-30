import { Link } from "react-router-dom"
import { motion, useReducedMotion } from "motion/react"
import { ArrowRight, MessageCircle } from "lucide-react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Container } from "@/components/site/Container"
import { GradientBackdrop } from "@/components/site/GradientBackdrop"
import { SearchBox } from "@/components/site/SearchBox"
import { Stars } from "@/components/site/Stars"
import { useUi } from "@/content/ui"
import { CONTACT_PATH } from "@/content/praxis"
import { allDiseases } from "@/content/treatments"
import heroFoto from "@/assets/galerie/sprechzimmer-05.jpg"
import wappen from "@/assets/wappen-drdost.webp"

const diseaseCount = allDiseases().length

export function Hero() {
  const reduce = useReducedMotion()
  const ui = useUi()

  return (
    <section className="relative z-20 overflow-x-clip bg-wash pt-28 pb-16">
      <GradientBackdrop />
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-[1.15fr_1fr] lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* The practice crest, shown large once so its details read. */}
            <img
              src={wappen}
              alt="Wappen der Praxis Dr. Dost"
              width={384}
              height={493}
              className="mb-7 h-28 w-auto drop-shadow-[0_12px_24px_rgba(176,124,40,0.28)] md:h-32 lg:h-36"
            />
            <p className="text-base font-semibold uppercase tracking-[0.2em] text-info-ink">
              {ui.hero.eyebrow}
            </p>
            <h1 className="mt-4 text-5xl leading-[1.05] font-extrabold md:text-6xl lg:text-7xl">
              {ui.hero.headlineLead}{" "}
              <span className="text-brand">{ui.hero.headlineAccent}</span>.
            </h1>
            <p className="mt-6 max-w-xl text-xl text-body">{ui.hero.sub}</p>
            <div className="mt-9 flex flex-wrap items-center gap-5 sm:gap-8">
              {/* Booking keeps the brand (primary) magenta, on the left, calm. */}
              <Link
                to={CONTACT_PATH}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "h-14 rounded-full bg-brand px-9 text-lg font-semibold text-white shadow-lg shadow-brand/30 hover:bg-brand/90",
                )}
              >
                {ui.hero.book}
              </Link>
              {/* "Discover treatments" — the button we want pressed — in the
                  mint/green secondary colour with a calm, slow breathing halo (also
                  green) to draw the eye, set apart to the right by the larger gap. */}
              <span className="relative inline-flex">
                {!reduce && (
                  <motion.span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-mint"
                    animate={{ scale: [1, 1.12, 1], opacity: [0.4, 0, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                  />
                )}
                <Link
                  to="/behandlungen"
                  className={cn(
                    buttonVariants({ size: "lg" }),
                    "relative h-14 rounded-full bg-mint px-6 text-lg sm:px-9 font-semibold text-emerald-950 shadow-lg shadow-mint/30 hover:bg-mint/90",
                  )}
                >
                  {ui.hero.explore}
                </Link>
              </span>
            </div>
          </motion.div>

          <motion.div
            className="relative mx-auto w-full max-w-lg xl:max-w-2xl"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
          >
            {/* The whole photo leads to the gallery; the pill says so. */}
            <Link
              to="/galerie"
              className="group relative block rotate-1 overflow-hidden rounded-[2rem] shadow-2xl focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-brand focus-visible:ring-offset-4"
            >
              <img
                src={heroFoto}
                alt={ui.about.clinicLabel}
                width={1280}
                height={960}
                className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <span className="absolute top-4 right-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-5 py-2.5 text-base font-semibold text-brand-ink shadow-lg transition-colors group-hover:bg-brand group-hover:text-white">
                {ui.gallery.open}
                <ArrowRight className="size-4" aria-hidden="true" />
              </span>
            </Link>
            {/* Real 5-star patient reviews. From xl they float off the photo's
                two lower corners; above it the fixed header would cut them off. Narrower screens show only the second, centred
                under the photo. The section's overflow-x-clip stops any
                sideways scroll without clipping the search dropdown. */}
            {ui.hero.reviews.map((r, i) => (
              <motion.figure
                key={r.author}
                className={cn(
                  "absolute w-56 rounded-2xl bg-white/95 p-4 shadow-xl backdrop-blur",
                  i === 0
                    ? "hidden xl:-bottom-20 xl:-left-8 xl:block"
                    : "-bottom-28 left-1/2 -translate-x-1/2 xl:-right-6 xl:-bottom-28 xl:left-auto xl:translate-x-0",
                )}
                animate={reduce ? undefined : { y: [0, -8, 0] }}
                transition={{ duration: 5, delay: i * 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Stars size={14} />
                <blockquote className="mt-2 text-sm leading-snug text-ink">“{r.quote}”</blockquote>
                <figcaption className="mt-2 text-xs text-neutral-500">
                  <span className="font-semibold text-ink">{r.author}</span> · {r.source}
                </figcaption>
              </motion.figure>
            ))}
          </motion.div>
        </div>

        {/* Search band: introduces the condition catalogue and searches it. */}
        <motion.div
          className="mt-44 md:mt-28"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div className="mx-auto mb-7 max-w-3xl text-center">
            <p className="text-base font-semibold uppercase tracking-[0.2em] text-brand">{ui.search.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold text-balance md:text-4xl">{ui.search.title}</h2>
            <p className="mt-3 text-xl text-balance text-body">
              {ui.search.text.replace("{n}", String(diseaseCount))}
            </p>
          </div>
          <SearchBox />
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent("dost:open-chat"))}
              className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-white px-5 py-2.5 text-base font-medium text-brand shadow-sm transition-colors hover:border-brand/40 hover:bg-brand-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
            >
              <MessageCircle className="size-5" aria-hidden="true" />
              {ui.search.chatHint}
            </button>
          </div>
        </motion.div>
      </Container>
    </section>
  )
}

import { Link } from "react-router-dom"
import { Reveal } from "@/components/site/Reveal"
import { Container } from "@/components/site/Container"
import { AreaIcon } from "@/components/site/AreaIcon"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useT } from "@/lib/i18n"
import { useUi } from "@/content/ui"
import { treatmentAreas, areaPath } from "@/content/treatments"

export function TreatmentsTeaser() {
  const t = useT()
  const ui = useUi()
  return (
    <section id="behandlungen" className="relative scroll-mt-20 overflow-hidden bg-white py-24">
      <Container>
        <div className="grid items-center gap-12 xl:grid-cols-[1fr_1.3fr]">
          <Reveal>
            <p className="text-base font-semibold uppercase tracking-[0.2em] text-brand">{ui.areas.eyebrow}</p>
            <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl md:text-5xl">{ui.areas.title}</h2>
            <p className="mt-5 max-w-2xl xl:max-w-md text-xl text-body">{ui.areas.intro}</p>
            <Link
              to="/behandlungen"
              className={cn(buttonVariants({ size: "lg" }), "mt-8 h-14 rounded-full bg-brand px-6 text-lg font-semibold text-white shadow-lg shadow-brand/30 hover:bg-brand/90 sm:px-9")}
            >
              {ui.areas.button}
              <span aria-hidden="true" className="ml-1">→</span>
            </Link>
          </Reveal>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-2">
            {treatmentAreas.map((area, i) => (
              <Reveal key={area.slug} delay={0.05 * i} className="h-full">
                <Link
                  to={areaPath(area.slug)}
                  className="group flex h-full items-start gap-4 rounded-2xl border border-neutral-100 bg-white p-5 shadow-sm transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-lg"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors group-hover:bg-brand group-hover:text-white">
                    <AreaIcon name={area.icon} />
                  </span>
                  <span className="min-w-0 hyphens-auto break-words">
                    <span className="block font-semibold text-ink">{t(area.title)}</span>
                    <span className="block text-base text-body">{t(area.excerpt)}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  )
}

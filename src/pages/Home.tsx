import { Hero } from "@/sections/Hero"
import { AboutDost } from "@/sections/AboutDost"
import { WhyChooseUs } from "@/sections/WhyChooseUs"
import { Steps } from "@/sections/Steps"
import { Testimonials } from "@/sections/Testimonials"
import { TreatmentsTeaser } from "@/sections/TreatmentsTeaser"
import { Kontakt } from "@/sections/Kontakt"
import { useUi } from "@/content/ui"
import { useSeo } from "@/lib/useSeo"

export default function Home() {
  const ui = useUi()
  useSeo({
    description:
      "Dr. med. univ. (Wien) Dost Mohammad, Ihr Arzt in Landshut. Praktischer Arzt mit Notfallmedizin, Akupunktur und Naturheilverfahren, ergänzt durch TCM und ästhetische Medizin.",
  })
  return (
    <main>
      <h1 className="sr-only">{ui.hero.eyebrow}</h1>
      <Hero />
      <AboutDost />
      <WhyChooseUs />
      <Steps />
      <Testimonials />
      <TreatmentsTeaser />
      <Kontakt />
    </main>
  )
}

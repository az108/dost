import type { Loc } from "@/lib/i18n"

export const arzt: {
  name: string
  qualifications: Loc
  intro: Loc<string[]>
  bio: Loc<string[]>
} = {
  name: "Dr. med. univ. (Wien) Dost Mohammad",
  qualifications: {
    de: "Praktischer Arzt, Notfallmedizin, Naturheilverfahren und Akupunktur",
    en: "General practitioner, emergency medicine, naturopathy and acupuncture",
  },
  intro: {
    de: [
      "Hand in Hand für Ihre Gesundheit ist die Devise unseres Arztes in Magersdorf. Durch Weiterbildungen in verschiedenen Fachbereichen kann er Schulmedizin und Naturheilverfahren miteinander verbinden.",
      "Durch die langjährigen und vielfältigen Erfahrungen, die unser Arzt vorweisen kann, werden Sie in unserer Praxis in Magersdorf fachübergreifend betreut.",
    ],
    en: [
      "Hand in hand for your health is the guiding principle of our doctor in Magersdorf. Thanks to further training in several fields, he can combine conventional medicine with naturopathy.",
      "Thanks to the many years of varied experience our doctor brings, our practice in Magersdorf can care for you across different fields.",
    ],
  },
  bio: {
    de: [
      "Dr. Mohammad ist bekannt für sein vernetztes Denken. Ob klassische Schulmedizin oder Naturheilverfahren, für ihn steht der Patient mit seinen individuellen Anliegen im Vordergrund.",
      "TCM, Homöopathie und Akupunktur sind seine Spezialgebiete in der Naturheilkunde. Aber auch Verfahren der ästhetischen Medizin, wie Hautverjüngungsmaßnahmen mit Botox, Hyaluron, PRP oder Fädentechnologie weiß er zu beherrschen.",
    ],
    en: [
      "Dr. Mohammad is known for his joined-up thinking. Whether classical conventional medicine or natural healing, the patient and their individual concerns always come first for him.",
      "TCM, homeopathy and acupuncture are his specialities in naturopathy. He is equally skilled in aesthetic-medicine procedures such as skin rejuvenation with Botox, hyaluronic acid, PRP or thread lifting.",
    ],
  },
}

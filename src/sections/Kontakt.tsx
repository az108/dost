import { ContactForm } from "@/components/site/ContactForm"
import { Reveal } from "@/components/site/Reveal"
import { Container } from "@/components/site/Container"
import { Card, CardContent } from "@/components/ui/card"
import { praxis } from "@/content/praxis"
import { useUi } from "@/content/ui"
import { useT } from "@/lib/i18n"

/** Address, phone and hours. The about page adds the form. */
export function Kontakt({ form = false }: { form?: boolean }) {
  const ui = useUi()
  const t = useT()
  const rows = [
    { label: ui.contact.address, value: praxis.address },
    { label: ui.contact.phone, value: praxis.phone, href: `tel:${praxis.phone.replace(/\s/g, "")}` },
    { label: ui.contact.mobile, value: praxis.mobile },
    { label: ui.contact.email, value: praxis.email, href: `mailto:${praxis.email}` },
    { label: ui.contact.hours, value: t(praxis.hours) },
    // Only show fields that are actually filled in (hide "… folgt" placeholders).
  ].filter((r) => r.value && !/folgt/i.test(r.value))
  return (
    <section id="kontakt" className="relative scroll-mt-20 overflow-hidden bg-white py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -left-40 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-mint/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 -right-40 h-[30rem] w-[30rem] -translate-y-1/2 rounded-full bg-brand/20 blur-3xl"
      />
      <Container className="relative">
        <Reveal>
          <h2 className="text-4xl font-extrabold md:text-5xl">{ui.contact.title}</h2>
          <p className="mt-4 max-w-2xl text-xl text-body">{ui.contact.intro}</p>
        </Reveal>
        <Reveal delay={0.15}>
          <Card className="mt-12 bg-white shadow-md">
            <CardContent className="grid gap-x-12 gap-y-8 p-8 sm:grid-cols-2 xl:grid-cols-4">
              {rows.map((r) => (
                <div key={r.label}>
                  <p className="text-sm uppercase tracking-widest text-neutral-500">{r.label}</p>
                  <p className="mt-2 whitespace-pre-line text-lg text-ink">
                    {r.href ? (
                      <a
                        href={r.href}
                        className="rounded-sm text-info-ink underline decoration-brand underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
                      >
                        {r.value}
                      </a>
                    ) : (
                      r.value
                    )}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>
        </Reveal>
        {form && (
          <Reveal className="mt-12 max-w-3xl">
            <h3 className="mb-6 text-2xl font-bold text-ink">{ui.contact.form.title}</h3>
            <ContactForm />
          </Reveal>
        )}
      </Container>
    </section>
  )
}

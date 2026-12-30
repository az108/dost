import { fireEvent, render, screen, within } from "@testing-library/react"
import { describe, expect, it } from "vitest"
import { MemoryRouter } from "react-router-dom"
import { AppRoutes } from "./App"
import { aestheticTreatments } from "./content/aesthetik"
import { fachbereiche } from "./content/fachbereiche"
import { treatmentAreas } from "./content/treatments"

function renderAt(path: string) {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <AppRoutes />
    </MemoryRouter>,
  )
}

describe("routes", () => {
  it("renders home with brand", () => {
    renderAt("/")
    expect(screen.getAllByText(/Dr\. Dost/i).length).toBeGreaterThan(0)
  })

  it("links the hero photo to the gallery, which has its own route", () => {
    const { unmount } = renderAt("/")
    expect(screen.getByRole("link", { name: /Zur Galerie/ })).toHaveAttribute("href", "/galerie")
    unmount()
    renderAt("/galerie")
    expect(screen.getByRole("heading", { name: "Galerie", level: 1 })).toBeInTheDocument()
  })

  it("renders the treatments landing with the treatment areas", () => {
    renderAt("/behandlungen")
    // German is the default language; each area title should appear.
    for (const area of treatmentAreas) {
      expect(screen.getAllByText(new RegExp(area.title.de, "i")).length).toBeGreaterThan(0)
    }
  })

  it("renders a treatment-area page with its conditions", () => {
    const area = treatmentAreas.find((a) => a.diseases.length > 0)!
    renderAt(`/behandlungen/${area.slug}`)
    expect(
      screen.getAllByRole("heading", { name: new RegExp(area.title.de, "i") }).length,
    ).toBeGreaterThan(0)
    // and the first disease is listed
    expect(screen.getAllByText(new RegExp(area.diseases[0].title.de, "i")).length).toBeGreaterThan(0)
  })

  it("renders a disease page with its ICD-10 code", async () => {
    const area = treatmentAreas.find((a) => a.diseases.length > 0)!
    const disease = area.diseases[0]
    renderAt(`/behandlungen/${area.slug}/${disease.slug}`)
    expect(
      screen.getAllByRole("heading", { name: new RegExp(disease.title.de, "i") }).length,
    ).toBeGreaterThan(0)
    expect((await screen.findAllByText(new RegExp(disease.icd10, "i"))).length).toBeGreaterThan(0)
  })

  it("renders a detail page for every Fachbereich", () => {
    for (const e of fachbereiche) {
      const { unmount } = renderAt(`/fachbereiche/${e.slug}`)
      expect(
        screen.getAllByRole("heading", { name: new RegExp(e.title, "i") }).length,
      ).toBeGreaterThan(0)
      unmount()
    }
  })

  it("renders Impressum and Datenschutz", () => {
    const { unmount } = renderAt("/impressum")
    expect(screen.getByRole("heading", { name: /Impressum/i, level: 1 })).toBeInTheDocument()
    unmount()
    renderAt("/datenschutz")
    expect(screen.getByRole("heading", { name: /Datenschutz/i, level: 1 })).toBeInTheDocument()
  })

  it("renders a 404 page for unknown paths and unknown areas/diseases", () => {
    for (const path of ["/gibt-es-nicht", "/behandlungen/unbekanntes-gebiet", "/behandlungen/atemwege-hno/unbekannt"]) {
      const { unmount } = renderAt(path)
      expect(screen.getByRole("heading", { name: /Seite nicht gefunden/i })).toBeInTheDocument()
      unmount()
    }
  })

  it("has the contact details on the about page and no contact page any more", () => {
    renderAt("/kontakt")
    expect(screen.getByRole("heading", { level: 2, name: /Kontakt|Termin/ })).toBeInTheDocument()
    expect(document.querySelector("main form")).toBeNull()
    expect(document.querySelector('a[href^="mailto:"]')).toBeNull()
    const nav = screen.getByRole("navigation", { name: "Hauptnavigation" })
    expect(nav.querySelector('a[href="/kontakt"]')).toBeNull()
    expect(nav.querySelector('a[href="/galerie"]')).not.toBeNull()
  })

  it("offers no appointment on the aesthetics pages", () => {
    for (const path of ["/aesthetik", `/aesthetik/${aestheticTreatments[0].slug}`, "/fachbereiche/aesthetische-medizin"]) {
      const { container, unmount } = renderAt(path)
      expect(container.querySelectorAll('a[href*="kontakt"]').length, path).toBe(0)
      unmount()
    }
  })

  it("does not let anyone book yet and says so on hover", () => {
    for (const path of ["/", "/ueber-uns", "/bewertungen", `/fachbereiche/${fachbereiche[0].slug}`]) {
      const { container, unmount } = renderAt(path)
      const buttons = screen.getAllByRole("button", { name: /Termin buchen/ })
      expect(container.querySelectorAll('a[href*="kontakt"]').length, path).toBe(0)
      for (const b of buttons) {
        expect(b).toHaveAttribute("aria-disabled", "true")
        const soon = within(b).getByText("Bald verfügbar")
        expect(soon).toHaveClass("opacity-0")
        fireEvent.mouseEnter(b)
        expect(soon).not.toHaveClass("opacity-0")
      }
      unmount()
    }
  })
})

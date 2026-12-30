import { describe, it, expect } from "vitest"
import { render, screen, fireEvent, within } from "@testing-library/react"
import { LanguageProvider } from "@/lib/i18n"
import { LanguageSwitch } from "./LanguageSwitch"

/** Open the dropdown and return the options listbox. */
function openList() {
  render(
    <LanguageProvider>
      <LanguageSwitch />
    </LanguageProvider>,
  )
  // The trigger button is labelled with the (German default) language label.
  fireEvent.click(screen.getByLabelText("Sprache"))
  return within(screen.getByRole("listbox"))
}

describe("LanguageSwitch", () => {
  it("offers only the fully translated languages, without a search box", () => {
    const list = openList()
    expect(list.getAllByRole("option").map((o) => o.textContent)).toEqual(["Deutsch", "English"])
    expect(screen.queryByRole("textbox")).toBeNull()
  })

  it("returns a visitor with a hidden language to German", () => {
    window.localStorage.setItem("dost-lang", "fr")
    openList()
    expect(document.documentElement.lang).toBe("de")
  })
})

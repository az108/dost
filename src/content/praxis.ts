export const praxis = {
  brand: "Dr. Dost",
  tagline: "Ihr Arzt in Landshut",
  // Platzhalter – finale Kontaktdaten werden vom Praxisinhaber bereitgestellt.
  address: "Am Weiher 3\nMagersdorf\n84178 Kröning",
  phone: "+49 8744 919990",
  mobile: "Handynummer folgt",
  email: "dost@silvamed.de",
  /** Doctolib booking links. While empty, the buttons lead to CONTACT_PATH. */
  doctolib: { video: "", visit: "" },
  hours: { de: "Nach Vereinbarung", en: "By appointment" },
}

/** Where every "book an appointment" button leads: address, phone and form on the about page. */
export const CONTACT_PATH = "/ueber-uns#kontakt"

/** The aesthetics pages only inform. Appointments for them may come later. */
export const isInfoOnly = (pathname: string): boolean =>
  /^\/(aesthetik|fachbereiche\/aesthetische-medizin)(\/|$)/.test(pathname)

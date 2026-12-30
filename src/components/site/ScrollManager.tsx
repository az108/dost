import { useEffect, useRef } from "react"
import { useLocation } from "react-router-dom"

/** Jumps to the target on a new page and scrolls smoothly within the same one. */
export function ScrollManager() {
  const { pathname, hash, key } = useLocation()
  const previous = useRef("")
  useEffect(() => {
    const samePage = previous.current === pathname
    previous.current = pathname
    if (hash) {
      document.querySelector(hash)?.scrollIntoView({ behavior: samePage ? "smooth" : "instant" })
    } else {
      window.scrollTo({ top: 0, behavior: "instant" })
    }
  }, [pathname, hash, key])
  return null
}

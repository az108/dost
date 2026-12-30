import { useState } from "react"
import { buttonVariants } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useUi } from "@/content/ui"

/**
 * "Book an appointment" while online booking is not open yet: it leads nowhere
 * and says "Bald verfügbar" on hover, keyboard focus or tap. Both labels share
 * one grid cell, so the button keeps its width.
 */
export function BookButton({ label, className }: { label: string; className?: string }) {
  const ui = useUi()
  const [soon, setSoon] = useState(false)
  return (
    <button
      type="button"
      aria-disabled="true"
      onMouseEnter={() => setSoon(true)}
      onMouseLeave={() => setSoon(false)}
      onFocus={() => setSoon(true)}
      onBlur={() => setSoon(false)}
      onClick={() => setSoon(true)}
      className={cn(
        buttonVariants(),
        "cursor-not-allowed rounded-full bg-brand text-white hover:bg-brand active:not-aria-[haspopup]:translate-y-0",
        className,
      )}
    >
      <span className="grid place-items-center">
        <span className={cn("col-start-1 row-start-1 transition-opacity", soon && "opacity-0")}>{label}</span>
        <span className={cn("col-start-1 row-start-1 transition-opacity", !soon && "opacity-0")}>{ui.nav.soon}</span>
      </span>
    </button>
  )
}

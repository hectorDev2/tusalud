import { useEffect, useRef } from "react"

/** Teclado en diálogos: foco al abrir, Tab queda dentro, Escape cierra y el foco vuelve al origen. */
export function useDialog(open: boolean, onClose: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  const close = useRef(onClose)
  useEffect(() => { close.current = onClose })

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement as HTMLElement | null
    const focusable = () =>
      Array.from(ref.current?.querySelectorAll<HTMLElement>("button, input, textarea, select, a[href]") ?? [])
        .filter((el) => !el.hasAttribute("disabled"))
    focusable()[0]?.focus()

    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") return close.current()
      if (event.key !== "Tab") return
      const items = focusable()
      const edge = event.shiftKey ? items[0] : items[items.length - 1]
      if (document.activeElement === edge || !ref.current?.contains(document.activeElement)) {
        event.preventDefault()
        items[event.shiftKey ? items.length - 1 : 0]?.focus()
      }
    }

    document.addEventListener("keydown", onKey)
    return () => {
      document.removeEventListener("keydown", onKey)
      opener?.focus()
    }
  }, [open])

  return ref
}

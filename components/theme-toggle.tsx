"use client"

export function ThemeToggle() {
  // El tema vive en la clase de <html>; el icono lo elige CSS y así no difiere entre servidor y cliente.
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark")
    localStorage.setItem("theme", dark ? "dark" : "light")
  }

  return (
    <button
      onClick={toggle}
      className="relative w-10 h-10 rounded-xl flex items-center justify-center text-on-surface-variant hover:text-primary hover:bg-surface-container-low transition"
      aria-label="Cambiar entre modo claro y oscuro"
    >
      <span aria-hidden className="material-symbols-outlined dark:hidden!">dark_mode</span>
      <span aria-hidden className="material-symbols-outlined hidden! dark:inline-block!">light_mode</span>
    </button>
  )
}

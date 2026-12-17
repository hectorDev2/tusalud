"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

// Un solo menú por rol: antes cada pantalla definía el suyo y no coincidían.
const NAV = {
  patient: [
    { label: "Inicio", icon: "home", href: "/patient" },
    { label: "Consultas", icon: "monitoring", href: "/patient/consultations" },
    { label: "Historial", icon: "health_and_safety", href: "/patient/history" },
    { label: "Cuenta", icon: "account_circle", href: "/patient/profile" },
  ],
  doctor: [
    { label: "Inicio", icon: "home", href: "/doctor" },
    { label: "Consultas", icon: "group", href: "/doctor/consultations" },
    { label: "Perfil", icon: "person", href: "/doctor/profile" },
  ],
}

export function BottomNavBar({ role }: { role: keyof typeof NAV }) {
  const pathname = usePathname()

  return (
    <nav className="fixed inset-x-3 bottom-3 z-50 mx-auto flex max-w-lg items-center justify-around rounded-3xl border border-outline-variant/30 bg-surface-container-lowest/90 px-2 py-2 shadow-[0_16px_40px_-12px_rgba(6,43,63,0.35)] backdrop-blur-2xl">
      {NAV[role].map((item) => {
        const active = item.href === `/${role}` ? pathname === item.href : pathname.startsWith(item.href)
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center justify-center px-4 py-2 active:scale-95 transition-transform duration-200 ${
              active ? "brand-panel text-white rounded-2xl" : "text-on-surface-variant hover:text-primary"
            }`}
          >
            <span aria-hidden className="material-symbols-outlined" style={active ? { fontVariationSettings: "'FILL' 1" } : undefined}>
              {item.icon}
            </span>
            <span className="font-label text-xs font-medium mt-1">{item.label}</span>
          </Link>
        )
      })}
    </nav>
  )
}

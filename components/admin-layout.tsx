"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { Sidebar } from "./sidebar"

const NAV = [
  { label: "Panel", short: "Inicio", icon: "dashboard", href: "/admin" },
  { label: "Registros de Pacientes", short: "Pacientes", icon: "folder_shared", href: "/admin/patient-records" },
  { label: "Aprobaciones de Doctores", short: "Aprobar", icon: "verified_user", href: "/admin/doctor-approvals" },
  { label: "Gestión de Usuarios", short: "Usuarios", icon: "group", href: "/admin/user-management" },
  { label: "Libro de Tokens", short: "Tokens", icon: "payments", href: "/admin/token-ledger" },
  { label: "Reportes de errores", short: "Reportes", icon: "bug_report", href: "/admin/bug-reports" },
]

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const items = NAV.map((item) => ({ ...item, active: pathname === item.href }))

  return (
    <div className="min-h-dvh bg-background">
      <Sidebar title="Panel de Administración" subtitle="Control de Sistemas de Salud" items={items} />

      {/* Header */}
      <header className="fixed top-0 z-50 left-0 md:left-80 right-0 bg-background/85 backdrop-blur-xl border-b border-surface-container">
        <div className="flex items-center justify-between h-16 pl-[4.25rem] md:pl-6 pr-6">
          <div className="flex items-center gap-3">
            <span aria-hidden className="material-symbols-outlined text-primary">medical_services</span>
            <span className="text-xl font-bold text-primary font-headline tracking-tight">
              TuSalud
            </span>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="md:pl-[21.5rem] pt-16 px-6 pb-24 md:pb-8">
        {children}
      </main>

      {/* Bottom nav — mobile only */}
      <div className="md:hidden">
        <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-1 pb-6 pt-3 bg-surface-container-lowest/85 backdrop-blur-2xl rounded-t-[2.5rem] shadow-[0_-12px_48px_rgba(0,0,0,0.06)]">
          {items.slice(0, 5).map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`flex flex-col items-center justify-center min-w-12 px-1.5 py-2 scale-95 active:scale-90 transition-transform duration-200 ${
                item.active
                  ? "bg-primary-fixed/30 text-primary rounded-2xl"
                  : "text-on-surface-variant hover:text-primary"
              }`}
            >
              <span
                aria-hidden className="material-symbols-outlined"
                style={item.active ? { fontVariationSettings: "'FILL' 1" } : undefined}
              >
                {item.icon}
              </span>
              <span className="font-label text-xs font-medium mt-1">
                {item.short}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}

"use client"

import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { ThemeToggle } from "./theme-toggle"
import { useSession } from "@/lib/use-session"

interface TopAppBarProps {
  showProfile?: boolean
  profileSrc?: string
  profileAlt?: string
  role?: "patient" | "doctor" | "admin" | "public"
}

const roleLinks: Record<string, { href: string; label: string }[]> = {
  patient: [
    { href: "/patient", label: "Inicio" },
    { href: "/patient/tokens", label: "Tokens" },
  ],
  doctor: [
    { href: "/doctor", label: "Dashboard" },
    { href: "/doctor/consultations", label: "Consultas" },
  ],
  admin: [],
  public: [],
}

export function TopAppBar({
  showProfile,
  profileSrc,
  profileAlt,
  role = "public",
}: TopAppBarProps) {
  const router = useRouter()
  const { logout } = useSession()

  async function handleLogout() {
    await logout()
    router.push("/login")
  }

  return (
    <header className="flex justify-between items-center px-6 py-4 w-full fixed top-0 z-50 bg-[#f7f9fb]/85 dark:bg-[#1a1c1e]/85 backdrop-blur-xl border-b border-outline-variant/25">
      <Link href="/" className="flex min-h-11 items-center gap-3">
        <span className="brand-panel flex h-9 w-9 items-center justify-center rounded-xl text-white">
          <span aria-hidden className="material-symbols-outlined text-xl">medical_services</span>
        </span>
        <span className="text-xl font-bold text-primary font-headline tracking-tight">
          TuSalud
        </span>
      </Link>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        {role !== "public" && (
          <nav className="hidden md:flex gap-2 mr-2">
            {roleLinks[role].map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors px-3 py-2 rounded-xl hover:bg-surface-container-low"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
        {role === "public" && (
          <div className="hidden md:flex items-center gap-3">
            <Link
              href="/login"
              className="text-sm font-medium text-on-surface-variant hover:text-primary transition-colors px-3 py-2 rounded-xl hover:bg-surface-container-low"
            >
              Iniciar sesión
            </Link>
            <Link
              href="/signup"
              className="primary-gradient text-white px-5 py-2.5 rounded-xl font-semibold shadow-lg shadow-primary/10 hover:scale-[1.02] active:scale-[0.98] transition text-sm"
            >
              Regístrate gratis
            </Link>
          </div>
        )}
        {showProfile && (
          <Link href={role === "doctor" ? "/doctor/profile" : "/patient/profile"} aria-label="Mi perfil" className="relative w-11 h-11 rounded-full overflow-hidden bg-surface-container-high shadow-sm flex items-center justify-center">
            {profileSrc ? (
              <Image
                src={profileSrc}
                alt={profileAlt ?? "Profile"}
                fill
                sizes="40px"
                unoptimized
                className="w-full h-full object-cover"
              />
            ) : (
              <span aria-hidden className="material-symbols-outlined text-on-surface-variant">
                person
              </span>
            )}
          </Link>
        )}
        {role !== "public" && (
          <button
            onClick={handleLogout}
            aria-label="Cerrar sesión"
            title="Cerrar sesión"
            className="flex items-center justify-center w-10 h-10 rounded-xl text-on-surface-variant hover:text-error hover:bg-error-container/40 transition-colors"
          >
            <span aria-hidden className="material-symbols-outlined text-xl">logout</span>
          </button>
        )}
      </div>
    </header>
  )
}

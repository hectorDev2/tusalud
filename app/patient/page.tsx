"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { PulseLine } from "@/components/pulse-line"
import { TopAppBar } from "@/components/top-app-bar"
import { BottomNavBar } from "@/components/bottom-nav-bar"
import { NewConsultationModal } from "@/components/new-consultation-modal"
import { ListSkeleton } from "@/components/skeleton"
import { consultationStatusConfig, formatConsultationDate, formatConsultationTime } from "@/lib/consultation-status"

interface Consultation {
  id: string
  doctor: { name: string; specialty: string } | null
  type: string
  status: string
  created_at: string
}

const avatarColors = [
  "bg-primary-fixed text-on-primary-fixed",
  "bg-tertiary-fixed text-on-tertiary-fixed",
  "bg-secondary-container text-secondary",
  "bg-error-container text-error",
]

const quickLinks = [
  { href: "/patient/history", label: "Mi historial", icon: "clinical_notes", tone: "bg-tertiary-fixed text-on-tertiary-fixed" },
  { href: "/patient/consultations", label: "Consultas", icon: "forum", tone: "bg-primary-fixed text-on-primary-fixed" },
  { href: "/patient/tokens", label: "Mis tokens", icon: "toll", tone: "bg-secondary-container text-on-secondary-container" },
]

function getInitials(name: string): string {
  return name.split(" ").map((n) => n[0]).join("").slice(0, 2)
}

export default function PatientDashboard() {
  const router = useRouter()
  const [showModal, setShowModal] = useState(false)
  const [consultations, setConsultations] = useState<Consultation[]>([])
  const [tokenBalance, setTokenBalance] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [retryCount, setRetryCount] = useState(0)

  useEffect(() => {
    Promise.all([
      fetch("/api/patient/consultations").then((r) => r.json()),
      fetch("/api/patient/tokens").then((r) => r.json()),
    ])
      .then(([consJson, tokJson]) => {
        if (!consJson.ok || !tokJson.ok) {
          throw new Error(consJson.error || tokJson.error || "No se pudo cargar el resumen")
        }
        setConsultations(consJson.data?.consultations || [])
        setTokenBalance(tokJson.data?.balance || 0)
      })
      .catch((requestError: unknown) => {
        setError(requestError instanceof Error ? requestError.message : "No se pudo cargar el resumen")
      })
      .finally(() => setLoading(false))
  }, [retryCount])

  function retryLoading() {
    setError(null)
    setLoading(true)
    setRetryCount((count) => count + 1)
  }

  const recentConsults = consultations.slice(0, 3)

  return (
    <div className="min-h-dvh bg-background pb-28">
      <TopAppBar showProfile role="patient" />
      <main className="px-4 pt-24 space-y-6 max-w-lg mx-auto">
        {/* Token Balance Hero */}
        <section className="brand-panel relative overflow-hidden rounded-3xl p-6 text-white shadow-[0_20px_48px_-16px_rgba(6,43,63,0.6)]">
          <PulseLine className="absolute inset-x-0 top-6 h-16 w-full text-white/20" />
          <div className="relative">
            <p className="font-body text-sm text-white/85">¿Cómo te sientes hoy?</p>
            <h1 className="mt-10 font-headline text-5xl font-extrabold tracking-tight">
              {loading ? "..." : tokenBalance}
              <span className="ml-2 text-lg font-semibold text-white/85">tokens</span>
            </h1>
            <p className="mt-1 text-sm text-white/85">Cada consulta usa 1</p>
            <button
              onClick={() => setShowModal(true)}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 font-label text-base font-bold text-[#00516f] shadow-lg"
            >
              <span aria-hidden className="material-symbols-outlined">add_circle</span>
              Nueva consulta
            </button>
          </div>
        </section>

        <nav aria-label="Accesos rápidos" className="grid grid-cols-3 gap-3">
          {quickLinks.map((link) => (
            <Link key={link.href} href={link.href} className="flex flex-col items-center gap-2 rounded-2xl bg-surface-container-lowest p-4 text-center">
              <span className={`flex h-12 w-12 items-center justify-center rounded-2xl ${link.tone}`}>
                <span aria-hidden className="material-symbols-outlined">{link.icon}</span>
              </span>
              <span className="font-label text-xs font-semibold text-on-surface">{link.label}</span>
            </Link>
          ))}
        </nav>

        {/* Recent Consultations */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-headline text-lg font-semibold text-on-surface">Consultas recientes</h3>
            <button onClick={() => router.push("/patient/consultations")} className="min-h-11 px-2 font-label text-sm font-semibold text-primary">Ver todo</button>
          </div>
          {error ? (
            <div className="rounded-2xl border border-error/30 bg-error-container p-6 text-center">
              <span aria-hidden className="material-symbols-outlined text-3xl text-error">cloud_off</span>
              <p className="mt-2 text-sm text-on-error-container">{error}</p>
              <button type="button" onClick={retryLoading} className="mt-4 rounded-xl bg-error px-4 py-2 text-sm font-semibold text-on-error">
                Reintentar
              </button>
            </div>
          ) : loading ? (
            <ListSkeleton count={2} />
          ) : recentConsults.length > 0 ? (
            <div className="space-y-2">
              {recentConsults.map((c, i) => {
                const cfg = consultationStatusConfig(c.status)
                return (
                  <Link
                    key={c.id}
                    href={`/patient/consultations/${c.id}`}
                    className="bg-surface-container-lowest rounded-2xl p-4 flex items-center gap-3 shadow-[0_4px_16px_rgba(25,28,30,0.04)] cursor-pointer hover:bg-surface-container-low transition-colors"
                  >
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center font-label font-bold text-sm flex-shrink-0 ${avatarColors[i % avatarColors.length]}`}>
                      {c.doctor ? getInitials(c.doctor.name) : (
                        <span aria-hidden className="material-symbols-outlined text-lg">hourglass_top</span>
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-label text-sm font-semibold text-on-surface truncate">
                        {c.doctor?.name || "Buscando médico disponible…"}
                      </p>
                      <p className="font-body text-xs text-on-surface-variant mt-0.5">
                        {c.doctor?.specialty || c.type}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="font-body text-xs text-on-surface-variant">
                          {formatConsultationDate(c.created_at)} {formatConsultationTime(c.created_at)}
                        </span>
                        <span className={`font-label text-xs font-semibold px-2 py-0.5 rounded-full uppercase tracking-wider ${cfg.className}`}>
                          {cfg.label}
                        </span>
                      </div>
                    </div>
                    <span aria-hidden className="material-symbols-outlined text-on-surface-variant text-xl flex-shrink-0">
                      chevron_right
                    </span>
                  </Link>
                )
              })}
            </div>
          ) : (
            <div className="bg-surface-container-low rounded-2xl p-8 text-center">
              <span aria-hidden className="material-symbols-outlined text-3xl text-on-surface-variant">search</span>
              <p className="font-body text-sm text-on-surface-variant mt-2">
                Todavía no tienes consultas. Toca &quot;Nueva consulta&quot; para empezar.
              </p>
            </div>
          )}
        </section>
      </main>
      <BottomNavBar role="patient" />

      <NewConsultationModal open={showModal} onClose={() => setShowModal(false)} />
    </div>
  )
}

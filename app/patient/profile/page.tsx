"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { LoadError } from "@/components/load-error"
import { TopAppBar } from "@/components/top-app-bar"
import { BottomNavBar } from "@/components/bottom-nav-bar"
import { useSession } from "@/lib/use-session"
import { medicationLabel } from "@/lib/medication"

interface PatientData {
  id: string
  name: string
  initials: string
  age: number
  gender: string
  allergies: string[]
  medications: (string | { name: string; dose?: string; frequency?: string })[]
  bloodPressure: string
  heartRate: number
  bloodType: string
  height: string
  weight: string
  vaccines: { name: string; date: string }[]
  chronicConditions: string[]
  surgeries: { name: string; year: string }[]
  familyHistory: string[]
  emergencyContact: { name: string; phone: string; relation: string }
}

export default function PatientProfilePage() {
  const router = useRouter()
  const { user, logout } = useSession()
  const [patient, setPatient] = useState<PatientData | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    fetch("/api/patient/profile")
      .then((r) => r.json())
      .then((json) => {
        if (json.ok && json.data?.profile) setPatient(json.data.profile)
        else setFailed(true)
      })
      .catch(() => setFailed(true))
  }, [])

  if (!patient) {
    return (
      <div className="min-h-dvh bg-background pb-20">
        <TopAppBar showProfile role="patient" />
        <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
          {failed ? <LoadError /> : <p className="text-center text-on-surface-variant py-20">Cargando...</p>}
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-dvh bg-background pb-20">
      <TopAppBar showProfile role="patient" />

      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col items-center gap-4 sm:flex-row sm:items-center sm:gap-6">
          <div className="flex h-24 w-24 items-center justify-center rounded-full bg-primary-fixed text-2xl font-bold text-on-primary-fixed-variant">
            {patient.initials}
          </div>
          <div className="text-center sm:text-left">
            <h1 className="font-headline text-2xl font-bold text-on-surface">
              {patient.name}
            </h1>
            <p className="font-body text-sm text-on-surface-variant">
              {user?.email}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="flex flex-col gap-6">
            <section className="rounded-2xl bg-surface-container-lowest p-6 shadow-sm">
              <h2 className="mb-4 font-headline text-lg font-semibold text-on-surface">
                Información Personal
              </h2>
              <div className="space-y-4">
                <Field label="Nombre" value={patient.name} />
                <Field label="Email" value={user?.email || ""} />
                <Field label="Género" value={patient.gender ?? "—"} />
              </div>
            </section>

            <section className="rounded-2xl bg-surface-container-lowest p-6 shadow-sm">
              <div className="mb-4 flex items-center gap-2">
                <span aria-hidden className="material-symbols-outlined text-lg text-error">warning</span>
                <h2 className="font-headline text-lg font-semibold text-on-surface">
                  Contacto de Emergencia
                </h2>
              </div>
              <div className="space-y-4">
                <Field label="Nombre" value={patient.emergencyContact.name ?? "—"} />
                <Field label="Teléfono" value={patient.emergencyContact.phone ?? "—"} />
                <Field label="Relación" value={patient.emergencyContact.relation ?? "—"} />
              </div>
            </section>
          </div>

          <div className="flex flex-col gap-6">
            <section className="rounded-2xl bg-surface-container-lowest p-6 shadow-sm ring-2 ring-primary/10">
              <div className="mb-4 flex items-center gap-2">
                <span aria-hidden className="material-symbols-outlined text-primary">stethoscope</span>
                <h2 className="font-headline text-lg font-semibold text-on-surface">
                  Información Médica
                </h2>
              </div>

              <div className="mb-5">
                <p className="mb-2 font-label text-sm text-on-surface-variant">Grupo Sanguíneo</p>
                <div className="inline-flex items-center gap-2 rounded-xl bg-error-container px-4 py-2">
                  <span className="font-headline text-xl font-bold text-error">{patient.bloodType}</span>
                </div>
              </div>

              <div className="mb-5 grid grid-cols-2 gap-4">
                <div>
                  <p className="mb-1 font-label text-xs text-on-surface-variant">Altura</p>
                  <p className="font-body text-sm font-semibold text-on-surface">{patient.height}</p>
                </div>
                <div>
                  <p className="mb-1 font-label text-xs text-on-surface-variant">Peso</p>
                  <p className="font-body text-sm font-semibold text-on-surface">{patient.weight}</p>
                </div>
              </div>

              <div className="mb-5">
                <p className="mb-2 font-label text-sm text-on-surface-variant">Alergias</p>
                {patient.allergies.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {patient.allergies.map((a) => (
                      <span
                        key={a}
                        className="inline-flex items-center gap-1.5 rounded-full bg-error-container px-3 py-1 font-label text-sm text-error"
                      >
                        <span aria-hidden className="material-symbols-outlined text-[16px]">error_outline</span>
                        {a}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-sm italic text-on-surface-variant">Sin alergias registradas</p>
                )}
              </div>

              <div className="mb-5">
                <p className="mb-2 font-label text-sm text-on-surface-variant">Medicamentos actuales</p>
                {patient.medications.length > 0 ? (
                  <div className="space-y-2">
                    {patient.medications.map((m) => (
                      <div key={medicationLabel(m)} className="flex items-center gap-2">
                        <span aria-hidden className="material-symbols-outlined text-base text-primary">medication</span>
                        <span className="font-body text-sm text-on-surface">{medicationLabel(m)}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-sm italic text-on-surface-variant">Sin medicamentos actuales</p>
                )}
              </div>

              <div className="mb-5">
                <p className="mb-2 font-label text-sm text-on-surface-variant">Condiciones crónicas</p>
                {patient.chronicConditions.length > 0 ? (
                  <div className="space-y-2">
                    {patient.chronicConditions.map((c) => (
                      <div key={c} className="flex items-center gap-2">
                        <span aria-hidden className="material-symbols-outlined text-base text-tertiary">info</span>
                        <span className="font-body text-sm text-on-surface">{c}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-sm italic text-on-surface-variant">Sin condiciones crónicas</p>
                )}
              </div>

              <div className="mb-5">
                <p className="mb-2 font-label text-sm text-on-surface-variant">Cirugías previas</p>
                {patient.surgeries.length > 0 ? (
                  <div className="space-y-2">
                    {patient.surgeries.map((s) => (
                      <div key={s.name} className="flex items-center gap-2">
                        <span aria-hidden className="material-symbols-outlined text-base text-secondary">biotech</span>
                        <span className="font-body text-sm text-on-surface">
                          {s.name} — <span className="text-on-surface-variant">{s.year}</span>
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-sm italic text-on-surface-variant">Sin cirugías previas</p>
                )}
              </div>

              <div>
                <p className="mb-2 font-label text-sm text-on-surface-variant">Antecedentes familiares</p>
                {patient.familyHistory.length > 0 ? (
                  <div className="space-y-2">
                    {patient.familyHistory.map((f) => (
                      <div key={f} className="flex items-center gap-2">
                        <span aria-hidden className="material-symbols-outlined text-base text-secondary">group</span>
                        <span className="font-body text-sm text-on-surface">{f}</span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="font-body text-sm italic text-on-surface-variant">Sin antecedentes registrados</p>
                )}
              </div>
            </section>

            <section className="rounded-2xl bg-surface-container-lowest p-6 shadow-sm">
              <h2 className="mb-4 font-headline text-lg font-semibold text-on-surface">
                Vacunas
              </h2>
              <div className="space-y-3">
                {patient.vaccines.map((v) => (
                  <div
                    key={v.name}
                    className="flex items-center gap-3 rounded-xl bg-surface-container-low p-3"
                  >
                    <span aria-hidden className="material-symbols-outlined text-primary">calendar_month</span>
                    <div className="flex-1">
                      <p className="font-body text-sm font-medium text-on-surface">{v.name}</p>
                      <p className="font-label text-xs text-on-surface-variant">{v.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <button
              onClick={async () => {
                await logout()
                router.push("/login")
              }}
              className="flex w-full items-center justify-center gap-2 rounded-xl border-2 border-error px-6 py-3 font-label text-sm font-semibold text-error transition-colors hover:bg-error-container active:bg-error/10"
            >
              <span aria-hidden className="material-symbols-outlined text-lg">logout</span>
              Cerrar Sesión
            </button>
          </div>
        </div>
      </main>

      <BottomNavBar role="patient" />
    </div>
  )
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <label className="block">
      <span className="mb-1 block font-label text-xs text-on-surface-variant">{label}</span>
      <input
        type="text"
        value={value}
        readOnly
        className="w-full border-b border-outline-variant bg-transparent pb-2 font-body text-sm text-on-surface outline-none read-only:cursor-default"
      />
    </label>
  )
}

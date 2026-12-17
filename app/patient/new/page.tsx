"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { TopAppBar } from "@/components/top-app-bar"
import { useToast } from "@/components/toast"

export default function NewConsultation() {
  const router = useRouter()
  const [reason, setReason] = useState("")
  const [severity, setSeverity] = useState<string>("low")
  const [sending, setSending] = useState(false)
  const [error, setError] = useState("")
  const { toast } = useToast()

  async function handleSubmit() {
    if (!reason.trim()) {
      setError("Cuéntanos el motivo de la consulta")
      return
    }
    setSending(true)
    setError("")

    const res = await fetch("/api/patient/consultations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reason: reason.trim(), severity }),
    })

    const json = await res.json()
    if (json.ok && json.data?.consultation?.id) {
      toast("Consulta creada correctamente", "success")
      router.push(`/patient/consultations/${json.data.consultation.id}`)
    } else {
      setError(json.error || "Error al crear la consulta")
      toast(json.error || "Error al crear la consulta", "error")
      setSending(false)
    }
  }

  return (
    <div className="min-h-dvh bg-background pb-32">
      <TopAppBar showProfile role="patient" />
      <main className="px-4 pt-24 space-y-6 max-w-lg mx-auto">
        <div>
          <h1 className="font-headline text-2xl font-bold text-on-surface">Nueva consulta</h1>
          <p className="font-body text-sm text-on-surface-variant mt-1">
            Cuéntanos qué te está pasando para conectarte con el especialista indicado.
          </p>
        </div>

        {error && (
          <div role="alert" className="rounded-xl bg-error-container/50 px-4 py-3 text-sm font-medium text-error">
            {error}
          </div>
        )}

        <div>
          <label htmlFor="reason" className="font-label text-sm font-semibold text-on-surface block mb-2">
            Motivo de la consulta
          </label>
          <textarea
            id="reason"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Describe tus síntomas, inquietudes o el motivo de la consulta..."
            className="w-full bg-transparent border-b-2 border-outline-variant pb-3 pt-1 font-body text-sm text-on-surface placeholder:text-on-surface-variant/50 focus:outline-none focus:border-primary transition-colors resize-none"
            rows={3}
            disabled={sending}
          />
        </div>

        <div>
          <label className="font-label text-sm font-semibold text-on-surface block mb-3">
            Gravedad de síntomas
          </label>
          <div className="flex gap-2">
            {[
              { id: "low", label: "Leve" },
              { id: "medium", label: "Moderado" },
              { id: "high", label: "Grave" },
            ].map((level) => (
              <button
                key={level.id}
                onClick={() => setSeverity(level.id)}
                aria-pressed={severity === level.id}
                disabled={sending}
                className={`flex-1 font-label text-sm font-semibold py-2.5 rounded-xl border transition ${
                  severity === level.id
                    ? "bg-primary-fixed text-on-primary-fixed border-primary"
                    : "bg-surface-container-low text-on-surface-variant border-transparent hover:bg-surface-container"
                }`}
              >
                {level.label}
              </button>
            ))}
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 w-full z-50 px-4 pb-8 pt-3">
        <div className="bg-surface-container-lowest/85 backdrop-blur-2xl rounded-2xl p-4 flex items-center justify-between shadow-[0_-4px_32px_rgba(25,28,30,0.08)] max-w-lg mx-auto">
          <div>
            <p className="font-label text-xs font-semibold text-on-surface-variant">Costo</p>
            <p className="font-headline text-xl font-bold text-on-surface">1 Token</p>
          </div>
          <button
            onClick={handleSubmit}
            disabled={sending}
            className="primary-gradient text-white font-label text-sm font-semibold px-6 py-3 rounded-xl shadow-lg shadow-primary/20 hover:scale-[1.02] active:scale-[0.98] transition disabled:opacity-50 disabled:hover:scale-100"
          >
            {sending ? "Enviando..." : "Empezar consulta"}
          </button>
        </div>
      </div>
    </div>
  )
}

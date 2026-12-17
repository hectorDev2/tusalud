"use client"

import { use, useEffect, useRef, useState } from "react"
import { TopAppBar } from "@/components/top-app-bar"
import { BottomNavBar } from "@/components/bottom-nav-bar"
import { useChat } from "@/lib/use-chat"
import { useSession } from "@/lib/use-session"
import { useToast } from "@/components/toast"

export default function PatientConsultationPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = use(params)
  const { user } = useSession()
  const { toast } = useToast()
  const { messages, loading, sending, sendMessage } = useChat(id, user?.id || "")
  const [input, setInput] = useState("")
  const [doctorName, setDoctorName] = useState("")
  const [consultationStatus, setConsultationStatus] = useState<string | null>(null)
  const [closureSummary, setClosureSummary] = useState<string | null>(null)
  const [requiresFormal, setRequiresFormal] = useState(false)
  const chatEnd = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    fetch(`/api/patient/consultations/${id}`)
      .then((r) => r.json())
      .then((json) => {
        if (!json.ok) return
        const c = json.data.consultation
        if (c?.doctor) setDoctorName(c.doctor.name)
        if (c?.status) setConsultationStatus(c.status)
        if (c?.closure_summary) setClosureSummary(c.closure_summary)
        if (c?.requires_formal_consultation) setRequiresFormal(true)
      })
  }, [id])

  useEffect(() => {
    // Solo desplaza la caja del chat, no la página entera.
    const box = chatEnd.current?.parentElement
    box?.scrollTo({ top: box.scrollHeight, behavior: "smooth" })
  }, [messages])

  async function handleSend(e: React.FormEvent) {
    e.preventDefault()
    if (!input.trim() || sending) return
    const ok = await sendMessage(input)
    if (ok) setInput("")
    else toast("No se pudo enviar el mensaje", "error")
    inputRef.current?.focus()
  }

  return (
    <div className="min-h-dvh bg-background pb-32">
      <TopAppBar showProfile role="patient" />

      <div className="max-w-lg mx-auto px-4 pt-28 pb-4">
        {(() => {
          const isClosed = consultationStatus === "closed" || consultationStatus === "completed"
          return (
            <>
              <div className="flex items-center gap-2 mb-4">
                <span className={`w-2.5 h-2.5 rounded-full ${isClosed ? "bg-outline" : messages.length > 0 ? "bg-tertiary animate-pulse" : "bg-outline"}`} />
                <div>
                  <span className="text-sm font-semibold text-on-surface">
                    {doctorName ? `Dr(a). ${doctorName.replace(/^dra?\.?\s+/i, "")}` : "Consulta"}
                  </span>
                  <p className="text-xs text-on-surface-variant">
                    {loading ? "Cargando..." : isClosed ? "Consulta cerrada" : `${messages.length} mensajes`}
                  </p>
                </div>
              </div>

              {isClosed && closureSummary && (
                <div className="mb-4 bg-tertiary-fixed/10 border border-tertiary-fixed/30 rounded-2xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <span aria-hidden className="material-symbols-outlined text-tertiary text-[18px]">health_and_safety</span>
                    <p className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider">Resumen clínico</p>
                  </div>
                  <p className="text-sm text-on-surface">{closureSummary}</p>
                  {requiresFormal && (
                    <div className="mt-3 flex items-center gap-2 bg-primary-fixed/20 rounded-xl px-3 py-2">
                      <span aria-hidden className="material-symbols-outlined text-primary text-[16px]">video_call</span>
                      <p className="text-xs font-semibold text-primary">El médico recomienda una consulta formal</p>
                    </div>
                  )}
                </div>
              )}
            </>
          )
        })()}

        <div className="bg-surface-container-lowest rounded-xl shadow-[0_12px_48px_rgba(25,28,30,0.06)] overflow-hidden">
          <div className="h-[calc(100dvh-25rem)] min-h-56 overflow-y-auto p-5 space-y-4 no-scrollbar bg-surface-container-low/30">
            {loading ? (
              <div className="flex items-center justify-center h-full">
                <div className="animate-pulse flex flex-col items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-surface-container-high" />
                  <p className="text-sm text-on-surface-variant">Cargando conversación...</p>
                </div>
              </div>
            ) : messages.length === 0 ? (
              <div className="flex items-center justify-center h-full">
                <div className="text-center">
                  <span aria-hidden className="material-symbols-outlined text-4xl text-on-surface-variant/30">
                    chat
                  </span>
                  <p className="mt-2 text-sm text-on-surface-variant">
                    Todavía no hay mensajes. Cuéntale al médico qué te trae hoy.
                  </p>
                </div>
              </div>
            ) : (
              messages.map((msg) => {
                const isMe = msg.sender_id === user?.id
                return (
                  <div key={msg.id} className={`flex ${isMe ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                        isMe
                          ? "bg-primary text-white rounded-br-sm"
                          : "bg-surface-container-low text-on-surface rounded-bl-sm"
                      }`}
                    >
                      <p className="text-sm">{msg.content}</p>
                      <p className={`text-xs mt-1 ${isMe ? "text-white/60" : "text-on-surface-variant"}`}>
                        {new Date(msg.created_at).toLocaleTimeString("es-PE", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
                    </div>
                  </div>
                )
              })
            )}
            <div ref={chatEnd} />
          </div>

          {(() => {
            const isClosed = consultationStatus === "closed" || consultationStatus === "completed"
            return isClosed ? (
              <div className="px-5 py-4 border-t border-outline-variant/30 bg-surface-container-low/50 text-center">
                <p className="text-xs text-on-surface-variant">Esta consulta está cerrada. Para una nueva consulta, usa un token.</p>
              </div>
            ) : (
              <form onSubmit={handleSend} className="flex items-center gap-3 px-5 py-4 border-t border-outline-variant/30 bg-surface-container-lowest">
                <input
                  ref={inputRef}
                  aria-label="Mensaje"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Escribe tu mensaje..."
                  disabled={sending}
                  className="flex-1 bg-surface-container-low rounded-xl px-4 py-2.5 text-sm text-on-surface outline-none focus:ring-2 focus:ring-primary/30 placeholder:text-on-surface-variant/50 disabled:opacity-50"
                />
                <button
                  type="submit"
                  aria-label="Enviar mensaje"
                  disabled={!input.trim() || sending}
                  className="w-10 h-10 rounded-xl primary-gradient flex items-center justify-center text-white hover:scale-105 active:scale-95 transition-transform disabled:opacity-40 disabled:hover:scale-100 shrink-0"
                >
                  <span aria-hidden className="material-symbols-outlined text-[20px]">
                    {sending ? "hourglass" : "send"}
                  </span>
                </button>
              </form>
            )
          })()}
        </div>
      </div>

      <BottomNavBar role="patient" />
    </div>
  )
}

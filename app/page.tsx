import Link from "next/link"
import { PulseLine } from "@/components/pulse-line"
import { HeartScene } from "@/components/heart-scene"

const primaryButton =
  "primary-gradient inline-flex min-h-12 items-center justify-center rounded-xl px-7 font-semibold text-white transition-transform hover:-translate-y-0.5 active:translate-y-0"
const container = "mx-auto w-full max-w-6xl px-6 md:px-10"

const faqs = [
  ["¿Sirve para emergencias?", "No. Ante una urgencia llama al servicio de emergencias de tu zona."],
  ["¿Qué pasa si no hay médicos disponibles?", "Tu consulta queda en espera hasta que un médico la tome."],
  ["¿Cuánto cuesta?", "Cada consulta usa 1 token y recibes 3 gratis por semana. Los que no uses se acumulan."],
  ["¿Quién puede ver mi historial?", "Tú, los médicos que tengan una consulta asignada contigo y el equipo de administración."],
]

const chips = [
  ["forum", "Chat en tiempo real"],
  ["verified_user", "Médicos aprobados"],
  ["toll", "3 tokens por semana"],
]

const steps = [
  ["Cuenta qué te pasa", "Escribes el motivo y eliges qué tan urgente lo sientes. Cada consulta usa 1 token."],
  ["Se asigna un médico", "Si hay uno disponible, se asigna en el momento. Si no, tu consulta queda en espera."],
  ["Conversa por chat", "Los mensajes llegan en tiempo real. Al cerrar, el médico deja un resumen que puedes volver a leer."],
]

const guarantees = [
  ["verified_user", "Médicos aprobados", "Nuestro equipo revisa cada solicitud antes de que un médico pueda atender."],
  ["clinical_notes", "Tu historial a mano", "Registras alergias, medicación y condiciones para que el médico las vea durante la consulta."],
  ["lock", "Acceso restringido", "La conexión va cifrada y cada persona ve solo lo que corresponde a su rol."],
]

export default function LandingPage() {
  return (
    <div className="min-h-dvh">
      <a href="#contenido" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-20 focus:rounded-lg focus:bg-surface-container-lowest focus:px-4 focus:py-2">
        Saltar al contenido
      </a>

      <header className={`${container} flex items-center justify-between py-4`}>
        <Link href="/" className="flex min-h-11 items-center gap-2 text-primary">
          <span aria-hidden className="material-symbols-outlined text-2xl">medical_services</span>
          <span className="font-headline text-xl font-bold tracking-tight">TuSalud</span>
        </Link>
        <nav className="flex items-center gap-2 sm:gap-4">
          <Link href="/login" className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-on-surface hover:text-primary">
            Iniciar sesión
          </Link>
          <Link href="/signup" className={`${primaryButton} hidden! min-h-11! text-sm sm:inline-flex!`}>
            Crear cuenta
          </Link>
        </nav>
      </header>

      <main id="contenido">
        <div className="mx-auto w-full max-w-7xl px-3 md:px-6">
        <section className="brand-panel relative overflow-hidden rounded-[2rem] text-white">
          <PulseLine className="absolute inset-x-0 bottom-6 h-24 w-full text-white/15" />
          <div className="hero-enter relative grid items-center gap-12 px-6 py-12 md:px-12 lg:min-h-[calc(100dvh-7rem)] lg:grid-cols-[1.15fr_1fr]">
          <div>
            <h1 className="font-headline text-4xl font-bold leading-[1.08] tracking-tight text-balance md:text-7xl">
              Consultas médicas por chat, <span className="text-[#6ff0dc]">estés donde estés</span>
            </h1>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/85">
              Cuentas lo que te pasa y un médico te responde. Tienes 3 tokens gratis por semana.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup" className="inline-flex min-h-12 items-center justify-center rounded-xl bg-white px-7 font-bold text-[#005c80] shadow-lg transition-transform hover:-translate-y-0.5">Crear cuenta gratis</Link>
              <a href="#como-funciona" className="inline-flex min-h-12 items-center justify-center rounded-xl border border-white/40 px-7 font-semibold hover:bg-white/10">
                Ver cómo funciona
              </a>
            </div>
            <p className="mt-6 max-w-md text-sm text-white/80">
              TuSalud no atiende emergencias. Ante una urgencia, llama al servicio de emergencias de tu zona.
            </p>
            <ul className="mt-8 flex flex-wrap gap-2">
              {chips.map(([icon, label]) => (
                <li key={label} className="flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
                  <span aria-hidden className="material-symbols-outlined text-lg text-[#6ff0dc]">{icon}</span>
                  {label}
                </li>
              ))}
            </ul>
          </div>

          <div className="min-w-0">
            <HeartScene className="h-72 w-full md:h-80" />
          {/* Vista ilustrativa del chat de la app */}
          <figure aria-label="Ejemplo de una consulta por chat" className="relative -mt-4 mx-auto w-full max-w-sm rounded-[2rem] bg-surface-container-lowest p-5 text-on-surface shadow-[0_40px_80px_-20px_rgba(0,0,0,0.55)] lg:rotate-1">
            <div className="flex items-center gap-3 border-b border-outline-variant/40 pb-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed">
                <span aria-hidden className="material-symbols-outlined">stethoscope</span>
              </span>
              <div>
                <p className="font-semibold">Consulta de ejemplo</p>
                <p className="text-xs text-on-surface-variant">Medicina general</p>
              </div>
            </div>
            <div className="space-y-3 py-5 text-sm leading-relaxed">
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-on-primary">
                Hola, desde ayer me duele la garganta y me cuesta tragar.
              </p>
              <p className="w-fit max-w-[85%] rounded-2xl rounded-bl-sm bg-surface-container-low px-4 py-3">
                Hola. ¿Tuviste fiebre? ¿Eres alérgico a algún medicamento?
              </p>
              <p className="ml-auto w-fit max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-4 py-3 text-on-primary">
                Un poco de fiebre anoche. Soy alérgico a la penicilina.
              </p>
            </div>
          </figure>
          </div>
          </div>
        </section>
        </div>

        <section id="como-funciona" className="py-20">
          <div className={container}>
            <h2 className="font-headline text-3xl font-bold md:text-4xl">Cómo funciona una consulta</h2>
            <ol className="mt-10 grid gap-5 md:grid-cols-3">
              {steps.map(([title, text], index) => (
                <li key={title} className="rounded-3xl bg-surface-container-lowest p-7">
                  <span aria-hidden className="brand-panel flex h-12 w-12 items-center justify-center rounded-2xl font-headline text-xl font-bold text-white">{index + 1}</span>
                  <h3 className="mt-3 font-headline text-xl font-bold">{title}</h3>
                  <p className="mt-2 text-balance leading-relaxed text-on-surface-variant">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className={`${container} pb-20`}>
          <h2 className="font-headline text-3xl font-bold text-balance md:text-4xl">Tu salud y tus datos, cuidados</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {guarantees.map(([icon, title, text], index) => (
              <li key={title} className={index === 0 ? "brand-panel flex flex-col justify-end rounded-3xl p-8 text-white md:row-span-2" : "flex gap-4 rounded-3xl bg-surface-container-lowest p-7"}>
                <span aria-hidden className={`material-symbols-outlined ${index === 0 ? "mb-auto text-7xl! text-[#6ff0dc]" : "text-3xl text-primary"}`}>{icon}</span>
                <div>
                  <h3 className={`font-headline font-bold ${index === 0 ? "mt-10 text-2xl" : "text-lg"}`}>{title}</h3>
                  <p className={`mt-1 text-balance leading-relaxed ${index === 0 ? "text-white/85" : "text-on-surface-variant"}`}>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section className={`${container} grid gap-10 pb-20 lg:grid-cols-[1fr_1.6fr]`}>
          <h2 className="font-headline text-3xl font-bold text-balance md:text-4xl">Preguntas frecuentes</h2>
          <div className="space-y-3">
            {faqs.map(([question, answer]) => (
              <details key={question} className="group rounded-2xl bg-surface-container-lowest px-5">
                <summary className="flex min-h-14 list-none items-center justify-between gap-4 py-3 font-semibold">
                  {question}
                  <span aria-hidden className="material-symbols-outlined text-primary transition-transform group-open:rotate-45">add</span>
                </summary>
                <p className="pb-5 leading-relaxed text-on-surface-variant">{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className={`${container} pb-20`}>
          <div className="brand-panel flex flex-col gap-8 rounded-3xl p-8 text-white md:flex-row md:items-center md:justify-between md:p-14">
            <div>
              <h2 className="font-headline text-3xl font-bold md:text-4xl">3 tokens gratis cada semana</h2>
              <p className="mt-3 max-w-md leading-relaxed">
                Cada consulta usa 1. Los que no uses se acumulan, sin cargos ocultos.
              </p>
            </div>
            <Link href="/signup" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-xl bg-white px-7 font-semibold text-[#005c80] transition-transform hover:-translate-y-0.5 active:translate-y-0">
              Crear cuenta gratis
            </Link>
          </div>
        </section>
      </main>

      <footer className={`${container} border-t border-outline-variant/40 py-8 text-sm text-on-surface-variant`}>
        &copy; {new Date().getFullYear()} TuSalud. Todos los derechos reservados.
      </footer>
    </div>
  )
}

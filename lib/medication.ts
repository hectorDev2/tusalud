/** Los medicamentos se guardan como texto (datos antiguos) o como objeto. */
export function medicationLabel(m: string | { name: string; dose?: string; frequency?: string }): string {
  return typeof m === "string" ? m : [m.name, m.dose, m.frequency].filter(Boolean).join(" · ")
}

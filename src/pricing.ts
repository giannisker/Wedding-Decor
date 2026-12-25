// Every amount used by the reception estimate, in euro.

/**
 * PLACEHOLDER AMOUNTS: the store has not supplied its rates yet.
 * Replace them, then set this to true to remove the notice from the page.
 */
export const PRICES_CONFIRMED = false

export const EVENTS = {
  gamos: { label: 'Γάμος', base: 600 },
  vaptisi: { label: 'Βάπτιση', base: 350 },
  genethlia: { label: 'Γενέθλια', base: 200 },
}

/** surcharge: share added to the decoration cost because the place is hard to set up. 0 = easy place. */
export const PLACES = {
  aithousa: { label: 'Αίθουσα ή κέντρο δεξιώσεων', surcharge: 0 },
  estiatorio: { label: 'Εστιατόριο ή ξενοδοχείο', surcharge: 0 },
  spiti: { label: 'Σπίτι ή αυλή', surcharge: 0 },
  ktima: { label: 'Κτήμα ή ανοιχτός χώρος', surcharge: 0.1 },
  paralia: { label: 'Παραλία', surcharge: 0.2 },
  vouno: { label: 'Βουνό ή δύσβατο σημείο', surcharge: 0.3 },
}

/** price: travel cost. null = agreed with the store, so it is not in the estimate. */
export const AREAS = {
  viotia: { label: 'Νομός Βοιωτίας', price: 0 },
  attiki: { label: 'Νομός Αττικής', price: 250 },
  evvoia: { label: 'Νομός Ευβοίας', price: 250 },
  fokida: { label: 'Νομός Φωκίδας', price: 250 },
  fthiotida: { label: 'Νομός Φθιώτιδας', price: 250 },
  alli: { label: 'Άλλη περιοχή', price: null },
}

export const FLOWERS = {
  apla: { label: 'Απλά: λίγα λουλούδια, περισσότερη πρασινάδα', perTable: 20 },
  kanonika: { label: 'Κανονικά: μία σύνθεση σε κάθε τραπέζι', perTable: 35 },
  plousia: { label: 'Πλούσια: μεγάλες συνθέσεις', perTable: 65 },
}

export const EXTRAS = {
  apsida: { label: 'Αψίδα με λουλούδια', price: 250 },
  fanaria: { label: 'Διάδρομος με κολόνες και φανάρια', price: 180 },
  mpalonia: { label: 'Σύνθεση με μπαλόνια', price: 150 },
  glyka: { label: 'Στολισμός τραπεζιού για γλυκά', price: 120 },
  fotismos: { label: 'Διακοσμητικός φωτισμός', price: 200 },
}

/** Things that make the setup harder, wherever the event is. */
export const DIFFICULTIES = {
  skales: { label: 'Σκάλες ή μεταφορά με τα χέρια', price: 80 },
  revma: { label: 'Δεν υπάρχει ρεύμα', price: 100 },
  xronos: { label: 'Λιγότερες από 3 ώρες για το στήσιμο', price: 120 },
}

export const GUESTS_PER_TABLE = 10
export const MAX_GUESTS = 1000
/** The result is shown as a range this much below and above the sum. */
const MARGIN = 0.15

export interface EstimateInput {
  event: keyof typeof EVENTS
  place: keyof typeof PLACES
  flowers: keyof typeof FLOWERS
  guests: number
  area: keyof typeof AREAS
  extras: (keyof typeof EXTRAS)[]
  difficulties: (keyof typeof DIFFICULTIES)[]
}

export interface Estimate {
  rows: { label: string; amount: number }[]
  total: number
  low: number
  high: number
}

const roundTo10 = (n: number) => Math.round(n / 10) * 10

export function estimate(input: EstimateInput): Estimate {
  const tables = Math.ceil(input.guests / GUESTS_PER_TABLE)
  const place = PLACES[input.place]
  const decoration = [
    { label: `Βασικός στολισμός: ${EVENTS[input.event].label}`, amount: EVENTS[input.event].base },
    { label: `Λουλούδια για ${tables} ${tables === 1 ? 'τραπέζι' : 'τραπέζια'}`, amount: tables * FLOWERS[input.flowers].perTable },
    ...input.extras.map((id) => ({ label: EXTRAS[id].label, amount: EXTRAS[id].price })),
  ]
  const decorationCost = decoration.reduce((sum, r) => sum + r.amount, 0)
  const rows = [
    ...decoration,
    { label: `Δυσκολία χώρου: ${place.label}`, amount: Math.round(decorationCost * place.surcharge) },
    ...input.difficulties.map((id) => ({ label: DIFFICULTIES[id].label, amount: DIFFICULTIES[id].price })),
    { label: `Μετακίνηση: ${AREAS[input.area].label}`, amount: AREAS[input.area].price ?? 0 },
  ].filter((r) => r.amount > 0)
  const total = rows.reduce((sum, r) => sum + r.amount, 0)
  return { rows, total, low: roundTo10(total * (1 - MARGIN)), high: roundTo10(total * (1 + MARGIN)) }
}

import { useState } from 'react'
import { mailto } from '../cart'
import {
  AREAS, DIFFICULTIES, estimate, EVENTS, EXTRAS, FLOWERS, MAX_GUESTS, PLACES, PRICES_CONFIRMED,
  type EstimateInput,
} from '../pricing'
import { formatEuro } from '../products'
import { SHOP } from '../shop'
import { usePageTitle } from '../usePageTitle'

const areaCost = (price: number | null) =>
  price === null ? 'κατόπιν συνεννόησης' : price === 0 ? 'χωρίς επιπλέον κόστος' : `+${euro(price)}`

const START: EstimateInput = {
  event: 'gamos', place: 'aithousa', flowers: 'kanonika', guests: 100, area: 'viotia', extras: [], difficulties: [],
}

const keysOf = <T extends object>(options: T) => Object.keys(options) as (keyof T & string)[]
const toggle = <T,>(list: T[], item: T) => (list.includes(item) ? list.filter((x) => x !== item) : [...list, item])
/** Whole number from a text field, kept between min and max. */
const toCount = (text: string, min: number, max: number) =>
  Math.min(max, Math.max(min, Math.trunc(Number(text)) || 0))
const euro = (amount: number) => formatEuro(amount).replace(',00', '')

export function EstimatePage() {
  usePageTitle('Εκτίμηση τιμής δεξίωσης')
  const [choices, setChoices] = useState(START)
  const [guests, setGuests] = useState(String(START.guests))
  const [placeName, setPlaceName] = useState('')
  const set = (change: Partial<EstimateInput>) => setChoices((now) => ({ ...now, ...change }))

  const input = { ...choices, guests: toCount(guests, 1, MAX_GUESTS) }
  const result = estimate(input)
  const range = `${euro(result.low)} έως ${euro(result.high)}`
  const message = [
    'Καλησπέρα, θα ήθελα προσφορά για δεξίωση:',
    '',
    `Εκδήλωση: ${EVENTS[input.event].label}`,
    `Χώρος: ${PLACES[input.place].label}${placeName.trim() ? ` (${placeName.trim()})` : ''}`,
    `Περιοχή: ${AREAS[input.area].label}`,
    `Καλεσμένοι: ${input.guests}`,
    `Λουλούδια: ${FLOWERS[input.flowers].label}`,
    ...input.extras.map((id) => `- ${EXTRAS[id].label}`),
    ...input.difficulties.map((id) => `- ${DIFFICULTIES[id].label}`),
    '',
    `Εκτίμηση από το site: ${range}`,
  ].join('\n')

  return (
    <section className="band">
      <h1>Εκτίμηση τιμής δεξίωσης</h1>
      <div className="estimate">
        <form onSubmit={(e) => e.preventDefault()}>
          <fieldset>
            <legend>Εκδήλωση</legend>
            <div className="choices">
              {keysOf(EVENTS).map((id) => (
                <label key={id} className="check">
                  <input type="radio" name="event" checked={choices.event === id} onChange={() => set({ event: id })} />
                  {EVENTS[id].label}
                </label>
              ))}
            </div>
          </fieldset>
          <label>
            Είδος χώρου
            <select id="place" value={choices.place} onChange={(e) => set({ place: e.target.value as EstimateInput['place'] })}>
              {keysOf(PLACES).map((id) => (
                <option key={id} value={id}>
                  {PLACES[id].label}{PLACES[id].surcharge ? ` (+${Math.round(PLACES[id].surcharge * 100)}%)` : ''}
                </option>
              ))}
            </select>
          </label>
          <label>
            Όνομα του χώρου (προαιρετικά)
            <input id="place-name" maxLength={120} value={placeName} onChange={(e) => setPlaceName(e.target.value)} />
          </label>
          <div className="pair">
            <label>
              Καλεσμένοι
              <input id="guests" type="number" min={1} max={MAX_GUESTS} value={guests}
                onChange={(e) => setGuests(e.target.value)} onBlur={() => setGuests(String(input.guests))} />
            </label>
            <label>
              Περιοχή
              <select id="area" value={choices.area} onChange={(e) => set({ area: e.target.value as EstimateInput['area'] })}>
                {keysOf(AREAS).map((id) => <option key={id} value={id}>{AREAS[id].label} ({areaCost(AREAS[id].price)})</option>)}
              </select>
            </label>
          </div>
          <label>
            Λουλούδια
            <select id="flowers" value={choices.flowers} onChange={(e) => set({ flowers: e.target.value as EstimateInput['flowers'] })}>
              {keysOf(FLOWERS).map((id) => <option key={id} value={id}>{FLOWERS[id].label}</option>)}
            </select>
          </label>
          <fieldset>
            <legend>Επιπλέον στολισμός</legend>
            {keysOf(EXTRAS).map((id) => (
              <label key={id} className="check">
                <input type="checkbox" checked={choices.extras.includes(id)} onChange={() => set({ extras: toggle(choices.extras, id) })} />
                {EXTRAS[id].label}
              </label>
            ))}
          </fieldset>
          <fieldset>
            <legend>Δυσκολίες στο στήσιμο</legend>
            {keysOf(DIFFICULTIES).map((id) => (
              <label key={id} className="check">
                <input type="checkbox" checked={choices.difficulties.includes(id)} onChange={() => set({ difficulties: toggle(choices.difficulties, id) })} />
                {DIFFICULTIES[id].label}
              </label>
            ))}
          </fieldset>
        </form>

        <aside className="result" aria-label="Αποτέλεσμα">
          {!PRICES_CONFIRMED && <p className="notice">Δοκιμαστικές τιμές. Το κατάστημα δεν τις έχει επιβεβαιώσει ακόμη.</p>}
          <h2>Περίπου</h2>
          <p className="range" role="status">{range}</p>
          <table>
            <tbody>
              {result.rows.map((r) => <tr key={r.label}><th scope="row">{r.label}</th><td>{euro(r.amount)}</td></tr>)}
            </tbody>
            <tfoot><tr><th scope="row">Σύνολο</th><td>{euro(result.total)}</td></tr></tfoot>
          </table>
          <p>Είναι εκτίμηση, όχι προσφορά. Αφορά τον στολισμό, όχι το φαγητό ή την ενοικίαση του χώρου.{AREAS[input.area].price === null && ' Το κόστος μετακίνησης για την περιοχή σας δεν περιλαμβάνεται και συμφωνείται με το κατάστημα.'}</p>
          <div className="actions">
            <a className="button" href={mailto('Προσφορά για δεξίωση', message)}>Ζητήστε προσφορά με email</a>
            <a className="button ghost" href={SHOP.phoneHref}>{SHOP.phone}</a>
          </div>
        </aside>
      </div>
    </section>
  )
}

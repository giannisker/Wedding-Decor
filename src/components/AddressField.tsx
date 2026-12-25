import { useEffect, useState, type KeyboardEvent } from 'react'
import { searchAddresses, type Address } from '../addressSearch'

interface AddressFieldProps {
  value: string
  onChange: (street: string) => void
  onSelect: (address: Address) => void
}

/** Street field with suggestions. If the search is unavailable it is a normal text field. */
export function AddressField({ value, onChange, onSelect }: AddressFieldProps) {
  const [query, setQuery] = useState('')
  const [found, setFound] = useState<Address[]>([])
  const [active, setActive] = useState(-1)

  useEffect(() => {
    if (query.trim().length < 3) return
    const request = new AbortController()
    const timer = setTimeout(async () => {
      try {
        const addresses = await searchAddresses(query.trim(), request.signal)
        if (request.signal.aborted) return
        setFound(addresses)
        setActive(-1)
      } catch {
        if (!request.signal.aborted) setFound([])
      }
    }, 350)
    return () => {
      clearTimeout(timer)
      request.abort()
    }
  }, [query])

  const close = () => {
    setQuery('')
    setFound([])
    setActive(-1)
  }
  const select = (address: Address) => {
    onSelect(address)
    close()
  }
  const type = (text: string) => {
    onChange(text)
    setQuery(text)
    if (text.trim().length < 3) setFound([])
  }
  const onKeyDown = (e: KeyboardEvent) => {
    if (!found.length) return
    if (e.key === 'ArrowDown') setActive((i) => (i + 1) % found.length)
    else if (e.key === 'ArrowUp') setActive((i) => (i <= 0 ? found.length : i) - 1)
    else if (e.key === 'Enter' && active >= 0) select(found[active])
    else if (e.key === 'Escape') close()
    else return
    e.preventDefault()
  }

  return (
    <div className="combo">
      <label>
        Διεύθυνση
        <input
          id="address" role="combobox" aria-autocomplete="list" aria-expanded={found.length > 0} aria-controls="address-list"
          aria-activedescendant={active >= 0 ? `address-${active}` : undefined}
          autoComplete="off" required maxLength={150} placeholder="Οδός και αριθμός"
          value={value} onChange={(e) => type(e.target.value)} onKeyDown={onKeyDown} onBlur={close}
        />
      </label>
      {found.length > 0 && (
        <div className="suggestions">
          <ul id="address-list" role="listbox" aria-label="Προτεινόμενες διευθύνσεις">
            {found.map((a, i) => (
              <li key={`${a.street}|${a.details}`} id={`address-${i}`} role="option" aria-selected={i === active}
                onMouseDown={(e) => e.preventDefault()} onClick={() => select(a)}>
                {a.street}
                <small>{a.details}</small>
              </li>
            ))}
          </ul>
          <div className="source">© OpenStreetMap</div>
        </div>
      )}
    </div>
  )
}

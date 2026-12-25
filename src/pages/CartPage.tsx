import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { findProduct, MAX_QUANTITY, mailto, orderText, useCart, type Customer } from '../cart'
import { Photo } from '../components/Photo'
import { Suitcase } from '../components/Suitcase'
import { formatEuro, priceLabel } from '../products'
import { SHOP } from '../shop'
import { usePageTitle } from '../usePageTitle'

export function CartPage() {
  usePageTitle('Καλάθι')
  const { lines, setQuantity, remove, clear } = useCart()
  const [customer, setCustomer] = useState<Customer>({ name: '', phone: '', date: '', message: '' })
  const [prepared, setPrepared] = useState(false)
  const [copyStatus, setCopyStatus] = useState('')

  if (!lines.length) {
    return (
      <section className="band empty">
        <h1>Το καλάθι είναι άδειο</h1>
        <p>Δείτε τα ρούχα και τα είδη βάπτισης στο e-shop.</p>
        <Link className="button" to="/eshop">Στο e-shop</Link>
      </section>
    )
  }

  const items = lines.map((line) => ({ line, product: findProduct(line.productId)! }))
  const allPriced = items.every(({ product }) => product.price !== undefined)
  const total = items.reduce((sum, { line, product }) => sum + (product.price ?? 0) * line.quantity, 0)
  const text = orderText(lines, customer)
  const set = (field: keyof Customer) => (e: { target: { value: string } }) =>
    setCustomer((now) => ({ ...now, [field]: e.target.value }))

  const submit = (e: FormEvent) => {
    e.preventDefault()
    setPrepared(true)
    window.location.href = mailto('Παραγγελία από το e-shop', text)
  }
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
      setCopyStatus('Αντιγράφηκε.')
    } catch {
      setCopyStatus('Δεν έγινε αντιγραφή. Επιλέξτε το κείμενο και αντιγράψτε το.')
    }
  }

  return (
    <section className="band cart">
      <div>
        <h1>Καλάθι</h1>
        <ul className="lines">
          {items.map(({ line, product }, i) => (
            <li key={`${line.productId}|${line.note}`}>
              {product.images[0] ? <Photo name={product.images[0]} alt="" sizes="96px" /> : <Suitcase />}
              <div>
                <Link to={`/eshop/${product.id}`}>{product.name}</Link>
                {line.note && <p>{line.note}</p>}
                <p>{priceLabel(product)}</p>
              </div>
              <div className="line-controls">
                <button type="button" aria-label={`Λιγότερα: ${product.name}`} disabled={line.quantity === 1} onClick={() => setQuantity(i, line.quantity - 1)}>−</button>
                <span>{line.quantity}</span>
                <button type="button" aria-label={`Περισσότερα: ${product.name}`} disabled={line.quantity === MAX_QUANTITY} onClick={() => setQuantity(i, line.quantity + 1)}>+</button>
                <button type="button" className="text" aria-label={`Αφαίρεση: ${product.name}`} onClick={() => remove(i)}>Αφαίρεση</button>
              </div>
            </li>
          ))}
        </ul>
        {allPriced && <p className="price">Σύνολο: {formatEuro(total)}</p>}
        <button type="button" className="text" onClick={clear}>Άδειασμα καλαθιού</button>
      </div>

      <form className="order" onSubmit={submit}>
        <h2>Στείλτε την παραγγελία</h2>
        <p>Θα ανοίξει το email σας με έτοιμο μήνυμα προς το κατάστημα. Η παραγγελία φεύγει μόνο όταν πατήσετε αποστολή εκεί.</p>
        <label>Όνομα<input id="name" autoComplete="name" required pattern=".*\S.*" value={customer.name} onChange={set('name')} /></label>
        <label>Τηλέφωνο<input id="phone" type="tel" autoComplete="tel" required pattern="[+]?[0-9 ]{10,17}" title="Τουλάχιστον 10 ψηφία" value={customer.phone} onChange={set('phone')} /></label>
        <label>Ημερομηνία εκδήλωσης (προαιρετικά)<input id="date" type="date" value={customer.date} onChange={set('date')} /></label>
        <label>Σχόλια (προαιρετικά)<textarea id="message" rows={3} maxLength={600} value={customer.message} onChange={set('message')} /></label>
        <button className="button" type="submit">Άνοιγμα email</button>
        {prepared && (
          <div className="fallback" role="status">
            <p>Δεν άνοιξε το email; Αντιγράψτε το κείμενο και στείλτε το στο {SHOP.email}, ή καλέστε μας στο <a href={SHOP.phoneHref}>{SHOP.phone}</a>.</p>
            <pre>{text}</pre>
            <button type="button" className="text" onClick={copy}>Αντιγραφή κειμένου</button> {copyStatus}
          </div>
        )}
      </form>
    </section>
  )
}

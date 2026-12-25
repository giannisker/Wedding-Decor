import { useState } from 'react'
import { Link } from 'react-router-dom'
import { findProduct, MAX_QUANTITY, useCart } from '../cart'
import { AddressField } from '../components/AddressField'
import { Photo } from '../components/Photo'
import { formatEuro } from '../products'
import { usePageTitle } from '../usePageTitle'

const EMPTY = { name: '', phone: '', street: '', city: '', postcode: '' }

export function CartPage() {
  usePageTitle('Καλάθι')
  const { lines, setQuantity, remove, clear } = useCart()
  const [customer, setCustomer] = useState(EMPTY)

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
  const total = items.reduce((sum, { line, product }) => sum + product.price * line.quantity, 0)
  const change = (part: Partial<typeof EMPTY>) => setCustomer((now) => ({ ...now, ...part }))

  return (
    <section className="band cart">
      <div>
        <h1>Καλάθι</h1>
        <ul className="lines">
          {items.map(({ line, product }, i) => (
            <li key={`${line.productId}|${line.note}`}>
              <Photo name={product.images[0]} alt="" sizes="96px" />
              <div>
                <Link to={`/eshop/${product.id}`}>{product.name}</Link>
                {line.note && <p>{product.sized ? 'Μέγεθος' : product.question}: {line.note}</p>}
                <p>{formatEuro(product.price * line.quantity)}</p>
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
        <p className="price">Σύνολο: {formatEuro(total)}</p>
        <button type="button" className="text" onClick={clear}>Άδειασμα καλαθιού</button>
      </div>

      <form className="order" onSubmit={(e) => e.preventDefault()}>
        <h2>Στοιχεία αποστολής</h2>
        <p>Αποστολές μόνο εντός Ελλάδας.</p>
        <label>Όνομα<input id="name" autoComplete="name" required pattern=".*\S.*" value={customer.name} onChange={(e) => change({ name: e.target.value })} /></label>
        <label>Τηλέφωνο<input id="phone" type="tel" autoComplete="tel" required pattern="[+]?[0-9 ]{10,17}" title="Τουλάχιστον 10 ψηφία" value={customer.phone} onChange={(e) => change({ phone: e.target.value })} /></label>
        <AddressField
          value={customer.street}
          onChange={(street) => change({ street })}
          onSelect={({ street, city, postcode }) => change({ street, city, postcode })}
        />
        <div className="city">
          <label>Πόλη<input id="city" autoComplete="address-level2" required pattern=".*\S.*" value={customer.city} onChange={(e) => change({ city: e.target.value })} /></label>
          {/* Greek postcodes run from 100 00 to 859 99. */}
          <label>Τ.Κ.<input id="postcode" inputMode="numeric" autoComplete="postal-code" required pattern="[1-8][0-9]{2} ?[0-9]{2}" title="Ελληνικός Τ.Κ., 5 ψηφία" value={customer.postcode} onChange={(e) => change({ postcode: e.target.value })} /></label>
        </div>
        <label>Χώρα<input id="country" value="Ελλάδα" readOnly /></label>
        {/* Online payment is not connected yet, so this does nothing on purpose. */}
        <button className="button" type="button">Προχωρήστε στην πληρωμή</button>
      </form>
    </section>
  )
}

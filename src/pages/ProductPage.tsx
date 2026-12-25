import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router-dom'
import { clampQuantity, findProduct, MAX_QUANTITY, useCart } from '../cart'
import { Photo } from '../components/Photo'
import { Suitcase } from '../components/Suitcase'
import { CATEGORIES, priceLabel, type Product } from '../products'
import { usePageTitle } from '../usePageTitle'
import { NotFoundPage } from './NotFoundPage'

export function ProductPage() {
  const product = findProduct(useParams().id)
  return product ? <ProductDetails product={product} /> : <NotFoundPage />
}

function ProductDetails({ product }: { product: Product }) {
  usePageTitle(product.name)
  const { add } = useCart()
  const [shown, setShown] = useState(0)
  const [note, setNote] = useState('')
  const [quantity, setQuantity] = useState('1')
  const [added, setAdded] = useState(false)
  const category = CATEGORIES.find((c) => c.id === product.category)!
  const asksNote = product.sized || product.madeToOrder

  const submit = (e: FormEvent) => {
    e.preventDefault()
    add({ productId: product.id, note: note.trim(), quantity: clampQuantity(Number(quantity)) })
    setAdded(true)
  }

  return (
    <section className="band product">
      <div className="product-photos">
        {product.images.length ? (
          <Photo key={shown} name={product.images[shown]} alt={`${product.name}, φωτογραφία ${shown + 1}`} sizes="(max-width: 800px) 100vw, 55vw" eager />
        ) : <Suitcase />}
        {product.images.length > 1 && (
          <div className="thumbs">
            {product.images.map((name, i) => (
              <button key={name} type="button" aria-label={`Φωτογραφία ${i + 1}`} aria-pressed={i === shown} onClick={() => setShown(i)}>
                <Photo name={name} alt="" sizes="90px" />
              </button>
            ))}
          </div>
        )}
      </div>
      <div className="product-info">
        <Link to={`/eshop?katigoria=${category.id}`}>{category.name}</Link>
        <h1>{product.name}</h1>
        <p className="price">{priceLabel(product)}</p>
        <p>{product.description}</p>
        <form onSubmit={submit} onChange={() => setAdded(false)}>
          {asksNote && (
            <label>
              {product.sized ? 'Ηλικία ή μέγεθος παιδιού' : 'Τι θα θέλατε;'}
              <input id="note" value={note} maxLength={200} required onChange={(e) => setNote(e.target.value)}
                placeholder={product.sized ? 'π.χ. 12 μηνών' : 'π.χ. χρώμα, θέμα'} />
            </label>
          )}
          <label>
            Ποσότητα
            <input id="quantity" className="quantity" type="number" min={1} max={MAX_QUANTITY} required value={quantity} onChange={(e) => setQuantity(e.target.value)} />
          </label>
          <button className="button" type="submit">Προσθήκη στο καλάθι</button>
        </form>
        <p role="status">{added && <>Μπήκε στο καλάθι. <Link to="/kalathi">Δείτε το καλάθι</Link></>}</p>
      </div>
    </section>
  )
}

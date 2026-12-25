import { Link, useSearchParams } from 'react-router-dom'
import { Photo } from '../components/Photo'
import { Suitcase } from '../components/Suitcase'
import { CATEGORIES, PRODUCTS, priceLabel } from '../products'
import { usePageTitle } from '../usePageTitle'

export function ShopPage() {
  usePageTitle('E-shop')
  const [params] = useSearchParams()
  const active = CATEGORIES.find((c) => c.id === params.get('katigoria'))
  const products = active ? PRODUCTS.filter((p) => p.category === active.id) : PRODUCTS

  return (
    <section className="band">
      <div className="intro">
        <h1>{active?.name ?? 'E-shop'}</h1>
        <p>Βάλτε στο καλάθι ό,τι σας αρέσει και στείλτε μας την παραγγελία. Δεν γίνεται πληρωμή μέσα από το site.</p>
      </div>
      <nav className="filters" aria-label="Κατηγορίες">
        <Link to="/eshop" aria-current={active ? undefined : 'true'}>Όλα</Link>
        {CATEGORIES.map((c) => (
          <Link key={c.id} to={`/eshop?katigoria=${c.id}`} aria-current={c === active ? 'true' : undefined}>{c.name}</Link>
        ))}
      </nav>
      <ul className="products">
        {products.map((p) => (
          <li key={p.id}>
            <Link to={`/eshop/${p.id}`}>
              {p.images[0] ? <Photo name={p.images[0]} alt="" /> : <Suitcase />}
              <h2>{p.name}</h2>
              <p>{p.madeToOrder ? 'Κατόπιν παραγγελίας' : priceLabel(p)}</p>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

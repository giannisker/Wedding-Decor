import { Link } from 'react-router-dom'
import { BAPTISMS, DECORATIONS } from '../albums'
import { Gallery } from '../components/Gallery'
import { Photo } from '../components/Photo'
import { PhotoCredit } from '../components/PhotoCredit'
import { CATEGORIES } from '../products'
import { SHOP } from '../shop'
import { usePageTitle } from '../usePageTitle'

const WEDDING = DECORATIONS.albums[0]
const BAPTISM = BAPTISMS.albums[0]

export function HomePage() {
  usePageTitle('Γάμος και βάπτιση στη Λιβαδειά')
  return (
    <>
      <section className="hero">
        <div className="hero-text">
          <h1>
            <span className="script">{SHOP.name}</span>
            <span className="kind">Boutique</span>
            <span className="events">Γάμος - Βάπτιση</span>
          </h1>
          <p>Λουλούδια, κεριά και φανάρια για την εκκλησία, και ό,τι χρειάζεται το παιδί για τη βάπτιση.</p>
          <div className="actions">
            <a className="button" href={SHOP.phoneHref}>Καλέστε {SHOP.phone}</a>
            <Link className="button ghost" to="/ektimisi">Εκτίμηση τιμής</Link>
          </div>
        </div>
        <Photo name="wedding-01-6" alt="Στολισμένη εκκλησία το σούρουπο, με αψίδα από λευκά λουλούδια και φανάρια" sizes="1080px" eager />
      </section>

      <section className="band">
        <h2>Γάμος</h2>
        <Gallery photos={WEDDING.photos.slice(0, 3)} />
        <PhotoCredit album={WEDDING} />
        <Link className="more" to={DECORATIONS.path}>Όλοι οι στολισμοί</Link>
      </section>

      <section className="band">
        <h2>Βάπτιση</h2>
        <Gallery photos={BAPTISM.photos.slice(1, 5)} />
        <PhotoCredit album={BAPTISM} />
        <Link className="more" to={BAPTISMS.path}>Όλες οι βαπτίσεις</Link>
      </section>

      <section className="band">
        <h2>E-shop</h2>
        <div className="tiles">
          {CATEGORIES.map((c) => (
            <Link key={c.id} to={`/eshop?katigoria=${c.id}`}>
              <Photo name={c.image} alt="" />
              <span>{c.name}</span>
            </Link>
          ))}
          <Link className="all" to="/eshop">Όλα τα προϊόντα</Link>
        </div>
      </section>
    </>
  )
}

import { Link, NavLink } from 'react-router-dom'
import { ALBUM_CATEGORIES } from '../albums'
import { useCart } from '../cart'
import { SHOP } from '../shop'

export function Header() {
  const count = useCart().lines.reduce((sum, l) => sum + l.quantity, 0)
  return (
    <header className="top">
      <Link className="brand" to="/">{SHOP.name}</Link>
      <nav aria-label="Κύριο μενού">
        {ALBUM_CATEGORIES.map((c) => <NavLink key={c.path} to={c.path}>{c.name}</NavLink>)}
        <NavLink to="/eshop">E-shop</NavLink>
        <NavLink to="/ektimisi">Εκτίμηση τιμής</NavLink>
        <Link to="#epikoinonia">Επικοινωνία</Link>
      </nav>
      <NavLink className="cart-link" to="/kalathi">
        Καλάθι <span className="count">{count}</span>
      </NavLink>
    </header>
  )
}

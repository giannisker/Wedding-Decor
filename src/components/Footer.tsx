import { SHOP } from '../shop'
import { Icon } from './Icon'

export function Footer() {
  return (
    <footer id="epikoinonia">
      <div className="map">
        <iframe src={SHOP.mapEmbed} title={`Χάρτης: ${SHOP.address}`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        <a href={SHOP.mapLink} target="_blank" rel="noreferrer">Άνοιγμα στο Google Maps</a>
      </div>
      <div>
        <h2>Επικοινωνία</h2>
        <ul className="contact">
          <li><Icon name="address" />{SHOP.address}</li>
          <li><Icon name="phone" /><a href={SHOP.phoneHref}>{SHOP.phone}</a></li>
          <li><Icon name="email" /><a href={`mailto:${SHOP.email}`}>{SHOP.email}</a></li>
          <li><Icon name="instagram" /><a href={SHOP.instagram} target="_blank" rel="noreferrer">Instagram</a></li>
          <li><Icon name="facebook" /><a href={SHOP.facebook} target="_blank" rel="noreferrer">Facebook</a></li>
        </ul>
      </div>
    </footer>
  )
}

const address = 'Γεωργαντά 15, Λιβαδειά'

export const SHOP = {
  name: 'Wedding Decor',
  address,
  phone: '22610 87619',
  phoneHref: 'tel:+302261087619',
  email: 'evanidou5@yahoo.gr',
  instagram: 'https://www.instagram.com/wedding_decor_livadia/',
  facebook: 'https://www.facebook.com/EvaggeliaTarnanidi/',
  mapEmbed: `https://maps.google.com/maps?q=${encodeURIComponent(address)}&z=16&hl=el&output=embed`,
  mapLink: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`,
}

export const mailto = (subject: string, text: string) =>
  `mailto:${SHOP.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replaceAll('\n', '\r\n'))}`

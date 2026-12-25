import { createContext, useContext } from 'react'
import { PRODUCTS, priceLabel, type Product } from './products'
import { SHOP } from './shop'

export interface CartLine {
  productId: string
  /** Age or size, or the description of a made-to-order item. */
  note: string
  quantity: number
}

export interface Customer {
  name: string
  phone: string
  date: string
  message: string
}

export const MAX_QUANTITY = 999
const STORAGE_KEY = 'wedding-decor-cart'

export const findProduct = (id: string | undefined): Product | undefined => PRODUCTS.find((p) => p.id === id)

export const clampQuantity = (value: number) =>
  Number.isFinite(value) ? Math.min(MAX_QUANTITY, Math.max(1, Math.trunc(value))) : 1

export function addLine(lines: CartLine[], line: CartLine): CartLine[] {
  const same = (l: CartLine) => l.productId === line.productId && l.note === line.note
  return lines.some(same)
    ? lines.map((l) => (same(l) ? { ...l, quantity: clampQuantity(l.quantity + line.quantity) } : l))
    : [...lines, line]
}

/** Reads the saved cart, dropping anything malformed or no longer sold. */
export function loadCart(): CartLine[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '[]')
    if (!Array.isArray(saved)) return []
    return saved
      .filter((l) => l && typeof l.note === 'string' && findProduct(l.productId))
      .map((l) => ({ productId: l.productId, note: l.note, quantity: clampQuantity(Number(l.quantity)) }))
  } catch {
    return []
  }
}

export function saveCart(lines: CartLine[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
  } catch {
    // Storage is blocked or full: the cart still works until the page closes.
  }
}

export function orderText(lines: CartLine[], customer: Customer): string {
  const items = lines.map((line) => {
    const product = findProduct(line.productId)!
    const note = line.note ? ` (${line.note})` : ''
    return `- ${line.quantity} x ${product.name} [${product.id}]${note}, ${priceLabel(product)}`
  })
  const [year, month, day] = customer.date.split('-')
  return [
    'Καλησπέρα, με ενδιαφέρουν τα παρακάτω:',
    '',
    ...items,
    '',
    `Όνομα: ${customer.name.trim()}`,
    `Τηλέφωνο: ${customer.phone.trim()}`,
    ...(customer.date ? [`Ημερομηνία εκδήλωσης: ${day}/${month}/${year}`] : []),
    ...(customer.message.trim() ? ['', customer.message.trim()] : []),
  ].join('\n')
}

export const mailto = (subject: string, text: string) =>
  `mailto:${SHOP.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text.replaceAll('\n', '\r\n'))}`

export interface CartApi {
  lines: CartLine[]
  add: (line: CartLine) => void
  setQuantity: (index: number, quantity: number) => void
  remove: (index: number) => void
  clear: () => void
}

export const CartContext = createContext<CartApi | null>(null)

export function useCart(): CartApi {
  const cart = useContext(CartContext)
  if (!cart) throw new Error('useCart must be used inside CartProvider')
  return cart
}

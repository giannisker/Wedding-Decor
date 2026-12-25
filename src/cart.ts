import { createContext, useContext } from 'react'
import { PRODUCTS, SIZES, type Product } from './products'

export interface CartLine {
  productId: string
  /** The chosen size, or the answer to the product's question. */
  note: string
  quantity: number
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
      .filter((l) => {
        const product = l && typeof l.note === 'string' && findProduct(l.productId)
        return product && (!product.sized || SIZES.includes(l.note))
      })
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

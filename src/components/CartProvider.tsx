import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { addLine, CartContext, clampQuantity, loadCart, saveCart, type CartApi } from '../cart'

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState(loadCart)
  useEffect(() => saveCart(lines), [lines])

  const cart = useMemo<CartApi>(() => ({
    lines,
    add: (line) => setLines((now) => addLine(now, line)),
    setQuantity: (index, quantity) =>
      setLines((now) => now.map((l, i) => (i === index ? { ...l, quantity: clampQuantity(quantity) } : l))),
    remove: (index) => setLines((now) => now.filter((_, i) => i !== index)),
    clear: () => setLines([]),
  }), [lines])

  return <CartContext value={cart}>{children}</CartContext>
}

import { createContext, useContext, useState } from 'react'
import ProductModal from './ProductModal.jsx'

const Ctx = createContext(null)

export function ProductModalProvider({ children }) {
  const [product, setProduct] = useState(null)
  return (
    <Ctx.Provider value={setProduct}>
      {children}
      <ProductModal product={product} onClose={() => setProduct(null)} />
    </Ctx.Provider>
  )
}

/**
 * Returns a setter that opens the product detail modal with the given
 * product object. Pass `{ name, price, img, description?, allergens?, kind? }`.
 */
export function useOpenProduct() {
  return useContext(Ctx)
}

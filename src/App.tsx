import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { ALBUM_CATEGORIES } from './albums'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { AlbumCategoryPage, AlbumPage } from './pages/AlbumPages'
import { CartPage } from './pages/CartPage'
import { EstimatePage } from './pages/EstimatePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { ProductPage } from './pages/ProductPage'
import { ShopPage } from './pages/ShopPage'

/** Goes to the top on a new page, or to the section named in the hash. */
function useScrollOnNavigate() {
  const { pathname, hash, key } = useLocation()
  useEffect(() => {
    const section = hash ? document.getElementById(hash.slice(1)) : null
    if (section) section.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, hash, key])
}

export default function App() {
  useScrollOnNavigate()
  const { pathname } = useLocation()
  return (
    <>
      <a className="skip" href="#main">Μετάβαση στο περιεχόμενο</a>
      <Header />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          {ALBUM_CATEGORIES.map((c) => (
            <Route key={c.path} path={c.path}>
              <Route index element={<AlbumCategoryPage category={c} />} />
              <Route path=":id" element={<AlbumPage category={c} />} />
            </Route>
          ))}
          <Route path="/ektimisi" element={<EstimatePage />} />
          <Route path="/eshop" element={<ShopPage />} />
          <Route path="/eshop/:id" element={<ProductPage key={pathname} />} />
          <Route path="/kalathi" element={<CartPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import Reveal from './components/Reveal.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import ScrollProgress from './components/ScrollProgress.jsx'
import { ProductModalProvider } from './components/ProductModalProvider.jsx'
import BakeOfTheDay from './components/BakeOfTheDay.jsx'

import HomePage from './pages/HomePage.jsx'
import MenuPage from './pages/MenuPage.jsx'
import CraftPage from './pages/CraftPage.jsx'
import ContactPage from './pages/ContactPage.jsx'

export default function App() {
  return (
    <ProductModalProvider>
      <div className="min-h-screen bg-brand-cream">
        <ScrollToTop />
        <ScrollProgress />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-brand-orange focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <BakeOfTheDay />
        <Navbar />
        <main id="main">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/craft" element={<CraftPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Reveal>
          <Footer />
        </Reveal>
      </div>
    </ProductModalProvider>
  )
}

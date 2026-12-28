import { useEffect } from 'react'
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'
import Home from './pages/Home'
import TripConfigurator from './pages/TripConfigurator'
import Buses from './pages/Buses'
import RoutesPage from './pages/Routes'
import TourDetail from './pages/TourDetail'
import About from './pages/About'
import Contact from './pages/Contact'
import PhotoCredits from './pages/PhotoCredits'
import NotFound from './pages/NotFound'

function ScrollManager() {
  const location = useLocation()

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1))
      // Wait a frame so the page is mounted before scrolling to the anchor.
      const raf = requestAnimationFrame(() => {
        const target = document.getElementById(id)
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
        } else {
          window.scrollTo({ top: 0 })
        }
      })
      return () => cancelAnimationFrame(raf)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [location.pathname, location.hash, location.search])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <div className="flex min-h-screen flex-col overflow-x-clip">
        <a
          href="#main-content"
          className="sr-only z-[100] rounded-full bg-cream-50 px-5 py-3 text-sm font-bold text-maroon-900 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/trip-configurator" element={<TripConfigurator />} />
            <Route path="/buses" element={<Buses />} />
            <Route path="/routes" element={<RoutesPage />} />
            <Route path="/routes/:slug" element={<TourDetail />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/photo-credits" element={<PhotoCredits />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
        <MobileActionBar />
      </div>
    </BrowserRouter>
  )
}

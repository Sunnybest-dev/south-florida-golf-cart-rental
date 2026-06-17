import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import ServiceAreas from './pages/ServiceAreas'
import CartRentals from './pages/CartRentals'
import Blog from './pages/Blog'
import BlogPost from './pages/BlogPost'
import Resources from './pages/Resources'
import DelrayBeach from './pages/DelrayBeach'
import BoyntonBeach from './pages/BoyntonBeach'
import DeerfieldBeach from './pages/DeerfieldBeach'
import PompanoBeach from './pages/PompanoBeach'
import WeddingRentals from './pages/WeddingRentals'
import StreetLegalLaws from './pages/StreetLegalLaws'
import DelrayVacationGuide from './pages/DelrayVacationGuide'
import EventRentals from './pages/EventRentals'
import BestWaysDelray from './pages/BestWaysDelray'
import CatalogCategory from './pages/CatalogCategory'
import Booking from './pages/Booking'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])
  return null
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <Routes>
          {/* Main pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/cart-rentals" element={<CartRentals />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<BlogPost />} />
          <Route path="/resources" element={<Resources />} />

          {/* Service Areas */}
          <Route path="/service-areas" element={<ServiceAreas />} />
          <Route path="/golf-cart-rentals-in-delray-beach-fl" element={<DelrayBeach />} />
          <Route path="/golf-cart-rentals-in-boynton-beach-fl" element={<BoyntonBeach />} />
          <Route path="/golf-cart-rentals-in-deerfield-beach-fl" element={<DeerfieldBeach />} />
          <Route path="/golf-cart-rentals-in-pompano-beach-fl" element={<PompanoBeach />} />

          {/* Cart catalog categories */}
          <Route path="/catalog/4-passenger" element={<CatalogCategory category="4-passenger" />} />
          <Route path="/catalog/6-passenger" element={<CatalogCategory category="6-passenger" />} />
          <Route path="/catalog/8-passenger" element={<CatalogCategory category="8-passenger" />} />
          <Route path="/catalog/utility" element={<CatalogCategory category="utility" />} />

          {/* Resource articles */}
          <Route path="/golf-cart-rentals-for-weddings-in-south-florida" element={<WeddingRentals />} />
          <Route path="/street-legal-golf-cart-laws-in-florida" element={<StreetLegalLaws />} />
          <Route path="/delray-beach-vacation-transportation-guide" element={<DelrayVacationGuide />} />
          <Route path="/golf-cart-rentals-for-events" element={<EventRentals />} />
          <Route path="/best-ways-to-get-around-delray-beach" element={<BestWaysDelray />} />
          <Route path="/booking" element={<Booking />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

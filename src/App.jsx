import { useState, useEffect } from 'react'
import { CartProvider } from './context/CartContext'

import Loading from './components/Loading'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Menu from './components/Menu'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import Booking from './components/Booking'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Cart from './components/Cart'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2400)
    return () => clearTimeout(timer)
  }, [])

  if (loading) return <Loading />

  return (
    <CartProvider>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Booking />
        <Contact />
      </main>

      <Footer />

      {/* Overlays */}
      <Cart />
      <WhatsAppFloat />
    </CartProvider>
  )
}

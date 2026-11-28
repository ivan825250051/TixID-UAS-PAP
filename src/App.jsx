import { useEffect, useState } from 'react'
import ChatModal from './components/ChatModal.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'
import Footer from './components/Footer.jsx'
import Navbar from './components/Navbar.jsx'
import BlogPage from './pages/BlogPage.jsx'
import CinemaDetailsPage from './pages/CinemaDetailsPage.jsx'
import ContactPage from './pages/ContactPage.jsx'
import HomePage from './pages/HomePage.jsx'
import HomeTwoPage from './pages/HomeTwoPage.jsx'
import MoviesPage from './pages/MoviesPage.jsx'
import PopularCinemasPage from './pages/PopularCinemasPage.jsx'

const ALIAS_RUTE = {
  '/': '/',
  '/825250051-Ivan.html': '/',
  '/index.html': '/',
  '/home2': '/home2',
  '/home2.html': '/home2',
  '/movies': '/movies',
  '/movies.html': '/movies',
  '/popular-cinemas': '/popular-cinemas',
  '/popular-cinemas.html': '/popular-cinemas',
  '/cinema-details': '/cinema-details',
  '/cinema-details.html': '/cinema-details',
  '/blog': '/blog',
  '/blog.html': '/blog',
  '/contact': '/contact',
  '/contact.html': '/contact',
}

const JUDUL_HALAMAN = {
  '/': 'TixID Bioskop',
  '/home2': 'TixID Bioskop - Home 2',
  '/movies': 'Our Movies - TixID Bioskop',
  '/popular-cinemas': 'Popular Cinemas - TixID Bioskop',
  '/cinema-details': 'Cinemas Details - TixID Bioskop',
  '/blog': 'Blog Grid - TixID Bioskop',
  '/contact': 'Contact - TixID Bioskop',
}

function normalisasiRute(pathname) {
  const bersih = (pathname || '/').replace(/\/+$/, '') || '/'
  return ALIAS_RUTE[bersih] || '/'
}

function App() {
  const [navigasi, setNavigasi] = useState(() => ({
    rute: normalisasiRute(window.location.pathname),
    hash: window.location.hash || '',
    token: 0,
  }))

  useEffect(() => {
    const handlePopState = () => {
      setNavigasi({
        rute: normalisasiRute(window.location.pathname),
        hash: window.location.hash || '',
        token: Date.now(),
      })
    }
    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  useEffect(() => {
    document.title = JUDUL_HALAMAN[navigasi.rute] || 'TixID Bioskop'

    if (navigasi.hash) {
      const rafId = window.requestAnimationFrame(() => {
        const targetEl = document.querySelector(navigasi.hash)
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' })
        }
      })
      return () => window.cancelAnimationFrame(rafId)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
    return undefined
  }, [navigasi])

  const pindahHalaman = (tujuan) => {
    const [pathBagian, hashBagian] = String(tujuan || '/').split('#')
    const ruteBaru = normalisasiRute(pathBagian)
    const hashBaru = hashBagian ? `#${hashBagian}` : ''
    window.history.pushState({}, '', `${ruteBaru}${hashBaru}`)
    setNavigasi({
      rute: ruteBaru,
      hash: hashBaru,
      token: Date.now(),
    })
  }

  const renderHalaman = () => {
    switch (navigasi.rute) {
      case '/home2':
        return <HomeTwoPage onNavigate={pindahHalaman} />
      case '/movies':
        return <MoviesPage onNavigate={pindahHalaman} />
      case '/popular-cinemas':
        return <PopularCinemasPage onNavigate={pindahHalaman} />
      case '/cinema-details':
        return <CinemaDetailsPage onNavigate={pindahHalaman} />
      case '/blog':
        return <BlogPage onNavigate={pindahHalaman} />
      case '/contact':
        return <ContactPage onNavigate={pindahHalaman} />
      case '/':
      default:
        return <HomePage onNavigate={pindahHalaman} />
    }
  }

  return (
    <>
      <Navbar onNavigate={pindahHalaman} />
      <main>{renderHalaman()}</main>
      <FloatingButtons />
      <ChatModal />
      <Footer onNavigate={pindahHalaman} />
    </>
  )
}

export default App

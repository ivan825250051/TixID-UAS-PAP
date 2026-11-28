import { useEffect, useRef, useState } from 'react'

function Navbar({ onNavigate }) {
  const [sudahScroll, setSudahScroll] = useState(() => window.scrollY > 60)
  const [menuTerbuka, setMenuTerbuka] = useState(null)
  const jedaTutupRef = useRef({})
  const menuNavRef = useRef(null)

  useEffect(() => {
    const timers = jedaTutupRef.current
    const aturScroll = () => {
      setSudahScroll(window.scrollY > 60)
    }
    window.addEventListener('scroll', aturScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', aturScroll)
      Object.values(timers).forEach((t) => clearTimeout(t))
    }
  }, [])

  const tutupCollapseMobile = () => {
    const el = menuNavRef.current
    if (!el || !el.classList.contains('show')) return
    const bs = window.bootstrap
    if (bs && bs.Collapse) {
      bs.Collapse.getOrCreateInstance(el, { toggle: false }).hide()
    } else {
      el.classList.remove('show')
    }
  }

  const bersihkanSemuaTimer = () => {
    Object.keys(jedaTutupRef.current).forEach((k) => {
      clearTimeout(jedaTutupRef.current[k])
      delete jedaTutupRef.current[k]
    })
  }

  const handleMasukDropdown = (key) => {
    if (window.innerWidth < 992) return
    bersihkanSemuaTimer()
    setMenuTerbuka(key)
  }

  const handleKeluarDropdown = (key) => {
    if (window.innerWidth < 992) return
    if (jedaTutupRef.current[key]) {
      clearTimeout(jedaTutupRef.current[key])
    }
    jedaTutupRef.current[key] = setTimeout(() => {
      setMenuTerbuka((saatIni) => (saatIni === key ? null : saatIni))
      delete jedaTutupRef.current[key]
    }, 420)
  }

  const handleKlikInduk = (e, key) => {
    e.preventDefault()
    if (window.innerWidth < 992) {
      setMenuTerbuka((saatIni) => (saatIni === key ? null : key))
    } else {
      e.currentTarget.blur()
    }
  }

  const handlePindahHalaman = (e, tujuan) => {
    e.preventDefault()
    bersihkanSemuaTimer()
    setMenuTerbuka(null)
    tutupCollapseMobile()
    onNavigate(tujuan)
  }

  return (
    <nav className={`navbar navbar-expand-lg fixed-top${sudahScroll ? ' navbar-putih' : ''}`} id="navbarAtas">
      <div className="container">
        <a
          className="navbar-brand fw-bold d-flex align-items-center"
          href="/"
          onClick={(e) => handlePindahHalaman(e, '/')}
        >
          <img src="/images/icon.png" alt="Logo TixID" width="36" height="36" className="me-2" />
          <span className="teks-tix">Tix</span>
          <span className="teks-id">ID</span>
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuNav"
          aria-controls="menuNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuNav" ref={menuNavRef}>
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center">
            <li
              className="nav-item dropdown"
              onMouseEnter={() => handleMasukDropdown('home')}
              onMouseLeave={() => handleKeluarDropdown('home')}
            >
              <a
                className="nav-link dropdown-toggle"
                href="#menu-home"
                role="button"
                aria-expanded={menuTerbuka === 'home'}
                onClick={(e) => handleKlikInduk(e, 'home')}
              >
                Home
              </a>
              <ul className={`dropdown-menu${menuTerbuka === 'home' ? ' show' : ''}`}>
                <li>
                  <a className="dropdown-item" href="/" onClick={(e) => handlePindahHalaman(e, '/')}>
                    Home
                  </a>
                </li>
                <li>
                  <a className="dropdown-item" href="/home2" onClick={(e) => handlePindahHalaman(e, '/home2')}>
                    Home Two
                  </a>
                </li>
              </ul>
            </li>

            <li
              className="nav-item dropdown"
              onMouseEnter={() => handleMasukDropdown('movies')}
              onMouseLeave={() => handleKeluarDropdown('movies')}
            >
              <a
                className="nav-link dropdown-toggle"
                href="#menu-movies"
                role="button"
                aria-expanded={menuTerbuka === 'movies'}
                onClick={(e) => handleKlikInduk(e, 'movies')}
              >
                Movies
              </a>
              <ul className={`dropdown-menu${menuTerbuka === 'movies' ? ' show' : ''}`}>
                <li>
                  <a className="dropdown-item" href="/movies" onClick={(e) => handlePindahHalaman(e, '/movies')}>
                    Our Movies
                  </a>
                </li>
              </ul>
            </li>

            <li
              className="nav-item dropdown"
              onMouseEnter={() => handleMasukDropdown('cinemas')}
              onMouseLeave={() => handleKeluarDropdown('cinemas')}
            >
              <a
                className="nav-link dropdown-toggle"
                href="#menu-cinemas"
                role="button"
                aria-expanded={menuTerbuka === 'cinemas'}
                onClick={(e) => handleKlikInduk(e, 'cinemas')}
              >
                Cinemas
              </a>
              <ul className={`dropdown-menu${menuTerbuka === 'cinemas' ? ' show' : ''}`}>
                <li>
                  <a
                    className="dropdown-item"
                    href="/popular-cinemas"
                    onClick={(e) => handlePindahHalaman(e, '/popular-cinemas')}
                  >
                    Popular Cinemas
                  </a>
                </li>
                <li>
                  <a
                    className="dropdown-item"
                    href="/cinema-details"
                    onClick={(e) => handlePindahHalaman(e, '/cinema-details')}
                  >
                    Cinemas Details
                  </a>
                </li>
              </ul>
            </li>

            <li
              className="nav-item dropdown"
              onMouseEnter={() => handleMasukDropdown('blog')}
              onMouseLeave={() => handleKeluarDropdown('blog')}
            >
              <a
                className="nav-link dropdown-toggle"
                href="#menu-blog"
                role="button"
                aria-expanded={menuTerbuka === 'blog'}
                onClick={(e) => handleKlikInduk(e, 'blog')}
              >
                Blog
              </a>
              <ul className={`dropdown-menu${menuTerbuka === 'blog' ? ' show' : ''}`}>
                <li>
                  <a className="dropdown-item" href="/blog" onClick={(e) => handlePindahHalaman(e, '/blog')}>
                    Blog Grid
                  </a>
                </li>
              </ul>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/contact" onClick={(e) => handlePindahHalaman(e, '/contact')}>
                Contact
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar

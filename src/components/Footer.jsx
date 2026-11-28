const galeriFooter = [
  { src: '/images/G28.jpg', alt: 'Popcorn' },
  { src: '/images/G29.jpg', alt: 'Roll Film' },
  { src: '/images/G30.jpg', alt: 'Kacamata 3D' },
  { src: '/images/G31.jpg', alt: 'Layar Bioskop' },
]

function Footer({ onNavigate }) {
  const pindah = (e, tujuan) => {
    e.preventDefault()
    onNavigate(tujuan)
  }

  return (
    <footer className="footer-gelap" id="kakiHalaman">
      <div className="container pt-5">
        <div className="row g-4">
          <div className="col-lg-3 col-md-6">
            <a
              className="navbar-brand fw-bold d-inline-flex align-items-center mb-3"
              href="/"
              onClick={(e) => pindah(e, '/')}
            >
              <img src="/images/icon.png" alt="Logo TixID" width="36" height="36" className="me-2" />
              <span className="fs-3 text-white">Tix</span>
              <span className="fs-3 teks-biru">ID</span>
            </a>
            <p className="text-white-50 small teks-rapi mb-4">
              TixID adalah bioskop dan layanan pesan tiket film di Indonesia. Nonton jadi lebih mudah, cepat, dan nyaman.
            </p>
            <div className="d-flex sosmed">
              <a href="#sosmed-fb" className="link-sosmed" title="Facebook" onClick={(e) => e.preventDefault()}>
                <i className="ic ic-fb"></i>
              </a>
              <a href="#sosmed-pin" className="link-sosmed" title="Pinterest" onClick={(e) => e.preventDefault()}>
                <i className="ic ic-pin"></i>
              </a>
              <a href="#sosmed-ig" className="link-sosmed" title="Instagram" onClick={(e) => e.preventDefault()}>
                <i className="ic ic-ig"></i>
              </a>
              <a href="#sosmed-in" className="link-sosmed" title="LinkedIn" onClick={(e) => e.preventDefault()}>
                <i className="ic ic-in"></i>
              </a>
            </div>
          </div>

          <div className="col-lg-3 col-md-6 ps-lg-4">
            <h5 className="text-white mb-4 judul-footer">Quicklinks</h5>
            <ul className="list-unstyled link-footer">
              <li>
                <a href="/" onClick={(e) => pindah(e, '/')}>
                  Home
                </a>
              </li>
              <li>
                <a href="/movies" onClick={(e) => pindah(e, '/movies')}>
                  Movies
                </a>
              </li>
              <li>
                <a href="/popular-cinemas" onClick={(e) => pindah(e, '/popular-cinemas')}>
                  Cinemas
                </a>
              </li>
              <li>
                <a href="/cinema-details" onClick={(e) => pindah(e, '/cinema-details')}>
                  Pages
                </a>
              </li>
              <li>
                <a href="/blog" onClick={(e) => pindah(e, '/blog')}>
                  Blog
                </a>
              </li>
              <li>
                <a href="/contact" onClick={(e) => pindah(e, '/contact')}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4 judul-footer">Get In Touch</h5>

            <div className="d-flex mb-3 align-items-start">
              <i className="ic ic-lokasi fs-5 me-3 ikon-biru"></i>
              <div>
                <strong className="text-white d-block mb-1">Location:</strong>
                <span className="text-white-50 small">Grand Indonesia West Mall Lt. 8, Jakarta Pusat</span>
              </div>
            </div>

            <div className="d-flex mb-3 align-items-start">
              <i className="ic ic-email fs-5 me-3 ikon-biru"></i>
              <div>
                <strong className="text-white d-block mb-1">Email:</strong>
                <span className="text-white-50 small">ivan.825250051@stu.untar.ac.id</span>
              </div>
            </div>

            <div className="d-flex mb-3 align-items-start">
              <i className="ic ic-telp fs-5 me-3 ikon-biru"></i>
              <div>
                <strong className="text-white d-block mb-1">Phone:</strong>
                <span className="text-white-50 small">+62 21 5050 1234</span>
              </div>
            </div>
          </div>

          <div className="col-lg-3 col-md-6">
            <h5 className="text-white mb-4 judul-footer">Gallery</h5>
            <div className="row g-1">
              {galeriFooter.map((g, idx) => (
                <div className="col-6" key={idx}>
                  <div className="galeri-footer overflow-hidden">
                    <img src={g.src} className="img-fluid foto-galeri w-100" alt={g.alt} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <hr className="border-secondary mt-5 mb-4" style={{ opacity: 0.25 }} />
        <div className="text-center text-white-50 pb-4 small">
          Movie &copy; 2026 All Right Reserved By{' '}
          <a href="/" className="text-decoration-none teks-biru fw-semibold" onClick={(e) => pindah(e, '/')}>
            Ivan Budiman (825250051)
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer

import { memo, useRef, useState } from 'react'
import LokasiCabangGrid from '../components/LokasiCabangGrid.jsx'
import {
  artikelTerbaruHomeDua,
  daftarFilmLebarHomeDua,
  kartuPesanTigaHomeDua,
  keunggulanHomeDua,
  kruBioskop,
  lokasiBioskopHomeDua,
  paketTiketHomeDua,
  slideHomeDua,
  ulasanHomeDua,
} from '../data/dataBioskop.js'
import { useCarouselBootstrap } from '../hooks/useCarouselBootstrap.js'

const galeriSuasana = [
  { src: '/images/G9.jpg', alt: 'Suasana Bioskop 1', lebar: true },
  { src: '/images/G2.jpg', alt: 'Suasana Bioskop 2', lebar: true },
  { src: '/images/G34.jpg', alt: 'Suasana Bioskop 3', lebar: false },
  { src: '/images/G30.jpg', alt: 'Suasana Bioskop 4', lebar: false },
  { src: '/images/G35.jpg', alt: 'Suasana Bioskop 5', lebar: false },
]

// state pemutaran GIF diisolasi di komponen anak agar re-render tidak mengubah kelas active Bootstrap Carousel
function SlideBerandaItem({ slide, getSlider }) {
  const [sedangPutar, setSedangPutar] = useState(false)
  const [gifStamp, setGifStamp] = useState(0)

  const handleToggleGif = () => {
    const sliderInst = getSlider()
    if (sedangPutar) {
      setSedangPutar(false)
      sliderInst?.cycle()
    } else {
      setGifStamp(Date.now())
      setSedangPutar(true)
      sliderInst?.pause()
    }
  }

  return (
    <>
      {sedangPutar ? (
        <video
          src="/images/dolby.webm"
          className="d-block w-100"
          autoPlay
          loop
          playsInline
          style={{
            height: '100vh',
            minHeight: '600px',
            objectFit: 'cover',
            filter: 'brightness(0.88)',
          }}
        />
      ) : (
        <img
          src={slide.gambar}
          className="d-block w-100"
          alt={slide.alt}
        />
      )}
      <div className="carousel-caption tulisan-slider-kiri d-none d-md-block text-start">
        <div className="container">
          <h1 className="judul-slider">
            {slide.baris1}
            <br />
            {slide.baris2}
          </h1>
          <p className="ket-slider">{slide.keterangan}</p>
          <div className="d-flex align-items-center gap-3 mt-4 aksi-slider">
            <a href={slide.target} className="btn btn-outline-light px-4 py-2 tombol-jelajah">
              {slide.teksTombol}
            </a>
            <button
              type="button"
              className="tombol-putar-video tombol-putar-trailer"
              title="Putar Trailer"
              onClick={handleToggleGif}
            >
              {sedangPutar ? <>&#10074;&#10074;</> : <i className="ic ic-play"></i>}
            </button>
          </div>
        </div>
      </div>
    </>
  )
}

const SliderBerandaDua = memo(function SliderBerandaDua() {
  const sliderRef = useRef(null)
  useCarouselBootstrap(sliderRef, { interval: 4500, enableDrag: true })

  const getSlider = () => {
    const el = sliderRef.current
    const bs = window.bootstrap
    if (!el || !bs || !bs.Carousel) return null
    return bs.Carousel.getOrCreateInstance(el)
  }

  return (
    <div id="sliderBerandaDua" className="carousel slide" ref={sliderRef}>
      <div className="carousel-inner">
        {slideHomeDua.map((slide, idx) => (
          <div className={`carousel-item${idx === 0 ? ' active' : ''}`} key={slide.baris1}>
            <SlideBerandaItem slide={slide} getSlider={getSlider} />
          </div>
        ))}
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#sliderBerandaDua" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#sliderBerandaDua" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  )
})

const SliderUlasanKedua = memo(function SliderUlasanKedua() {
  const sliderRef = useRef(null)
  useCarouselBootstrap(sliderRef, { interval: 5000, enableDrag: false })

  return (
    <div id="sliderUlasanKedua" className="carousel slide" ref={sliderRef}>
      <div className="carousel-inner">
        {ulasanHomeDua.map((grup, slideIdx) => (
          <div className={`carousel-item${slideIdx === 0 ? ' active' : ''}`} key={slideIdx}>
            <div className="row g-4">
              {grup.map((item) => (
                <div className="col-lg-6" key={item.nama}>
                  <div className="kartu-komentar d-flex flex-column flex-sm-row align-items-start gap-4 h-100">
                    <div className="flex-shrink-0">
                      <img src={item.foto} alt={item.nama} className="foto-komentar d-block" />
                      <div className="bintang-komentar mt-2">
                        <i className="ic ic-bintang"></i>
                        <i className="ic ic-bintang"></i>
                        <i className="ic ic-bintang"></i>
                        <i className="ic ic-bintang"></i>
                        <i className="ic ic-bintang"></i>
                      </div>
                    </div>
                    <div>
                      <p className="teks-komentar mb-3">{item.teks}</p>
                      <h5 className="nama-penonton mb-1">{item.nama}</h5>
                      <span className="tanggal-penonton">{item.tanggal}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="carousel-indicators posisi-titik-ulasan position-static">
        <button
          type="button"
          data-bs-target="#sliderUlasanKedua"
          data-bs-slide-to="0"
          className="active"
          aria-current="true"
          aria-label="Slide 1"
        ></button>
        <button type="button" data-bs-target="#sliderUlasanKedua" data-bs-slide-to="1" aria-label="Slide 2"></button>
      </div>
    </div>
  )
})

function HomeTwoPage({ onNavigate }) {
  const [studioUtama, setStudioUtama] = useState('Pilih Jenis Studio')
  const [pilihanKartuTiga, setPilihanKartuTiga] = useState({
    pilihJadwalFilm: 'Jam Tayang',
    pilihLokasiBioskop: 'Cabang Mall',
    pilihGenreFavorit: 'Kategori Film',
  })

  return (
    <>
      <SliderBerandaDua />

      <section className="py-5 bg-white" id="tentangKami">
        <div className="container py-3">
          <div className="row g-5 align-items-start">
            <div className="col-lg-7">
              <div className="row g-4 align-items-start mb-4">
                <div className="col-sm-6">
                  <img
                    src="/images/G3.jpg"
                    alt="Lobby Bioskop TixID"
                    className="w-100 shadow-sm foto-tentang-kami"
                  />
                </div>
                <div className="col-sm-6">
                  <div className="sub-judul-garis">
                    <span className="teks-biru">Siapa Kami</span>
                    <span className="garis-mendatar"></span>
                  </div>
                  <h2 className="judul-tentang-kami mb-4">Selamat Datang di Bioskop Terbaik di Indonesia.</h2>
                  <div className="text-center">
                    <div className="lingkaran-putar" aria-hidden="true">
                      <span className="isi-lingkaran-putar">Play</span>
                    </div>
                  </div>
                </div>
              </div>

              <p className="tulisan-huruf-besar text-muted mb-3">
                Bioskop adalah tempat hiburan, inspirasi, dan relaksasi terbaik bersama keluarga serta sahabat. Setiap
                auditorium kami dirancang dengan teknologi proyektor laser 4K, tata suara imersif, dan kursi studio yang
                nyaman agar setiap film favorit terasa lebih hidup.
              </p>
              <a href="#keunggulanKami" className="tautan-selengkapnya">
                Tentang Kami Selengkapnya <i className="ic ic-panah ms-1"></i>
              </a>
            </div>

            <div className="col-lg-5" id="pesanUtama">
              <div className="bingkai-pesan-kanan">
                <div className="kartu-pesan-kanan">
                  <h3 className="judul-pesan-tiket text-center mb-4">Pesan Tiket Studio</h3>
                  <select
                    className="form-select pilihan-pesan mb-4"
                    id="pilihStudioUtama"
                    value={studioUtama}
                    onChange={(e) => setStudioUtama(e.target.value)}
                  >
                    <option value="Pilih Jenis Studio">Pilih Jenis Studio</option>
                    <option value="Regular 2D">Regular 2D ($9)</option>
                    <option value="IMAX Laser 3D">IMAX Laser 3D ($15)</option>
                    <option value="4DX Motion">4DX Motion ($18)</option>
                    <option value="Gold Class VIP">Gold Class VIP ($25)</option>
                    <option value="Private Hall">Private Hall Nobar</option>
                  </select>
                  <button
                    type="button"
                    className="btn tombol-cari py-3 tombol-mulai-pesan"
                    data-target="pilihStudioUtama"
                    data-judul="Booking Studio Utama"
                  >
                    Mulai Pesan
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* tiga kartu pesan berjajar */}
      <section className="py-5 bg-white border-bottom border-light">
        <div className="container pb-3">
          <div className="row g-4">
            {kartuPesanTigaHomeDua.map((kartu) => (
              <div className={kartu.colClass} key={kartu.id}>
                <div className="kartu-pesan-tiga h-100">
                  <h4 className="judul-pesan-tiket text-center mb-4">{kartu.judul}</h4>
                  <select
                    className="form-select pilihan-pesan mb-4"
                    id={kartu.id}
                    value={pilihanKartuTiga[kartu.id]}
                    onChange={(e) =>
                      setPilihanKartuTiga((prev) => ({
                        ...prev,
                        [kartu.id]: e.target.value,
                      }))
                    }
                  >
                    <option value={kartu.placeholder}>{kartu.placeholder}</option>
                    {kartu.opsi.map((op) => (
                      <option value={op} key={op}>
                        {op}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="btn tombol-cari py-3 tombol-mulai-pesan"
                    data-target={kartu.id}
                    data-judul={kartu.judulData}
                  >
                    Mulai Pesan
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* lokasi bioskop terbaik */}
      <section className="py-5 my-3 bg-white" id="lokasiCabang">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung teks-biru">Cabang Pilihan</div>
            <h2 className="judul-utama">Lokasi Bioskop Terbaik</h2>
          </div>

          <LokasiCabangGrid data={lokasiBioskopHomeDua} onNavigate={onNavigate} />

          <div className="text-center mt-5">
            <a
              href="/popular-cinemas"
              className="btn tombol-cta"
              id="btnSemuaLokasi"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/popular-cinemas')
              }}
            >
              Semua Lokasi Bioskop
            </a>
          </div>
        </div>
      </section>

      {/* ulasan penonton */}
      <section className="bagian-ulasan-gelap py-5" id="ulasanPenonton">
        <img src="/images/G18.jpg" alt="Suasana Auditorium" className="bg-ulasan" />
        <div className="gelap-ulasan"></div>

        <div className="container py-4 position-relative z-1">
          <div className="text-center mb-5">
            <div className="teks-sambung teks-biru">Ulasan</div>
            <h2 className="judul-utama text-white">Kata Penonton Kami</h2>
          </div>

          <SliderUlasanKedua />
        </div>
      </section>

      {/* kenapa memilih kami */}
      <section className="py-5 my-3 bg-white" id="keunggulanKami">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung teks-biru">Layanan Kami</div>
            <h2 className="judul-utama">Kenapa Memilih Kami</h2>
          </div>

          <div className="row g-4">
            {keunggulanHomeDua.map((item) => (
              <div className="col-lg-4 col-md-6" key={item.judul}>
                <div className="kartu-keunggulan h-100 d-flex align-items-start gap-3">
                  <div className="lingkaran-ikon flex-shrink-0">
                    <i className={`ic ${item.ikon}`}></i>
                  </div>
                  <div>
                    <h5 className="judul-keunggulan mb-2">{item.judul}</h5>
                    <p className="text-muted small mb-0">{item.desc}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* daftar film tayang */}
      <section className="py-5 bg-abu-muda" id="daftarFilm">
        <div className="container py-2">
          <div className="text-center mb-5">
            <div className="teks-sambung teks-biru">Pesan Sekarang</div>
            <h2 className="judul-utama">Film &amp; Studio Untuk Semua Momen</h2>
          </div>

          <div className="row g-4">
            {daftarFilmLebarHomeDua.map((film) => (
              <div className="col-lg-6" key={film.judul}>
                <div className="card kartu-film-lebar h-100" data-film={film.judul}>
                  <div className="row g-0 h-100">
                    <div className="col-sm-5">
                      <div className="wadah-foto-film-lebar">
                        <img src={film.gambar} alt={film.judul} className="w-100 h-100 foto-film-lebar" />
                        <button type="button" className="tombol-suka-film" title="Simpan Favorit">
                          <i className="ic ic-hati"></i>
                        </button>
                      </div>
                    </div>
                    <div className="col-sm-7">
                      <div className="p-4 d-flex flex-column justify-content-between h-100">
                        <div>
                          <div className="d-flex justify-content-between align-items-center mb-2">
                            <span className="lokasi-kartu-film">
                              <i className="ic ic-lokasi teks-biru me-1"></i>
                              {film.lokasi}
                            </span>
                            <span className="rating-kartu-film">
                              <i className="ic ic-bintang teks-biru me-1"></i>
                              {film.rating}
                            </span>
                          </div>
                          <h4 className="judul-film mb-2">{film.judul}</h4>
                          <p className="spek-katalog-film mb-3">{film.spek}</p>
                        </div>
                        <div className="baris-harga-film d-flex justify-content-between align-items-center">
                          <div className="harga-film">{film.harga}</div>
                          <a href="#pesanUtama" className="tombol-pesan-film">
                            Book Now
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* galeri foto suasana bioskop */}
      <section className="bg-gelap py-5" id="galeriBioskop">
        <div className="container py-3">
          <div className="mb-4">
            <div className="sub-judul-garis">
              <span className="teks-biru">Galeri Pilihan</span>
              <span className="garis-mendatar"></span>
            </div>
            <h2 className="judul-utama text-white" style={{ maxWidth: '480px' }}>
              Eksplorasi Keindahan Suasana Studio.
            </h2>
          </div>

          <div className="row g-3 mb-3">
            {galeriSuasana
              .filter((g) => g.lebar)
              .map((g) => (
                <div className="col-md-6" key={g.alt}>
                  <div className="wadah-foto-galeri wadah-galeri-lebar">
                    <img src={g.src} alt={g.alt} className="w-100 h-100 foto-galeri-suasana" />
                  </div>
                </div>
              ))}
          </div>
          <div className="row g-3">
            {galeriSuasana
              .filter((g) => !g.lebar)
              .map((g) => (
                <div className="col-md-4" key={g.alt}>
                  <div className="wadah-foto-galeri wadah-galeri-kecil">
                    <img src={g.src} alt={g.alt} className="w-100 h-100 foto-galeri-suasana" />
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* tim kru bioskop */}
      <section className="py-5 my-3 bg-white" id="kruBioskop">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung teks-biru">Tim Kami</div>
            <h2 className="judul-utama">Kru Profesional Bioskop Kami</h2>
          </div>

          <div className="row g-4">
            {kruBioskop.map((kru) => (
              <div className="col-lg-3 col-md-6 col-sm-6" key={kru.nama}>
                <div className="kartu-kru h-100">
                  <div className="bingkai-foto-kru">
                    <img src={kru.foto} alt={kru.nama} className="foto-kru" />
                    <button type="button" className="tombol-bagikan-kru" data-nama={kru.nama} title="Bagikan Profil">
                      <i className="ic ic-share"></i>
                    </button>
                  </div>
                  <div className="p-4">
                    <h4 className="nama-kru mb-1">{kru.nama}</h4>
                    <span className="jabatan-kru text-muted">{kru.peran}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* pilihan paket tiket */}
      <section className="py-5 bg-abu-muda" id="paketTiket">
        <div className="container py-3">
          <div className="text-center mb-5">
            <div className="teks-sambung teks-biru">Paket Nonton</div>
            <h2 className="judul-utama">Pilih Paket Tiket Anda</h2>
          </div>

          <div className="row g-4 align-items-start pt-lg-4">
            {paketTiketHomeDua.map((paket) => (
              <div className={paket.colClass} key={paket.nama}>
                <div className={`kartu-paket-nonton${paket.tengah ? ' kartu-paket-tengah' : ''} text-start h-100`}>
                  <h3 className="judul-nama-paket mb-3">{paket.nama}</h3>
                  <div className="baris-angka-paket mb-3">
                    <span className="mata-uang-paket">$</span>
                    <span className="angka-harga-paket">{paket.harga}</span>
                    <span className="satuan-harga-paket">/ Tiket</span>
                  </div>
                  <hr className="my-4 opacity-25" />
                  <ul className="list-unstyled daftar-fasilitas-paket mb-4">
                    {paket.fitur.map((f) => (
                      <li className={f.coret ? 'fitur-coret' : undefined} key={f.teks}>
                        <i className="ic ic-panah me-2 teks-biru"></i> {f.teks}
                      </li>
                    ))}
                  </ul>
                  <a href="#pesanUtama" className="btn tombol-pilih-paket w-100">
                    Choose Plan
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* berita dan artikel terbaru */}
      <section className="py-5 my-3 bg-white" id="beritaTerbaru">
        <div className="container">
          <div className="mb-4">
            <div className="sub-judul-garis">
              <span className="teks-biru">Berita Terbaru</span>
              <span className="garis-mendatar"></span>
            </div>
            <h2 className="judul-utama">Artikel &amp; Kabar Bioskop</h2>
          </div>

          <div className="row g-4">
            {artikelTerbaruHomeDua.map((artikel) => (
              <div className={artikel.colClass} key={artikel.judul}>
                <a
                  href="/blog"
                  className="card kartu-kabar-berita text-decoration-none h-100"
                  onClick={(e) => {
                    e.preventDefault()
                    onNavigate('/blog')
                  }}
                >
                  <div className="wadah-foto-berita">
                    <img src={artikel.gambar} alt={artikel.alt} className="foto-kabar-berita" />
                  </div>
                  <div className="card-body p-4 d-flex flex-column justify-content-between">
                    <div>
                      <span className="label-kategori-berita">
                        <i className="ic ic-tgl teks-biru me-1"></i>tixid bioskop
                      </span>
                      <h5 className="judul-kabar-berita">{artikel.judul}</h5>
                    </div>
                    <span className="tautan-baca-berita">
                      Read More <i className="ic ic-panah ms-1"></i>
                    </span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default HomeTwoPage

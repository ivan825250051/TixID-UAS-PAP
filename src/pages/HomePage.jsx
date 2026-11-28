import { memo, useEffect, useRef, useState } from 'react'
import LokasiCabangGrid from '../components/LokasiCabangGrid.jsx'
import {
  beritaKecilHomeSatu,
  fasilitasHomeSatu,
  filmPilihanHomeSatu,
  kruBioskop,
  layananStudio,
  lokasiBioskopUtama,
  slideHomeSatu,
  statistikBioskop,
  ulasanHomeSatu,
} from '../data/dataBioskop.js'
import { useCarouselBootstrap } from '../hooks/useCarouselBootstrap.js'

const SliderHeroHomeSatu = memo(function SliderHeroHomeSatu() {
  const sliderRef = useRef(null)
  useCarouselBootstrap(sliderRef, { interval: 4000, enableDrag: true })

  return (
    <div id="sliderFilm" className="carousel slide" ref={sliderRef}>
      <div className="carousel-indicators">
        {slideHomeSatu.map((slide, idx) => (
          <button
            key={slide.judul}
            type="button"
            data-bs-target="#sliderFilm"
            data-bs-slide-to={idx}
            className={idx === 0 ? 'active' : undefined}
            aria-current={idx === 0 ? 'true' : undefined}
            aria-label={`Slide ${idx + 1}`}
          ></button>
        ))}
      </div>

      <div className="carousel-inner">
        {slideHomeSatu.map((slide, idx) => (
          <div key={slide.judul} className={`carousel-item${idx === 0 ? ' active' : ''}`}>
            <img src={slide.gambar} className="d-block w-100" alt={slide.alt} />
            <div className="carousel-caption d-none d-md-block">
              <h1 className="teks-latin">{slide.judul}</h1>
              <p className="teks-sub">{slide.sub}</p>
              <a href={slide.target} className="btn btn-outline-light px-4 py-2 mt-3 tombol-hero">
                {slide.teksTombol}
              </a>
            </div>
          </div>
        ))}
      </div>

      <button className="carousel-control-prev" type="button" data-bs-target="#sliderFilm" data-bs-slide="prev">
        <span className="carousel-control-prev-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Previous</span>
      </button>
      <button className="carousel-control-next" type="button" data-bs-target="#sliderFilm" data-bs-slide="next">
        <span className="carousel-control-next-icon" aria-hidden="true"></span>
        <span className="visually-hidden">Next</span>
      </button>
    </div>
  )
})

function HomePage({ onNavigate }) {
  const [munculCari, setMunculCari] = useState(() => window.scrollY > 40)
  const [tglNonton, setTglNonton] = useState('')
  const [jamTayang, setJamTayang] = useState('Pilih Jam Tayang')
  const [jenisStudio, setJenisStudio] = useState('Semua Studio')

  const [sedangPutarGif, setSedangPutarGif] = useState(false)
  const [gifStamp, setGifStamp] = useState(0)

  useEffect(() => {
    const aturScroll = () => {
      setMunculCari(window.scrollY > 40)
    }
    window.addEventListener('scroll', aturScroll, { passive: true })
    return () => window.removeEventListener('scroll', aturScroll)
  }, [])

  const pindah = (e, tujuan) => {
    e.preventDefault()
    onNavigate(tujuan)
  }

  return (
    <>
      <SliderHeroHomeSatu />

      {/* form cari jadwal dan tentang kami */}
      <div className="container">
        <div className={`panel-pencarian${munculCari ? ' muncul' : ''}`} id="panelCari">
          <div className="row align-items-end g-3">
            <div className="col-lg-3 col-md-6">
              <label className="form-label label-input-cari" htmlFor="tglNonton">
                Tanggal Nonton:
              </label>
              <input
                type="date"
                className="form-control input-cari"
                id="tglNonton"
                value={tglNonton}
                onChange={(e) => setTglNonton(e.target.value)}
              />
            </div>
            <div className="col-lg-3 col-md-6">
              <label className="form-label label-input-cari" htmlFor="jamTayang">
                Jam Tayang:
              </label>
              <select
                className="form-select input-cari"
                id="jamTayang"
                value={jamTayang}
                onChange={(e) => setJamTayang(e.target.value)}
              >
                <option value="Pilih Jam Tayang">Pilih Jam Tayang</option>
                <option value="1">11:30 WIB (Pagi)</option>
                <option value="2">14:15 WIB (Siang)</option>
                <option value="3">17:00 WIB (Sore)</option>
                <option value="4">19:45 WIB (Malam)</option>
                <option value="5">22:15 WIB (Midnight)</option>
              </select>
            </div>
            <div className="col-lg-3 col-md-6">
              <label className="form-label label-input-cari" htmlFor="jenisStudio">
                Pilih Studio
              </label>
              <select
                className="form-select input-cari"
                id="jenisStudio"
                value={jenisStudio}
                onChange={(e) => setJenisStudio(e.target.value)}
              >
                <option value="Semua Studio">Semua Studio</option>
                <option value="1">IMAX Laser 3D</option>
                <option value="2">Gold Class VIP</option>
                <option value="3">4DX Motion</option>
                <option value="4">Reguler 2D</option>
                <option value="5">Private Hall</option>
              </select>
            </div>
            <div className="col-lg-3 col-md-6">
              <a
                href="/movies"
                className="btn tombol-cari d-inline-block text-center text-decoration-none"
                id="btnCari"
                onClick={(e) => pindah(e, '/movies')}
              >
                Cari Jadwal
              </a>
            </div>
          </div>
        </div>

        {/* tentang kami */}
        <section className="py-5 my-4" id="tentang">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              <div className="area-foto">
                <div className="foto-tentang">
                  <img src="/images/G4.jpg" alt="Lobi Bioskop TixID" className="img-fluid shadow" />
                </div>
              </div>
            </div>
            <div className="col-lg-6">
              <div className="ps-lg-3">
                <div className="teks-sambung">Tentang Kami</div>
                <h2 className="judul-utama mb-3">Bioskop Nyaman &amp; Modern</h2>
                <p className="text-muted teks-rapi mb-4">
                  TixID hadir dengan proyektor laser 4K, suara Dolby Atmos yang jernih, dan kursi studio yang nyaman.
                  Cocok buat nonton bareng keluarga, pasangan, atau teman-teman di akhir pekan.
                </p>

                <div className="d-flex align-items-start mb-3">
                  <div className="ikon-bulat me-3">
                    <i className="ic ic-panah"></i>
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Lokasi Mudah Dijangkau</h5>
                    <p className="text-muted small mb-0">
                      Ada di berbagai mall besar lengkap dengan ruang tunggu nyaman dan kafe.
                    </p>
                  </div>
                </div>

                <div className="d-flex align-items-start mb-4">
                  <div className="ikon-bulat me-3">
                    <i className="ic ic-panah"></i>
                  </div>
                  <div>
                    <h5 className="fw-bold mb-1">Banyak Pilihan Studio</h5>
                    <p className="text-muted small mb-0">
                      Mulai dari studio reguler, IMAX 3D, 4DX, sampai Gold Class dengan sofa recliner.
                    </p>
                  </div>
                </div>

                <a
                  href="/movies"
                  className="btn tombol-biru px-4 py-2"
                  id="btnTentang"
                  onClick={(e) => pindah(e, '/movies')}
                >
                  Selengkapnya <i className="ic ic-panah ms-1"></i>
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* spanduk selamat datang full layar */}
      <section className="spanduk-selamat-datang" id="promo">
        <img src="/images/G5.jpg" alt="Penonton Bioskop" className="bg-promo" />
        <div className="gelap-promo"></div>
        <div className="container position-relative z-1">
          <div className="row justify-content-end">
            <div className="col-lg-6 col-md-8">
              <div className="box-biru">
                <h2 className="judul-box-promo">Selamat Datang!</h2>
                <p className="teks-miring mb-4">
                  Nikmati deretan film terbaru, studio yang nyaman, dan kualitas suara terbaik setiap kali nonton di
                  TixID!
                </p>
                <a
                  href="/movies"
                  className="btn tombol-promo-biru"
                  id="btnPromo"
                  onClick={(e) => pindah(e, '/movies')}
                >
                  Cek Promo Minggu Ini
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* daftar film pilihan */}
      <section className="py-5 my-4 bg-white" id="film">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung">Sedang Tayang</div>
            <h2 className="judul-utama">Film Pilihan Minggu Ini</h2>
          </div>

          <div className="row g-4">
            {filmPilihanHomeSatu.map((film) => (
              <div className="col-lg-4 col-md-6" key={film.judul}>
                <div className="kartu-film h-100">
                  <div className="box-poster">
                    <img src={film.gambar} className="w-100 poster-film" alt={film.judul} />
                  </div>
                  <div className="isi-kartu-film d-flex flex-column">
                    <h4 className="judul-kartu-film mb-2">{film.judul}</h4>
                    <div className="mb-3 d-flex align-items-center">
                      <span className="bintang-emas me-2">
                        <i className="ic ic-bintang"></i>
                        <i className="ic ic-bintang"></i>
                        <i className="ic ic-bintang"></i>
                        <i className="ic ic-bintang"></i>
                        <i className="ic ic-bintang"></i>
                      </span>
                      <span className="text-muted small">{film.rating}</span>
                    </div>
                    <hr className="garis-kartu-film my-3" />
                    <div className="d-flex justify-content-between align-items-center mt-auto">
                      <div>
                        <span className="d-block label-mulai-dari">From</span>
                        <span className="harga-rentang-film">{film.harga}</span>
                      </div>
                      <a href="/movies" className="btn tombol-pesan" onClick={(e) => pindah(e, '/movies')}>
                        Book Now <i className="ic ic-panah ms-1"></i>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-5">
            <a
              href="/movies"
              className="btn tombol-cta"
              id="btnSemuaFilm"
              onClick={(e) => pindah(e, '/movies')}
            >
              Lihat Semua Film
            </a>
          </div>
        </div>
      </section>

      {/* layanan studio full layar */}
      <section className="spanduk-layanan-penuh" id="layanan">
        <img src="/images/G9.jpg" alt="Studio Bioskop" className="bg-layanan" />
        <div className="gelap-layanan"></div>
        <div className="container position-relative z-1">
          <div className="row">
            <div className="col-lg-6 text-center text-white">
              <div className="teks-sambung">Pilihan Studio</div>
              <h2 className="judul-utama text-white mb-4">Yang Kami Sediakan</h2>

              <div className="row justify-content-center g-4 my-3">
                {layananStudio.map((layanan) => (
                  <div className="col-4 text-center" key={layanan.judul}>
                    <div className="bulat-layanan mx-auto mb-3">
                      <i className={`ic ${layanan.ikon}`}></i>
                    </div>
                    <h5 className="judul-item-layanan">{layanan.judul}</h5>
                  </div>
                ))}
              </div>

              <div className="mt-4">
                <a
                  href="/cinema-details"
                  className="btn tombol-promo-biru"
                  id="btnLayanan"
                  onClick={(e) => pindah(e, '/cinema-details')}
                >
                  Info Detail
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* lokasi bioskop 7 kartu 3 kolom */}
      <section className="py-5 my-4 bg-white" id="lokasi">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung">Cabang Kami</div>
            <h2 className="judul-utama">Lokasi Bioskop Populer</h2>
          </div>

          <LokasiCabangGrid data={lokasiBioskopUtama} onNavigate={onNavigate} />

          <div className="text-center mt-5">
            <a
              href="/popular-cinemas"
              className="btn tombol-cta"
              onClick={(e) => pindah(e, '/popular-cinemas')}
            >
              Semua Lokasi Bioskop
            </a>
          </div>
        </div>
      </section>

      {/* trailer GIF bisa di-play dan statistik full layar */}
      <section className="bagian-trailer-penuh" id="trailer">
        <div
          className={`banner-video${sedangPutarGif ? ' sedang-putar' : ''}`}
          id="kotakVideoGif"
          onClick={() => {
            if (sedangPutarGif) setSedangPutarGif(false)
          }}
        >
          <img
            src={sedangPutarGif ? `/images/G36.gif?t=${gifStamp}` : '/images/G17.jpg'}
            alt="Trailer Resmi"
            className="bg-video"
            id="gambarTrailer"
          />
          <div className="tengah-video">
            <button
              type="button"
              className="tombol-play"
              id="btnPlay"
              title="Putar Trailer GIF"
              onClick={(e) => {
                e.stopPropagation()
                setGifStamp(Date.now())
                setSedangPutarGif(true)
              }}
            >
              <span className="ring-play"></span>
              <span className="isi-play">Play</span>
            </button>
          </div>
          <button
            type="button"
            className="tombol-henti-gif"
            id="btnHentiGif"
            onClick={(e) => {
              e.stopPropagation()
              setSedangPutarGif(false)
            }}
          >
            &#10074;&#10074; Jeda Trailer
          </button>
        </div>

        <div className="baris-angka text-white">
          <div className="container">
            <div className="row text-center g-4">
              {statistikBioskop.map((stat) => (
                <div className={`col-md-3 col-6${stat.pembatas ? ' kolom-angka' : ''}`} key={stat.label}>
                  <div className="angka-info">{stat.angka}</div>
                  <div className="label-angka">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* fasilitas bioskop */}
      <section className="py-5 my-4 bg-white" id="fitur">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung">Fasilitas</div>
            <h2 className="judul-utama">Kenapa Nonton di Sini?</h2>
          </div>

          <div className="row g-4">
            {fasilitasHomeSatu.map((item) => (
              <div className="col-lg-4 col-md-6" key={item.judul}>
                <div className="box-fitur bg-white h-100">
                  <div className="ikon-fitur mb-3">
                    <i className={`ic ${item.ikon}`}></i>
                  </div>
                  <h4 className="judul-fitur mb-2">{item.judul}</h4>
                  <p className="text-muted small mb-0 teks-rapi">{item.deskripsi}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ulasan penonton full layar */}
      <section className="spanduk-ulasan-penuh text-white" id="ulasan">
        <img src="/images/G18.jpg" alt="Suasana Bioskop" className="bg-ulasan" />
        <div className="gelap-ulasan"></div>
        <div className="container position-relative z-1">
          <div className="text-center mb-5">
            <div className="teks-sambung">Ulasan</div>
            <h2 className="judul-utama text-white">Kata Penonton Kami</h2>
          </div>

          <div className="row g-4 text-center">
            {ulasanHomeSatu.map((ulasan) => (
              <div className={ulasan.colClass} key={ulasan.nama}>
                <div className="px-lg-3">
                  <div className="bintang-emas mb-3">
                    <i className="ic ic-bintang"></i>
                    <i className="ic ic-bintang"></i>
                    <i className="ic ic-bintang"></i>
                    <i className="ic ic-bintang"></i>
                    <i className="ic ic-bintang"></i>
                  </div>
                  <p className="kutipan-ulasan">{ulasan.kutipan}</p>
                  <div className="my-4 mx-auto">
                    <img src={ulasan.foto} alt={ulasan.nama} className="rounded-circle foto-profil" />
                  </div>
                  <h5 className="nama-ulasan">{ulasan.nama}</h5>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* tim kami */}
      <section className="py-5 my-4 bg-white" id="tim">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung">Tim Kami</div>
            <h2 className="judul-utama">Kenali Kru Bioskop Kami</h2>
          </div>

          <div className="row g-4">
            {kruBioskop.map((kru) => (
              <div className="col-lg-3 col-md-6 col-sm-6" key={kru.nama}>
                <div className="kartu-tim h-100 overflow-hidden bg-white">
                  <div className="box-foto-tim position-relative overflow-hidden">
                    <img src={kru.foto} alt={kru.nama} className="w-100 foto-tim" />
                    <button type="button" className="tombol-share" data-nama={kru.nama} title="Bagikan Profil">
                      <i className="ic ic-share"></i>
                    </button>
                  </div>
                  <div className="card-body p-4 text-start">
                    <h4 className="nama-tim mb-1">{kru.nama}</h4>
                    <span className="peran-tim text-muted small">{kru.peran}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* berita dan info latar abu muda */}
      <section className="bagian-berita-abu" id="berita">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung">Berita &amp; Info</div>
            <h2 className="judul-utama">Kabar &amp; Artikel Terbaru</h2>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="kartu-berita-utama overflow-hidden position-relative h-100">
                <img src="/images/G23.jpg" alt="Teknologi IMAX Laser" className="w-100 h-100 foto-berita-utama" />
                <div className="gelap-berita-utama"></div>
                <div className="konten-berita-utama p-4 p-md-5">
                  <span className="label-sorotan-blog">Sorotan Bioskop</span>
                  <h3 className="judul-berita-utama text-white mb-0">
                    Teknologi IMAX Laser &amp; Dolby Atmos Generasi Baru Resmi Hadir di TixID
                  </h3>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="grid-berita-kanan h-100">
                {beritaKecilHomeSatu.map((berita) => (
                  <div className="card kartu-berita-kecil h-100 d-flex flex-column" key={berita.judul}>
                    <div className="box-foto-berita-kecil position-relative">
                      <img src={berita.gambar} alt={berita.alt} className="w-100 foto-berita-kecil" />
                    </div>
                    <div className="card-body p-3 p-lg-4 d-flex flex-column">
                      <span className="tag-kategori-berita mb-2">{berita.tag}</span>
                      <h6 className="judul-berita-kecil mb-0">{berita.judul}</h6>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* kontak sewa studio latar putih */}
      <section className="bagian-cta text-center" id="kontak">
        <div className="container">
          <h2 className="judul-cta">
            Mau Sewa Satu Studio
            <br />
            Buat Acara Khusus?
          </h2>
          <p className="teks-cta">
            Mau bikin acara nobar, gathering kantor, atau ulang tahun bareng teman di studio bioskop sendiri?
            <br />
            Hubungi tim kami untuk cek jadwal kosong dan harga paketnya.
          </p>
          <a
            href="/contact"
            className="btn tombol-cta"
            id="btnKontak"
            onClick={(e) => pindah(e, '/contact')}
          >
            Hubungi Manajer
          </a>
        </div>
      </section>
    </>
  )
}

export default HomePage

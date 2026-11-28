import PageBanner from '../components/PageBanner.jsx'
import { detailCabangBioskop } from '../data/dataBioskop.js'

function CinemaDetailsPage({ onNavigate }) {
  return (
    <>
      <PageBanner
        id="bannerDetailBioskop"
        gambar="/images/G3.jpg"
        alt="Detail Studio Bioskop"
        judul="Cinemas Details"
        namaHalaman="Cinemas Details"
        onNavigate={onNavigate}
      />

      <section className="bagian-detail-bioskop bg-abu-muda" id="daftarDetailBioskop">
        <div className="container">
          <div className="text-center mb-5">
            <div className="teks-sambung">Pesan Sekarang</div>
            <h2 className="judul-utama">Studio &amp; Bioskop Untuk Semua Momen</h2>
          </div>

          <div className="row g-4">
            {detailCabangBioskop.map((cabang) => (
              <div className="col-lg-6" key={cabang.judul}>
                <div className="card kartu-film-lebar h-100">
                  <div className="row g-0 h-100">
                    <div className="col-sm-5">
                      <div className="wadah-foto-film-lebar">
                        <img src={cabang.gambar} alt={cabang.judul} className="w-100 h-100 foto-film-lebar" />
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
                              {cabang.lokasi}
                            </span>
                            <span className="rating-kartu-film">
                              <i className="ic ic-bintang teks-biru me-1"></i>
                              {cabang.rating}
                            </span>
                          </div>
                          <h4 className="judul-film mb-2">{cabang.judul}</h4>
                          <p className="spek-katalog-film mb-3">{cabang.spek}</p>
                        </div>
                        <div className="baris-harga-film d-flex justify-content-between align-items-center">
                          <div className="harga-film">{cabang.harga}</div>
                          <a
                            href={cabang.tujuan}
                            className="tombol-pesan-film"
                            onClick={(e) => {
                              e.preventDefault()
                              onNavigate(cabang.tujuan)
                            }}
                          >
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
    </>
  )
}

export default CinemaDetailsPage

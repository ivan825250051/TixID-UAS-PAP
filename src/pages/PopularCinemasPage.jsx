import LokasiCabangGrid from '../components/LokasiCabangGrid.jsx'
import PageBanner from '../components/PageBanner.jsx'
import { lokasiBioskopUtama } from '../data/dataBioskop.js'

function PopularCinemasPage({ onNavigate }) {
  return (
    <>
      <PageBanner
        id="bannerCinemas"
        gambar="/images/G1.jpg"
        alt="Cabang Bioskop TixID"
        judul="Popular Cinemas"
        namaHalaman="Popular Cinemas"
        onNavigate={onNavigate}
      />

      <section className="py-5 my-4 bg-white" id="daftarCabangPopuler">
        <div className="container py-3">
          <div className="text-center mb-5">
            <div className="teks-sambung">Cabang Pilihan</div>
            <h2 className="judul-utama">Lokasi Bioskop Populer</h2>
          </div>

          <LokasiCabangGrid data={lokasiBioskopUtama} onNavigate={onNavigate} />

          <div className="text-center mt-5">
            <a
              href="/cinema-details"
              className="btn tombol-cta"
              onClick={(e) => {
                e.preventDefault()
                onNavigate('/cinema-details')
              }}
            >
              Semua Lokasi Bioskop
            </a>
          </div>
        </div>
      </section>
    </>
  )
}

export default PopularCinemasPage

import PageBanner from '../components/PageBanner.jsx'
import { katalogFilmMovies } from '../data/dataBioskop.js'

function MoviesPage({ onNavigate }) {
  return (
    <>
      <PageBanner
        id="bannerMovies"
        gambar="/images/G2.jpg"
        alt="Koleksi Film TixID"
        judul="Our Movies"
        namaHalaman="Our Movies"
        onNavigate={onNavigate}
      />

      <section className="bagian-katalog-film" id="katalogFilm">
        <div className="container">
          <div className="row g-4">
            {katalogFilmMovies.map((film) => (
              <div className="col-lg-4 col-md-6" key={film.judul}>
                <div className="kartu-katalog-film h-100">
                  <div className="bingkai-foto-katalog">
                    <img src={film.gambar} alt={film.judul} className="foto-katalog-film" />
                    <span className="bintang-pojok-foto">
                      <i className="ic ic-bintang"></i>
                    </span>
                  </div>
                  <div className="kotak-isi-katalog">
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
                    <h4 className="judul-katalog-film">{film.judul}</h4>
                    <p className="spek-katalog-film">{film.spek}</p>
                    <div className="mt-3 pt-1">
                      <div className="harga-film">{film.harga}</div>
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

export default MoviesPage

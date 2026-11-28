import PageBanner from '../components/PageBanner.jsx'
import { artikelAtasBlog, beritaSampingBlog } from '../data/dataBioskop.js'

function BlogPage({ onNavigate }) {
  return (
    <>
      <PageBanner
        id="bannerBlog"
        gambar="/images/G1.jpg"
        alt="Studio Bioskop TixID"
        judul="Our Blog"
        namaHalaman="Our Blog"
        onNavigate={onNavigate}
      />

      <section className="py-5 mt-3 bg-white" id="daftarArtikelBlog">
        <div className="container py-2">
          <div className="row g-4">
            {artikelAtasBlog.map((artikel) => (
              <div className={artikel.colClass} key={artikel.judul}>
                <div className="card kartu-kabar-berita h-100">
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
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-5 bg-abu-muda" id="feedBeritaBlog">
        <div className="container py-3">
          <div className="text-center mb-5">
            <div className="teks-sambung teks-biru">Blogs &amp; News</div>
            <h2 className="judul-utama">Kabar Terbaru Dunia Bioskop</h2>
          </div>

          <div className="row g-4 align-items-stretch">
            <div className="col-lg-6">
              <div className="kartu-sorotan-blog h-100">
                <img src="/images/G13.jpg" alt="Studio IMAX TixID" className="foto-sorotan-blog" />
                <div className="lapisan-sorotan-blog"></div>
                <div className="isi-sorotan-blog">
                  <span className="label-sorotan-blog">Sorotan Bioskop</span>
                  <h3 className="judul-sorotan-blog">
                    Eksplorasi Deretan Studio IMAX Paling Megah di Jaringan Bioskop TixID
                  </h3>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="grid-berita-kanan h-100">
                {beritaSampingBlog.map((item) => (
                  <div className="kartu-berita-samping h-100 d-flex flex-column" key={item.judul}>
                    <div className="kotak-foto-samping">
                      <img src={item.gambar} alt={item.alt} className="foto-berita-samping" />
                    </div>
                    <div className="p-3 p-lg-4 flex-grow-1">
                      <span className={`kategori-berita-samping${item.uppercase ? ' text-uppercase' : ''}`}>
                        {item.kategori}
                      </span>
                      <h6 className="judul-berita-samping">{item.judul}</h6>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default BlogPage

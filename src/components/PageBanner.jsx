function PageBanner({ id, gambar, alt, judul, namaHalaman, onNavigate }) {
  return (
    <section className="spanduk-atas-blog" id={id}>
      <img src={gambar} alt={alt} className="foto-spanduk-blog" />
      <div className="lapisan-gelap-spanduk"></div>
      <div className="isi-spanduk-blog">
        <h1 className="judul-spanduk-blog">{judul}</h1>
        <div className="jejak-halaman">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault()
              onNavigate('/')
            }}
          >
            Home
          </a>
          <i className="ic ic-kanan mx-2 small"></i>
          <span>{namaHalaman}</span>
        </div>
      </div>
    </section>
  )
}

export default PageBanner

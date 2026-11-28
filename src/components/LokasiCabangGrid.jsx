function PetakLokasiCard({ item, kelasUkuran, marginBawah = false, onNavigate }) {
  return (
    <a
      href="/cinema-details"
      className={`d-block text-decoration-none petak-lokasi ${kelasUkuran}${marginBawah ? ' mb-3' : ''}`}
      onClick={(e) => {
        e.preventDefault()
        onNavigate('/cinema-details')
      }}
    >
      <img src={item.gambar} alt={item.alt || item.nama} className="foto-lokasi-cabang" />
      <div className="lapisan-gelap-lokasi"></div>
      <h4 className="nama-lokasi-cabang">{item.nama}</h4>
    </a>
  )
}

function LokasiCabangGrid({ data, onNavigate }) {
  return (
    <div className="row g-3 align-items-start">
      <div className="col-lg-6 col-12">
        <PetakLokasiCard
          item={data.kolom1Atas}
          kelasUkuran="petak-kolom1-atas"
          marginBawah
          onNavigate={onNavigate}
        />
        <div className="row g-3">
          <div className="col-6">
            <PetakLokasiCard
              item={data.kolom1BawahKiri}
              kelasUkuran="petak-kolom1-bawah"
              onNavigate={onNavigate}
            />
          </div>
          <div className="col-6">
            <PetakLokasiCard
              item={data.kolom1BawahKanan}
              kelasUkuran="petak-kolom1-bawah"
              onNavigate={onNavigate}
            />
          </div>
        </div>
      </div>

      <div className="col-lg-3 col-md-6 col-12">
        <PetakLokasiCard
          item={data.kolom2Atas}
          kelasUkuran="petak-kolom2-atas"
          marginBawah
          onNavigate={onNavigate}
        />
        <PetakLokasiCard item={data.kolom2Bawah} kelasUkuran="petak-kolom2-bawah" onNavigate={onNavigate} />
      </div>

      <div className="col-lg-3 col-md-6 col-12">
        <PetakLokasiCard
          item={data.kolom3Atas}
          kelasUkuran="petak-kolom3-atas"
          marginBawah
          onNavigate={onNavigate}
        />
        <PetakLokasiCard item={data.kolom3Bawah} kelasUkuran="petak-kolom3-bawah" onNavigate={onNavigate} />
      </div>
    </div>
  )
}

export default LokasiCabangGrid

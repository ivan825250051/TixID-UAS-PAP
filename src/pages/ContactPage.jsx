import { useRef, useState } from 'react'
import PageBanner from '../components/PageBanner.jsx'

function ContactPage({ onNavigate }) {
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [subjek, setSubjek] = useState('')
  const [pesan, setPesan] = useState('')
  const [terkirim, setTerkirim] = useState(false)

  const namaRef = useRef(null)
  const emailRef = useRef(null)
  const pesanRef = useRef(null)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!nama.trim()) {
      namaRef.current?.focus()
      return
    }
    if (!email.trim()) {
      emailRef.current?.focus()
      return
    }
    if (!pesan.trim()) {
      pesanRef.current?.focus()
      return
    }

    setNama('')
    setEmail('')
    setSubjek('')
    setPesan('')
    setTerkirim(true)
  }

  return (
    <>
      <PageBanner
        id="bannerContact"
        gambar="/images/G4.jpg"
        alt="Layanan Pelanggan TixID"
        judul="Contact"
        namaHalaman="Contact"
        onNavigate={onNavigate}
      />

      <section className="bagian-kontak-utama bg-white" id="formDanPeta">
        <div className="container">
          <div className="text-center mb-5">
            <p className="teks-sambung">Contact</p>
            <h2 className="judul-utama mb-0">Send Your Message</h2>
          </div>

          <div className="row g-4 align-items-center">
            <div className="col-lg-6">
              <div className="pe-lg-3">
                <h3 className="judul-form-kontak mb-4">Contact form</h3>
                <form id="formKontakHalaman" onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input
                        ref={namaRef}
                        type="text"
                        className="form-control input-kontak-biru"
                        id="kontakNama"
                        placeholder="Name"
                        value={nama}
                        onChange={(e) => setNama(e.target.value)}
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        ref={emailRef}
                        type="email"
                        className="form-control input-kontak-biru"
                        id="kontakEmail"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="text"
                        className="form-control input-kontak-biru"
                        id="kontakSubjek"
                        placeholder="Subject"
                        value={subjek}
                        onChange={(e) => setSubjek(e.target.value)}
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        ref={pesanRef}
                        className="form-control input-kontak-biru area-pesan-kontak"
                        id="kontakPesan"
                        rows="4"
                        placeholder="Message"
                        value={pesan}
                        onChange={(e) => setPesan(e.target.value)}
                      ></textarea>
                    </div>
                    <div className="col-12 mt-3">
                      <button type="submit" className="tombol-kirim-kontak">
                        Submit Message
                      </button>
                    </div>
                  </div>
                  <p className={`pesan-sukses-kontak mt-3 mb-0${terkirim ? ' tampil' : ''}`} id="infoTerkirim">
                    Terima kasih! Pesan Anda sudah kami terima.
                  </p>
                </form>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="kotak-peta-google">
                <iframe
                  src="https://maps.google.com/maps?q=Universitas%20Tarumanagara%2C%20Jakarta%20Barat%2C%20Indonesia&t=m&z=15&output=embed&iwloc=near"
                  title="Universitas Tarumanagara, Jakarta Barat, Indonesia"
                  aria-label="Universitas Tarumanagara, Jakarta Barat, Indonesia"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default ContactPage
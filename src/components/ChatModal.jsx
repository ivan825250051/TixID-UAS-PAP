import { useRef, useState } from 'react'

function ChatModal() {
  const [nama, setNama] = useState('')
  const [email, setEmail] = useState('')
  const [pesan, setPesan] = useState('')

  const modalRef = useRef(null)
  const namaRef = useRef(null)
  const emailRef = useRef(null)
  const pesanRef = useRef(null)

  const handleKirim = () => {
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

    const bs = window.bootstrap
    if (bs && bs.Modal && modalRef.current) {
      const chatInst = bs.Modal.getInstance(modalRef.current)
      if (chatInst) chatInst.hide()
    }
    setNama('')
    setEmail('')
    setPesan('')
  }

  return (
    <div
      className="modal fade"
      id="chatModal"
      tabIndex="-1"
      aria-labelledby="labelChat"
      aria-hidden="true"
      ref={modalRef}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content kotak-modal-chat">
          <div className="modal-header header-modal-chat">
            <h5 className="modal-title judul-modal-chat" id="labelChat">
              Silahkan berikan pesan disini!
            </h5>
            <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div className="modal-body isi-modal-chat">
            <form id="formChat" onSubmit={(e) => e.preventDefault()}>
              <div className="mb-3">
                <label htmlFor="namaPengirim" className="form-label label-modal-chat">
                  Nama
                </label>
                <input
                  ref={namaRef}
                  type="text"
                  className="form-control input-modal-chat"
                  id="namaPengirim"
                  placeholder="Masukkan nama Anda"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="emailPengirim" className="form-label label-modal-chat">
                  Email
                </label>
                <input
                  ref={emailRef}
                  type="email"
                  className="form-control input-modal-chat"
                  id="emailPengirim"
                  placeholder="nama@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <div className="mb-1">
                <label htmlFor="isiPesan" className="form-label label-modal-chat">
                  Isi Pesan
                </label>
                <textarea
                  ref={pesanRef}
                  className="form-control input-modal-chat"
                  id="isiPesan"
                  rows="4"
                  placeholder="Tuliskan pesan Anda di sini..."
                  value={pesan}
                  onChange={(e) => setPesan(e.target.value)}
                ></textarea>
              </div>
            </form>
          </div>
          <div className="modal-footer footer-modal-chat">
            <button type="button" className="btn btn-secondary tombol-batal-chat" data-bs-dismiss="modal">
              Batal
            </button>
            <button type="button" className="btn tombol-kirim-chat" id="btnKirim" onClick={handleKirim}>
              kirim pesan
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ChatModal

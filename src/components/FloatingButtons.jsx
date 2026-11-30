import { useEffect, useState } from 'react'

function FloatingButtons() {
  const [muncul, setMuncul] = useState(() => window.scrollY > 300)

  useEffect(() => {
    const aturScroll = () => {
      setMuncul(window.scrollY > 100)
    }
    window.addEventListener('scroll', aturScroll, { passive: true })
    return () => window.removeEventListener('scroll', aturScroll)
  }, [])

  return (
    <>
      <div className={`posisi-kiri${muncul ? ' muncul' : ''}`}>
        <button
          id="tombolAtas"
          className="tombol-scroll"
          title="Ke Atas"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          &#9650;
        </button>
      </div>

      <div className={`posisi-kanan${muncul ? ' muncul' : ''}`}>
        <button
          id="tombolChat"
          className="tombol-chat"
          title="Chat"
          data-bs-toggle="modal"
          data-bs-target="#chatModal"
        >
          <i className="ic ic-chat"></i>
        </button>
      </div>
    </>
  )
}

export default FloatingButtons

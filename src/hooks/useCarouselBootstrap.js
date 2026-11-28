import { useEffect } from 'react'

// Hook untuk inisialisasi Carousel Bootstrap dan geser (drag) pakai mouse
export function useCarouselBootstrap(sliderRef, { interval = 4000, enableDrag = true } = {}) {
  useEffect(() => {
    const el = sliderRef.current
    const bs = window.bootstrap
    if (!el || !bs || !bs.Carousel) return undefined

    const slider = new bs.Carousel(el, {
      interval,
      ride: 'carousel',
      pause: false,
    })

    if (!enableDrag) {
      return () => {
        slider.dispose()
      }
    }

    let awalX = 0
    let lagiDrag = false

    const handleDragStart = (e) => {
      e.preventDefault()
    }

    const handleMouseDown = (e) => {
      if (e.target.closest('a, button, .carousel-indicators, .carousel-control-prev, .carousel-control-next')) {
        return
      }
      lagiDrag = true
      awalX = e.clientX
      slider.pause()
    }

    const handleMouseUp = (e) => {
      if (!lagiDrag) return
      lagiDrag = false
      const jarak = e.clientX - awalX
      if (jarak < -40) {
        slider.next()
      } else if (jarak > 40) {
        slider.prev()
      }
      slider.cycle()
    }

    el.addEventListener('dragstart', handleDragStart)
    el.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    return () => {
      el.removeEventListener('dragstart', handleDragStart)
      el.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      slider.dispose()
    }
  }, [sliderRef, interval, enableDrag])
}

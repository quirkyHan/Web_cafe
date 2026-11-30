import { useState } from 'react'
import interior1Img from '../assets/images/interior1.jpg'
import interior2Img from '../assets/images/interior2.jpg'
import interior3Img from '../assets/images/interior3.jpg'
import interior4Img from '../assets/images/interior4.jpg'
import interior5Img from '../assets/images/interior5.jpg'
import interior6Img from '../assets/images/interior6.jpg'

const galleryItems = [
  { src: interior1Img, caption: "Area duduk dengan nuansa kayu alami" },
  { src: interior2Img, caption: "Jendela besar cahaya alami sepanjang hari" },
  { src: interior3Img, caption: "Bar kopi kami yang selalu sibuk" },
  { src: interior4Img, caption: "Kursi santai untuk sore yang tenang" },
  { src: interior5Img, caption: "Sudut membaca favorit para pelanggan" },
  { src: interior6Img, caption: "Barista kami siap melayani Anda" },
]

function Gallery() {
  const [activeIndex, setActiveIndex] = useState(0)

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? galleryItems.length - 1 : prev - 1))
  }

  const handleNext = () => {
    setActiveIndex((prev) => (prev === galleryItems.length - 1 ? 0 : prev + 1))
  }

  return (
    <main className="flex-1">
      <div className="pt-24">
        <section className="page-banner">
          <div className="relative max-w-6xl mx-auto px-5 md:px-8">
            <span className="eyebrow-light">Visual Story</span>
            <h1 className="text-4xl md:text-5xl font-bold text-latte-50 mt-3">Galeri</h1>
            <p className="text-latte-50/60 mt-3 max-w-lg">
              Sekilas pandang suasana dan atmosfer Kopi Nusantara yang hangat dan nyaman.
            </p>
          </div>
        </section>

        <section className="section">
          <div className="relative rounded-3xl overflow-hidden bg-latte-200 shadow-xl mb-6 aspect-video">
            <img
              id="gallery-slide-img"
              src={galleryItems[activeIndex].src}
              alt={galleryItems[activeIndex].caption}
              className="w-full h-full object-cover transition-opacity duration-300"
            />
            <div className="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>
            <p id="gallery-caption" className="absolute bottom-6 left-6 right-6 text-latte-50 font-medium text-lg">
              {galleryItems[activeIndex].caption}
            </p>
            <button
              id="gallery-prev"
              type="button"
              onClick={handlePrev}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <i data-lucide="chevron-left" className="w-5 h-5"></i>
            </button>
            <button
              id="gallery-next"
              type="button"
              onClick={handleNext}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/20 hover:bg-white/30 rounded-full flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <i data-lucide="chevron-right" className="w-5 h-5"></i>
            </button>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-6 gap-3" id="gallery-thumbs">
            {galleryItems.map((item, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className={`rounded-xl overflow-hidden aspect-square cursor-pointer transition-all ${
                  activeIndex === idx ? 'ring-2 ring-caramel-600 opacity-100' : 'opacity-60 hover:opacity-80'
                }`}
              >
                <img src={item.src} alt={item.caption} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  )
}

export default Gallery
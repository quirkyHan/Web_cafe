function Gallery() {
  return (
    <main class="flex-1">
      <div class="pt-24">
        <section class="page-banner">
          <div class="relative max-w-6xl mx-auto px-5 md:px-8">
            <span class="eyebrow-light">Visual Story</span>
            <h1 class="text-4xl md:text-5xl font-bold text-latte-50 mt-3">Galeri</h1>
            <p class="text-latte-50/60 mt-3 max-w-lg">
              Sekilas pandang suasana dan atmosfer Kopi Nusantara yang hangat dan nyaman.
            </p>
          </div>
        </section>

        <section class="section">
          <div class="relative rounded-3xl overflow-hidden bg-latte-200 shadow-xl mb-6 aspect-video">
            <img
              id="gallery-slide-img"
              src="images/interior1.jpg"
              alt="Area duduk dengan nuansa kayu alami"
              class="w-full h-full object-cover"
            />
            <div class="absolute inset-0 bg-linear-to-t from-black/50 to-transparent"></div>
            <p id="gallery-caption" class="absolute bottom-6 left-6 right-6 text-latte-50 font-medium text-lg">
              Area duduk dengan nuansa kayu alami
            </p>
            <button
              id="gallery-prev"
              class="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/20 rounded-full flex items-center justify-center text-white"
            >
              <i data-lucide="chevron-left" class="w-5 h-5"></i>
            </button>
            <button
              id="gallery-next"
              class="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/20 rounded-full flex items-center justify-center text-white"
            >
              <i data-lucide="chevron-right" class="w-5 h-5"></i>
            </button>
          </div>

          <div class="grid grid-cols-3 md:grid-cols-6 gap-3" id="gallery-thumbs">
            <button data-thumb class="rounded-xl overflow-hidden aspect-square ring-2 ring-caramel-600">
              <img src="images/interior1.jpg" class="w-full h-full object-cover" />
            </button>
            <button data-thumb class="rounded-xl overflow-hidden aspect-square opacity-60">
              <img src="images/interior2.jpg" class="w-full h-full object-cover" />
            </button>
            <button data-thumb class="rounded-xl overflow-hidden aspect-square opacity-60">
              <img src="images/interior3.jpg" class="w-full h-full object-cover" />
            </button>
            <button data-thumb class="rounded-xl overflow-hidden aspect-square opacity-60">
              <img src="images/interior4.jpg" class="w-full h-full object-cover" />
            </button>
            <button data-thumb class="rounded-xl overflow-hidden aspect-square opacity-60">
              <img src="images/interior5.jpg" class="w-full h-full object-cover" />
            </button>
            <button data-thumb class="rounded-xl overflow-hidden aspect-square opacity-60">
              <img src="images/interior6.jpg" class="w-full h-full object-cover" />
            </button>
          </div>
        </section>

        <script id="gallery-data" type="application/json">
          {`[
            {"src": "images/interior1.jpg", "caption": "Area duduk dengan nuansa kayu alami"},
            {"src": "images/interior2.jpg", "caption": "Jendela besar cahaya alami sepanjang hari"},
            {"src": "images/interior3.jpg", "caption": "Bar kopi kami yang selalu sibuk"},
            {"src": "images/interior4.jpg", "caption": "Kursi santai untuk sore yang tenang"},
            {"src": "images/interior5.jpg", "caption": "Sudut membaca favorit para pelanggan"},
            {"src": "images/interior6.jpg", "caption": "Barista kami siap melayani Anda"}
          ]`}
        </script>
      </div>
    </main>
  )
}

export default Gallery
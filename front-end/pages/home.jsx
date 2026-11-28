function Home() {
    return (
        <main class="flex-1">

            <section class="relative min-h-screen flex items-center overflow-hidden">
                <div class="absolute inset-0 bg-espresso-800">
                    <img src="images/hero.jpg" alt="Suasana kedai kopi Kopi Nusantara" class="w-full h-full object-cover opacity-30 mix-blend-multiply" />
                </div>
                <div class="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pt-32 pb-20">
                    <div class="max-w-2xl">
                        <span class="inline-block eyebrow-light mb-5 border border-caramel-400/40 px-3 py-1.5 rounded-full">Sejak 2018 - Bandung, Indonesia</span>
                        <h1 class="text-5xl md:text-6xl lg:text-7xl font-bold text-latte-50 leading-tight mb-6">Kopi<br /><span class="text-caramel-400">Nusantara</span></h1>
                        <p class="text-lg md:text-xl text-latte-50/75 leading-relaxed mb-10 max-w-lg">
                            Satu cangkir, seribu cerita. Temukan kehangatan autentik kopi lokal dalam setiap tegukan bersama kami.
                        </p>
                        <div class="flex flex-col sm:flex-row gap-4">
                            <a href="menu.html" class="btn-accent">Lihat Menu Kami</a>
                            <a href="about.html" class="btn-outline">Cerita Kami</a>
                        </div>
                    </div>
                </div>
            </section>

            <section class="section">
                <div class="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
                    <div>
                        <span class="eyebrow">Tentang Kami</span>
                        <h2 class="text-3xl md:text-4xl font-bold text-espresso-800 mt-3 mb-6 leading-tight">Lebih dari Sekadar<br />Secangkir Kopi</h2>
                        <p class="body-text mb-5">
                            Kopi Nusantara hadir sejak 2018 dengan misi sederhana: menghadirkan kopi Indonesia terbaik dalam suasana yang hangat dan inklusif. Kami mempercayai bahwa kopi bukan hanya minuman, melainkan sebuah pengalaman.
                        </p>
                        <p class="body-text mb-8">
                            Dari biji kopi Gayo Aceh yang bersahaja hingga kopi Flores yang bercita rasa cokelat, setiap cangkir yang kami sajikan adalah bentuk apresiasi terhadap kekayaan bumi Nusantara.
                        </p>
                        <a href="about.html" class="inline-flex items-center gap-2 text-caramel-600 font-medium text-sm">
                            Baca selengkapnya <i data-lucide="arrow-right" class="w-4 h-4"></i>
                        </a>
                    </div>
                    <div class="grid grid-cols-2 gap-4">
                        <img src="images/interior1.jpg" alt="Interior kedai" class="rounded-2xl w-full h-56 object-cover mt-8" />
                        <img src="images/interior2.jpg" alt="Suasana kedai" class="rounded-2xl w-full h-56 object-cover" />
                        <div class="col-span-2 grid grid-cols-3 gap-3">
                            <div class="stat-box"><div class="text-2xl font-bold text-espresso-800">6+</div><div class="text-xs body-text mt-1">Tahun Berdiri</div></div>
                            <div class="stat-box"><div class="text-2xl font-bold text-espresso-800">50+</div><div class="text-xs body-text mt-1">Varian Menu</div></div>
                            <div class="stat-box"><div class="text-2xl font-bold text-espresso-800">10K+</div><div class="text-xs body-text mt-1">Pelanggan Setia</div></div>
                        </div>
                    </div>
                </div>
            </section>

            <section class="py-20 bg-latte-100">
                <div class="max-w-6xl mx-auto px-5 md:px-8">
                    <div class="text-center mb-14">
                        <span class="eyebrow">Mengapa Kami</span>
                        <h2 class="text-3xl md:text-4xl font-bold text-espresso-800 mt-3">Keunggulan Kami</h2>
                    </div>
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        <div class="card hover:shadow-md transition-shadow">
                            <div class="icon-box"><i data-lucide="bean" class="w-5 h-5"></i></div>
                            <h3 class="font-semibold text-espresso-800 mb-2">Biji Kopi Premium</h3>
                            <p class="text-sm body-text">Dipilih langsung dari petani lokal terbaik di Aceh, Toraja, dan Flores.</p>
                        </div>
                        <div class="card hover:shadow-md transition-shadow">
                            <div class="icon-box"><i data-lucide="heart" class="w-5 h-5"></i></div>
                            <h3 class="font-semibold text-espresso-800 mb-2">Dibuat dengan Cinta</h3>
                            <p class="text-sm body-text">Setiap cangkir diseduh dengan penuh perhatian oleh barista berpengalaman kami.</p>
                        </div>
                        <div class="card hover:shadow-md transition-shadow">
                            <div class="icon-box"><i data-lucide="clock" class="w-5 h-5"></i></div>
                            <h3 class="font-semibold text-espresso-800 mb-2">Suasana Nyaman</h3>
                            <p class="text-sm body-text">Ruangan hangat dan minimalis yang dirancang untuk bekerja, bersantai, atau berkumpul.</p>
                        </div>
                        <div class="card hover:shadow-md transition-shadow">
                            <div class="icon-box"><i data-lucide="star" class="w-5 h-5"></i></div>
                            <h3 class="font-semibold text-espresso-800 mb-2">Menu Berkualitas</h3>
                            <p class="text-sm body-text">Sajian minuman dan makanan dengan bahan-bahan segar pilihan setiap hari.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section class="py-20 bg-espresso-800 text-center">
                <div class="max-w-4xl mx-auto px-5 md:px-8">
                    <h2 class="text-3xl md:text-5xl font-bold text-latte-50 mb-4 leading-tight">Siap Merasakan<br />Kopi Terbaik?</h2>
                    <p class="text-latte-50/60 mb-10 max-w-xl mx-auto">
                        Kunjungi kami sekarang atau pesan meja terlebih dahulu. Kami selalu siap menyambut Anda dengan secangkir kopi yang sempurna.
                    </p>
                    <div class="flex flex-col sm:flex-row gap-4 justify-center">
                        <a href="menu.html" class="btn-accent">Jelajahi Menu</a>
                        <a href="contact.html" class="btn-outline">Hubungi Kami</a>
                    </div>
                </div>
            </section>

        </main>
    )
}

export default Home
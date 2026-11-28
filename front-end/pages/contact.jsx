function Contact() {
    return (
    <main class="flex-1">
        <div class="pt-24">

        <section class="page-banner">
            <div class="relative max-w-6xl mx-auto px-5 md:px-8">
            <span class="eyebrow-light">Temukan Kami</span>
            <h1 class="text-4xl md:text-5xl font-bold text-latte-50 mt-3">Contact</h1>
            <p class="text-latte-50/60 mt-3 max-w-lg">Ada pertanyaan, kritik, atau sekadar ingin menyapa? Kami selalu siap mendengar.</p>
            </div>
        </section>

        <section class="section">
            <div class="grid lg:grid-cols-2 gap-12">
            <div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                    <div class="bg-latte-100 rounded-2xl p-5">
                    <div class="icon-box mb-3 w-10 h-10"><i data-lucide="map-pin" class="w-5 h-5"></i></div>
                    <h3 class="font-semibold text-espresso-800 text-sm mb-1">Alamat</h3>
                    <p class="text-mochaccino text-sm leading-relaxed whitespace-pre-line">Jl. Braga No. 42 Bandung, Jawa Barat 40111</p>
                    </div>
                    <div class="bg-latte-100 rounded-2xl p-5">
                    <div class="icon-box mb-3 w-10 h-10"><i data-lucide="clock" class="w-5 h-5"></i></div>
                    <h3 class="font-semibold text-espresso-800 text-sm mb-1">Jam Operasional</h3>
                    <p class="text-mochaccino text-sm leading-relaxed whitespace-pre-line">Senin&ndash;Jumat: 07.00&ndash;22.00 <br/> Sabtu&ndash;Minggu: 08.00&ndash;23.00</p>
                    </div>
                    <div class="bg-latte-100 rounded-2xl p-5">
                    <div class="icon-box mb-3 w-10 h-10"><i data-lucide="phone" class="w-5 h-5"></i></div>
                    <h3 class="font-semibold text-espresso-800 text-sm mb-1">Telepon</h3>
                    <p class="text-mochaccino text-sm leading-relaxed whitespace-pre-line">+62 811-2345-6789 <br/> +62 22-4567-8901</p>
                    </div>
                    <div class="bg-latte-100 rounded-2xl p-5">
                    <div class="icon-box mb-3 w-10 h-10"><i data-lucide="mail" class="w-5 h-5"></i></div>
                    <h3 class="font-semibold text-espresso-800 text-sm mb-1">Email</h3>
                    <p class="text-mochaccino text-sm leading-relaxed whitespace-pre-line">KopiNusantara@gmail.com</p>
                    </div>
                </div>

                <div class="bg-espresso-800 rounded-2xl p-6">
                <h3 class="font-semibold text-caramel-400 mb-4">Media Sosial</h3>
                <div class="space-y-3 text-latte-50/70">

                    <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-latte-50/10 rounded-lg flex items-center justify-center">
                        <i class="fa-brands fa-instagram text-sm"></i>
                    </div>
                    <div>
                        <div class="text-xs text-latte-50/40">Instagram</div>
                        <div class="text-sm font-medium">@kopinusantara</div>
                    </div>
                    </div>

                    <div class="flex items-center gap-3">
                    <div class="w-8 h-8 bg-latte-50/10 rounded-lg flex items-center justify-center">
                        <i class="fa-brands fa-facebook text-sm"></i>
                    </div>
                    <div>
                        <div class="text-xs text-latte-50/40">Facebook</div>
                        <div class="text-sm font-medium">Kopi Nusantara Official</div>
                    </div>
                    </div>

                </div>
                </div>
            </div>

            <div>
                <div class="bg-white border border-latte-200 rounded-2xl p-7 mb-6">
                <h2 class="text-xl font-bold text-espresso-800 mb-6">Kirim Pesan</h2>

                <form id="contact-form" class="space-y-4">
                    <div>
                    <label class="block text-sm font-medium text-espresso-800 mb-1.5">Nama Lengkap</label>
                    <input type="text" required placeholder="Nama Anda" class="w-full border border-latte-200 rounded-xl px-4 py-3 text-sm bg-latte-50 focus:outline-none focus:ring-2 focus:ring-caramel-600/30" />
                    </div>
                    <div>
                    <label class="block text-sm font-medium text-espresso-800 mb-1.5">Email</label>
                    <input type="email" required placeholder="email@anda.com" class="w-full border border-latte-200 rounded-xl px-4 py-3 text-sm bg-latte-50 focus:outline-none focus:ring-2 focus:ring-caramel-600/30" />
                    </div>
                    <div>
                    <label class="block text-sm font-medium text-espresso-800 mb-1.5">Pesan</label>
                    <textarea required placeholder="Tulis pesan Anda di sini..." rows="4" class="w-full border border-latte-200 rounded-xl px-4 py-3 text-sm bg-latte-50 focus:outline-none focus:ring-2 focus:ring-caramel-600/30 resize-none"></textarea>
                    </div>
                    <button type="submit" class="btn-dark w-full">Kirim Pesan</button>
                </form>
                </div>

                <div class="rounded-2xl overflow-hidden border border-latte-200 shadow-sm h-[280px]">
                <iframe title="Lokasi Kopi Nusantara" src="https://www.google.com/maps/embed?pb=1m181m121m31d3960.89857748898232d107.606845074959553d-6.9137160930743382m31f02f03f03m21i10242i7684f13.13m31m21s0x2e68e64c5e8866e5%3A0x37261c8d6a0b4a82sJl.%20Braga%2C%20Bandung%2C%20Jawa%20Barat5e03m21sen2sid4v16999000000005m21sen2sid" width="100%" height="100%" style="border:0" allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
                </div>
            </div>
            </div>
        </section>

        </div>
    </main>

    )
}

export default Contact
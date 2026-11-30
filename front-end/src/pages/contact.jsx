import { MapPin, Clock, Phone, Mail } from 'lucide-react'

function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Terima kasih! Pesan Anda telah terkirim.')
  }

  return (
    <main className="flex-1">
      <div className="pt-24">

        <section className="page-banner">
          <div className="relative max-w-6xl mx-auto px-5 md:px-8">
            <span className="eyebrow-light">Temukan Kami</span>
            <h1 className="text-4xl md:text-5xl font-bold text-latte-50 mt-3">Contact</h1>
            <p className="text-latte-50/60 mt-3 max-w-lg">Ada pertanyaan, kritik, atau sekadar ingin menyapa? Kami selalu siap mendengar.</p>
          </div>
        </section>

        <section className="section">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-8">
                <div className="bg-latte-100 rounded-2xl p-5">
                  <div className="icon-box mb-3 w-10 h-10"><MapPin className="w-5 h-5" /></div>
                  <h3 className="font-semibold text-espresso-800 text-sm mb-1">Alamat</h3>
                  <p className="text-mochaccino text-sm leading-relaxed whitespace-pre-line">Jl. Braga No. 42 Bandung, Jawa Barat 40111</p>
                </div>
                <div className="bg-latte-100 rounded-2xl p-5">
                  <div className="icon-box mb-3 w-10 h-10"><Clock className="w-5 h-5" /></div>
                  <h3 className="font-semibold text-espresso-800 text-sm mb-1">Jam Operasional</h3>
                  <p className="text-mochaccino text-sm leading-relaxed whitespace-pre-line">Senin&ndash;Jumat: 07.00&ndash;22.00 <br /> Sabtu&ndash;Minggu: 08.00&ndash;23.00</p>
                </div>
                <div className="bg-latte-100 rounded-2xl p-5">
                  <div className="icon-box mb-3 w-10 h-10"><Phone className="w-5 h-5" /></div>
                  <h3 className="font-semibold text-espresso-800 text-sm mb-1">Telepon</h3>
                  <p className="text-mochaccino text-sm leading-relaxed whitespace-pre-line">+62 811-2345-6789 <br /> +62 22-4567-8901</p>
                </div>
                <div className="bg-latte-100 rounded-2xl p-5">
                  <div className="icon-box mb-3 w-10 h-10"><Mail className="w-5 h-5" /></div>
                  <h3 className="font-semibold text-espresso-800 text-sm mb-1">Email</h3>
                  <p className="text-mochaccino text-sm leading-relaxed whitespace-pre-line">KopiNusantara@gmail.com</p>
                </div>
              </div>

              <div className="bg-espresso-800 rounded-2xl p-6">
                <h3 className="font-semibold text-caramel-400 mb-4">Media Sosial</h3>
                <div className="space-y-3 text-latte-50/70">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-latte-50/10 rounded-lg flex items-center justify-center">
                      <i className="fa-brands fa-instagram text-sm"></i>
                    </div>
                    <div>
                      <div className="text-xs text-latte-50/40">Instagram</div>
                      <div className="text-sm font-medium">@kopinusantara</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-latte-50/10 rounded-lg flex items-center justify-center">
                      <i className="fa-brands fa-facebook text-sm"></i>
                    </div>
                    <div>
                      <div className="text-xs text-latte-50/40">Facebook</div>
                      <div className="text-sm font-medium">Kopi Nusantara Official</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="bg-white border border-latte-200 rounded-2xl p-7 mb-6">
                <h2 className="text-xl font-bold text-espresso-800 mb-6">Kirim Pesan</h2>

                <form id="contact-form" onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-espresso-800 mb-1.5">Nama Lengkap</label>
                    <input type="text" required placeholder="Nama Anda" className="w-full border border-latte-200 rounded-xl px-4 py-3 text-sm bg-latte-50 focus:outline-none focus:ring-2 focus:ring-caramel-600/30" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-espresso-800 mb-1.5">Email</label>
                    <input type="email" required placeholder="email@anda.com" className="w-full border border-latte-200 rounded-xl px-4 py-3 text-sm bg-latte-50 focus:outline-none focus:ring-2 focus:ring-caramel-600/30" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-espresso-800 mb-1.5">Pesan</label>
                    <textarea required placeholder="Tulis pesan Anda di sini..." rows="4" className="w-full border border-latte-200 rounded-xl px-4 py-3 text-sm bg-latte-50 focus:outline-none focus:ring-2 focus:ring-caramel-600/30 resize-none"></textarea>
                  </div>
                  <button type="submit" className="btn-dark w-full cursor-pointer">Kirim Pesan</button>
                </form>
              </div>

              <div className="rounded-2xl overflow-hidden border border-latte-200 shadow-sm h-[280px]">
                <iframe
                  title="Lokasi Kopi Nusantara"
                  src="https://www.google.com/maps/embed?pb=1m18!1m12!1m3!1d3960.8985774889823!2d107.60684507495955!3d-6.913716093074338!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e64c5e8866e5%3A0x37261c8d6a0b4a82!2sJl.%20Braga%2C%20Bandung%2C%20Jawa%20Barat!5e0!3m2!1sen!2sid!4v1699900000000!5m2!1sen!2sid"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

      </div>
    </main>
  )
}

export default Contact

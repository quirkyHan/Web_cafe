import { Link } from 'react-router-dom'
import { Coffee } from 'lucide-react'

function Footer() {
  return (
    <footer className="bg-espresso-800 text-latte-50">
      <div className="max-w-6xl mx-auto px-5 md:px-8 pt-14 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-latte-50/10 flex items-center justify-center">
                <Coffee className="w-4 h-4 text-latte-50" />
              </div>
              <span className="font-semibold text-lg">Kopi Nusantara</span>
            </div>
            <p className="text-latte-50/60 text-sm leading-relaxed max-w-xs">
              Tempat di mana setiap cangkir menceritakan kisah biji kopi terbaik dari seluruh penjuru Nusantara.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <a
                href="#"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-latte-50/20 flex items-center justify-center text-latte-50/60 hover:text-latte-50 transition-colors"
              >
                <i className="fa-brands fa-instagram text-sm"></i>
              </a>
              <a
                href="#"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-latte-50/20 flex items-center justify-center text-latte-50/60 hover:text-latte-50 transition-colors"
              >
                <i className="fa-brands fa-facebook text-sm"></i>
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-caramel-400">Navigasi</h4>
            <ul className="space-y-2.5 text-sm text-latte-50/60">
              <li><Link to="/" className="hover:text-latte-50 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-latte-50 transition-colors">About</Link></li>
              <li><Link to="/menu" className="hover:text-latte-50 transition-colors">Menu</Link></li>
              <li><Link to="/gallery" className="hover:text-latte-50 transition-colors">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-latte-50 transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-sm mb-4 text-caramel-400">Kontak</h4>
            <ul className="space-y-2.5 text-sm text-latte-50/60">
              <li>Jl. Braga No. 42, Bandung</li>
              <li>+62 811-2345-6789</li>
              <li>KopiNusantara@gmail.com</li>
              <li className="pt-1">Senin&ndash;Jumat: 07.00&ndash;22.00</li>
              <li>Sabtu&ndash;Minggu: 08.00&ndash;23.00</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-latte-50/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-latte-50/40">
          <p>&copy; 2024 Kopi Nusantara. Semua hak dilindungi.</p>
          <p>Dibuat dengan &hearts; di Bandung, Indonesia</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer

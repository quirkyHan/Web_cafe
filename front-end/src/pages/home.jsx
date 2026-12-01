import { Link } from "react-router-dom";
import { ArrowRight, Coffee, Heart, Clock, Star } from "lucide-react";
import heroImg from "../assets/images/hero.jpg";
import interior1Img from "../assets/images/interior1.jpg";
import interior2Img from "../assets/images/interior2.jpg";

function Home() {
  return (
    <main className="flex-1">
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-espresso-800">
          <img
            src={heroImg}
            alt="Suasana kedai kopi Kopi Nusantara"
            className="w-full h-full object-cover opacity-30 mix-blend-multiply"
          />
        </div>
        <div className="relative z-10 max-w-6xl mx-auto px-5 md:px-8 pt-32 pb-20">
          <div className="max-w-2xl">
            <span className="inline-block eyebrow-light mb-5 border border-caramel-400/40 px-3 py-1.5 rounded-full">
              Sejak 2018 - Bandung, Indonesia
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-latte-50 leading-tight mb-6">
              Kopi
              <br />
              <span className="text-caramel-400">Nusantara</span>
            </h1>
            <p className="text-lg md:text-xl text-latte-50/75 leading-relaxed mb-10 max-w-lg">
              Satu cangkir, seribu cerita. Temukan kehangatan autentik kopi
              lokal dalam setiap tegukan bersama kami.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/menu" className="btn-accent">
                Lihat Menu Kami
              </Link>
              <Link to="/about" className="btn-outline">
                Cerita Kami
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div>
            <span className="eyebrow">Tentang Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-espresso-800 mt-3 mb-6 leading-tight">
              Lebih dari Sekadar
              <br />
              Secangkir Kopi
            </h2>
            <p className="body-text mb-5">
              Kopi Nusantara hadir sejak 2018 dengan misi sederhana:
              menghadirkan kopi Indonesia terbaik dalam suasana yang hangat dan
              inklusif. Kami mempercayai bahwa kopi bukan hanya minuman,
              melainkan sebuah pengalaman.
            </p>
            <p className="body-text mb-8">
              Dari biji kopi Gayo Aceh yang bersahaja hingga kopi Flores yang
              bercita rasa cokelat, setiap cangkir yang kami sajikan adalah
              bentuk apresiasi terhadap kekayaan bumi Nusantara.
            </p>
            <Link
              to="/about"
              className="inline-flex items-center gap-2 text-caramel-600 font-medium text-sm hover:underline">
              Baca selengkapnya <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <img
              src={interior1Img}
              alt="Interior kedai"
              className="rounded-2xl w-full h-56 object-cover mt-8"
            />
            <img
              src={interior2Img}
              alt="Suasana kedai"
              className="rounded-2xl w-full h-56 object-cover"
            />
            <div className="col-span-2 grid grid-cols-3 gap-3">
              <div className="stat-box">
                <div className="text-2xl font-bold text-espresso-800">6+</div>
                <div className="text-xs body-text mt-1">Tahun Berdiri</div>
              </div>
              <div className="stat-box">
                <div className="text-2xl font-bold text-espresso-800">50+</div>
                <div className="text-xs body-text mt-1">Varian Menu</div>
              </div>
              <div className="stat-box">
                <div className="text-2xl font-bold text-espresso-800">10K+</div>
                <div className="text-xs body-text mt-1">Pelanggan Setia</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-latte-100">
        <div className="max-w-6xl mx-auto px-5 md:px-8">
          <div className="text-center mb-14">
            <span className="eyebrow">Mengapa Kami</span>
            <h2 className="text-3xl md:text-4xl font-bold text-espresso-800 mt-3">
              Keunggulan Kami
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card hover:shadow-md transition-shadow">
              <div className="icon-box">
                <Coffee className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-espresso-800 mb-2">
                Biji Kopi Premium
              </h3>
              <p className="text-sm body-text">
                Dipilih langsung dari petani lokal terbaik di Aceh, Toraja, dan
                Flores.
              </p>
            </div>
            <div className="card hover:shadow-md transition-shadow">
              <div className="icon-box">
                <Heart className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-espresso-800 mb-2">
                Dibuat dengan Cinta
              </h3>
              <p className="text-sm body-text">
                Setiap cangkir diseduh dengan penuh perhatian oleh barista
                berpengalaman kami.
              </p>
            </div>
            <div className="card hover:shadow-md transition-shadow">
              <div className="icon-box">
                <Clock className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-espresso-800 mb-2">
                Suasana Nyaman
              </h3>
              <p className="text-sm body-text">
                Ruangan hangat dan minimalis yang dirancang untuk bekerja,
                bersantai, atau berkumpul.
              </p>
            </div>
            <div className="card hover:shadow-md transition-shadow">
              <div className="icon-box">
                <Star className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-espresso-800 mb-2">
                Menu Berkualitas
              </h3>
              <p className="text-sm body-text">
                Sajian minuman dan makanan dengan bahan-bahan segar pilihan
                setiap hari.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-espresso-800 text-center">
        <div className="max-w-4xl mx-auto px-5 md:px-8">
          <h2 className="text-3xl md:text-5xl font-bold text-latte-50 mb-4 leading-tight">
            Siap Merasakan
            <br />
            Kopi Terbaik?
          </h2>
          <p className="text-latte-50/60 mb-10 max-w-xl mx-auto">
            Kunjungi kami sekarang atau pesan meja terlebih dahulu. Kami selalu
            siap menyambut Anda dengan secangkir kopi yang sempurna.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/menu" className="btn-accent">
              Jelajahi Menu
            </Link>
            <Link to="/contact" className="btn-outline">
              Hubungi Kami
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;

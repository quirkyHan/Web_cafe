import { Target, CheckCircle2 } from "lucide-react";
import interior5Img from "../assets/images/interior5.jpg";
import team1Img from "../assets/images/team1.jpg";
import team2Img from "../assets/images/team2.jpg";
import baristaImg from "../assets/images/barista.jpg";

function About() {
  return (
    <main className="flex-1">
      <div className="pt-24">
        <section className="page-banner">
          <div className="relative max-w-6xl mx-auto px-5 md:px-8">
            <span className="eyebrow-light">Tentang Kami</span>
            <h1 className="text-4xl md:text-5xl font-bold text-latte-50 mt-3">
              About Us
            </h1>
          </div>
        </section>

        <section className="section">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <div className="relative">
              <img
                src={interior5Img}
                alt="Suasana Kopi Nusantara"
                className="rounded-2xl w-full h-[420px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 hidden md:block bg-caramel-400 text-espresso-900 rounded-2xl p-5 shadow-lg">
                <div className="text-3xl font-bold">2018</div>
                <div className="text-sm font-medium opacity-80">
                  Tahun Berdiri
                </div>
              </div>
            </div>
            <div>
              <span className="eyebrow">Sejarah Kami</span>
              <h2 className="text-3xl font-bold text-espresso-800 mt-3 mb-5">
                Dari Sebuah Mimpi Kecil
              </h2>
              <p className="body-text mb-4">
                Kopi Nusantara lahir dari impian tiga sahabat Rian, Sari, dan
                Dimas. Yang memiliki kecintaan mendalam terhadap kopi Indonesia.
                Berawal dari garasi kecil di kawasan Dago, Bandung, mereka mulai
                mengolah dan menyeduh kopi dengan penuh dedikasi.
              </p>
              <p className="body-text mb-4">
                Pada 2018, mimpi itu menjadi nyata ketika kedai pertama Kopi
                Nusantara resmi dibuka di Jl. Braga No. 42. Dalam waktu singkat,
                kedai ini menjadi titik kumpul bagi para pecinta kopi lokal yang
                mencari pengalaman minum kopi yang autentik.
              </p>
              <p className="body-text">
                Hari ini, enam tahun kemudian, Kopi Nusantara telah melayani
                lebih dari 10.000 pelanggan setia dan menjadi salah satu ikon
                kedai kopi di Bandung. Namun spiritnya tetap sama: berbagi
                kehangatan lewat secangkir kopi terbaik Nusantara.
              </p>
            </div>
          </div>
        </section>

        <section className="py-20 bg-latte-100">
          <div className="max-w-6xl mx-auto px-5 md:px-8">
            <div className="text-center mb-14">
              <span className="eyebrow">Nilai Kami</span>
              <h2 className="text-3xl md:text-4xl font-bold text-espresso-800 mt-3">
                Visi & Misi
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-8 mb-10">
              <div className="bg-espresso-800 rounded-2xl p-8 text-latte-50">
                <div className="w-10 h-10 bg-caramel-400 rounded-xl flex items-center justify-center mb-5">
                  <Target className="w-5 h-5 text-espresso-900" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-caramel-400">
                  Visi
                </h3>
                <p className="text-latte-50/75 leading-relaxed">
                  Menjadi kedai kopi lokal terdepan yang menghubungkan petani
                  kopi Nusantara dengan penikmat kopi di seluruh Indonesia,
                  sambil melestarikan budaya kopi lokal yang kaya.
                </p>
              </div>
              <div className="card border border-latte-200">
                <div className="icon-box">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-espresso-800">
                  Misi
                </h3>
                <ul className="space-y-3 text-mochaccino text-sm leading-relaxed list-disc list-inside">
                  <li>
                    Menggunakan biji kopi single-origin dari petani lokal
                    bersertifikat.
                  </li>
                  <li>
                    Menyajikan pengalaman ngopi yang nyaman dan inklusif untuk
                    semua kalangan.
                  </li>
                  <li>
                    Terus berinovasi dalam rasa tanpa mengkhianati keaslian kopi
                    lokal.
                  </li>
                  <li>
                    Membangun komunitas yang menghargai dan memajukan industri
                    kopi Indonesia.
                  </li>
                </ul>
              </div>
            </div>

            <div className="text-center py-12 border-t border-oatmilk">
              <span className="eyebrow block mb-4">Motto Kami</span>
              <blockquote className="text-2xl md:text-3xl font-bold text-espresso-800 italic max-w-2xl mx-auto leading-snug">
                &ldquo;Satu Cangkir, Seribu Cerita, Satu Nusantara.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="text-center mb-12">
            <span className="eyebrow">Tim Kami</span>
            <h2 className="text-3xl font-bold text-espresso-800 mt-3">
              Orang di Balik Cangkir
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden bg-latte-200">
              <img
                src={team1Img}
                alt="Sari Dewi"
                className="w-full h-64 object-cover"
              />
              <div className="p-5">
                <h3 className="font-semibold text-espresso-800">Sari Dewi</h3>
                <p className="text-sm body-text mt-1">
                  Co-Founder & Head of Operations
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-latte-200">
              <img
                src={team2Img}
                alt="Tim Barista"
                className="w-full h-64 object-cover"
              />
              <div className="p-5">
                <h3 className="font-semibold text-espresso-800">Tim Barista</h3>
                <p className="text-sm body-text mt-1">
                  Crew - Passionate Coffee Makers
                </p>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden bg-latte-200">
              <img
                src={baristaImg}
                alt="Dimas Kurniawan"
                className="w-full h-64 object-cover"
              />
              <div className="p-5">
                <h3 className="font-semibold text-espresso-800">
                  Dimas Kurniawan
                </h3>
                <p className="text-sm body-text mt-1">
                  Co-Founder & Head Barista
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

export default About;

function About (){
  return(
    <main class="flex-1">
    <div class="pt-24">

      <section class="page-banner">
        <div class="relative max-w-6xl mx-auto px-5 md:px-8">
          <span class="eyebrow-light">Tentang Kami</span>
          <h1 class="text-4xl md:text-5xl font-bold text-latte-50 mt-3">About Us</h1>
        </div>
      </section>

      <section class="section">
        <div class="grid lg:grid-cols-2 gap-14 items-center">
          <div class="relative">
            <img src="images/interior5.jpg" alt="Suasana Kopi Nusantara" class="rounded-2xl w-full h-[420px] object-cover" />
            <div class="absolute -bottom-6 -right-6 hidden md:block bg-caramel-400 text-espresso-900 rounded-2xl p-5 shadow-lg">
              <div class="text-3xl font-bold">2018</div>
              <div class="text-sm font-medium opacity-80">Tahun Berdiri</div>
            </div>
          </div>
          <div>
            <span class="eyebrow">Sejarah Kami</span>
            <h2 class="text-3xl font-bold text-espresso-800 mt-3 mb-5">Dari Sebuah Mimpi Kecil</h2>
            <p class="body-text mb-4">Kopi Nusantara lahir dari impian tiga sahabat Rian, Sari, dan Dimas. Yang memiliki kecintaan mendalam terhadap kopi Indonesia. Berawal dari garasi kecil di kawasan Dago, Bandung, mereka mulai mengolah dan menyeduh kopi dengan penuh dedikasi.</p>
            <p class="body-text mb-4">Pada 2018, mimpi itu menjadi nyata ketika kedai pertama Kopi Nusantara resmi dibuka di Jl. Braga No. 42. Dalam waktu singkat, kedai ini menjadi titik kumpul bagi para pecinta kopi lokal yang mencari pengalaman minum kopi yang autentik.</p>
            <p class="body-text">Hari ini, enam tahun kemudian, Kopi Nusantara telah melayani lebih dari 10.000 pelanggan setia dan menjadi salah satu ikon kedai kopi di Bandung. Namun spiritnya tetap sama: berbagi kehangatan lewat secangkir kopi terbaik Nusantara.</p>
          </div>
        </div>
      </section>

      <section class="py-20 bg-latte-100">
        <div class="max-w-6xl mx-auto px-5 md:px-8">
          <div class="text-center mb-14">
            <span class="eyebrow">Nilai Kami</span>
            <h2 class="text-3xl md:text-4xl font-bold text-espresso-800 mt-3">Visi & Misi</h2>
          </div>
          <div class="grid md:grid-cols-2 gap-8 mb-10">
            <div class="bg-espresso-800 rounded-2xl p-8 text-latte-50">
              <div class="w-10 h-10 bg-caramel-400 rounded-xl flex items-center justify-center mb-5"><i data-lucide="target" class="w-5 h-5 text-espresso-900"></i></div>
              <h3 class="text-xl font-bold mb-4 text-caramel-400">Visi</h3>
              <p class="text-latte-50/75 leading-relaxed">Menjadi kedai kopi lokal terdepan yang menghubungkan petani kopi Nusantara dengan penikmat kopi di seluruh Indonesia, sambil melestarikan budaya kopi lokal yang kaya.</p>
            </div>
            <div class="card border border-latte-200">
              <div class="icon-box"><i data-lucide="check-circle" class="w-5 h-5"></i></div>
              <h3 class="text-xl font-bold mb-4 text-espresso-800">Misi</h3>
              <ul class="space-y-3 text-mochaccino text-sm leading-relaxed list-disc list-inside">
                <li>Menggunakan biji kopi single-origin dari petani lokal bersertifikat.</li>
                <li>Menyajikan pengalaman ngopi yang nyaman dan inklusif untuk semua kalangan.</li>
                <li>Terus berinovasi dalam rasa tanpa mengkhianati keaslian kopi lokal.</li>
                <li>Membangun komunitas yang menghargai dan memajukan industri kopi Indonesia.</li>
              </ul>
            </div>
          </div>

          <div class="text-center py-12 border-t border-oatmilk">
            <span class="eyebrow block mb-4">Motto Kami</span>
            <blockquote class="text-2xl md:text-3xl font-bold text-espresso-800 italic max-w-2xl mx-auto leading-snug">
              &ldquo;Satu Cangkir, Seribu Cerita, Satu Nusantara.&rdquo;
            </blockquote>
          </div>
        </div>
      </section>

      <section class="section">
        <div class="text-center mb-12">
          <span class="eyebrow">Tim Kami</span>
          <h2 class="text-3xl font-bold text-espresso-800 mt-3">Orang di Balik Cangkir</h2>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div class="rounded-2xl overflow-hidden bg-latte-200">
              <img src="images/team1.jpg" alt="Sari Dewi" class="w-full h-64 object-cover" />
              <div class="p-5">
                <h3 class="font-semibold text-espresso-800">Sari Dewi</h3>
                <p class="text-sm body-text mt-1">Co-Founder & Head of Operations</p>
              </div>
            </div>
            <div class="rounded-2xl overflow-hidden bg-latte-200">
              <img src="images/team2.jpg" alt="Tim Barista" class="w-full h-64 object-cover" />
              <div class="p-5">
                <h3 class="font-semibold text-espresso-800">Tim Barista</h3>
                <p class="text-sm body-text mt-1">Crew - Passionate Coffee Makers</p>
              </div>
            </div>
            <div class="rounded-2xl overflow-hidden bg-latte-200">
              <img src="images/barista.jpg" alt="Dimas Kurniawan" class="w-full h-64 object-cover" />
              <div class="p-5">
                <h3 class="font-semibold text-espresso-800">Dimas Kurniawan</h3>
                <p class="text-sm body-text mt-1">Co-Founder & Head Barista</p>
              </div>
            </div>
        </div>
      </section>

    </div>
  </main>
  )
}
export default About
import { ShieldCheck, Zap, LayoutDashboard, Target, Lightbulb, Users, BarChart } from "lucide-react";

export default function AboutPage() {
  return (
    <main className="bg-white min-h-screen font-sans antialiased text-slate-900">
      
      {/* 1. HERO SECTION - Fokus pada Kejelasan Pesan */}
      <section className="relative px-6 py-28 md:py-36 overflow-hidden bg-white">
        {/* Dekorasi Latar Belakang Halus */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-blue-50/50 via-transparent to-transparent -z-10" />
        
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-sm font-bold mb-8 border border-blue-100">
             Tentang CerdIx
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 mb-8 leading-[1.1]">
            Empowering <span className="text-blue-600">Smarter</span> <br /> 
            Business Decisions
          </h1>
          <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
          Cerdix mengubah data bisnis Anda menjadi prediksi dan keputusan cerdas, menghadirkan AI yang siap memaksimalkan penjualan dan efisiensi bisnis.
          </p>
        </div>
      </section>

      {/* 2. VISION & MISSION - Kontras dengan Background Abu-abu Soft */}
      <section className="px-6 py-24 bg-slate-50 border-y border-slate-100">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 lg:gap-20">
            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-200/60">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-200">
                <Target size={30} />
              </div>
              <h2 className="text-3xl font-black mb-5 tracking-tight">Our Mission</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
              1. Mengubah data mentah UMKM menjadi wawasan actionable yang mudah dipahami.
              <p>
              2. Menyediakan forecasting dan analisis bisnis berbasis AI untuk membantu UMKM memprediksi tren dan peluang.
              </p>
              <p>
              3. Memberikan solusi teknologi cerdas yang dapat diakses dengan mudah oleh pelaku UMKM, tanpa membutuhkan latar belakang teknis
              </p>
              <p>
              4. Mendukung pertumbuhan UMKM dengan rekomendasi strategis berbasis data untuk meningkatkan efisiensi dan profitabilitas
              </p>
              </p>
            </div>

            <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-200/60">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center mb-8 shadow-lg shadow-blue-200">
                <Lightbulb size={30} />
              </div>
              <h2 className="text-3xl font-black mb-5 tracking-tight">Our Vision</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
              Menjadi platform AI Business Intelligence terdepan yang memberdayakan UMKM Indonesia untuk membuat keputusan bisnis cerdas dan meningkatkan pertumbuhan secara berkelanjutan.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. VALUE PROPOSITION - Grid Fitur yang Bersih */}
      <section className="px-6 py-28 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Mengapa CerdIx?</h2>
            <p className="text-lg text-slate-500 font-medium max-w-2xl mx-auto">
              Kami menggabungkan kemudahan penggunaan dengan kekuatan teknologi enterprise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            <ValueCard 
              icon={<Zap size={32} />} 
              title="AI Powered" 
              desc="Model forecasting yang terus belajar menyesuaikan dengan tren pasar bisnis Anda secara real-time."
            />
            <ValueCard 
              icon={<LayoutDashboard size={32} />} 
              title="User Centric" 
              desc="Didesain untuk pemilik bisnis, bukan ilmuwan data. Visualisasi yang langsung memberi jawaban."
            />
            <ValueCard 
              icon={<ShieldCheck size={32} />} 
              title="Enterprise Security" 
              desc="Data Anda adalah aset paling berharga. Kami melindunginya dengan standar enkripsi tingkat tinggi."
            />
          </div>
        </div>
      </section>

      {/* 4. TEAM SECTION - Card Profil yang Lebih Elegan */}
      <section className="px-6 py-28 bg-blue-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-black tracking-tight mb-4 text-slate-900">
                Tim di Balik <span className="text-blue-600">CerdIx</span>
              </h2>
              <p className="text-lg text-slate-600 font-medium">
                Kombinasi antara akademisi data science dan praktisi bisnis berpengalaman.
              </p>
            </div>
            <div className="flex items-center gap-4 text-blue-600 font-bold">
              <Users /> 10+ Kontributor Ahli
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Ade Krisna Subagyo", role: "Founder & Chief Scientist" },
              { name: "Haycal Saptahadi", role: "BI Lead Specialist" },
              { name: "Zidan Fathanul Koiri", role: "Head of Engineering" },
              { name: "Dewa Brata", role: "Data Engineer" }
            ].map((member, idx) => (
              <div key={idx} className="group bg-white p-8 rounded-[2rem] border border-slate-200/60 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-600 to-blue-400 rounded-2xl mx-auto mb-6 flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-blue-100">
                  {member.name[0]}
                </div>
                <div className="text-center">
                  <h3 className="font-black text-xl text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{member.name}</h3>
                  <p className="text-blue-600 text-[10px] font-black uppercase tracking-[0.15em] mb-4">{member.role}</p>
                  <p className="text-slate-500 text-sm leading-relaxed font-medium">
                    Berdedikasi dalam membangun infrastruktur data yang skalabel bagi UMKM.
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA AKHIR - Mendorong Konversi */}
      <section className="px-6 py-20 bg-white">
        <div className="max-w-4xl mx-auto bg-slate-900 rounded-[3rem] p-12 text-center text-white shadow-2xl shadow-slate-300">
          <h2 className="text-3xl md:text-4xl font-black mb-6">Siap Menjadi Bisnis Berbasis Data?</h2>
          <button className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black hover:bg-blue-700 transition transform active:scale-95 shadow-xl shadow-blue-500/20">
            Mulai Konsultasi Gratis
          </button>
        </div>
      </section>

    </main>
  );
}

// Sub-komponen agar kode bersih
function ValueCard({ icon, title, desc }: { icon: React.ReactNode, title: string, desc: string }) {
  return (
    <div className="p-8 bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:border-blue-200 transition-all group">
      <div className="text-blue-600 mb-6 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="font-black text-2xl mb-4 text-slate-900">{title}</h3>
      <p className="text-slate-600 leading-relaxed font-medium">
        {desc}
      </p>
    </div>
  );
}
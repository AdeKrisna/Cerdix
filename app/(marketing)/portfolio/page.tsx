"use client";

import { useState } from "react";
import Image from "next/image";
import { 
  BarChart3, 
  TrendingUp, 
  Search, 
  ArrowUpRight, 
  PieChart, 
  ExternalLink,
  Layers
} from "lucide-react";

export default function PortfolioPage() {
  const [filter, setFilter] = useState("All");

  const projects = [
    {
      title: "Optimization Dashboard UMKM",
      category: "Dashboard",
      client: "Butik Fashion Bandung",
      impact: "+35% Efisiensi Stok",
      desc: "Visualisasi data penjualan real-time untuk memprediksi stok yang akan habis.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71"
    },
    {
      title: "Forecasting Penjualan Mingguan",
      category: "Analytics",
      client: "Coffee Shop Malang",
      impact: "Akurasi Prediksi 92%",
      desc: "Model prediksi permintaan bahan baku untuk mengurangi waste hingga 20%.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f"
    },
    {
      title: "Analisis Segmentasi Pelanggan",
      category: "Strategy",
      client: "Toko Sembako Surabaya",
      impact: "+15% Retensi User",
      desc: "Mengelompokkan pelanggan berdasarkan pola pembelian untuk strategi promo tepat sasaran.",
      image: "https://images.unsplash.com/photo-1543286386-713bdd548da4"
    },
    {
      title: "Auto-Reporting System",
      category: "Dashboard",
      client: "Grosir Elektronik",
      impact: "Hemat 10 Jam/Minggu",
      desc: "Otomasi laporan keuangan dari berbagai cabang ke dalam satu dashboard pusat.",
      image: "https://images.unsplash.com/photo-1551434678-e076c223a692"
    },
  ];

  const categories = ["All", "Dashboard", "Analytics", "Strategy"];

  const filteredProjects = filter === "All" 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <main className="bg-white min-h-screen pt-24 pb-20">
      
      {/* 1. HEADER PORTFOLIO */}
      <section className="px-6 py-20 bg-slate-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto text-center lg:text-left flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <h2 className="text-blue-600 font-black uppercase tracking-[0.2em] text-sm mb-4 italic">Showcase</h2>
            <h1 className="text-5xl md:text-7xl font-black tracking-tight text-slate-900 mb-6">
              Hasil Kerja <br /> 
              <span className="text-blue-600 italic">Nyata.</span>
            </h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">
              Koleksi proyek pilihan di mana kami membantu UMKM mengubah angka menjadi strategi pertumbuhan.
            </p>
          </div>

          {/* TAB FILTER */}
          <div className="flex flex-wrap justify-center gap-2 p-1.5 bg-white border border-slate-200 rounded-2xl shadow-sm">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2.5 rounded-xl text-sm font-black transition-all ${
                  filter === cat 
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200" 
                  : "text-slate-500 hover:bg-slate-50"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. PROJECT GRID */}
      <section className="px-6 py-24 max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12">
          {filteredProjects.map((project, idx) => (
            <div key={idx} className="group relative">
              <div className="relative h-[400px] w-full rounded-[2.5rem] overflow-hidden bg-slate-200 border border-slate-100 shadow-sm transition-all duration-500 group-hover:shadow-2xl group-hover:-translate-y-2">
                <Image 
                  src={project.image} 
                  alt={project.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                />
                
                {/* Overlay saat Hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-10">
                   <button className="flex items-center gap-2 bg-white text-slate-900 px-6 py-3 rounded-xl font-black shadow-xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                     Lihat Detail <ExternalLink size={18} />
                   </button>
                </div>
              </div>

              <div className="mt-8 space-y-4 px-4">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="inline-block px-3 py-1 bg-blue-50 text-blue-600 rounded-lg text-xs font-black uppercase tracking-widest mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-2xl font-black text-slate-900 group-hover:text-blue-600 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-slate-400 font-bold text-sm mt-1">{project.client}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-green-600 font-black text-lg">{project.impact}</p>
                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Dampak Bisnis</p>
                  </div>
                </div>
                <p className="text-slate-500 leading-relaxed font-medium">
                  {project.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. CTA SECTION */}
      <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto bg-slate-900 rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full -mr-32 -mt-32 blur-3xl" />
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6 relative z-10">
            Ingin Hasil Seperti Ini <br /> Pada Bisnis Anda?
          </h2>
          <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto relative z-10">
            Mulai langkah pertama untuk mengoptimalkan data Anda. Konsultasikan kebutuhan analytics Anda tanpa dipungut biaya.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 relative z-10">
            <button className="px-10 py-4 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition transform active:scale-95 shadow-xl shadow-blue-500/20">
              Mulai Konsultasi Gratis
            </button>
            <button className="px-10 py-4 bg-white/10 text-white rounded-2xl font-black text-lg hover:bg-white/20 transition backdrop-blur-sm border border-white/10">
              Pelajari Layanan
            </button>
          </div>
        </div>
      </section>

    </main>
  );
}
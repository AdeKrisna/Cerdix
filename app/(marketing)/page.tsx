"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { 
  BarChart3, 
  Clock, 
  Zap, 
  Target, 
  CheckCircle2, 
  MessageSquare,
  ArrowRight,
  Star,
  Quote,
  Users
} from "lucide-react";

export default function Home() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
  }, []);

  return (
    <main className="bg-white font-sans antialiased text-slate-900">
      
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-24 px-6 overflow-hidden bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-blue-50 via-white to-white">
        <div className={`max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center transition-all duration-1000 ${show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}>
          <div className="space-y-8 text-center lg:text-left">
            <div className="mx-auto lg:mx-0 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100/50 text-blue-700 text-sm font-bold border border-blue-200">
              <BarChart3 size={16} /> AI Business Intelligence Assistant 
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-[1.1] tracking-tight text-slate-900">
              Analisis Data & <br /> 
              <span className="text-blue-600">Prediksi Bisnis <span className="relative">🚀</span></span>
            </h1>
            <p className="text-xl text-slate-600 max-w-xl leading-relaxed mx-auto lg:mx-0">
              Ubah data mentah menjadi keputusan strategis. Kami membangun sistem analytics yang membantu bisnis Anda tumbuh lebih cepat dan efisien.
            </p>

            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
              <Link href="/kontak">
                <button className="px-8 py-4 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-200 flex items-center gap-2 active:scale-95">
                <MessageSquare size={20} /> Konsultasi  Gratis
                </button>
              </Link>

              <Link href="/portfolio">
                <button className="px-8 py-4 border-2 border-slate-200 text-slate-700 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center gap-2 cursor-pointer">Lihat Portfolio <ArrowRight size={20} />
                </button>
              </Link>
            </div>
          </div>

          <div className="relative">
            {/* Float Elements */}
            <div className="absolute -top-10 -left-10 bg-white p-6 rounded-3xl shadow-2xl z-20 border border-slate-100 animate-bounce hidden md:block">
                <p className="text-sm font-black text-green-600 flex items-center gap-2">
                   <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" /> Profit +35%
                </p>
            </div>
            <div className="rounded-[2.5rem] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.1)] border-8 border-white rotate-2 hover:rotate-0 transition-transform duration-500">
                <Image 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71" 
                  width={800} height={600} 
                  alt="Dashboard Preview" 
                  className="w-full object-cover" 
                />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS BAR */}
      <div className="max-w-7xl mx-auto px-6 -mt-12 relative z-30">
        <div className="bg-slate-900 rounded-[2rem] p-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-white shadow-2xl">
          {[
            { label: "UMKM Dilayani", val: "50+", icon: <Users size={20}/> },
            { label: "Data Akurasi", val: "99%", icon: <CheckCircle2 size={20}/> },
            { label: "Pengerjaan Cepat", val: "3-7 Hari", icon: <Clock size={20}/> },
            { label: "Insight Ready", val: "24/7", icon: <Zap size={20}/> },
          ].map((item, i) => (
            <div key={i} className="text-center space-y-2 border-r border-slate-800 last:border-none">
              <div className="flex justify-center text-blue-400">{item.icon}</div>
              <p className="text-3xl font-black">{item.val}</p>
              <p className="text-slate-400 text-xs uppercase tracking-widest font-bold">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* 3. PORTFOLIO SECTION */}
      <section className="py-32 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4 ">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">Hasil Kerja <span className="text-blue-600">Terbaik</span></h2>
            <p className="text-slate-500 text-lg max-w-xl font-medium mx-auto">Beberapa proyek analisis data yang telah kami selesaikan untuk membantu mitra UMKM kami.</p>
          </div>
          <button className="text-blue-600 font-bold flex items-center gap-2 hover:underline">Lihat Semua Proyek <ArrowRight size={20} />
          </button>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { title: "Dashboard Retail", client: "Butik Fashion Bandung", stat: "+45% Efficiency", color: "bg-blue-600" },
              { title: "Analisis Inventori", client: "Coffee Shop Malang", stat: "-20% Waste", color: "bg-purple-600" },
              { title: "Forecasting Penjualan", client: "Toko Sembako Surabaya", stat: "+15% Revenue", color: "bg-green-600" },
            ].map((project, i) => (
              <div key={i} className="group cursor-pointer">
                <div className="relative h-[400px] rounded-[2rem] overflow-hidden mb-6 bg-slate-100">
                  <div className={`absolute inset-0 opacity-10 ${project.color}`} />
                  <div className="absolute inset-0 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <BarChart3 size={80} className="text-slate-300" />
                  </div>
                  <div className="absolute bottom-6 left-6 right-6 p-6 bg-white/90 backdrop-blur rounded-2xl">
                    <p className="text-xs font-black text-blue-600 uppercase tracking-widest mb-1">{project.client}</p>
                    <h4 className="text-xl font-bold text-slate-900">{project.title}</h4>
                    <div className="mt-3 inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                       {project.stat}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. TESTIMONIAL SECTION */}
      <section className="py-32 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">Kata Mereka yang <br /> <span className="text-blue-600">Sudah Bertumbuh</span></h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { name: "Andi Wijaya", role: "Owner Fashionista", text: "Dashboard dari Cerdix sangat membantu saya melihat produk mana yang paling laku setiap bulannya." },
              { name: "Siti Rahma", role: "Manager Kedai Kopi", text: "Proses pengerjaannya sangat cepat dan tim sangat komunikatif dalam menjelaskan insight data." },
              { name: "Budi Santoso", role: "CEO Retail Sembako", text: "Sekarang saya tidak lagi menebak-nebak stok barang. Semuanya terpantau dengan akurat di dashboard." },
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 relative group hover:shadow-xl transition-all">
                <Quote className="absolute top-10 right-10 text-blue-100 group-hover:text-blue-200 transition-colors" size={60} />
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />)}
                </div>
                <p className="text-slate-600 text-lg leading-relaxed mb-8 relative z-10 font-medium">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-4 border-t border-slate-50 pt-6">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center font-black text-blue-600">
                    {testimonial.name[0]}
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900">{testimonial.name}</h5>
                    <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FINAL CTA */}
      <section className="py-32 px-6">
        <div className="max-w-6xl mx-auto bg-blue-600 rounded-[3.5rem] p-16 text-center text-white shadow-2xl shadow-blue-200 relative overflow-hidden">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-500 rounded-full -ml-32 -mb-32" />
          
          <h2 className="text-4xl md:text-6xl font-black mb-6 relative z-10 leading-tight">Mulai Transformasi <br /> Data Bisnis Anda Hari Ini</h2>
          <p className="text-blue-100 mb-10 text-xl max-w-2xl mx-auto font-medium relative z-10">
            Jangan biarkan data Anda menganggur. Konsultasikan kebutuhan Anda sekarang dan lihat bisnis Anda berkembang secara terukur.
          </p>
          <Link href="/kontak">
            <button className="px-12 py-5 bg-white text-blue-600 rounded-2xl font-black text-xl hover:scale-105 transition-transform flex items-center gap-3 mx-auto relative z-10 shadow-xl shadow-blue-900/20 active:scale-95">
              <MessageSquare size={26} /> Konsultasi Gratis Sekarang
            </button>
          </Link>
        </div>
      </section>

    </main>
  );
}
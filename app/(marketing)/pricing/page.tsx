import Link from "next/link";
import { Check, X, Crown, Rocket, Building2, HelpCircle } from "lucide-react";

export default function PricingPage() {
  return (
    <main className="bg-white min-h-screen font-sans antialiased text-slate-900">
      
      {/* HEADER SECTION */}
      <section className="px-6 py-24 bg-gradient-to-b from-slate-50 to-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Pricing & Plans</h2>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
            Investasi Cerdas untuk <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Pertumbuhan Bisnis Anda
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
            Pilih paket yang dirancang khusus untuk skala bisnis Anda. Mulai dari UMKM pemula hingga perusahaan multi-cabang.
          </p>
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8 items-stretch">
          
          {/* 1. BASIC */}
          <div className="group bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
            <div className="mb-8">
              <div className="w-12 h-12 bg-slate-100 rounded-2xl flex items-center justify-center text-slate-600 mb-6 group-hover:bg-slate-200 transition-colors">
                <Rocket size={24} />
              </div>
              <h3 className="text-2xl font-black mb-2">BASIC</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Cocok untuk memulai digitalisasi bisnis dasar.</p>
            </div>
            
            <div className="mb-8">
              <div className="flex items-baseline gap-1">
                <span className="text-4xl font-black tracking-tight">Free</span>
                <span className="text-slate-400 font-bold">/ Rp99k</span>
              </div>
              <p className="text-slate-400 text-xs mt-2 uppercase tracking-wider font-bold">Harga per bulan</p>
            </div>
            
            <div className="flex-grow space-y-6">
              <div className="space-y-4">
                <PricingItem text="Dashboard bisnis dasar" active />
                <PricingItem text="Upload CSV manual" active />
                <PricingItem text="7-day sales forecast" active />
                <PricingItem text="Grafik penjualan" active />
                <PricingItem text="1 User & 1 Cabang" active />
                <PricingItem text="Blog access" active />
              </div>
              
              <div className="pt-6 border-t border-slate-100 space-y-4 opacity-40 group-hover:opacity-60 transition-opacity">
                <PricingItem text="30-day forecast" active={false} />
                <PricingItem text="Forecast stok" active={false} />
                <PricingItem text="AI Business Assistant" active={false} />
              </div>
            </div>

            <Link href="#" className="mt-10 block text-center px-6 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition transform active:scale-95 shadow-lg shadow-slate-200">
              Daftar Gratis
            </Link>
          </div>

          {/* 2. PRO (HIGHLIGHTED) */}
          <div className="relative bg-white p-8 rounded-[2.5rem] border-2 border-blue-600 shadow-2xl shadow-blue-100 flex flex-col lg:-translate-y-4 scale-105 z-10 transition-transform duration-300">
            <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-blue-600 text-white px-6 py-1.5 rounded-full text-xs font-black tracking-widest shadow-lg shadow-blue-300">
              PALING POPULER
            </div>
            
            <div className="mb-8">
              <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-6">
                <Crown size={24} />
              </div>
              <h3 className="text-2xl font-black mb-2 text-blue-600 uppercase">PRO</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Solusi lengkap untuk optimasi stok dan tren.</p>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-black tracking-tight text-blue-600">Rp299k</span>
                <span className="text-blue-400 font-bold">/bln</span>
              </div>
              <p className="text-blue-400/70 text-xs mt-2 uppercase tracking-wider font-bold">Semua fitur Basic sudah termasuk</p>
            </div>

            <div className="flex-grow space-y-4">
              <PricingItem text="Dashboard lengkap" active color="blue" />
              <PricingItem text="30-day forecast" active color="blue" />
              <PricingItem text="Forecast stok" active color="blue" />
              <PricingItem text="Stockout alert" active color="blue" />
              <PricingItem text="Overstock warning" active color="blue" />
              <PricingItem text="AI Insight mingguan" active color="blue" />
              <PricingItem text="3 User & 3 Cabang" active color="blue" />
              <div className="pt-4 border-t border-slate-100 opacity-40">
                 <PricingItem text="Cashflow forecast" active={false} />
              </div>
            </div>

            <Link href="#" className="mt-10 block text-center px-6 py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-700 transition transform active:scale-95 shadow-xl shadow-blue-200">
              Ambil Paket Pro
            </Link>
          </div>

          {/* 3. BUSINESS */}
          <div className="group bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col">
            <div className="mb-8">
              <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-6 group-hover:bg-purple-100 transition-colors">
                <Building2 size={24} />
              </div>
              <h3 className="text-2xl font-black mb-2 uppercase text-purple-900">Business</h3>
              <p className="text-slate-500 text-sm font-medium leading-relaxed">Analisis mendalam untuk bisnis skala besar.</p>
            </div>

            <div className="mb-8">
              <div className="flex items-baseline gap-1 text-purple-900">
                <span className="text-4xl font-black tracking-tight">Rp599k</span>
                <span className="text-purple-400 font-bold">/bln</span>
              </div>
              <p className="text-purple-400 text-xs mt-2 uppercase tracking-wider font-bold">Solusi Enterprise Tanpa Batas</p>
            </div>

            <div className="flex-grow space-y-4">
              <PricingItem text="90-day forecast" active color="purple" />
              <PricingItem text="Cashflow forecast" active color="purple" />
              <PricingItem text="Scenario simulation" active color="purple" />
              <PricingItem text="AI Business Assistant" active color="purple" />
              <PricingItem text="Anomaly detection" active color="purple" />
              <PricingItem text="Unlimited User & Cabang" active color="purple" />
              <PricingItem text="Priority support 24/7" active color="purple" />
            </div>

            <Link href="#" className="mt-10 block text-center px-6 py-4 border-2 border-purple-600 text-purple-600 rounded-2xl font-black hover:bg-purple-50 transition transform active:scale-95">
              Hubungi Sales
            </Link>
          </div>

        </div>
      </section>

      {/* FOOTER INFO */}
      <section className="pb-24 px-6 text-center">
        <p className="text-slate-500 flex items-center justify-center gap-2 font-medium">
          <HelpCircle size={18} className="text-blue-600" />
          Butuh penawaran kustom untuk lebih dari 10 cabang? <Link href="#" className="text-blue-600 font-bold underline">Klik di sini</Link>
        </p>
      </section>
    </main>
  );
}

/** * Sub-komponen untuk baris fitur
 * Dibuat di file yang sama agar mudah dicopy
 */
function PricingItem({ text, active, color = "slate" }: { text: string; active: boolean; color?: "slate" | "blue" | "purple" }) {
  const iconColors = {
    slate: "text-slate-400",
    blue: "text-blue-600",
    purple: "text-purple-600"
  };

  return (
    <div className="flex items-start gap-3">
      {active ? (
        <div className={`mt-0.5 flex-shrink-0 ${iconColors[color]}`}>
          <Check size={20} strokeWidth={3} />
        </div>
      ) : (
        <div className="mt-0.5 flex-shrink-0 text-slate-300">
          <X size={20} strokeWidth={2} />
        </div>
      )}
      <span className={`text-sm leading-tight font-semibold ${active ? "text-slate-700" : "text-slate-400"}`}>
        {text}
      </span>
    </div>
  );
}
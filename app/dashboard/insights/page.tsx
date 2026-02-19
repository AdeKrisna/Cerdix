"use client";

import { 
  Lightbulb, 
  TrendingUp, 
  AlertTriangle, 
  Zap, 
  ChevronRight, 
  ArrowUpRight,
  ShieldCheck,
  BrainCircuit,
  Timer
} from "lucide-react";

export default function GlobalInsightsPage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* Header Section */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight flex items-center gap-3">
            <BrainCircuit className="text-blue-600" size={32} />
            Global Insights
          </h1>
          <p className="text-slate-500 font-medium mt-1">
            Kecerdasan buatan yang menganalisis seluruh ekosistem bisnis Anda.
          </p>
        </div>
        <div className="flex gap-2">
            <span className="flex items-center gap-1.5 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-full text-xs font-black uppercase tracking-wider border border-emerald-100">
                <ShieldCheck size={14} /> AI Engine Active
            </span>
        </div>
      </div>

      {/* KPI Summary Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        <KpiCard
          title="Avg Growth Rate"
          value="+12.4%"
          icon={<TrendingUp size={20} />}
          color="blue"
          description="Pertumbuhan rata-rata seluruh dataset"
        />
        <KpiCard
          title="Anomalies Detected"
          value="08"
          icon={<AlertTriangle size={20} />}
          color="amber"
          description="Penyimpangan data dalam 30 hari"
        />
        <KpiCard
          title="Forecast Accuracy"
          value="94.2%"
          icon={<Zap size={20} />}
          color="emerald"
          description="Rata-rata performa model prediksi"
        />
      </div>

      {/* Insight Feed Section */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-200">
              <Lightbulb size={20} />
            </div>
            <h2 className="text-xl font-black text-slate-900">AI Intelligence Feed</h2>
          </div>
          <button className="text-sm font-bold text-blue-600 hover:underline">Mark all as read</button>
        </div>

        <div className="divide-y divide-slate-50">
          <InsightItem
            type="success"
            title="Tren Pendapatan Terakselerasi"
            description="Pertumbuhan pendapatan keseluruhan meningkat 15% dibandingkan kuartal sebelumnya. Momentum ini didorong oleh efisiensi operasional."
            time="2 jam yang lalu"
          />
          <InsightItem
            type="warning"
            title="Risiko Inventaris Terdeteksi"
            description="Dua dataset menunjukkan potensi risiko stok habis (stockout) dalam 14 hari kedepan pada kategori produk terlaris."
            time="5 jam yang lalu"
          />
          <InsightItem
            type="info"
            title="Prediksi Lonjakan Musiman"
            description="AI memprediksi kenaikan permintaan sebesar 25% pada periode hari raya mendatang. Siapkan strategi promosi lebih awal."
            time="1 hari yang lalu"
          />
        </div>
        
        <div className="p-6 bg-slate-50/50 text-center">
            <button className="text-sm font-black text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-2 mx-auto">
                Lihat Semua Insight <ChevronRight size={16} />
            </button>
        </div>
      </div>

    </div>
  );
}

// --- Sub-Components ---

function KpiCard({ title, value, description, icon, color }: any) {
  const colors: any = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    amber: "bg-amber-50 text-amber-600 border-amber-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
  };

  return (
    <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm group hover:border-blue-200 transition-all duration-300">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 border ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-xs font-black text-slate-400 uppercase tracking-[0.15em]">
        {title}
      </p>
      <div className="flex items-baseline gap-2 mt-1">
        <h3 className="text-3xl font-black text-slate-900">
            {value}
        </h3>
        {color === 'blue' && <ArrowUpRight size={20} className="text-emerald-500" />}
      </div>
      <p className="text-sm font-medium text-slate-500 mt-2 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

function InsightItem({ title, description, type, time }: any) {
  const statusConfig: any = {
    success: { icon: <TrendingUp size={18} />, color: "text-emerald-600", bg: "bg-emerald-50" },
    warning: { icon: <AlertTriangle size={18} />, color: "text-amber-600", bg: "bg-amber-50" },
    info: { icon: <Zap size={18} />, color: "text-blue-600", bg: "bg-blue-50" },
  };

  const config = statusConfig[type];

  return (
    <div className="p-8 hover:bg-slate-50/80 transition-all group cursor-pointer relative">
      <div className="flex gap-6">
        <div className={`shrink-0 w-12 h-12 rounded-2xl flex items-center justify-center ${config.bg} ${config.color} border border-white shadow-sm`}>
          {config.icon}
        </div>
        <div className="flex-1">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 mb-2">
            <h4 className="font-black text-slate-900 text-lg group-hover:text-blue-600 transition-colors">
              {title}
            </h4>
            <span className="flex items-center gap-1.5 text-[11px] font-bold text-slate-400 uppercase tracking-wider bg-slate-100 px-3 py-1 rounded-full">
              <Timer size={12} /> {time}
            </span>
          </div>
          <p className="text-slate-500 font-medium leading-relaxed max-w-3xl">
            {description}
          </p>
        </div>
        <div className="hidden md:flex items-center opacity-0 group-hover:opacity-100 transition-opacity">
            <ChevronRight className="text-blue-600" />
        </div>
      </div>
    </div>
  );
}
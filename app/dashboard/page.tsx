"use client";

import { useState } from "react";
import {
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { 
  TrendingUp, 
  DollarSign, 
  Target, 
  Layers, 
  ArrowUpRight, 
  Sparkles, 
  Activity,
  Calendar,
  Zap,
  CheckCircle2,
} from "lucide-react";
import { ArrowRight } from "lucide-react";

const data = [
  { date: "Jan", revenue: 12000, forecast: 11800 },
  { date: "Feb", revenue: 14000, forecast: 13800 },
  { date: "Mar", revenue: 13500, forecast: 14200 },
  { date: "Apr", revenue: 16000, forecast: 15800 },
  { date: "May", revenue: 17500, forecast: 17000 },
  { date: "Jun", revenue: 19000, forecast: 19500 },
  { date: "Jul", revenue: 21000, forecast: 20500 },
];

export default function DashboardHome() {
  // State untuk Filter
  const [activeFilter, setActiveFilter] = useState("7 Hari");

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* ================= HEADER SECTION ================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Dashboard Overview
          </h1>
          <p className="text-slate-500 font-medium">
            Pantau kinerja bisnis dan prediksi cerdas AI Anda hari ini.
          </p>
        </div>

        {/* INTERACTIVE FILTER */}
        <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-slate-200">
          {["7 Hari", "30 Hari", "90 Hari"].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 text-sm font-bold rounded-xl transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-blue-600 text-white shadow-lg shadow-blue-200"
                  : "text-slate-500 hover:bg-slate-50"
              }`}
            >
              {filter}
            </button>
          ))}
          <div className="w-[1px] h-6 bg-slate-200 mx-1"></div>
          <button 
            onClick={() => alert("Membuka Kalender...")}
            className="p-2 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-xl transition-all"
          >
            <Calendar size={20}/>
          </button>
        </div>
      </div>

      {/* ================= KPI CARDS ================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1: Revenue */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-4">
            <DollarSign size={24} />
          </div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total Revenue</p>
          <h3 className="text-3xl font-black text-slate-900 mt-1">$124,500</h3>
          <p className="text-xs font-bold text-green-600 mt-2 flex items-center gap-1">
            <ArrowUpRight size={14}/> +12.5% dibanding bulan lalu
          </p>
        </div>

        {/* Card 2: Forecast */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center text-indigo-600 mb-4">
            <TrendingUp size={24} />
          </div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Prediksi Penjualan</p>
          <h3 className="text-3xl font-black text-slate-900 mt-1">$142,000</h3>
          <p className="text-xs font-medium text-slate-500 mt-2 italic">Estimasi profit naik 5%</p>
        </div>

        {/* Card 3: Accuracy */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-4">
            <Target size={24} />
          </div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Akurasi Model</p>
          <h3 className="text-3xl font-black text-slate-900 mt-1">94.8%</h3>
          <div className="w-full bg-slate-100 h-1.5 rounded-full mt-4 overflow-hidden">
            <div className="bg-emerald-500 h-full w-[94%] transition-all duration-1000"></div>
          </div>
        </div>

        {/* Card 4: Data Health */}
        <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-4">
            <Layers size={24} />
          </div>
          <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Status Data</p>
          <h3 className="text-3xl font-black text-slate-900 mt-1">Stabil</h3>
          <p className="text-xs font-bold text-blue-600 mt-2 flex items-center gap-1">
            <Activity size={14}/> 12.4k baris terproses
          </p>
        </div>
      </div>

      {/* ================= MAIN CHART (FULL WIDTH) ================= */}
      <div className="bg-white p-8 rounded-[3rem] shadow-sm border border-slate-100">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-2xl font-black text-slate-900 italic">Revenue vs Forecast</h2>
            <p className="text-sm text-slate-500 font-medium mt-1">Perbandingan data aktual dengan prediksi mesin CerdIx</p>
          </div>
          <div className="flex gap-6">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-blue-600"></div>
              <span className="text-xs font-black text-slate-600 uppercase tracking-tighter">Aktual</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full border-2 border-emerald-500 border-dashed"></div>
              <span className="text-xs font-black text-slate-600 uppercase tracking-tighter">Prediksi</span>
            </div>
          </div>
        </div>

        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorRev" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis 
                dataKey="date" 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 800}} 
                dy={15}
              />
              <YAxis 
                axisLine={false} 
                tickLine={false} 
                tick={{fill: '#94a3b8', fontSize: 12, fontWeight: 800}}
              />
              <Tooltip 
                contentStyle={{ borderRadius: '24px', border: 'none', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="revenue" 
                stroke="#2563eb" 
                strokeWidth={5} 
                fillOpacity={1} 
                fill="url(#colorRev)" 
              />
              <Area 
                type="monotone" 
                dataKey="forecast" 
                stroke="#10b981" 
                strokeWidth={3} 
                strokeDasharray="10 6" 
                fill="transparent"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ================= AI INSIGHTS (BELOW CHART) ================= */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-2 bg-slate-900 p-8 rounded-[3rem] text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/20 rounded-full blur-[80px] -mr-20 -mt-20"></div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/40">
                <Sparkles size={20} className="text-white" />
              </div>
              <h2 className="text-2xl font-black italic tracking-tight">CerdIx Intelligence Report</h2>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-5 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group-hover:translate-y-[-4px]">
                <div className="flex items-center gap-2 mb-3">
                  <Zap size={18} className="text-blue-400" />
                  <span className="text-xs font-black uppercase text-blue-400 tracking-widest">Analisis Tren</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  Data menunjukkan tren kenaikan stabil sebesar <span className="text-white font-bold">15%</span> pada akhir pekan. Disarankan menambah stok bahan baku di hari Kamis.
                </p>
              </div>

              <div className="p-5 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all group-hover:translate-y-[-4px]">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 size={18} className="text-emerald-400" />
                  <span className="text-xs font-black uppercase text-emerald-400 tracking-widest">Optimasi Model</span>
                </div>
                <p className="text-sm leading-relaxed text-slate-300">
                  Model <span className="text-white font-bold">Prophet v2</span> sedang aktif dengan tingkat error (MAE) terendah dalam 6 bulan terakhir.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Card */}
        <div className="bg-blue-600 p-8 rounded-[3rem] text-white flex flex-col justify-center items-center text-center shadow-xl shadow-blue-200">
          <h3 className="text-xl font-black mb-2">Ingin Laporan Detail?</h3>
          <p className="text-blue-100 text-sm mb-6">Dapatkan ringkasan performa bisnis bulanan dalam format PDF.</p>
          <button className="w-full py-4 bg-white text-blue-600 rounded-2xl font-black hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
            Download PDF <ArrowRight size={18} />
          </button>
        </div>
      </div>

    </div>
  );
}
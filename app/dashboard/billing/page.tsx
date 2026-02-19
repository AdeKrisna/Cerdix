"use client";

import { useState } from "react";
import { 
  Check, 
  CreditCard, 
  Download, 
  ShieldCheck, 
  Zap, 
  Crown, 
  Building2,
  Calendar,
  ChevronRight,
  ArrowUpRight
} from "lucide-react";

export default function BillingPage() {
  const [currentPlan, setCurrentPlan] = useState("Pro");

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* ================= HEADER ================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Billing & Plans</h1>
          <p className="text-slate-500 font-medium mt-1">Kelola langganan, metode pembayaran, dan riwayat faktur Anda.</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-blue-50 rounded-2xl border border-blue-100">
          <ShieldCheck size={18} className="text-blue-600" />
          <span className="text-xs font-black text-blue-700 uppercase tracking-wider">Secure Payment by Stripe</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* LEFT COLUMN: CURRENT STATUS & PAYMENT */}
        <div className="lg:col-span-1 space-y-6">
          
          {/* Current Plan Card */}
          <div className="bg-slate-900 rounded-[2.5rem] p-8 text-white relative overflow-hidden shadow-xl shadow-blue-100">
            <div className="absolute top-0 right-0 p-8 opacity-10">
              <Crown size={80} />
            </div>
            <div className="relative z-10">
              <p className="text-xs font-black text-blue-400 uppercase tracking-[0.2em] mb-2">Paket Saat Ini</p>
              <h2 className="text-3xl font-black mb-1">{currentPlan} Plan</h2>
              <p className="text-slate-400 text-sm font-medium mb-6 flex items-center gap-2">
                <Calendar size={14} /> Perpanjang otomatis: 28 Des 2026
              </p>
              
              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-400 font-bold">Penggunaan Kuota</span>
                  <span className="font-black text-white">85%</span>
                </div>
                <div className="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                  <div className="bg-blue-500 h-full w-[85%] rounded-full shadow-[0_0_15px_rgba(59,130,246,0.5)]"></div>
                </div>
                <p className="text-[10px] text-slate-500 font-bold italic tracking-wide">
                  Tersisa 2 dataset dari total 10 dataset
                </p>
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="bg-white rounded-[2rem] p-8 border border-slate-100 shadow-sm">
            <h3 className="text-lg font-black text-slate-900 mb-6 flex items-center gap-2">
              <CreditCard size={20} className="text-blue-600" /> Metode Pembayaran
            </h3>
            <div className="p-4 rounded-2xl border-2 border-slate-50 bg-slate-50/50 flex items-center justify-between group hover:border-blue-100 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-8 bg-slate-800 rounded flex items-center justify-center text-[10px] font-black text-white italic tracking-tighter shadow-sm">
                  VISA
                </div>
                <div>
                  <p className="text-sm font-black text-slate-800">•••• 4242</p>
                  <p className="text-[10px] font-bold text-slate-400 uppercase">Exp: 08/28</p>
                </div>
              </div>
              <button className="p-2 text-slate-400 group-hover:text-blue-600 transition-colors">
                <ChevronRight size={20} />
              </button>
            </div>
            <button className="w-full mt-4 py-3 text-xs font-black text-blue-600 hover:bg-blue-50 rounded-xl transition-all uppercase tracking-widest">
              Update Kartu
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: PLAN UPGRADES */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-[2.5rem] p-8 border border-slate-100 shadow-sm h-full">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-2 italic">
               Pilih Paket Masa Depan Bisnis Anda
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              <PlanCard
                title="Starter"
                price="$19"
                icon={<Zap size={20} />}
                features={["5 Datasets", "AI Basic Forecast", "Email Support"]}
                isCurrent={currentPlan === "Starter"}
                color="slate"
                onSelect={() => setCurrentPlan("Starter")}
              />
              <PlanCard
                title="Pro"
                price="$49"
                icon={<Crown size={20} />}
                features={["Unlimited Data", "Predictive AI Max", "Priority Support"]}
                isCurrent={currentPlan === "Pro"}
                color="blue"
                onSelect={() => setCurrentPlan("Pro")}
              />
              <PlanCard
                title="Enterprise"
                price="$149"
                icon={<Building2 size={20} />}
                features={["Custom AI Engine", "API Access", "Private Server"]}
                isCurrent={currentPlan === "Enterprise"}
                color="purple"
                onSelect={() => setCurrentPlan("Enterprise")}
              />
            </div>
          </div>
        </div>
      </div>

      {/* BILLING HISTORY TABLE */}
      <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-8 border-b border-slate-50 flex justify-between items-center">
          <h3 className="text-xl font-black text-slate-900 italic">Riwayat Transaksi</h3>
          <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
            <Download size={20} />
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50">
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Tanggal</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Deskripsi</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Jumlah</th>
                <th className="px-8 py-4 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-4 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[
                { date: "Nov 28, 2026", desc: "Pro Plan - Monthly Subscription", amt: "$49.00", status: "Paid" },
                { date: "Oct 28, 2026", desc: "Pro Plan - Monthly Subscription", amt: "$49.00", status: "Paid" }
              ].map((invoice, i) => (
                <tr key={i} className="group hover:bg-slate-50 transition-colors">
                  <td className="px-8 py-5 text-sm font-bold text-slate-600">{invoice.date}</td>
                  <td className="px-8 py-5">
                    <p className="text-sm font-black text-slate-900">{invoice.desc}</p>
                    <p className="text-[10px] font-bold text-slate-400 tracking-tighter italic text-blue-500">Invoice ID: CDX-98234-2026</p>
                  </td>
                  <td className="px-8 py-5 text-sm font-black text-slate-900">{invoice.amt}</td>
                  <td className="px-8 py-5">
                    <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase rounded-full border border-emerald-100">
                      {invoice.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button className="p-2 text-slate-300 hover:text-blue-600 transition-all"><Download size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function PlanCard({ title, price, features, isCurrent, onSelect, icon, color }: any) {
  const colorStyles: any = {
    slate: "border-slate-100 hover:border-slate-300",
    blue: "border-blue-100 hover:border-blue-400",
    purple: "border-purple-100 hover:border-purple-400"
  };

  return (
    <div className={`relative flex flex-col p-6 rounded-[2rem] border-2 transition-all duration-300 ${isCurrent ? 'border-blue-600 bg-blue-50/30 ring-4 ring-blue-50' : colorStyles[color]}`}>
      {isCurrent && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-blue-600 text-white text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full shadow-lg shadow-blue-200">
          Current Plan
        </div>
      )}
      
      <div className="flex items-center gap-3 mb-4">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isCurrent ? 'bg-blue-600 text-white' : 'bg-slate-100 text-slate-400'}`}>
          {icon}
        </div>
        <h4 className="font-black text-slate-900 uppercase tracking-tighter">{title}</h4>
      </div>

      <div className="flex items-baseline gap-1 mb-6">
        <span className="text-3xl font-black text-slate-900">{price}</span>
        <span className="text-slate-400 text-xs font-bold uppercase tracking-widest">/bln</span>
      </div>

      <ul className="space-y-4 mb-8 flex-1">
        {features.map((f: string, i: number) => (
          <li key={i} className="flex items-center gap-3 text-xs font-bold text-slate-600">
            <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center text-white shrink-0 shadow-sm">
              <Check size={12} />
            </div>
            {f}
          </li>
        ))}
      </ul>

      <button
        onClick={onSelect}
        disabled={isCurrent}
        className={`w-full py-4 rounded-2xl text-xs font-black uppercase tracking-widest transition-all ${
          isCurrent 
          ? "bg-slate-200 text-slate-400 cursor-not-allowed" 
          : "bg-slate-900 text-white hover:bg-blue-600 shadow-lg hover:shadow-blue-200 active:scale-95"
        }`}
      >
        {isCurrent ? "Paket Aktif" : "Upgrade Sekarang"}
      </button>
    </div>
  );
}
"use client";

import { useState } from "react";
import { 
  User, 
  Mail, 
  Bell, 
  ShieldCheck, 
  Camera, 
  Save, 
  Smartphone,
  Globe,
  Monitor
} from "lucide-react";

export default function SettingsPage() {
  const [name, setName] = useState("John Doe");
  const [email, setEmail] = useState("john@example.com");
  const [notifications, setNotifications] = useState(true);
  const [activeTab, setActiveTab] = useState("profile");

  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      
      {/* ================= HEADER ================= */}
      <div>
        <h1 className="text-3xl font-black text-slate-900 tracking-tight">System Settings</h1>
        <p className="text-slate-500 font-medium mt-1">Konfigurasi akun, preferensi keamanan, dan notifikasi platform.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* ================= SIDEBAR NAV ================= */}
        <div className="lg:col-span-1 space-y-2">
          {[
            { id: "profile", label: "Profil Akun", icon: <User size={18} /> },
            { id: "security", label: "Keamanan", icon: <ShieldCheck size={18} /> },
            { id: "notifications", label: "Notifikasi", icon: <Bell size={18} /> },
            { id: "display", label: "Tampilan", icon: <Monitor size={18} /> },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl font-bold text-sm transition-all ${
                activeTab === item.id 
                ? "bg-slate-900 text-white shadow-lg shadow-slate-200 translate-x-1" 
                : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              }`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <div className="lg:col-span-3 space-y-6">
          
          {/* PROFILE CARD */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8">
            <div className="flex items-center gap-6 pb-6 border-b border-slate-50">
              <div className="relative group">
                <div className="w-24 h-24 bg-slate-100 rounded-[2rem] flex items-center justify-center overflow-hidden border-4 border-white shadow-md">
                   <img 
                    src={`https://ui-avatars.com/api/?name=${name}&background=random`} 
                    alt="Profile" 
                    className="w-full h-full object-cover"
                   />
                </div>
                <button className="absolute -bottom-2 -right-2 p-2 bg-blue-600 text-white rounded-xl shadow-lg hover:scale-110 transition-transform">
                  <Camera size={16} />
                </button>
              </div>
              <div>
                <h3 className="text-xl font-black text-slate-900">Foto Profil</h3>
                <p className="text-xs font-medium text-slate-400 mt-1 uppercase tracking-widest">JPG, GIF, atau PNG. Maks 2MB.</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <User size={14} className="text-blue-500" /> Nama Lengkap
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-600 transition-all outline-none"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                  <Mail size={14} className="text-blue-500" /> Email Address
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-4 py-3 text-sm font-bold text-slate-700 focus:bg-white focus:ring-4 focus:ring-blue-50 focus:border-blue-600 transition-all outline-none"
                />
              </div>
            </div>

            <div className="space-y-6 pt-4">
               <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest">Preferensi Pengguna</h4>
               
               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-blue-600 shadow-sm">
                      <Bell size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">Notifikasi Email</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Dapatkan update laporan mingguan via email.</p>
                    </div>
                  </div>
                  
                  {/* MODERN TOGGLE SWITCH */}
                  <button 
                    onClick={() => setNotifications(!notifications)}
                    className={`w-12 h-6 rounded-full p-1 transition-all duration-300 ${notifications ? 'bg-blue-600' : 'bg-slate-300'}`}
                  >
                    <div className={`bg-white w-4 h-4 rounded-full shadow-sm transition-transform duration-300 ${notifications ? 'translate-x-6' : 'translate-x-0'}`}></div>
                  </button>
               </div>

               <div className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl border border-slate-100 opacity-60">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
                      <Smartphone size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-black text-slate-900">Two-Factor Authentication</p>
                      <p className="text-[10px] font-bold text-slate-400 uppercase">Gunakan kode SMS untuk keamanan ekstra.</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-black bg-slate-200 px-2 py-1 rounded text-slate-500">COMING SOON</span>
               </div>
            </div>

            <div className="pt-6 border-t border-slate-50 flex justify-end gap-3">
              <button className="px-6 py-3 text-sm font-bold text-slate-500 hover:text-slate-900 transition-colors">Batalkan</button>
              <button className="flex items-center gap-2 bg-blue-600 text-white px-8 py-3 rounded-2xl font-black shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all active:scale-95">
                <Save size={18} /> Simpan Perubahan
              </button>
            </div>
          </div>

          {/* DANGER ZONE */}
          <div className="bg-red-50/50 p-8 rounded-[2.5rem] border border-red-100 flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h3 className="text-sm font-black text-red-600 uppercase tracking-widest">Hapus Akun</h3>
              <p className="text-xs font-medium text-red-500 mt-1">Data yang sudah dihapus tidak dapat dipulihkan kembali.</p>
            </div>
            <button className="px-6 py-3 bg-white border border-red-200 text-red-600 rounded-xl text-xs font-black hover:bg-red-600 hover:text-white transition-all">
              Tutup Akun
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image"; // Pastikan Image diimport
import { BarChart3, Mail, Lock, User, ArrowRight, ShieldCheck, CheckCircle2 } from "lucide-react";

export default function RegisterPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    if (password !== confirmPassword) {
      setError("Konfirmasi password tidak cocok.");
      setIsLoading(false);
      return;
    }

    setTimeout(() => {
      const user = { name, email, password };
      localStorage.setItem("cerdix_user", JSON.stringify(user));
      localStorage.setItem("cerdix_logged_in", "true");
      router.push("/dashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white">
      
      {/* SISI KIRI: VISUAL (Hidden on Mobile) */}
      <div className="hidden lg:flex flex-1 bg-blue-600 m-4 rounded-[2.5rem] relative overflow-hidden items-center justify-center p-12 text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10" />
        
        <div className="relative z-10 max-w-md">
          <div className="bg-white/10 backdrop-blur-md p-8 rounded-[2rem] border border-white/20">
            <ShieldCheck size={48} className="mb-6 text-blue-200" />
            <h2 className="text-4xl font-black mb-6 leading-tight">Bergabung dengan <br /> Revolusi Data.</h2>
            
            <ul className="space-y-4">
              {[
                "Analisis Data Otomatis",
                "Dashboard Kustom UMKM",
                "Prediksi Stok Cerdas",
                "Keamanan Data Terjamin"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 font-bold text-blue-50">
                  <CheckCircle2 size={20} className="text-blue-300" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* SISI KANAN: FORM REGISTER */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-24 py-12">
        <div className="w-full max-w-md mx-auto">

          {/* --- LOGO DI ATAS JUDUL --- */}
          <Link href="/" className="flex items-center gap-2 group mb-8 w-fit">
            <div className="relative w-14 h-14 -mr-2 group-hover:rotate-6 transition-transform duration-300 z-10">
              <Image 
                src="/logocerdix.png" 
                alt="CerdIx Logo"
                fill 
                className="object-contain" 
                priority 
              />
            </div>
            <span className="text-2xl font-black text-slate-900 tracking-tighter">
              Cerd<span className="text-blue-600">Ix</span>
            </span>
          </Link>
          {/* --------------------------- */}

          <div className="mb-8">
            <h1 className="text-3xl font-black text-slate-900 mb-2">Daftar Akun Baru</h1>
            <p className="text-slate-500 font-medium">Mulai transformasi bisnis Anda berbasis data hari ini.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-2xl animate-pulse">
              {error}
            </div>
          )}

          <form onSubmit={handleRegister} className="space-y-4">
            {/* INPUT NAMA */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Nama Bisnis / Owner</label>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Contoh: Budi Santoso"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* INPUT EMAIL */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Email Aktif</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="email"
                  placeholder="owner@bisnisanda.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* INPUT PASSWORD */}
            <div className="grid md:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Konfirmasi</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full pl-11 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full mt-4 bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-slate-900 transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-100 active:scale-[0.98] disabled:opacity-70"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Daftar Sekarang <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 font-medium text-sm">
            Sudah punya akun?{" "}
            <Link href="/login" className="text-blue-600 font-black hover:underline">Masuk di sini</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { BarChart3, Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function LoginPage() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    setTimeout(() => {
      const storedUser = localStorage.getItem("cerdix_user");
      if (!storedUser) {
        setError("Akun tidak ditemukan. Silakan daftar terlebih dahulu.");
        setIsLoading(false);
        return;
      }

      const user = JSON.parse(storedUser);
      if (user.email === email && user.password === password) {
        localStorage.setItem("cerdix_logged_in", "true");
        router.push("/dashboard");
      } else {
        setError("Email atau password yang Anda masukkan salah.");
        setIsLoading(false);
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      
      {/* SISI KIRI: FORM LOGIN */}
      <div className="flex-1 flex flex-col justify-center px-8 sm:px-12 lg:px-24 relative">
        
        {/* CONTAINER UTAMA FORM */}
        <div className="w-full max-w-md mx-auto">
          
          {/* LOGO DI ATAS JUDUL */}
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

          {/* JUDUL */}
          <div className="mb-10">
            <h1 className="text-3xl font-black text-slate-900 mb-2">Selamat Datang Kembali</h1>
            <p className="text-slate-500 font-medium">Masuk untuk mengelola dashboard data Anda.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-100 text-red-600 text-sm font-bold rounded-2xl animate-pulse">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <label className="text-xs font-black text-slate-700 uppercase tracking-widest ml-1">Email Bisnis</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="email"
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-black text-slate-700 uppercase tracking-widest">Password</label>
                <Link href="#" className="text-xs font-bold text-blue-600 hover:underline">Lupa Password?</Link>
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-12 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium text-slate-900"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-slate-900 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-600 transition-all flex items-center justify-center gap-2 shadow-xl shadow-slate-200 active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>Masuk ke Dashboard <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-slate-500 font-medium">
            Belum punya akun?{" "}
            <Link href="/register" className="text-blue-600 font-black hover:underline">Daftar Sekarang</Link>
          </p>
        </div>
      </div>

      {/* SISI KANAN: ILUSTRASI */}
      <div className="hidden lg:flex flex-1 bg-slate-900 m-4 rounded-[2.5rem] relative overflow-hidden items-center justify-center p-12">
        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-500 via-transparent to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-blue-600/20 to-transparent" />

        <div className="relative z-10 max-w-md text-center">
          <div className="w-20 h-20 bg-blue-600 rounded-3xl flex items-center justify-center text-white mx-auto mb-8 shadow-2xl rotate-3">
             <BarChart3 size={40} />
          </div>
          <h2 className="text-4xl font-black text-white mb-6 leading-tight">Ubah Data Menjadi <span className="text-blue-400">Profit.</span></h2>
          <p className="text-slate-400 text-lg leading-relaxed italic">
            "InsightIn memberikan pandangan baru terhadap stok dan penjualan yang tidak pernah saya sadari sebelumnya."
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
             <div className="w-10 h-10 bg-slate-800 rounded-full border border-slate-700" />
             <div className="text-left">
                <p className="text-white font-bold text-sm leading-none">Andi Wijaya</p>
                <p className="text-blue-400 text-xs font-bold uppercase tracking-widest mt-1">Founder Boutique.id</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
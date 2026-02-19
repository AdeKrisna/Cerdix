"use client";

import Link from "next/link";
import Image from "next/image";
import { useState, useEffect } from "react";
import { Menu, X, ArrowRight, BarChart3 } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Efek ganti background saat scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${
        scrolled 
          ? "py-3 bg-white/80 backdrop-blur-md shadow-sm border-b border-slate-200" 
          : "py-5 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center">
          
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 -mr-2 group-hover:rotate-7 transition-transform duration-300" z-100>
          <Image 
              src="/logocerdix.png" // Path ke folder public/foto/logo.png
              alt="CerdIx Logo"
              fill // Mengisi container div (w-10 h-10)
              className="object-contain" // Agar logo tidak terpotong
              priority // Menandakan ini prioritas tinggi (LCP)
            />
          </div>
          <span className="text-2xl font-black text-slate-900 tracking-tighter">
            Cerd<span className="text-blue-600">Ix</span>
           </span>
        </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center gap-8">
            <div className="flex items-center gap-6">
              <NavLink href="/about" label="Tentang" />
              <NavLink href="/pricing" label="Harga" />
              <NavLink href="/portfolio" label="Portfolio" />
              <NavLink href="/kontak" label="Kontak" />
            </div>
            
            <div className="h-6 w-px bg-slate-200 mx-2" />

            <Link
              href="/login"
              className="px-6 py-2.5 bg-slate-900 text-white rounded-xl font-bold hover:bg-blue-600 transition-all flex items-center gap-2 group shadow-lg shadow-slate-200 hover:shadow-blue-200"
            >
              Get Started
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* MOBILE TOGGLE */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 text-slate-900 hover:bg-slate-100 rounded-lg transition"
          >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU OVERLAY */}
      <div 
        className={`fixed inset-0 top-[72px] bg-white z-50 md:hidden transition-all duration-300 ease-in-out ${
          isOpen ? "opacity-100 translate-x-0" : "opacity-0 translate-x-full pointer-events-none"
        }`}
      >
        <div className="flex flex-col p-8 gap-6">
          <MobileNavLink href="/about" label="Tentang Kami" onClick={() => setIsOpen(false)} />
          <MobileNavLink href="/pricing" label="Paket Harga" onClick={() => setIsOpen(false)} />
          <MobileNavLink href="/portfolio" label="Hasil Kerja" onClick={() => setIsOpen(false)} />
          <MobileNavLink href="/contact" label="Hubungi Kami" onClick={() => setIsOpen(false)} />
          
          <Link
            href="/login"
            onClick={() => setIsOpen(false)}
            className="mt-4 w-full py-4 bg-blue-600 text-white rounded-2xl text-center font-black text-lg shadow-xl shadow-blue-100"
          >
            Mulai Sekarang
          </Link>
        </div>
      </div>
    </nav>
  );
}

// Sub-komponen untuk Nav Link Desktop
function NavLink({ href, label }: { href: string; label: string }) {
  return (
    <Link 
      href={href} 
      className="text-sm font-bold text-slate-600 hover:text-blue-600 transition-colors relative group"
    >
      {label}
      <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-blue-600 transition-all group-hover:w-full" />
    </Link>
  );
}

// Sub-komponen untuk Nav Link Mobile
function MobileNavLink({ href, label, onClick }: { href: string; label: string; onClick: () => void }) {
  return (
    <Link 
      href={href} 
      onClick={onClick}
      className="text-2xl font-black text-slate-900 hover:text-blue-600 transition-colors flex justify-between items-center border-b border-slate-100 pb-4"
    >
      {label}
      <ArrowRight size={20} className="text-slate-300" />
    </Link>
  );
}
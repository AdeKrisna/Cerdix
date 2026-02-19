import Link from "next/link";
import { Facebook, Instagram, Linkedin, Mail, MapPin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-50 border-t border-slate-200 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* KOLOM 1: BRANDING */}
          <div className="space-y-6">
            <h2 className="text-2xl font-black text-slate-900 tracking-tight">
              Cerd<span className="text-blue-600">Ix</span>
            </h2>
            <p className="text-slate-500 text-sm leading-relaxed">
              Membantu bisnis memahami data mereka dengan lebih mudah melalui teknologi AI dan dashboard interaktif yang cerdas.
            </p>
            <div className="flex space-x-4">
              <SocialIcon icon={<Linkedin size={18} />} href="#" />
              <SocialIcon icon={<Instagram size={18} />} href="#" />
              <SocialIcon icon={<Twitter size={18} />} href="#" />
            </div>
          </div>

          {/* KOLOM 2: QUICK LINKS */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Layanan</h4>
            <ul className="space-y-4">
              <FooterLink href="/analysis" label="Analisis Data" />
              <FooterLink href="/dashboard" label="Custom Dashboard" />
              <FooterLink href="/pricing" label="Paket Harga" />
              <FooterLink href="/consulting" label="Konsultasi Bisnis" />
            </ul>
          </div>

          {/* KOLOM 3: PERUSAHAAN */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Perusahaan</h4>
            <ul className="space-y-4">
              <FooterLink href="/about" label="Tentang Kami" />
              <FooterLink href="/portfolio" label="Portofolio" />
              <FooterLink href="/privacy" label="Kebijakan Privasi" />
              <FooterLink href="/terms" label="Syarat & Ketentuan" />
            </ul>
          </div>

          {/* KOLOM 4: KONTAK */}
          <div>
            <h4 className="font-bold text-slate-900 mb-6 uppercase text-xs tracking-widest">Hubungi Kami</h4>
            <ul className="space-y-4 text-sm text-slate-500 font-medium">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-blue-600 shrink-0" />
                <span>Jakarta, Indonesia</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-blue-600 shrink-0" />
                <span>cerdix@gmail.com</span>
              </li>
            </ul>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="pt-8 border-t border-slate-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-400 text-xs font-medium">
            © {new Date().getFullYear()} InsightIn. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition">Sitemap</Link>
            <Link href="#" className="text-xs font-bold text-slate-400 hover:text-blue-600 transition">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// Sub-komponen untuk Link agar kode bersih
function FooterLink({ href, label }: { href: string; label: string }) {
  return (
    <li>
      <Link 
        href={href} 
        className="text-slate-500 hover:text-blue-600 text-sm font-medium transition-colors flex items-center group"
      >
        <span className="w-0 group-hover:w-2 h-[2px] bg-blue-600 mr-0 group-hover:mr-2 transition-all duration-300"></span>
        {label}
      </Link>
    </li>
  );
}

// Sub-komponen untuk Icon Sosial Media
function SocialIcon({ icon, href }: { icon: React.ReactNode; href: string }) {
  return (
    <Link 
      href={href} 
      className="w-9 h-9 flex items-center justify-center rounded-xl bg-white border border-slate-200 text-slate-500 hover:bg-blue-600 hover:text-white hover:border-blue-600 transition-all shadow-sm"
    >
      {icon}
    </Link>
  );
}
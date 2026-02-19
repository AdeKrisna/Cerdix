"use client";

import { useState } from "react";
import { 
  Mail, 
  MessageCircle, 
  MapPin, 
  Send, 
  Clock, 
  CheckCircle2 
} from "lucide-react";

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulasi pengiriman form
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  return (
    <main className="bg-white min-h-screen pt-24 pb-20">
      
      {/* HEADER SECTION */}
      <section className="px-6 py-16 text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-blue-600 font-black uppercase tracking-[0.2em] text-sm mb-4">Contact Us</h2>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-slate-900 mb-6">
            Mari Bicara Tentang <br />
            <span className="text-blue-600">Data Anda</span>
          </h1>
          <p className="text-lg md:text-xl text-slate-500 font-medium">
            Punya pertanyaan atau siap untuk memulai? Tim kami siap membantu <br className="hidden md:block" /> transformasi digital bisnis Anda.
          </p>
        </div>
      </section>

      <section className="px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-5 gap-12 items-start">
          
          {/* INFO SIDEBAR (2 Kolom) */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white shadow-2xl shadow-blue-100">
              <h3 className="text-2xl font-bold mb-8 text-white">Informasi Kontak</h3>
              
              <div className="space-y-8">
                <ContactInfoItem 
                  icon={<MessageCircle className="text-blue-400" />} 
                  title="WhatsApp Chat" 
                  desc="Respons cepat di jam kerja"
                  link="+62 812 3456 7890"
                />
                <ContactInfoItem 
                  icon={<Mail className="text-blue-400" />} 
                  title="Email Official" 
                  desc="Untuk proposal & kerjasama"
                  link="hello@insightin.com"
                />
                <ContactInfoItem 
                  icon={<MapPin className="text-blue-400" />} 
                  title="Kantor Pusat" 
                  desc="Jakarta Selatan, Indonesia"
                  link="Lihat di Maps"
                />
              </div>

              <div className="mt-12 pt-8 border-t border-slate-800">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center text-blue-400">
                    <Clock size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-slate-400 uppercase tracking-wider">Jam Operasional</p>
                    <p className="text-white font-medium">Senin - Jumat, 09:00 - 18:00 WIB</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* FORM SECTION (3 Kolom) */}
          <div className="lg:col-span-3">
            <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 md:p-12 shadow-sm hover:shadow-xl transition-shadow duration-500">
              {isSubmitted ? (
                <div className="py-20 text-center space-y-4 animate-in fade-in zoom-in duration-500">
                  <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={40} strokeWidth={3} />
                  </div>
                  <h3 className="text-3xl font-black text-slate-900">Pesan Terkirim!</h3>
                  <p className="text-slate-500 font-medium">Terima kasih telah menghubungi kami. Tim kami akan <br /> membalas pesan Anda dalam 1x24 jam.</p>
                  <button 
                    onClick={() => setIsSubmitted(false)}
                    className="text-blue-600 font-bold hover:underline"
                  >
                    Kirim pesan lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Nama Lengkap</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Email Bisnis</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@company.com"
                        className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium" 
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Subjek</label>
                    <select className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium appearance-none cursor-pointer">
                      <option>Konsultasi Data Analysis</option>
                      <option>Pembuatan Custom Dashboard</option>
                      <option>Pertanyaan Paket Bisnis</option>
                      <option>Lainnya</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-black text-slate-700 uppercase tracking-wider">Pesan Anda</label>
                    <textarea 
                      required
                      rows={5} 
                      placeholder="Ceritakan sedikit tentang kebutuhan bisnis Anda..."
                      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:ring-2 focus:ring-blue-600 focus:bg-white transition-all outline-none font-medium resize-none"
                    ></textarea>
                  </div>

                  <button 
                    type="submit" 
                    className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-blue-200 hover:bg-blue-700 transition transform active:scale-[0.98] flex items-center justify-center gap-3"
                  >
                    Kirim Pesan <Send size={20} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

    </main>
  );
}

function ContactInfoItem({ icon, title, desc, link }: { icon: React.ReactNode, title: string, desc: string, link: string }) {
  return (
    <div className="flex gap-5 group cursor-pointer">
      <div className="w-12 h-12 bg-slate-800 rounded-2xl flex items-center justify-center group-hover:bg-blue-600 transition-colors duration-300">
        {icon}
      </div>
      <div>
        <h4 className="font-bold text-white text-lg leading-none mb-1">{title}</h4>
        <p className="text-slate-400 text-sm mb-2">{desc}</p>
        <p className="text-blue-400 font-bold text-sm underline group-hover:text-white transition-colors">{link}</p>
      </div>
    </div>
  );
}
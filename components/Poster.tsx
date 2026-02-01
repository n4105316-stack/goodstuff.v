
import React from 'react';
import { PACKAGES, STORE_INFO, KetupatIcon, StarIcon } from '../constants';
import { PackageCard } from './PackageCard';
import { Instagram, Phone, MapPin, Truck, Gift, Heart, Sparkles, Moon, Zap } from 'lucide-react';

export const Poster: React.FC = () => {
  // Use a cleaner wa.me format for reliability
  const waLink = "https://wa.me/6285175086755";

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-2xl overflow-hidden print-area relative">
      {/* Dynamic Vibrant Background */}
      <div className="absolute top-0 left-0 w-full h-[800px] bg-emerald-950 -z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900 via-emerald-800 to-emerald-950"></div>
        <div className="absolute inset-0 opacity-20 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')]"></div>
        
        {/* Colorful Glow Orbs */}
        <div className="absolute top-[-5%] left-[-5%] w-[50%] h-[50%] bg-orange-500/20 blur-[120px] rounded-full"></div>
        <div className="absolute top-[15%] right-[-10%] w-[40%] h-[40%] bg-yellow-400/20 blur-[100px] rounded-full"></div>
        <div className="absolute bottom-[20%] left-[10%] w-[30%] h-[30%] bg-emerald-400/20 blur-[100px] rounded-full"></div>
      </div>

      {/* Floating Festive Icons */}
      <div className="absolute top-10 left-10 text-yellow-400 animate-pulse"><Sparkles size={32} /></div>
      <div className="absolute top-32 right-12 text-orange-400 opacity-60 animate-bounce"><Moon size={40} fill="currentColor" /></div>
      
      <KetupatIcon className="absolute top-[-30px] right-[8%] w-44 h-44 text-yellow-500 opacity-15 transform -rotate-12" />

      {/* Main Content Container */}
      <div className="relative z-10 px-6 md:px-12 pt-20 pb-16">
        {/* Neon Header Section */}
        <header className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-orange-500 to-yellow-400 text-white rounded-2xl text-[10px] font-black tracking-[0.25em] uppercase mb-8 shadow-xl shadow-orange-500/30 border-2 border-white/20">
            <Gift className="w-3.5 h-3.5" />
            KOLEKSI RAMADHAN BERKAH 2026
          </div>
          
          <h1 className="font-serif text-7xl md:text-9xl text-white font-black tracking-tighter mb-4 leading-tight drop-shadow-[0_8px_0_rgba(0,0,0,0.3)]">
            HAMPERS <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-yellow-200 via-yellow-400 to-orange-500 drop-shadow-none filter saturate-150 uppercase">Lebaran</span>
          </h1>
          
          <div className="flex items-center justify-center gap-6 mt-4">
            <div className="h-[4px] w-20 bg-gradient-to-r from-transparent to-orange-400 rounded-full"></div>
            <p className="text-6xl md:text-8xl font-black text-white italic tracking-tighter poster-glow drop-shadow-2xl">2026</p>
            <div className="h-[4px] w-20 bg-gradient-to-l from-transparent to-orange-400 rounded-full"></div>
          </div>
          
          <div className="mt-12 space-y-4">
            <p className="text-white text-2xl md:text-3xl font-black italic drop-shadow-lg leading-tight">
              "Jalin Silaturahmi, Berbagi Berkah di Hari Fitri"
            </p>
            <p className="text-emerald-100 text-base md:text-lg font-bold max-w-2xl mx-auto leading-relaxed opacity-90 italic">
              Sempurnakan kemenangan Anda dengan hantaran istimewa penuh ketulusan, merajut kasih dalam setiap paket eksklusif dari @Goodstuff.v
            </p>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
               <div className="bg-emerald-600 text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-xl border border-white/10">
                  <Truck className="w-5 h-5 text-yellow-300" />
                  <div className="text-left">
                    <p className="text-[9px] font-black uppercase tracking-widest leading-none opacity-80">Layanan Gratis</p>
                    <p className="font-black text-sm">Free Ongkir Cangkring</p>
                  </div>
               </div>
               <div className="bg-orange-600 text-white px-6 py-3 rounded-2xl flex items-center gap-3 shadow-xl border border-white/10">
                  <Heart className="w-5 h-5 text-yellow-300" />
                  <div className="text-left">
                    <p className="text-[9px] font-black uppercase tracking-widest leading-none opacity-80">Kualitas</p>
                    <p className="font-black text-sm">Packaging Mewah & Rapi</p>
                  </div>
               </div>
          </div>
        </header>

        {/* Catalog Section */}
        <section className="mb-24 mt-20">
          <div className="flex flex-col items-center mb-12">
            <div className="bg-emerald-950/40 backdrop-blur-md px-10 py-5 rounded-[2.5rem] border border-emerald-400/20 shadow-2xl relative">
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-emerald-950 text-[9px] font-black px-4 py-1 rounded-full uppercase tracking-widest shadow-lg">Premium Catalog</div>
              <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter text-center uppercase">
                Katalog Paket <span className="text-yellow-400">Hampers</span>
              </h2>
            </div>
            <div className="mt-6 flex items-center gap-3">
               <div className="w-16 h-1 bg-gradient-to-r from-transparent to-emerald-600 rounded-full"></div>
               <Sparkles className="w-6 h-6 text-orange-400 animate-pulse" />
               <div className="w-16 h-1 bg-gradient-to-l from-transparent to-emerald-600 rounded-full"></div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {PACKAGES.map(pkg => (
              <PackageCard key={pkg.id} pkg={pkg} />
            ))}
            
            {/* Promo Card Callout */}
            <div className="bg-emerald-950 text-white rounded-[2.5rem] p-10 flex flex-col justify-center items-center text-center shadow-2xl relative overflow-hidden border-2 border-emerald-400/30 group">
               <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/arabesque.png')] opacity-5"></div>
               <div className="relative z-10 flex flex-col items-center">
                 <div className="bg-yellow-400 p-5 rounded-3xl inline-block mb-6 shadow-xl shadow-yellow-500/20 transform group-hover:scale-110 transition-transform duration-500">
                   <Zap className="w-10 h-10 text-emerald-950" fill="currentColor" />
                 </div>
                 <p className="text-yellow-400 font-black tracking-[0.4em] text-[10px] mb-2 uppercase opacity-80">Penawaran Spesial</p>
                 <p className="text-6xl font-black mb-6 drop-shadow-lg text-white">40rb<span className="text-2xl text-orange-400 leading-none italic">-an</span></p>
                 
                 <a 
                   href={waLink}
                   target="_blank"
                   rel="noopener noreferrer"
                   className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white font-black px-8 py-5 rounded-[1.5rem] hover:shadow-orange-500/40 hover:shadow-2xl transition-all inline-block text-xl uppercase tracking-widest active:scale-95"
                 >
                   Pesan Sekarang
                 </a>
                 <p className="mt-6 text-emerald-400 font-bold text-xs tracking-widest italic animate-pulse">#MumpungMasihAdaStok</p>
               </div>
            </div>
          </div>
        </section>

        {/* Vibrant Footer Section */}
        <footer className="bg-emerald-950 text-white rounded-[3rem] p-12 shadow-[0_30px_60px_rgba(0,0,0,0.5)] relative overflow-hidden border border-white/5">
          <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
          
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-12 items-center">
            {/* Brand */}
            <div className="text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-emerald-950 font-black text-4xl shadow-xl transform rotate-3">G</div>
                <div className="text-left">
                   <h3 className="text-2xl font-black tracking-tight leading-none uppercase">Goodstuff.v</h3>
                   <span className="text-yellow-400 font-black text-sm tracking-[0.2em] leading-none uppercase">Premium Hampers</span>
                </div>
              </div>
              <p className="text-emerald-200/60 font-medium text-sm leading-relaxed italic">
                Penyedia hantaran Lebaran berkualitas yang mengutamakan keindahan dan kepuasan pelanggan di setiap paketnya.
              </p>
            </div>

            {/* Contacts */}
            <div className="flex flex-col gap-4">
              <a href={`https://instagram.com/${STORE_INFO.instagram.replace('@','')}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-5 rounded-2xl transition-all border border-white/5 group">
                <div className="w-12 h-12 bg-rose-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Instagram className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-[9px] text-emerald-400 font-black uppercase tracking-widest">Instagram</p>
                  <p className="text-xl font-black">{STORE_INFO.instagram}</p>
                </div>
              </a>

              <a href={waLink} target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 bg-white/5 hover:bg-white/10 p-5 rounded-2xl transition-all border border-white/5 group">
                <div className="w-12 h-12 bg-emerald-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6" />
                </div>
                <div className="text-left">
                  <p className="text-[9px] text-emerald-400 font-black uppercase tracking-widest">WhatsApp Admin</p>
                  <p className="text-xl font-black">{STORE_INFO.contact}</p>
                </div>
              </a>
            </div>

            {/* Location */}
            <div className="text-center md:text-right space-y-4">
               <div className="inline-flex flex-col items-center md:items-end">
                  <div className="flex items-center gap-3 bg-yellow-400/10 px-6 py-2.5 rounded-xl mb-3 border border-yellow-400/20">
                    <MapPin className="w-5 h-5 text-yellow-400" />
                    <span className="font-black text-yellow-400 uppercase tracking-widest text-[10px]">Lokasi</span>
                  </div>
                  <p className="text-2xl font-black leading-tight">Cangkring & Sekitarnya</p>
                  <p className="text-emerald-400 font-bold text-sm italic">Siap Kirim Penuh Cinta</p>
               </div>
            </div>
          </div>
          
          <div className="mt-16 pt-8 border-t border-white/5 text-center">
            <p className="text-[10px] text-emerald-600 font-black tracking-[0.5em] uppercase opacity-40">
              © 2026 • Exclusive Eid Campaign • Goodstuff.v
            </p>
          </div>
        </footer>
      </div>

      {/* Decorative Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-3 bg-gradient-to-r from-orange-500 via-yellow-400 to-emerald-500"></div>
    </div>
  );
};


import React, { useState } from 'react';
import { Poster } from './components/Poster';
import { Printer, Share2, Download, Info } from 'lucide-react';

const App: React.FC = () => {
  const [showInfo, setShowInfo] = useState(false);

  const handlePrint = () => {
    window.print();
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Hampers Lebaran 2026 @Goodstuff.v',
          text: 'Cek katalog hampers Lebaran 2026 dari @Goodstuff.v! Kualitas premium mulai 40rb-an.',
          url: window.location.href,
        });
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      alert('Fitur share tidak didukung di browser ini.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 pb-12">
      {/* Control Bar */}
      <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200 px-4 py-3 no-print">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-emerald-600 rounded-lg flex items-center justify-center text-white font-bold">G</div>
            <span className="font-bold text-slate-800 hidden sm:inline">Goodstuff.v Poster Generator</span>
          </div>
          
          <div className="flex items-center gap-2">
            <button 
              onClick={() => setShowInfo(!showInfo)}
              className="p-2 text-slate-500 hover:text-emerald-600 transition-colors"
              title="Info"
            >
              <Info className="w-5 h-5" />
            </button>
            <button 
              onClick={handleShare}
              className="flex items-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2 rounded-lg font-bold text-sm transition-all"
            >
              <Share2 className="w-4 h-4" /> <span className="hidden sm:inline">Bagikan</span>
            </button>
            <button 
              onClick={handlePrint}
              className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-2 rounded-lg font-bold text-sm shadow-lg shadow-emerald-200 transition-all active:scale-95"
            >
              <Printer className="w-4 h-4" /> <span className="hidden sm:inline">Cetak Poster</span>
            </button>
          </div>
        </div>
      </div>

      {/* Info Modal */}
      {showInfo && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm no-print">
          <div className="bg-white rounded-2xl p-6 max-w-md w-full shadow-2xl">
            <h3 className="text-xl font-bold text-slate-900 mb-4">Petunjuk Poster</h3>
            <div className="space-y-3 text-slate-600 text-sm leading-relaxed">
              <p>• Gunakan tombol <strong>Cetak Poster</strong> untuk menyimpan sebagai PDF atau mencetak langsung.</p>
              <p>• Untuk hasil cetak terbaik, gunakan kertas ukuran A4 atau A3 dengan orientasi Portrait.</p>
              <p>• <strong>Free Ongkir Area Cangkring</strong> adalah promo utama yang ditonjolkan.</p>
              <p>• Pastikan koneksi internet aktif untuk memuat gambar preview.</p>
            </div>
            <button 
              onClick={() => setShowInfo(false)}
              className="mt-6 w-full py-3 bg-slate-900 text-white font-bold rounded-xl"
            >
              Mengerti
            </button>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <main className="mt-8 sm:mt-12 px-4">
        <Poster />
      </main>

      {/* Footer Branding */}
      <div className="mt-12 text-center text-slate-400 text-xs no-print">
        <p>Aplikasi ini dibuat khusus untuk promosi digital @Goodstuff.v</p>
        <p className="mt-1">© 2026 Ramadan Campaign</p>
      </div>
    </div>
  );
};

export default App;

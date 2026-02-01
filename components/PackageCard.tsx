
import React from 'react';
import { Package } from '../types';
import { Check, Star, Sparkles } from 'lucide-react';

interface PackageCardProps {
  pkg: Package;
}

export const PackageCard: React.FC<PackageCardProps> = ({ pkg }) => {
  const colorMap = {
    rose: { bg: 'bg-rose-50', border: 'border-rose-200', text: 'text-rose-700', badge: 'bg-rose-600', dot: 'bg-rose-100', glow: 'shadow-rose-500/10' },
    amber: { bg: 'bg-amber-50', border: 'border-amber-200', text: 'text-amber-700', badge: 'bg-amber-600', dot: 'bg-amber-100', glow: 'shadow-amber-500/10' },
    indigo: { bg: 'bg-indigo-50', border: 'border-indigo-200', text: 'text-indigo-700', badge: 'bg-indigo-600', dot: 'bg-indigo-100', glow: 'shadow-indigo-500/10' },
    teal: { bg: 'bg-teal-50', border: 'border-teal-200', text: 'text-teal-700', badge: 'bg-teal-600', dot: 'bg-teal-100', glow: 'shadow-teal-500/10' },
    orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700', badge: 'bg-orange-600', dot: 'bg-orange-100', glow: 'shadow-orange-500/10' },
  };

  const colors = colorMap[pkg.color as keyof typeof colorMap] || colorMap.teal;

  return (
    <div className={`relative flex flex-col h-full rounded-[2.5rem] border-[3px] ${colors.border} ${colors.bg} p-8 shadow-xl ${colors.glow} hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-2 group overflow-hidden`}>
      {/* Decorative Decor */}
      <div className="absolute -top-12 -right-12 w-32 h-32 opacity-10 group-hover:rotate-12 transition-transform duration-700">
        <Sparkles className={`w-full h-full ${colors.text}`} fill="currentColor" />
      </div>

      <div className="flex justify-between items-start mb-6 relative z-10">
        <div>
          <h3 className={`text-2xl font-black ${colors.text} tracking-tight leading-tight mb-1`}>{pkg.name}</h3>
          <div className="flex items-baseline gap-1">
             <span className="text-xs font-black text-gray-400 uppercase">Rp</span>
             <span className="text-3xl font-black text-gray-950 leading-none">{pkg.price}</span>
             {pkg.originalPrice && (
               <span className="text-sm text-gray-400 line-through ml-2 font-bold opacity-60">Rp{pkg.originalPrice}</span>
             )}
          </div>
        </div>
        {pkg.isBestSeller && (
          <div className={`${colors.badge} text-white px-4 py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-lg transform rotate-2 group-hover:rotate-0 transition-transform`}>
            Best Seller
          </div>
        )}
      </div>
      
      <div className="flex-grow space-y-4 relative z-10">
        {pkg.items.map((item, idx) => (
          <div key={idx} className="flex items-start gap-3">
            <div className={`w-6 h-6 rounded-lg ${colors.dot} flex-shrink-0 flex items-center justify-center`}>
               <Check className={`w-3.5 h-3.5 ${colors.text}`} strokeWidth={4} />
            </div>
            <span className="text-[15px] text-gray-800 font-bold leading-tight">{item}</span>
          </div>
        ))}
      </div>
      
      <div className="mt-8 pt-6 border-t border-gray-200/50 text-center relative z-10">
        <div className={`text-[10px] ${colors.text} font-black uppercase tracking-[0.3em] opacity-80`}>
          Stok Terbatas
        </div>
      </div>
    </div>
  );
};

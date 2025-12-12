import React from 'react';
import { X } from 'lucide-react';

interface AdBannerProps {
  onUpgrade: () => void;
}

const AdBanner: React.FC<AdBannerProps> = ({ onUpgrade }) => {
  return (
    <div className="mx-auto max-w-3xl px-4 pb-2 animate-in slide-in-from-bottom-5 fade-in duration-700">
      <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-xl p-3 shadow-lg flex items-center justify-between border border-slate-700 relative overflow-hidden group cursor-pointer" onClick={onUpgrade}>
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-full -translate-y-10 translate-x-10 blur-xl"></div>
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="bg-amber-400 text-slate-900 text-[10px] font-bold px-1.5 py-0.5 rounded uppercase tracking-wider">
            Ad
          </div>
          <div>
            <p className="text-white text-xs font-semibold">Tired of limits?</p>
            <p className="text-slate-300 text-[10px]">Get Unlimited Solves & Pro Features</p>
          </div>
        </div>
        
        <button 
          className="bg-white/10 hover:bg-white/20 text-white text-xs px-3 py-1.5 rounded-lg transition-colors font-medium border border-white/10"
        >
          Remove Ads
        </button>
      </div>
    </div>
  );
};

export default AdBanner;
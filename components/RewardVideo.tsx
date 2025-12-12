import React, { useEffect, useState } from 'react';
import { X, Play, Gift } from 'lucide-react';

interface RewardVideoProps {
  onComplete: () => void;
  onClose: () => void;
}

const RewardVideo: React.FC<RewardVideoProps> = ({ onComplete, onClose }) => {
  const DURATION = 5; // 5 seconds for demo purposes, typically 15-30s
  const [timeLeft, setTimeLeft] = useState(DURATION);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleClose = () => {
    if (timeLeft === 0) {
      onComplete();
    } else {
      if (window.confirm('Close video? You will lose your reward.')) {
        onClose();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center animate-in fade-in duration-300">
      {/* Header / Timer */}
      <div className="absolute top-0 left-0 right-0 p-4 flex items-center justify-between z-20">
        <div className="bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 text-white text-xs font-mono">
          Reward in: {timeLeft}s
        </div>
        <button 
          onClick={handleClose}
          className={`p-2 rounded-full transition-colors ${timeLeft === 0 ? 'bg-white/20 text-white hover:bg-white/30' : 'bg-transparent text-white/30'}`}
        >
          <X size={24} />
        </button>
      </div>
      
      {/* Video Content Simulation */}
      <div className="w-full h-full absolute inset-0 bg-slate-900 flex flex-col">
         {/* Fake Video Screen */}
         <div className="flex-1 relative overflow-hidden flex items-center justify-center">
             <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-indigo-900 via-slate-900 to-black animate-pulse"></div>
             
             <div className="relative z-10 text-center p-8 max-w-sm">
                <div className="w-20 h-20 bg-gradient-to-tr from-amber-400 to-orange-500 rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-2xl shadow-orange-500/20 rotate-3">
                  <Gift size={40} className="text-white" />
                </div>
                <h2 className="text-3xl font-black text-white mb-2 tracking-tight">GAME MASTER</h2>
                <p className="text-slate-400 mb-8">Play the best games. Win real rewards.</p>
                <button className="bg-white text-slate-900 font-bold py-3 px-8 rounded-full shadow-lg hover:scale-105 transition-transform">
                  Install Now
                </button>
             </div>
             
             {/* Progress Bar */}
             <div className="absolute bottom-0 left-0 h-1.5 bg-white/10 w-full">
                <div 
                  className="h-full bg-amber-500 transition-all duration-1000 ease-linear"
                  style={{ width: `${((DURATION - timeLeft) / DURATION) * 100}%` }}
                ></div>
             </div>
         </div>

         {/* Bottom Action Area (Visible only after timer) */}
         <div className={`bg-slate-900 border-t border-white/10 p-6 transition-all duration-500 transform ${timeLeft === 0 ? 'translate-y-0' : 'translate-y-full'}`}>
           <div className="max-w-sm mx-auto">
             <button 
               onClick={handleClose}
               className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-emerald-900/50 transition-all flex items-center justify-center gap-2"
             >
               <Gift size={20} />
               Claim 1 Free Token
             </button>
           </div>
         </div>
      </div>
    </div>
  );
};

export default RewardVideo;
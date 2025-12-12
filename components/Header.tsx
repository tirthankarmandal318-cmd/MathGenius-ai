import React from 'react';
import { Language } from '../types';
import { Calculator, Globe, Menu, Trash2 } from 'lucide-react';

interface HeaderProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  onToggleHistory: () => void;
  onNewChat: () => void;
  onDeleteCurrentChat: () => void;
  hasMessages: boolean;
}

const Header: React.FC<HeaderProps> = ({ 
  language, 
  setLanguage, 
  onToggleHistory, 
  onNewChat, 
  onDeleteCurrentChat,
  hasMessages 
}) => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="mx-auto max-w-3xl">
        <div className="bg-white/80 backdrop-blur-xl border border-white/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl px-3 py-3 flex items-center justify-between">
          
          <div className="flex items-center gap-2 sm:gap-3">
            <button 
              onClick={onToggleHistory}
              className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-600"
              title="History & Menu"
            >
              <Menu size={20} strokeWidth={2.5} />
            </button>

            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={onNewChat}
              title="New Chat"
            >
              <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2 rounded-xl shadow-lg shadow-indigo-200 group-hover:shadow-indigo-300 transition-all hidden sm:block">
                <Calculator className="text-white w-5 h-5" strokeWidth={2.5} />
              </div>
              <div>
                <h1 className="font-bold text-slate-800 leading-none text-lg tracking-tight">MathGenius</h1>
                <p className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest mt-0.5 hidden sm:block">AI Solver</p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {hasMessages && (
              <button
                onClick={onDeleteCurrentChat}
                className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                title="Delete this chat"
              >
                <Trash2 size={18} />
              </button>
            )}

            <div className="relative group">
              <button className="flex items-center gap-2 bg-slate-100/80 hover:bg-slate-200/80 text-slate-700 px-3 py-2 rounded-xl transition-all text-xs font-semibold tracking-wide border border-transparent hover:border-slate-200">
                <Globe size={14} className="text-slate-500" />
                <span className="hidden sm:inline">{language}</span>
                <span className="sm:hidden">{language.slice(0, 2)}</span>
              </button>
              
              {/* Dropdown */}
              <div className="absolute right-0 top-full mt-2 w-32 bg-white/90 backdrop-blur-xl rounded-xl shadow-xl border border-white/50 overflow-hidden hidden group-hover:block transition-all transform origin-top-right animate-in fade-in zoom-in-95 duration-200 p-1">
                {Object.values(Language).map((lang) => (
                  <button
                    key={lang}
                    onClick={() => setLanguage(lang)}
                    className={`w-full text-left px-3 py-2 text-xs rounded-lg transition-colors ${
                      language === lang 
                        ? 'text-indigo-700 font-semibold bg-indigo-50' 
                        : 'text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
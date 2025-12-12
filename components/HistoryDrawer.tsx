import React from 'react';
import { Session, User, SubscriptionPlan, UserUsage } from '../types';
import { X, MessageSquare, Trash2, Plus, Clock, LogOut, User as UserIcon, Crown, Zap, Coins } from 'lucide-react';

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  sessions: Session[];
  currentSessionId: string | null;
  onSelectSession: (id: string) => void;
  onDeleteSession: (e: React.MouseEvent, id: string) => void;
  onNewChat: () => void;
  user: User | null;
  onLogin: () => void;
  onLogout: () => void;
  usage: UserUsage;
  subscription: SubscriptionPlan;
  onUpgradeClick: () => void;
  tokens: number;
}

const HistoryDrawer: React.FC<HistoryDrawerProps> = ({
  isOpen,
  onClose,
  sessions,
  currentSessionId,
  onSelectSession,
  onDeleteSession,
  onNewChat,
  user,
  onLogin,
  onLogout,
  usage,
  subscription,
  onUpgradeClick,
  tokens
}) => {
  if (!isOpen) return null;

  const isFree = subscription === SubscriptionPlan.FREE || subscription === SubscriptionPlan.NO_ADS;
  const isPro = subscription === SubscriptionPlan.PRO;
  const isUnlimited = subscription === SubscriptionPlan.UNLIMITED || subscription === SubscriptionPlan.PRO;
  
  const dailyLimit = 10;
  const progress = Math.min((usage.count / dailyLimit) * 100, 100);

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-slate-900/20 backdrop-blur-sm z-50 transition-opacity animate-in fade-in duration-200"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed top-0 bottom-0 left-0 w-80 bg-white/95 backdrop-blur-xl border-r border-white/50 shadow-2xl z-50 animate-in slide-in-from-left duration-300 flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="font-bold text-slate-800 flex items-center gap-2">
            <Clock size={18} className="text-indigo-500" />
            History
          </h2>
          <button 
            onClick={onClose}
            className="p-1.5 hover:bg-slate-100 rounded-full text-slate-400 hover:text-slate-600 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Subscription Status Card */}
        <div className="px-3 pt-3">
          <div className={`rounded-xl p-4 border ${isPro ? 'bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100' : 'bg-slate-50 border-slate-100'}`}>
            <div className="flex justify-between items-center mb-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${isPro ? 'text-amber-600' : 'text-slate-500'}`}>
                {subscription === SubscriptionPlan.FREE ? 'Free Plan' : 
                 subscription === SubscriptionPlan.NO_ADS ? 'Ad-Free Plan' :
                 subscription === SubscriptionPlan.UNLIMITED ? 'Unlimited Plan' : 'Pro Plan'}
              </span>
              {isPro && <Crown size={14} className="text-amber-500" fill="currentColor" />}
            </div>

            {!isUnlimited ? (
              <div className="mb-3">
                <div className="flex justify-between text-xs mb-1 text-slate-600">
                  <span>Daily Solves</span>
                  <span className="font-medium">{usage.count} / {dailyLimit}</span>
                </div>
                <div className="h-1.5 w-full bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full transition-all duration-500 ${usage.count >= dailyLimit ? 'bg-red-500' : 'bg-indigo-500'}`} 
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-xs text-emerald-600 font-medium mb-3">
                <Zap size={14} fill="currentColor" />
                <span>Unlimited Solves Active</span>
              </div>
            )}
            
            {/* Token Balance */}
            <div className="flex items-center justify-between bg-white/60 p-2 rounded-lg mb-3 border border-slate-200/50">
               <div className="flex items-center gap-2">
                 <Coins size={14} className="text-amber-500" fill="currentColor" />
                 <span className="text-xs font-bold text-slate-700">Fast Tokens</span>
               </div>
               <span className="text-xs font-bold text-slate-900">{tokens}</span>
            </div>

            {!isPro && (
              <button 
                onClick={() => {
                  onUpgradeClick();
                  onClose();
                }}
                className="w-full py-2 bg-slate-900 text-white text-xs font-bold rounded-lg shadow-sm hover:bg-slate-800 transition-colors flex items-center justify-center gap-2"
              >
                {subscription === SubscriptionPlan.FREE ? 'Remove Limits' : 'Get Step-by-Step'}
                <Crown size={12} />
              </button>
            )}
          </div>
        </div>

        {/* New Chat Action */}
        <div className="p-3">
          <button
            onClick={() => {
              onNewChat();
              onClose();
            }}
            className="w-full flex items-center justify-center gap-2 bg-white border-2 border-slate-100 text-slate-700 hover:border-slate-300 py-2.5 rounded-xl font-medium transition-all active:scale-[0.98]"
          >
            <Plus size={18} />
            New Calculation
          </button>
        </div>

        {/* Session List */}
        <div className="flex-1 overflow-y-auto px-3 pb-4 space-y-2">
          {sessions.length === 0 ? (
            <div className="text-center py-10 px-4">
              <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-300">
                <MessageSquare size={20} />
              </div>
              <p className="text-slate-400 text-sm">No past calculations yet.</p>
            </div>
          ) : (
            sessions.map((session) => (
              <div
                key={session.id}
                onClick={() => {
                  onSelectSession(session.id);
                  onClose();
                }}
                className={`group flex items-center gap-3 p-3 rounded-xl cursor-pointer transition-all border ${
                  currentSessionId === session.id
                    ? 'bg-indigo-50 border-indigo-100 shadow-sm'
                    : 'bg-transparent border-transparent hover:bg-slate-50 hover:border-slate-100'
                }`}
              >
                <div className={`p-2 rounded-lg ${
                  currentSessionId === session.id ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-500'
                }`}>
                  <MessageSquare size={16} />
                </div>
                
                <div className="flex-1 min-w-0">
                  <h3 className={`text-sm font-medium truncate ${
                    currentSessionId === session.id ? 'text-indigo-900' : 'text-slate-700'
                  }`}>
                    {session.title || 'Untitled Calculation'}
                  </h3>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    {new Date(session.timestamp).toLocaleDateString()} • {new Date(session.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}
                  </p>
                </div>

                <button
                  onClick={(e) => onDeleteSession(e, session.id)}
                  className="p-1.5 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))
          )}
        </div>

        {/* User / Login Section */}
        <div className="p-4 border-t border-slate-100 bg-slate-50/50">
          {user ? (
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 overflow-hidden">
                {user.avatar ? (
                  <img src={user.avatar} alt={user.name} className="w-10 h-10 rounded-full border border-slate-200" />
                ) : (
                  <div className="w-10 h-10 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold">
                    {user.name.charAt(0)}
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                  <p className="text-xs text-slate-500 truncate">{user.email}</p>
                </div>
              </div>
              <button 
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                title="Sign out"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <button
              onClick={onLogin}
              className="w-full flex items-center justify-center gap-3 bg-white border border-slate-200 text-slate-700 font-medium py-2.5 rounded-xl hover:bg-slate-50 transition-all shadow-sm active:scale-[0.98]"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26.81-.58z"
                />
                <path
                  fill="#EA4335"
                  d="M12 4.61c1.61 0 3.09.56 4.23 1.64l3.18-3.18C17.46 1.16 14.97 0 12 0 7.7 0 3.99 2.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Sign in with Google
            </button>
          )}
        </div>
      </div>
    </>
  );
};

export default HistoryDrawer;
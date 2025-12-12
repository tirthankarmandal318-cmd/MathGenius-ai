import React, { useState } from 'react';
import { Check, X, Crown, Zap, ShieldCheck, Sparkles, Coins, PlayCircle, Star } from 'lucide-react';
import { SubscriptionPlan } from '../types';

interface PremiumModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectPlan: (plan: SubscriptionPlan) => void;
  currentPlan: SubscriptionPlan;
  onBuyTokens: () => void;
  onWatchAd: () => void;
}

const PremiumModal: React.FC<PremiumModalProps> = ({ 
  isOpen, 
  onClose, 
  onSelectPlan, 
  currentPlan,
  onBuyTokens,
  onWatchAd
}) => {
  const [activeTab, setActiveTab] = useState<'plans' | 'tokens'>('plans');

  if (!isOpen) return null;

  const plans = [
    {
      id: SubscriptionPlan.NO_ADS,
      name: 'Ads-Free',
      price: '₹29',
      period: '/month',
      icon: <ShieldCheck className="w-6 h-6 text-emerald-500" />,
      features: [
        'No Ads',
        'Standard Solution',
        '10 Solves/Day Limit'
      ],
      color: 'border-emerald-200 bg-emerald-50',
      btnColor: 'bg-emerald-600 hover:bg-emerald-700'
    },
    {
      id: SubscriptionPlan.UNLIMITED,
      name: 'Unlimited',
      price: '₹49',
      period: '/month',
      icon: <Zap className="w-6 h-6 text-blue-500" />,
      features: [
        'Unlimited Solves',
        'No Ads',
        'Standard Solution',
        'Faster Response'
      ],
      color: 'border-blue-200 bg-blue-50',
      btnColor: 'bg-blue-600 hover:bg-blue-700',
      popular: true
    },
    {
      id: SubscriptionPlan.PRO,
      name: 'Pro Step-by-Step',
      price: '₹99',
      period: '/month',
      icon: <Crown className="w-6 h-6 text-amber-500" />,
      features: [
        'Deep Step-by-Step Details',
        'Unlimited Solves',
        'No Ads',
        'Priority Support'
      ],
      color: 'border-amber-200 bg-amber-50',
      btnColor: 'bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700'
    }
  ];

  return (
    <>
      <div 
        className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[60] animate-in fade-in duration-200"
        onClick={onClose}
      />
      <div className="fixed inset-x-0 bottom-0 sm:top-0 sm:bottom-auto sm:my-auto sm:max-w-lg sm:mx-auto z-[70] p-4 flex items-center justify-center pointer-events-none">
        <div className="bg-white w-full rounded-3xl shadow-2xl pointer-events-auto overflow-hidden animate-in slide-in-from-bottom-10 duration-300 max-h-[90vh] flex flex-col">
          
          <div className="p-6 text-center relative flex-shrink-0">
            <button 
              onClick={onClose}
              className="absolute right-4 top-4 p-2 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors"
            >
              <X size={20} className="text-slate-500" />
            </button>

            <div className="w-16 h-16 bg-gradient-to-tr from-indigo-500 to-purple-600 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-indigo-200 mb-4">
              <Sparkles className="text-white w-8 h-8" fill="currentColor" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Upgrade MathGenius</h2>
            <p className="text-slate-500 text-sm">Unlock the full potential of your AI tutor</p>

            {/* Tabs */}
            <div className="flex p-1 bg-slate-100 rounded-xl mt-6">
              <button
                onClick={() => setActiveTab('plans')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${
                  activeTab === 'plans' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                Subscriptions
              </button>
              <button
                onClick={() => setActiveTab('tokens')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${
                  activeTab === 'tokens' 
                    ? 'bg-white text-slate-900 shadow-sm' 
                    : 'text-slate-500 hover:text-slate-700'
                }`}
              >
                <Coins size={14} className="text-amber-500" fill="currentColor" />
                Fast Tokens
              </button>
            </div>
          </div>

          <div className="overflow-y-auto px-4 pb-6 flex-1">
            {activeTab === 'plans' ? (
              <div className="space-y-3">
                {plans.map((plan) => {
                  const isCurrent = currentPlan === plan.id;
                  return (
                    <div 
                      key={plan.id}
                      className={`relative border rounded-2xl p-4 transition-all ${
                        isCurrent ? 'ring-2 ring-indigo-500 border-indigo-500 bg-indigo-50/50' : 'border-slate-200 bg-white hover:border-indigo-200'
                      }`}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider shadow-sm">
                          Best Value
                        </div>
                      )}

                      <div className="flex justify-between items-start mb-3">
                        <div className="flex items-center gap-3">
                          <div className={`p-2 rounded-xl bg-white shadow-sm border border-slate-100`}>
                            {plan.icon}
                          </div>
                          <div>
                            <h3 className="font-bold text-slate-800">{plan.name}</h3>
                            <div className="flex items-baseline gap-1">
                              <span className="text-lg font-bold text-slate-900">{plan.price}</span>
                              <span className="text-xs text-slate-500">{plan.period}</span>
                            </div>
                          </div>
                        </div>
                        {isCurrent ? (
                          <span className="text-xs font-bold text-indigo-600 bg-indigo-100 px-2 py-1 rounded-lg">
                            Current
                          </span>
                        ) : (
                          <button
                            onClick={() => onSelectPlan(plan.id)}
                            className={`text-xs font-bold text-white px-4 py-2 rounded-xl transition-all shadow-md active:scale-95 ${plan.btnColor}`}
                          >
                            Upgrade
                          </button>
                        )}
                      </div>

                      <div className="space-y-2 pl-1">
                        {plan.features.map((feature, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <Check size={14} className="text-slate-400" />
                            <span className="text-xs text-slate-600 font-medium">{feature}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-amber-50 border border-amber-100 rounded-2xl p-4">
                   <div className="flex items-center gap-3 mb-2">
                      <div className="bg-white p-2 rounded-full shadow-sm">
                        <Coins className="text-amber-500 w-6 h-6" fill="currentColor" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900">What are Tokens?</h3>
                        <p className="text-xs text-slate-600">1 Token = 1 Fast Solution. Use them when you reach your daily limit.</p>
                      </div>
                   </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                   {/* Buy Card */}
                   <div className="border border-slate-200 rounded-2xl p-4 flex items-center justify-between hover:border-indigo-200 transition-colors bg-white">
                      <div className="flex items-center gap-4">
                        <div className="bg-indigo-50 p-3 rounded-xl">
                          <Star className="text-indigo-500 w-6 h-6" fill="currentColor" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">5 Fast Tokens</h3>
                          <p className="text-xs text-slate-500">Instant top-up</p>
                        </div>
                      </div>
                      <button 
                        onClick={onBuyTokens}
                        className="bg-indigo-600 text-white font-bold py-2 px-5 rounded-xl shadow-md hover:bg-indigo-700 active:scale-95 transition-all"
                      >
                        ₹25
                      </button>
                   </div>

                   {/* Video Reward Card */}
                   <div className="border border-slate-200 rounded-2xl p-4 flex items-center justify-between hover:border-emerald-200 transition-colors bg-white relative overflow-hidden">
                      <div className="flex items-center gap-4 relative z-10">
                        <div className="bg-emerald-50 p-3 rounded-xl">
                          <PlayCircle className="text-emerald-500 w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-bold text-slate-900">1 Free Token</h3>
                          <p className="text-xs text-slate-500">Watch a short video</p>
                        </div>
                      </div>
                      <button 
                        onClick={onWatchAd}
                        className="bg-emerald-500 text-white font-bold py-2 px-4 rounded-xl shadow-md hover:bg-emerald-600 active:scale-95 transition-all whitespace-nowrap relative z-10"
                      >
                        Watch Ad
                      </button>
                      
                      {/* Decorative */}
                      <div className="absolute -right-4 -bottom-4 w-20 h-20 bg-emerald-50 rounded-full blur-xl"></div>
                   </div>
                </div>
              </div>
            )}
          </div>

          <div className="p-4 bg-slate-50 border-t border-slate-100 text-center flex-shrink-0">
             <p className="text-[10px] text-slate-400">
               Recurring billing for subscriptions. One-time purchase for tokens. <br/> 
               By continuing you agree to our Terms of Service.
             </p>
          </div>

        </div>
      </div>
    </>
  );
};

export default PremiumModal;
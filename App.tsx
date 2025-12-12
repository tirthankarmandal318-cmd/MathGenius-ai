import React, { useState, useRef, useEffect } from 'react';
import { Message, Language, Session, User, SubscriptionPlan, UserUsage } from './types';
import { MATH_TOPICS, SUGGESTIONS } from './constants';
import { solveMathProblem } from './services/geminiService';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import Header from './components/Header';
import HistoryDrawer from './components/HistoryDrawer';
import PremiumModal from './components/PremiumModal';
import AdBanner from './components/AdBanner';
import RewardVideo from './components/RewardVideo';
import { ArrowDown, Sparkles, ChevronRight, GraduationCap } from 'lucide-react';

const STORAGE_KEYS = {
  SESSIONS: 'math_genius_sessions',
  MESSAGES: 'math_genius_messages',
  LANGUAGE: 'math_genius_language',
  TOPIC: 'math_genius_topic',
  USER: 'math_genius_user',
  SUBSCRIPTION: 'math_genius_subscription',
  USAGE: 'math_genius_usage',
  TOKENS: 'math_genius_tokens'
};

const DAILY_LIMIT = 10;

const App: React.FC = () => {
  // --- State Initialization ---
  
  const [sessions, setSessions] = useState<Session[]>(() => {
    try {
      const savedSessions = localStorage.getItem(STORAGE_KEYS.SESSIONS);
      if (savedSessions) return JSON.parse(savedSessions);
      return [];
    } catch { return []; }
  });

  const [currentSessionId, setCurrentSessionId] = useState<string>(() => Date.now().toString());

  const [user, setUser] = useState<User | null>(() => {
    try {
      const savedUser = localStorage.getItem(STORAGE_KEYS.USER);
      return savedUser ? JSON.parse(savedUser) : null;
    } catch { return null; }
  });

  const [subscription, setSubscription] = useState<SubscriptionPlan>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.SUBSCRIPTION);
    return (saved as SubscriptionPlan) || SubscriptionPlan.FREE;
  });

  const [tokens, setTokens] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.TOKENS);
    return saved ? parseInt(saved, 10) : 0;
  });

  // Daily Usage State
  const [usage, setUsage] = useState<UserUsage>(() => {
    const today = new Date().toISOString().split('T')[0];
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USAGE);
      if (saved) {
        const parsed: UserUsage = JSON.parse(saved);
        // Reset if date changed
        if (parsed.date !== today) {
          return { date: today, count: 0 };
        }
        return parsed;
      }
    } catch {}
    return { date: today, count: 0 };
  });

  useEffect(() => {
    const today = new Date().toISOString().split('T')[0];
    if (usage.date !== today) {
      setUsage({ date: today, count: 0 });
    }
  }, []);

  const [language, setLanguage] = useState<Language>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.LANGUAGE);
    return Object.values(Language).includes(saved as Language) ? (saved as Language) : Language.ENGLISH;
  });

  const [selectedTopic, setSelectedTopic] = useState<string | null>(() => {
    return localStorage.getItem(STORAGE_KEYS.TOPIC) || null;
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isPremiumModalOpen, setIsPremiumModalOpen] = useState(false);
  const [isWatchingAd, setIsWatchingAd] = useState(false);
  const [showScrollButton, setShowScrollButton] = useState(false);
  const chatContainerRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const currentSession = sessions.find(s => s.id === currentSessionId);
  const messages = currentSession ? currentSession.messages : [];

  // --- Persistence Effects ---

  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SESSIONS, JSON.stringify(sessions)); }, [sessions]);
  useEffect(() => { 
    if (user) localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user)); 
    else localStorage.removeItem(STORAGE_KEYS.USER);
  }, [user]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.LANGUAGE, language); }, [language]);
  useEffect(() => { 
    if (selectedTopic) localStorage.setItem(STORAGE_KEYS.TOPIC, selectedTopic); 
    else localStorage.removeItem(STORAGE_KEYS.TOPIC);
  }, [selectedTopic]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.SUBSCRIPTION, subscription); }, [subscription]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.USAGE, JSON.stringify(usage)); }, [usage]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.TOKENS, tokens.toString()); }, [tokens]);

  // --- Helpers ---

  const scrollToBottom = (behavior: ScrollBehavior = 'smooth') => {
    messagesEndRef.current?.scrollIntoView({ behavior });
  };

  useEffect(() => {
    if (messages.length > 0) scrollToBottom();
  }, [messages.length, currentSessionId]);

  const handleScroll = () => {
    if (!chatContainerRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = chatContainerRef.current;
    setShowScrollButton(scrollHeight - scrollTop - clientHeight > 200);
  };

  // --- Handlers ---

  const handleLogin = () => {
    const demoUser: User = {
      name: 'Demo Student',
      email: 'student@example.com',
      avatar: 'https://ui-avatars.com/api/?name=Demo+Student&background=6366f1&color=fff'
    };
    setUser(demoUser);
  };

  const handleLogout = () => {
    if (window.confirm('Sign out of your account?')) {
      setUser(null);
      setSubscription(SubscriptionPlan.FREE); // Reset sub on logout for demo
    }
  };

  const handleUpgrade = (plan: SubscriptionPlan) => {
    // Mock Payment Process
    if (window.confirm(`Confirm purchase of ${plan} plan?`)) {
      setSubscription(plan);
      setIsPremiumModalOpen(false);
      alert(`Successfully subscribed to ${plan} plan!`);
    }
  };

  const handleBuyTokens = () => {
     if (window.confirm('Buy 5 Fast Tokens for ₹25?')) {
       setTokens(prev => prev + 5);
       alert('Tokens added successfully!');
     }
  };

  const handleWatchAd = () => {
    setIsWatchingAd(true);
  };

  const handleAdComplete = () => {
    setIsWatchingAd(false);
    setTokens(prev => prev + 1);
    alert('You earned 1 Free Token!');
  };

  const handleFeedback = (messageId: string, type: 'up' | 'down') => {
    // 1. Update Session State
    setSessions(prevSessions => {
      const newSessions = [...prevSessions];
      const sessionIndex = newSessions.findIndex(s => s.id === currentSessionId);
      
      if (sessionIndex === -1) return prevSessions;
      
      const session = { ...newSessions[sessionIndex] };
      const messageIndex = session.messages.findIndex(m => m.id === messageId);
      
      if (messageIndex === -1) return prevSessions;
      
      // Update feedback for the specific message
      const updatedMessages = [...session.messages];
      updatedMessages[messageIndex] = {
        ...updatedMessages[messageIndex],
        feedback: type
      };
      
      session.messages = updatedMessages;
      newSessions[sessionIndex] = session;
      
      return newSessions;
    });

    // 2. Log for Improvement (Simulated Backend Logging)
    console.log(`[AI Feedback] Message ID: ${messageId} | Feedback: ${type.toUpperCase()}`);
  };

  const handleNewChat = () => {
    setCurrentSessionId(Date.now().toString());
    setSelectedTopic(null);
    if (window.innerWidth < 640) setIsHistoryOpen(false);
  };

  const handleDeleteSession = (e: React.MouseEvent, sessionId: string) => {
    e.stopPropagation();
    if (window.confirm("Delete this conversation?")) {
      const newSessions = sessions.filter(s => s.id !== sessionId);
      setSessions(newSessions);
      if (currentSessionId === sessionId) {
        if (newSessions.length > 0) setCurrentSessionId(newSessions[0].id);
        else handleNewChat();
      }
    }
  };

  const handleDeleteCurrentChat = () => {
    if (messages.length === 0) return;
    if (window.confirm("Are you sure you want to clear this chat? This cannot be undone.")) {
      const newSessions = sessions.filter(s => s.id !== currentSessionId);
      setSessions(newSessions);
      handleNewChat();
    }
  };

  const handleSend = async (text: string, image?: string) => {
    // 1. Check Limits & Tokens
    const isLimited = subscription === SubscriptionPlan.FREE || subscription === SubscriptionPlan.NO_ADS;
    let usingToken = false;

    if (isLimited && usage.count >= DAILY_LIMIT) {
      if (tokens > 0) {
        if (window.confirm(`Daily limit reached. Use 1 Token for a Fast Solution? (Balance: ${tokens})`)) {
          setTokens(prev => prev - 1);
          usingToken = true;
        } else {
          setIsPremiumModalOpen(true);
          return;
        }
      } else {
        setIsPremiumModalOpen(true);
        return;
      }
    }

    // 2. Add User Message
    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: text,
      image,
      timestamp: Date.now(),
    };

    updateSessionWithMessages([...messages, userMessage]);
    
    // 3. Increment Usage (only if not using token)
    if (!usingToken) {
      setUsage(prev => ({ ...prev, count: prev.count + 1 }));
    }
    
    setIsLoading(true);

    const topicName = selectedTopic ? MATH_TOPICS.find(t => t.id === selectedTopic)?.name : undefined;
    const isPro = subscription === SubscriptionPlan.PRO;

    try {
      const solution = await solveMathProblem(text, image, language, isPro, topicName);
      
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: solution,
        timestamp: Date.now(),
      };
      
      updateSessionWithMessages([...messages, userMessage, botMessage]);
    } catch (error) {
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'model',
        content: "I encountered an error trying to solve that. Please try again or check your internet connection.",
        timestamp: Date.now(),
        isError: true
      };
      updateSessionWithMessages([...messages, userMessage, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const updateSessionWithMessages = (newMessages: Message[]) => {
    setSessions(prevSessions => {
      const existingSessionIndex = prevSessions.findIndex(s => s.id === currentSessionId);
      
      if (existingSessionIndex >= 0) {
        const updatedSessions = [...prevSessions];
        updatedSessions[existingSessionIndex] = {
          ...updatedSessions[existingSessionIndex],
          messages: newMessages,
          timestamp: Date.now()
        };
        const session = updatedSessions.splice(existingSessionIndex, 1)[0];
        updatedSessions.unshift(session);
        return updatedSessions;
      } else {
        const firstUserMsg = newMessages.find(m => m.role === 'user');
        const titleText = firstUserMsg ? firstUserMsg.content : "New Calculation";
        const title = titleText.length > 30 ? titleText.slice(0, 30) + '...' : titleText;

        const newSession: Session = {
          id: currentSessionId,
          title,
          messages: newMessages,
          timestamp: Date.now()
        };
        return [newSession, ...prevSessions];
      }
    });
  };

  const showAd = subscription === SubscriptionPlan.FREE;

  return (
    <div className="flex flex-col h-full relative overflow-hidden">
      <Header 
        language={language} 
        setLanguage={setLanguage} 
        onToggleHistory={() => setIsHistoryOpen(true)}
        onNewChat={handleNewChat}
        onDeleteCurrentChat={handleDeleteCurrentChat}
        hasMessages={messages.length > 0}
      />

      <HistoryDrawer 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={setCurrentSessionId}
        onDeleteSession={handleDeleteSession}
        onNewChat={handleNewChat}
        user={user}
        onLogin={handleLogin}
        onLogout={handleLogout}
        usage={usage}
        subscription={subscription}
        onUpgradeClick={() => setIsPremiumModalOpen(true)}
        tokens={tokens}
      />

      <PremiumModal 
        isOpen={isPremiumModalOpen}
        onClose={() => setIsPremiumModalOpen(false)}
        onSelectPlan={handleUpgrade}
        currentPlan={subscription}
        onBuyTokens={handleBuyTokens}
        onWatchAd={handleWatchAd}
      />

      {isWatchingAd && (
        <RewardVideo 
          onComplete={handleAdComplete} 
          onClose={() => setIsWatchingAd(false)} 
        />
      )}

      <div 
        ref={chatContainerRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto w-full max-w-3xl mx-auto scroll-smooth pt-20 pb-32 px-4"
      >
        {messages.length === 0 ? (
          <div className="flex flex-col items-center animate-in fade-in slide-in-from-bottom-5 duration-700">
            {/* Hero Section */}
            <div className="mt-8 mb-10 text-center">
              <div className="inline-flex items-center justify-center p-4 bg-white rounded-3xl shadow-xl shadow-indigo-100 mb-6 relative">
                <div className="absolute inset-0 bg-gradient-to-tr from-indigo-50 to-violet-50 rounded-3xl opacity-50"></div>
                <GraduationCap className="w-12 h-12 text-indigo-600 relative z-10" strokeWidth={1.5} />
                <Sparkles className="w-5 h-5 text-amber-400 absolute top-3 right-3 animate-pulse" fill="currentColor" />
              </div>
              <h2 className="text-3xl font-bold text-slate-800 mb-3 tracking-tight">
                Hey, {user ? user.name.split(' ')[0] : 'Scholar'}! <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">MathGenius</span> here.
              </h2>
              <p className="text-slate-500 max-w-sm mx-auto text-lg leading-relaxed">
                What problem are we cracking today?
              </p>
              {subscription === SubscriptionPlan.FREE && (
                 <div className="mt-3 inline-block bg-slate-100 text-slate-500 text-xs font-semibold px-3 py-1 rounded-full">
                   {Math.max(0, DAILY_LIMIT - usage.count)} free solves left today
                 </div>
              )}
            </div>

            {/* Quick Suggestions */}
            <div className="w-full mb-10">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2 text-center">Quick Start</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SUGGESTIONS.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSend(suggestion)}
                    className="group bg-white hover:bg-indigo-50/50 border border-slate-200/60 hover:border-indigo-200 p-4 rounded-2xl shadow-sm hover:shadow-md transition-all text-left flex items-center justify-between"
                  >
                    <span className="text-slate-600 text-sm font-medium truncate pr-4">{suggestion}</span>
                    <div className="bg-slate-50 group-hover:bg-white p-1.5 rounded-full text-slate-300 group-hover:text-indigo-500 transition-colors">
                      <ChevronRight size={14} />
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Topics Grid */}
            <div className="w-full">
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4 px-2 text-center">Explore Topics</p>
              <div className="flex flex-wrap gap-2 justify-center">
                {MATH_TOPICS.map((topic) => (
                  <button 
                    key={topic.id} 
                    onClick={() => setSelectedTopic(topic.id)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all transform active:scale-95 shadow-sm hover:shadow ${
                      selectedTopic === topic.id 
                        ? 'ring-2 ring-offset-2 ring-indigo-500 ' + topic.color 
                        : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300 hover:text-indigo-600'
                    }`}
                  >
                    {topic.name}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {messages.map((msg) => (
              <ChatMessage 
                key={msg.id} 
                message={msg} 
                onFeedback={handleFeedback}
              />
            ))}
            {isLoading && (
              <div className="flex justify-start animate-in fade-in duration-300">
                 <div className="flex items-end gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center shadow-sm">
                    <Sparkles size={16} className="text-emerald-600" />
                  </div>
                  <div className="bg-white px-5 py-4 rounded-2xl rounded-bl-sm shadow-sm border border-slate-100">
                    <div className="flex gap-1.5">
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                      <div className="w-2 h-2 bg-indigo-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                    </div>
                  </div>
                 </div>
              </div>
            )}
            <div ref={messagesEndRef} className="h-4" />
          </div>
        )}
      </div>

      {showAd && !isPremiumModalOpen && (
        <div className="fixed bottom-20 left-0 right-0 z-30 pointer-events-auto">
          <AdBanner onUpgrade={() => setIsPremiumModalOpen(true)} />
        </div>
      )}

      {showScrollButton && (
        <button
          onClick={() => scrollToBottom()}
          className="fixed bottom-36 right-6 bg-slate-800/90 backdrop-blur text-white p-3 rounded-full shadow-xl shadow-slate-300 z-30 hover:bg-slate-700 transition-all animate-in slide-in-from-bottom-10"
        >
          <ArrowDown size={20} />
        </button>
      )}

      <ChatInput 
        onSend={handleSend} 
        isLoading={isLoading} 
        language={language}
        selectedTopic={selectedTopic}
        onSelectTopic={setSelectedTopic}
      />
      
      <style>{`
        .pb-safe {
          padding-bottom: env(safe-area-inset-bottom, 1rem);
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 4px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background-color: #e2e8f0;
          border-radius: 4px;
        }
      `}</style>
    </div>
  );
};

export default App;
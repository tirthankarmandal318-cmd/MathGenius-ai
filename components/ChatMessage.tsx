import React from 'react';
import { Message } from '../types';
import MathRenderer from './MathRenderer';
import { User, Sparkles, AlertCircle, ThumbsUp, ThumbsDown } from 'lucide-react';

interface ChatMessageProps {
  message: Message;
  onFeedback: (messageId: string, type: 'up' | 'down') => void;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, onFeedback }) => {
  const isUser = message.role === 'user';
  const isError = message.isError;
  const hasContent = message.content && message.content.trim().length > 0;

  return (
    <div className={`flex w-full mb-8 ${isUser ? 'justify-end' : 'justify-start'}`}>
      <div className={`flex max-w-[90%] md:max-w-[80%] ${isUser ? 'flex-row-reverse' : 'flex-row'} items-end gap-3`}>
        
        {/* Avatar */}
        <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center shadow-sm ${
          isUser 
            ? 'bg-indigo-100 text-indigo-600' 
            : isError 
              ? 'bg-red-100 text-red-600' 
              : 'bg-emerald-100 text-emerald-600'
        }`}>
          {isUser ? <User size={16} strokeWidth={2.5} /> : isError ? <AlertCircle size={16} /> : <Sparkles size={16} strokeWidth={2.5} />}
        </div>

        {/* Bubble */}
        <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'} flex-1 min-w-0`}>
          <div 
            className={`px-5 py-4 shadow-sm backdrop-blur-sm ${
              isUser 
                ? 'bg-gradient-to-br from-indigo-600 to-violet-600 text-white rounded-2xl rounded-br-sm shadow-indigo-200' 
                : isError 
                  ? 'bg-red-50 border border-red-100 text-red-800 rounded-2xl rounded-bl-sm'
                  : 'bg-white/90 border border-white/50 text-slate-800 rounded-2xl rounded-bl-sm shadow-[0_2px_8px_rgba(0,0,0,0.04)]'
            }`}
          >
            {message.image && (
              <div className={`-mx-1 ${hasContent ? 'mb-4' : ''}`}>
                <img 
                  src={message.image} 
                  alt="User upload" 
                  className="max-h-60 rounded-xl border border-white/20 object-contain bg-black/5"
                />
              </div>
            )}
            
            {isUser ? (
              hasContent && <p className="whitespace-pre-wrap leading-relaxed">{message.content}</p>
            ) : (
              <div className="flex flex-col gap-2">
                <MathRenderer content={message.content} />
                
                {/* Feedback Controls */}
                {!isError && (
                  <div className="flex items-center justify-between pt-3 mt-1 border-t border-slate-100/80">
                    <span className="text-[10px] text-slate-400 font-medium">Was this helpful?</span>
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={() => onFeedback(message.id, 'up')}
                        className={`p-1.5 rounded-lg transition-all ${
                          message.feedback === 'up' 
                            ? 'bg-emerald-100 text-emerald-600' 
                            : 'text-slate-400 hover:bg-slate-100 hover:text-emerald-600'
                        }`}
                        title="Helpful"
                      >
                        <ThumbsUp size={14} fill={message.feedback === 'up' ? "currentColor" : "none"} />
                      </button>
                      <button 
                        onClick={() => onFeedback(message.id, 'down')}
                        className={`p-1.5 rounded-lg transition-all ${
                          message.feedback === 'down' 
                            ? 'bg-rose-100 text-rose-600' 
                            : 'text-slate-400 hover:bg-slate-100 hover:text-rose-600'
                        }`}
                        title="Not helpful"
                      >
                        <ThumbsDown size={14} fill={message.feedback === 'down' ? "currentColor" : "none"} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
          <span className={`text-[10px] font-medium mt-1.5 px-1 ${isUser ? 'text-indigo-300' : 'text-slate-400'}`}>
            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
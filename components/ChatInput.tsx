import React, { useState, useRef, useEffect } from 'react';
import { Send, Image as ImageIcon, X, Mic, MicOff, BookOpen, ChevronDown, Paperclip } from 'lucide-react';
import { Language } from '../types';
import { MATH_TOPICS } from '../constants';

interface ChatInputProps {
  onSend: (text: string, image?: string) => void;
  isLoading: boolean;
  language: Language;
  selectedTopic: string | null;
  onSelectTopic: (topicId: string | null) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSend, isLoading, language, selectedTopic, onSelectTopic }) => {
  const [text, setText] = useState('');
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [showTopics, setShowTopics] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const recognitionRef = useRef<any>(null);

  // Cleanup speech recognition on unmount
  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  const getLangCode = (lang: Language) => {
    switch (lang) {
      case Language.HINDI: return 'hi-IN';
      case Language.BANGLA: return 'bn-BD';
      default: return 'en-US';
    }
  };

  const toggleListening = () => {
    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice input is not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = getLangCode(language);
    recognition.continuous = false; // Stop after one sentence/phrase for simplicity
    recognition.interimResults = false;

    recognition.onstart = () => setIsListening(true);
    
    recognition.onend = () => setIsListening(false);
    
    recognition.onerror = (event: any) => {
      console.error("Speech recognition error", event.error);
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setText(prev => {
        const newText = prev + (prev && !prev.endsWith(' ') ? ' ' : '') + transcript;
        setTimeout(() => {
          if (textareaRef.current) {
            textareaRef.current.style.height = 'auto';
            textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`;
          }
        }, 0);
        return newText;
      });
    };

    recognitionRef.current = recognition;
    recognition.start();
  };

  const handleSend = () => {
    if ((!text.trim() && !imagePreview) || isLoading) return;
    onSend(text, imagePreview || undefined);
    setText('');
    setImagePreview(null);
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const removeImage = () => {
    setImagePreview(null);
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setText(e.target.value);
    e.target.style.height = 'auto';
    e.target.style.height = `${Math.min(e.target.scrollHeight, 120)}px`;
  };

  const currentTopicName = selectedTopic ? MATH_TOPICS.find(t => t.id === selectedTopic)?.name : null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 pb-safe pointer-events-none">
      
      {/* Topic Selection Drawer */}
      {showTopics && (
        <div className="absolute bottom-full left-0 right-0 mx-auto max-w-3xl mb-4 pointer-events-auto px-4">
          <div className="bg-white/90 backdrop-blur-xl border border-white/50 p-4 shadow-2xl rounded-2xl animate-in slide-in-from-bottom-5 fade-in duration-200">
             <div className="flex items-center justify-between mb-3 px-1">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider flex items-center gap-2">
                  <BookOpen size={14} /> Select Topic
                </span>
                <button onClick={() => setShowTopics(false)} className="bg-slate-100 hover:bg-slate-200 text-slate-500 p-1 rounded-full transition-colors">
                  <X size={14} />
                </button>
             </div>
             <div className="flex flex-wrap gap-2 max-h-48 overflow-y-auto custom-scrollbar">
              {MATH_TOPICS.map((topic) => (
                <button
                  key={topic.id}
                  onClick={() => {
                    onSelectTopic(topic.id);
                    setShowTopics(false);
                  }}
                  className={`px-3 py-2 rounded-xl text-xs font-semibold transition-all border shadow-sm ${
                    selectedTopic === topic.id
                      ? `${topic.color} ring-2 ring-offset-1 ring-indigo-200 border-transparent`
                      : 'bg-white text-slate-600 border-slate-200 hover:border-indigo-300 hover:shadow-md'
                  }`}
                >
                  {topic.name}
                </button>
              ))}
             </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-3xl px-4 pb-4 pt-2">
        <div className="pointer-events-auto bg-white/90 backdrop-blur-xl border border-white/50 shadow-[0_8px_32px_rgba(0,0,0,0.12)] rounded-[2rem] p-2 transition-all">
          
          {/* Preview Area */}
          {(imagePreview || selectedTopic) && (
            <div className="flex gap-2 mb-2 px-2 pt-1 animate-in slide-in-from-bottom-2 fade-in">
              {imagePreview && (
                <div className="relative group">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="h-14 w-auto rounded-xl border border-slate-200 shadow-sm"
                  />
                  <button 
                    onClick={removeImage}
                    className="absolute -top-2 -right-2 bg-slate-800 text-white rounded-full p-1 shadow-md hover:bg-slate-700 transition-transform hover:scale-110"
                  >
                    <X size={10} />
                  </button>
                </div>
              )}
              
              {selectedTopic && !showTopics && (
                 <div className="flex items-center self-center text-xs font-bold text-indigo-600 bg-indigo-50 border border-indigo-100 pl-3 pr-2 py-1.5 rounded-full shadow-sm">
                    {currentTopicName}
                    <button onClick={() => onSelectTopic(null)} className="ml-2 text-indigo-400 hover:text-indigo-800 p-0.5 rounded-full hover:bg-indigo-100 transition-colors">
                      <X size={12} />
                    </button>
                 </div>
              )}
            </div>
          )}

          <div className="flex items-end gap-2">
            
            <div className="flex gap-1 pl-1">
              <button
                onClick={() => setShowTopics(!showTopics)}
                className={`p-3 rounded-full transition-all flex-shrink-0 ${
                  showTopics || selectedTopic 
                    ? 'bg-indigo-100 text-indigo-600' 
                    : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-50'
                }`}
                title="Select Topic"
                disabled={isLoading}
              >
                <BookOpen size={20} />
              </button>

              <button
                onClick={() => fileInputRef.current?.click()}
                className="p-3 text-slate-400 hover:text-indigo-600 hover:bg-slate-50 rounded-full transition-all flex-shrink-0"
                title="Upload image"
                disabled={isLoading}
              >
                <Paperclip size={20} />
              </button>
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                accept="image/*" 
                className="hidden" 
              />
            </div>

            <textarea
              ref={textareaRef}
              value={text}
              onChange={handleInput}
              onKeyDown={handleKeyDown}
              placeholder={isListening ? "Listening..." : "Ask anything..."}
              className="flex-1 bg-transparent border-0 focus:ring-0 text-slate-800 placeholder:text-slate-400 resize-none py-3 px-2 max-h-[120px] text-base min-w-[0]"
              rows={1}
              disabled={isLoading}
            />

            <div className="flex gap-1 pr-1">
              <button
                onClick={toggleListening}
                className={`p-3 rounded-full transition-all flex-shrink-0 ${
                  isListening 
                    ? 'bg-red-500 text-white shadow-lg shadow-red-200 animate-pulse' 
                    : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-50'
                }`}
                title="Voice input"
                disabled={isLoading}
              >
                {isListening ? <MicOff size={20} /> : <Mic size={20} />}
              </button>

              <button
                onClick={handleSend}
                disabled={isLoading || (!text.trim() && !imagePreview)}
                className={`p-3 rounded-full flex-shrink-0 transition-all transform active:scale-95 ${
                  isLoading || (!text.trim() && !imagePreview)
                    ? 'bg-slate-100 text-slate-300 cursor-not-allowed'
                    : 'bg-gradient-to-tr from-indigo-600 to-violet-600 text-white shadow-lg shadow-indigo-200 hover:shadow-indigo-300 hover:-translate-y-0.5'
                }`}
              >
                <Send size={20} className={isLoading ? "opacity-0" : "ml-0.5"} />
                {isLoading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  </div>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInput;
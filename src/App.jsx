import React, { useState, useEffect, useRef } from 'react';
import { useChat } from './hooks/useChat';
import { Send, User, Bot, AlertCircle } from 'lucide-react';

export default function App() {
  const { messages, send, isLoading } = useChat();
  const [input, setInput] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleForm = (e) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    send(input);
    setInput('');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-100 p-4 font-sans">
      <div className="flex flex-col w-full max-w-3xl mx-auto bg-white shadow-xl rounded-xl overflow-hidden h-full border border-gray-200">
        
        {/* Header */}
        <div className="bg-slate-800 p-4 text-white flex items-center gap-3">
          <div className="p-2 bg-blue-500 rounded-lg">
            <Bot size={20} className="text-white" />
          </div>
          <div>
            <h1 className="font-semibold text-lg">StayEase AI Assistant</h1>
            <p className="text-xs text-slate-400">Powered by LangGraph Agent</p>
          </div>
        </div>

        {/* Chat Window */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                  msg.role === 'user' ? 'bg-blue-600 shadow-md' : 'bg-gray-200 shadow-sm'
                }`}>
                  {msg.role === 'user' ? <User size={16} color="white" /> : <Bot size={16} />}
                </div>
                <div className={`p-3 rounded-2xl shadow-sm ${
                  msg.role === 'user' ? 'bg-blue-600 text-white rounded-tr-none' : 'bg-gray-100 text-gray-800 rounded-tl-none'
                }`}>
                  <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.content}</p>
                  {msg.requires_human && (
                    <div className="mt-3 flex items-start gap-2 p-2 bg-amber-50 border border-amber-200 rounded text-amber-800 text-xs shadow-inner">
                      <AlertCircle size={14} className="shrink-0" />
                      <span>Note: A human agent has been requested to assist you.</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center animate-pulse">
                <Bot size={16} />
              </div>
              <div className="p-3 bg-gray-100 rounded-2xl rounded-tl-none flex gap-1">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
              </div>
            </div>
          )}
          <div ref={scrollRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleForm} className="p-4 border-t border-gray-100 flex gap-2 bg-gray-50">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Search properties, ask for details or book your stay..."
            disabled={isLoading}
            className="flex-1 bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 transition-all placeholder:text-gray-400"
          />
          <button
            type="submit"
            disabled={isLoading || !input.trim()}
            className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 active:scale-95 transition-all shadow-md disabled:bg-gray-400 disabled:shadow-none shrink-0"
          >
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
}

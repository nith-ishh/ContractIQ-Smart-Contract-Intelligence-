import React, { useState } from 'react';
import { MessageSquare, Send, Bookmark, FileText, Bot, User } from 'lucide-react';
import { api } from '../api';

export default function ChatPage({ contracts = [], onSelectContract }) {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState([
    {
      sender: 'bot',
      text: 'Hello! I am ContractIQ local conversational assistant. Ask me about risk factors, liquidated damages, invoice aging, or cascading Digital Twin exposures. Every response cites exact source clauses.',
      sources: []
    }
  ]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!query.trim() || loading) return;

    const userText = query;
    setQuery('');
    setMessages(prev => [...prev, { sender: 'user', text: userText, sources: [] }]);
    setLoading(true);

    try {
      const res = await api.chatQuery({ query: userText });
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: res.data.answer,
          sources: res.data.sources || []
        }
      ]);
    } catch (err) {
      console.error("Chat error", err);
      setMessages(prev => [
        ...prev,
        {
          sender: 'bot',
          text: 'Error processing local query. Please try asking about penalties, overdue invoices, or Digital Twin cascades.',
          sources: []
        }
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Ask ContractIQ — Local Intelligence Assistant</h2>
          <p className="text-xs text-slate-400 mt-1">
            Intent parsing & semantic search over local clause embeddings. Zero cloud API calls — 100% explainable evidence citations.
          </p>
        </div>
      </div>

      {/* Chat Messages Container */}
      <div className="glass-panel rounded-2xl border border-slate-800 h-[500px] flex flex-col overflow-hidden">
        <div className="flex-1 p-5 overflow-y-auto space-y-4">
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex items-start space-x-3 ${m.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {m.sender === 'bot' && (
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className={`max-w-2xl rounded-xl p-4 text-xs ${
                m.sender === 'user'
                  ? 'bg-cyan-600 text-white rounded-tr-none font-medium'
                  : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
              }`}>
                <p className="leading-relaxed whitespace-pre-wrap">{m.text}</p>

                {/* Sources / Evidence Citations */}
                {m.sources && m.sources.length > 0 && (
                  <div className="mt-3 pt-2.5 border-t border-slate-800 space-y-2">
                    <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-wider block">
                      Cited Source Evidence:
                    </span>
                    {m.sources.map((src, sIdx) => (
                      <div key={sIdx} className="p-2 rounded bg-slate-950/80 border border-slate-800 text-[11px] text-slate-300">
                        <div className="flex items-center justify-between text-cyan-400 font-semibold mb-1">
                          <span>{src.contract_name}</span>
                          <span className="font-mono text-[10px] text-slate-400">Page {src.page_number} ({src.clause_number})</span>
                        </div>
                        <p className="italic text-slate-400">"{src.text}"</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {m.sender === 'user' && (
                <div className="w-8 h-8 rounded-lg bg-slate-800 text-slate-300 flex items-center justify-center flex-shrink-0">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
              <Bot className="w-4 h-4 text-cyan-400 animate-spin" />
              <span>Matching clause embeddings offline...</span>
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-slate-800 bg-slate-900/60 flex items-center space-x-2">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask about penalties, invoice aging, or Digital Twin cascades..."
            className="flex-1 bg-slate-950 border border-slate-800 text-slate-200 text-xs rounded-xl px-4 py-3 focus:border-cyan-400 outline-none"
          />
          <button
            type="submit"
            disabled={loading || !query.trim()}
            className="px-4 py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 flex items-center justify-center transition-all"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>

    </div>
  );
}

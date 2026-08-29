import React, { useState, useEffect, useRef } from 'react';
import { 
  FileText, CheckCircle, AlertCircle, Filter, DollarSign, Zap, AlertTriangle, RefreshCw
} from 'lucide-react';

export default function DocumentViewer({ contract, highlightedClauseId }) {
  const containerRef = useRef(null);
  const [selectedCategory, setSelectedCategory] = useState('all');

  useEffect(() => {
    if (highlightedClauseId && containerRef.current) {
      const el = containerRef.current.querySelector(`#clause-${highlightedClauseId}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }
  }, [highlightedClauseId]);

  if (!contract) {
    return (
      <div className="glass-panel rounded-xl p-8 border border-slate-800 flex flex-col items-center justify-center text-slate-500 h-96">
        <FileText className="w-12 h-12 mb-3 text-slate-600" />
        <p className="text-sm font-medium">Select or upload a contract to view extracted NLP single-word entities.</p>
      </div>
    );
  }

  const clauses = contract.clauses || [];
  
  const filteredClauses = selectedCategory === 'all'
    ? clauses
    : clauses.filter(c => c.category === selectedCategory);

  const categories = [
    { id: 'all', label: 'All Single-Word Terms' },
    { id: 'payment', label: 'Payment' },
    { id: 'service', label: 'Service / SLA' },
    { id: 'penalty', label: 'Penalties' },
    { id: 'renewal', label: 'Renewal' },
    { id: 'termination', label: 'Termination' },
  ];

  return (
    <div className="glass-panel rounded-2xl border border-slate-800 flex flex-col h-[760px] overflow-hidden shadow-2xl">
      {/* Header */}
      <div className="p-4 border-b border-slate-800 bg-slate-900/90 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <FileText className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold text-slate-100 truncate">{contract.name}</h3>
          </div>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-950 px-3 py-1 rounded-full border border-cyan-800 font-semibold">
            {filteredClauses.length} NLP Word Terms
          </span>
        </div>

        {/* Category Filter Chips */}
        <div className="flex items-center space-x-1.5 overflow-x-auto text-[11px] pb-1">
          <Filter className="w-3.5 h-3.5 text-slate-500 mr-1 flex-shrink-0" />
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-3 py-1 rounded-lg font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat.id
                  ? 'bg-cyan-500 text-slate-950 font-bold shadow-md shadow-cyan-500/20'
                  : 'bg-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Clean NLP Single-Word Entity Cards View */}
      <div ref={containerRef} className="flex-1 overflow-y-auto p-5 space-y-3 font-sans text-xs leading-relaxed text-slate-200">
        {filteredClauses.map((c) => {
          const isHighlighted = highlightedClauseId === c.id;
          const isRisk = c.risk_points > 0;
          const sw = c.single_words || c.fact_summary || {};

          let categoryBadge = "bg-cyan-950 text-cyan-400 border-cyan-800";
          let icon = <CheckCircle className="w-4 h-4 text-cyan-400" />;

          if (c.category === 'payment') {
            categoryBadge = "bg-emerald-950 text-emerald-400 border-emerald-800";
            icon = <DollarSign className="w-4 h-4 text-emerald-400" />;
          } else if (c.category === 'penalty') {
            categoryBadge = "bg-rose-950 text-rose-400 border-rose-800";
            icon = <AlertTriangle className="w-4 h-4 text-rose-400" />;
          } else if (c.category === 'renewal' || c.category === 'termination') {
            categoryBadge = "bg-amber-950 text-amber-400 border-amber-800";
            icon = <RefreshCw className="w-4 h-4 text-amber-400" />;
          } else if (c.category === 'service') {
            categoryBadge = "bg-cyan-950 text-cyan-400 border-cyan-800";
            icon = <Zap className="w-4 h-4 text-cyan-400" />;
          }

          return (
            <div
              key={c.id}
              id={`clause-${c.id}`}
              className={`p-4 rounded-xl border transition-all duration-300 space-y-3 ${
                isHighlighted
                  ? 'bg-amber-950/40 border-amber-400 shadow-xl ring-2 ring-amber-400/80 scale-[1.01]'
                  : isRisk
                  ? 'bg-slate-900/90 border-slate-800 hover:border-slate-700'
                  : 'bg-slate-900/50 border-slate-800/80'
              }`}
            >
              {/* Meta & Obligation Keyword Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-800 text-slate-300 border border-slate-700">
                    Page {c.page_number} • {c.clause_number}
                  </span>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold uppercase border ${categoryBadge}`}>
                    {sw.category || c.category}
                  </span>
                </div>

                <div className="flex items-center space-x-1.5 text-sm font-bold text-white">
                  {icon}
                  <span>{sw.obligation || c.clause_text}</span>
                </div>
              </div>

              {/* Single-Word Key Entity Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] font-mono">
                <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-900 flex flex-col">
                  <span className="text-slate-500 text-[9px] uppercase font-semibold">Party</span>
                  <span className="text-slate-200 font-bold mt-0.5 truncate">{sw.party || 'Customer'}</span>
                </div>

                <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-900 flex flex-col">
                  <span className="text-slate-500 text-[9px] uppercase font-semibold">Amount / Target</span>
                  <span className="text-emerald-400 font-bold mt-0.5 truncate">{sw.amount || 'N/A'}</span>
                </div>

                <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-900 flex flex-col">
                  <span className="text-slate-500 text-[9px] uppercase font-semibold">Timeframe</span>
                  <span className="text-amber-400 font-bold mt-0.5 truncate">{sw.timeframe || 'Standard'}</span>
                </div>

                <div className="p-2 rounded-lg bg-slate-950/80 border border-slate-900 flex flex-col">
                  <span className="text-slate-500 text-[9px] uppercase font-semibold">Rule</span>
                  <span className="text-rose-400 font-bold mt-0.5 truncate">{sw.rule || 'Enforcement'}</span>
                </div>
              </div>
            </div>
          );
        })}

        {filteredClauses.length === 0 && (
          <div className="text-center py-8 text-slate-500 font-sans text-xs">
            No single-word terms found under the selected category.
          </div>
        )}
      </div>
    </div>
  );
}

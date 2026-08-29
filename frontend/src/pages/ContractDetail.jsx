import React, { useState } from 'react';
import { 
  ShieldAlert, FileText, CheckCircle2, AlertTriangle, 
  IndianRupee, Calendar, ExternalLink, Bookmark, Cpu, AlertCircle, Clock, UserCheck, Shield
} from 'lucide-react';
import DocumentViewer from '../components/DocumentViewer';
import RiskBadge from '../components/RiskBadge';
import IntegrityCard from '../components/IntegrityCard';

export default function ContractDetail({ contract, onSelectContract }) {
  const [highlightedId, setHighlightedId] = useState(null);
  const [obligationFilter, setObligationFilter] = useState('all');

  if (!contract) {
    return (
      <div className="text-center py-12 text-slate-500 font-sans text-xs">
        No contract selected. Please upload a contract document to begin.
      </div>
    );
  }

  const riskScore = contract.risk_score?.total_score || 0;
  const breakdown = contract.risk_score?.breakdown || [];
  const obligations = contract.obligations || [];

  const filteredObligations = obligationFilter === 'all' 
    ? obligations 
    : obligations.filter(o => {
        if (obligationFilter === 'payment') return o.obligation_type === 'payment';
        if (obligationFilter === 'service') return o.obligation_type === 'service';
        return o.obligation_type === obligationFilter;
      });

  return (
    <div className="space-y-6">
      
      {/* Executive Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-3 mb-1">
            <span className="text-xs font-mono text-cyan-400 font-semibold uppercase">{contract.contract_type}</span>
            <RiskBadge score={riskScore} level={contract.risk_score?.risk_level} />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">{contract.name}</h1>
          <p className="text-xs text-slate-400 mt-1 font-mono">Parties: {contract.parties?.join(' ↔ ')}</p>
        </div>

        <div className="flex items-center space-x-3">
          <span className="text-xs text-slate-400 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800 font-mono">
            Uploaded: {contract.upload_date}
          </span>
        </div>
      </div>

      {/* Split View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: NLP Single-Word Cards (6 cols) */}
        <div className="lg:col-span-6">
          <DocumentViewer contract={contract} highlightedClauseId={highlightedId} />
        </div>

        {/* Right Column: NLP Single-Word Entity Table & Deterministic Risk (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Integrity Card */}
          <IntegrityCard integrity={contract.integrity} />

          {/* Risk Rubric Math */}
          <div className="glass-panel rounded-xl p-5 border border-slate-800">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <ShieldAlert className="w-4 h-4 text-rose-400" />
                <h3 className="text-sm font-bold text-slate-200">Deterministic Risk Rubric Math</h3>
              </div>
              <span className="text-xs font-bold text-rose-400 font-mono">{riskScore}/100</span>
            </div>

            <div className="space-y-2.5">
              {breakdown.map((item, idx) => (
                <div
                  key={idx}
                  onClick={() => {
                    const matchedClause = contract.clauses?.find(c => c.clause_text.includes(item.evidence) || c.page_number === item.page_number);
                    if (matchedClause) setHighlightedId(matchedClause.id);
                  }}
                  className="p-3 rounded-lg bg-slate-900/80 border border-slate-800/80 hover:border-amber-500/50 cursor-pointer transition-colors"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-bold text-slate-200">{item.label}</span>
                    <span className="px-2 py-0.5 rounded font-mono font-bold bg-rose-950 text-rose-400 border border-rose-800">
                      +{item.points} pts
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1 line-clamp-2 italic">
                    "{item.evidence}"
                  </p>
                  <div className="mt-2 text-[10px] text-cyan-400 font-mono font-semibold flex items-center">
                    <Bookmark className="w-3 h-3 mr-1" />
                    Page {item.page_number} Citation (Click to scroll & highlight)
                  </div>
                </div>
              ))}

              {breakdown.length === 0 && (
                <p className="text-xs text-emerald-400 py-2">No elevated risk factors detected under rubric.</p>
              )}
            </div>
          </div>

          {/* Clean NLP Single-Word Entity Table */}
          <div className="glass-panel rounded-xl p-5 border border-slate-800">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <h3 className="text-sm font-bold text-slate-200">Extracted NLP Single-Word Table</h3>
              </div>

              <div className="flex items-center space-x-1 text-[11px]">
                <button
                  onClick={() => setObligationFilter('all')}
                  className={`px-2.5 py-1 rounded font-semibold ${obligationFilter === 'all' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400'}`}
                >
                  All
                </button>
                <button
                  onClick={() => setObligationFilter('payment')}
                  className={`px-2.5 py-1 rounded font-semibold ${obligationFilter === 'payment' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400'}`}
                >
                  Payment
                </button>
                <button
                  onClick={() => setObligationFilter('service')}
                  className={`px-2.5 py-1 rounded font-semibold ${obligationFilter === 'service' ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'text-slate-400'}`}
                >
                  Service
                </button>
              </div>
            </div>

            {/* Obligation Single-Word Summary Table */}
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-slate-900/90 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
                  <tr>
                    <th className="py-2.5 px-3">Category</th>
                    <th className="py-2.5 px-3">Obligation</th>
                    <th className="py-2.5 px-3">Amount / Target</th>
                    <th className="py-2.5 px-3">Timeframe</th>
                    <th className="py-2.5 px-3">Party</th>
                    <th className="py-2.5 px-3">Citation</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 font-mono text-[11px]">
                  {filteredObligations.map((obl) => {
                    const sw = obl.single_words || {};

                    return (
                      <tr
                        key={obl.id}
                        onClick={() => setHighlightedId(obl.clause_id)}
                        className="hover:bg-slate-900/60 cursor-pointer transition-colors"
                      >
                        <td className="py-3 px-3">
                          <span className="px-2 py-0.5 rounded text-[10px] uppercase font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
                            {sw.category || obl.obligation_type}
                          </span>
                        </td>
                        <td className="py-3 px-3 font-bold text-white font-sans">
                          {sw.obligation || obl.title}
                        </td>
                        <td className="py-3 px-3 text-emerald-400 font-bold">
                          {sw.amount || obl.amount_display}
                        </td>
                        <td className="py-3 px-3 text-amber-400 font-semibold">
                          {sw.timeframe || obl.timeframe}
                        </td>
                        <td className="py-3 px-3 text-slate-300">
                          {sw.party || obl.responsible_party}
                        </td>
                        <td className="py-3 px-3 text-cyan-400 font-semibold hover:underline">
                          Page {obl.page_number} →
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>

              {filteredObligations.length === 0 && (
                <div className="text-center py-6 text-slate-500 font-sans text-xs">
                  No terms found under the selected category.
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}

import React from 'react';
import { 
  FileText, ShieldAlert, CheckCircle2, Clock, AlertTriangle, 
  IndianRupee, TrendingUp, Cpu, Network, FileCheck, ArrowRight, Layers
} from 'lucide-react';
import RiskBadge from '../components/RiskBadge';

export default function Dashboard({ contracts = [], complianceSummary, onSelectContract, onNavigate, setActiveTab }) {
  const nav = onNavigate || setActiveTab || (() => {});
  const totalContracts = contracts.length;
  const highRiskContracts = contracts.filter(c => (c.risk_score?.total_score || 0) >= 45).length;
  
  // Calculate REAL Overdue Exposure from complianceSummary or fallback to contracts
  const summaryExposure = complianceSummary?.summary?.total_overdue_exposure;
  const totalOverdue = summaryExposure !== undefined ? summaryExposure : contracts.reduce((acc, c) => {
    const obls = c.obligations || [];
    const overdueObls = obls.filter(o => o.status === 'overdue');
    return acc + overdueObls.reduce((sum, o) => sum + (o.amount || 0), 0);
  }, 0);

  // Calculate Real Adherence Rate from complianceSummary or fallback
  const adherenceRate = complianceSummary?.summary?.adherence_percentage ?? 100;

  return (
    <div className="space-y-6">
      
      {/* Hero 12-Stage Flow Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
        <div>
          <div className="flex items-center space-x-2 mb-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-950 text-cyan-400 border border-cyan-800">
              Active Real Contracts Portfolio
            </span>
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">
            Real Contract Risk & Obligation Intelligence
          </h1>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl font-mono">
            Analyzing {totalContracts} real uploaded contracts offline. Every number is traceable to source clause citations.
          </p>
        </div>

        <button
          onClick={() => nav('upload')}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center space-x-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer whitespace-nowrap"
        >
          <FileText className="w-4 h-4" />
          <span>Upload Another Contract</span>
        </button>
      </div>

      {/* 4 Core KPI Stat Cards derived 100% from REAL uploaded document data */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        
        {/* Active Portfolio */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Active Portfolio</span>
            <div className="p-2 rounded-lg bg-cyan-950 text-cyan-400 border border-cyan-800">
              <FileText className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-white font-mono">{totalContracts}</div>
          <p className="text-[11px] text-slate-400 mt-1">Uploaded Contracts</p>
        </div>

        {/* Elevated Risk Contracts */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Elevated Risk Contracts</span>
            <div className="p-2 rounded-lg bg-rose-950 text-rose-400 border border-rose-800">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-rose-400 font-mono">{highRiskContracts}</div>
          <p className="text-[11px] text-slate-400 mt-1">High / Critical Rubric</p>
        </div>

        {/* Total Overdue Exposure */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Total Overdue Exposure</span>
            <div className="p-2 rounded-lg bg-amber-950 text-amber-400 border border-amber-800">
              <IndianRupee className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-amber-400 font-mono">
            ₹{totalOverdue.toLocaleString()}
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {totalOverdue === 0 ? 'No Overdue Invoices' : 'Aging Overdue Invoices'}
          </p>
        </div>

        {/* Portfolio Adherence */}
        <div className="glass-panel rounded-xl p-5 border border-slate-800">
          <div className="flex items-center justify-between text-slate-400 mb-2">
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Portfolio Adherence</span>
            <div className="p-2 rounded-lg bg-emerald-950 text-emerald-400 border border-emerald-800">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
          <div className="text-2xl font-bold text-emerald-400 font-mono">{adherenceRate}%</div>
          <p className="text-[11px] text-slate-400 mt-1">Adherence Rate</p>
        </div>

      </div>

      {/* Uploaded Contracts List */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2">
            <Layers className="w-5 h-5 text-cyan-400" />
            <h3 className="text-base font-bold text-white">Uploaded Contracts List</h3>
          </div>
          <span className="text-xs font-mono text-slate-400">{totalContracts} Documents Active</span>
        </div>

        {totalContracts === 0 ? (
          <div className="text-center py-12 px-6 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-4">
            <div className="w-12 h-12 rounded-full bg-cyan-500/10 text-cyan-400 mx-auto flex items-center justify-center">
              <FileText className="w-6 h-6" />
            </div>
            <div className="max-w-md mx-auto">
              <h4 className="text-base font-bold text-white">No Contracts Uploaded Yet</h4>
              <p className="text-xs text-slate-400 mt-1">
                Upload a contract PDF or DOCX file to extract page citations, calculate deterministic risk rubric scores, and monitor compliance obligations.
              </p>
            </div>
            <button
              onClick={() => nav('upload')}
              className="px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer inline-flex items-center space-x-2"
            >
              <FileText className="w-4 h-4" />
              <span>Upload Your First Contract</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contracts.map((c) => {
              const risk = c.risk_score?.total_score || 0;
              const level = c.risk_score?.risk_level || 'Low';

              return (
                <div
                  key={c.id}
                  onClick={() => {
                    if (onSelectContract) onSelectContract(c.id);
                    nav('contract-detail');
                  }}
                  className="p-5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all space-y-3 shadow-lg"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono font-bold uppercase text-cyan-400 bg-cyan-950 px-2 py-0.5 rounded border border-cyan-800">
                      {c.contract_type || 'Contract'}
                    </span>
                    <RiskBadge score={risk} level={level} />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-white truncate">{c.name}</h4>
                    <p className="text-[11px] text-slate-400 font-mono mt-0.5 truncate">
                      Parties: {c.parties?.join(' ↔ ') || 'Parties Extracted'}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                    <span className="text-slate-400 font-mono">{c.clauses?.length || 0} Clauses</span>
                    <span className="text-cyan-400 font-semibold flex items-center hover:underline">
                      Inspect Evidence <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

    </div>
  );
}

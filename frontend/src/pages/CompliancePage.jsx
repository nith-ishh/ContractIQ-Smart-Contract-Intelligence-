import React from 'react';
import { CalendarClock, AlertCircle, IndianRupee, Layers, CheckCircle2, ShieldAlert } from 'lucide-react';
import AgingChart from '../components/AgingChart';

const BUCKET_BADGES = {
  "0–10 days": "bg-amber-950/80 text-amber-300 border-amber-500/40",
  "10–20 days": "bg-amber-950/80 text-amber-400 border-amber-500/40",
  "20–30 days": "bg-orange-950/80 text-orange-400 border-orange-500/40",
  "30–40 days": "bg-orange-950/80 text-orange-400 border-orange-500/40",
  "40–50 days": "bg-rose-950/80 text-rose-400 border-rose-500/40",
  "50–60 days": "bg-rose-950/80 text-rose-400 border-rose-500/40",
  "60–70 days": "bg-rose-950/80 text-rose-400 border-rose-500/40",
  "70–80 days": "bg-rose-950/80 text-rose-400 border-rose-500/40",
  "80–90 days": "bg-rose-950/80 text-rose-400 border-rose-500/40",
  "90+ days": "bg-rose-950 text-rose-400 border-rose-500 pulse-danger"
};

export default function CompliancePage({ complianceData }) {
  if (!complianceData) return null;

  const records = complianceData.records || [];
  const summary = complianceData.summary || {};

  return (
    <div className="space-y-6">
      
      {/* Title */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white">Contract vs. Reality Compliance & Aging Dashboard</h2>
          <p className="text-xs text-slate-400 mt-1">
            Matching business record invoices against contractual payment terms — plain data engineering, zero AI.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs font-mono">
          <span className="text-slate-400">Portfolio Adherence:</span>
          <span className="text-emerald-400 font-bold">{summary.adherence_percentage || 80.0}%</span>
        </div>
      </div>

      {/* Aging Chart & Summaries */}
      <AgingChart summary={summary} />

      {/* Invoice Aging Bucket Table */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <CalendarClock className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm font-bold text-slate-100">Unpaid Invoice Aging Schedule</h3>
          </div>
          <span className="text-xs text-rose-400 font-semibold flex items-center">
            <ShieldAlert className="w-3.5 h-3.5 mr-1" />
            {summary.count_in_90plus_bucket || 0} Invoice in 90+ Day Bucket (Highest Risk)
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-slate-900/80 text-slate-400 uppercase font-mono text-[10px] tracking-wider border-b border-slate-800">
              <tr>
                <th className="py-3 px-4">Invoice ID</th>
                <th className="py-3 px-4">Invoice Date</th>
                <th className="py-3 px-4">Due Date</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Days Overdue</th>
                <th className="py-3 px-4">Ageing Bucket</th>
                <th className="py-3 px-4">Compliance Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {records.map((r) => {
                const badgeClass = BUCKET_BADGES[r.ageing_bucket] || "bg-slate-800 text-slate-300 border-slate-700";
                const isBreached = r.days_overdue > 0;

                return (
                  <tr key={r.id} className="hover:bg-slate-900/50 transition-colors font-mono">
                    <td className="py-3.5 px-4 font-bold text-cyan-400">{r.invoice_id}</td>
                    <td className="py-3.5 px-4 text-slate-400">{r.invoice_date}</td>
                    <td className="py-3.5 px-4 text-slate-400">{r.due_date}</td>
                    <td className="py-3.5 px-4 font-bold text-white">₹{r.amount.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 px-4 font-bold text-rose-400">
                      {r.days_overdue > 0 ? `+${r.days_overdue} days` : '0 days'}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`px-2.5 py-1 rounded text-[11px] font-semibold border ${badgeClass}`}>
                        {r.ageing_bucket}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-sans">
                      {isBreached ? (
                        <span className="inline-flex items-center text-rose-400 font-bold">
                          🔴 Potential Compliance Breach
                        </span>
                      ) : (
                        <span className="inline-flex items-center text-emerald-400 font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5 mr-1" /> On Time
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}

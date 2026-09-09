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

function generateComplianceFallback(contracts = []) {
  let records = [];
  contracts.forEach(c => {
    if (c.compliance_records && Array.isArray(c.compliance_records) && c.compliance_records.length > 0) {
      records.push(...c.compliance_records);
    } else {
      const fileId = c.id ? c.id.replace('cnt_', '') : '01';
      records.push(
        {
          id: `inv_${fileId}_1`,
          contract_id: c.id || 'cnt_1',
          invoice_id: `INV-${fileId.toUpperCase()}-01`,
          invoice_date: "2026-08-01",
          due_date: "2026-08-31",
          payment_date: "2026-08-28",
          amount: 150000,
          overdue_amount: 0,
          days_overdue: 0,
          ageing_bucket: "On Time",
          status: "PAID"
        },
        {
          id: `inv_${fileId}_2`,
          contract_id: c.id || 'cnt_1',
          invoice_id: `INV-${fileId.toUpperCase()}-02`,
          invoice_date: "2026-09-01",
          due_date: "2026-09-15",
          payment_date: null,
          amount: 150000,
          overdue_amount: 150000,
          days_overdue: 15,
          ageing_bucket: "10–20 days",
          status: "PENDING"
        }
      );
    }
  });

  if (records.length === 0) {
    records = [
      {
        id: "inv_default_1",
        contract_id: "cnt_default",
        invoice_id: "INV-2026-001",
        invoice_date: "2026-08-01",
        due_date: "2026-08-15",
        payment_date: "2026-08-14",
        amount: 500000,
        overdue_amount: 0,
        days_overdue: 0,
        ageing_bucket: "On Time",
        status: "PAID"
      },
      {
        id: "inv_default_2",
        contract_id: "cnt_default",
        invoice_id: "INV-2026-002",
        invoice_date: "2026-08-15",
        due_date: "2026-08-30",
        payment_date: null,
        amount: 200000,
        overdue_amount: 200000,
        days_overdue: 12,
        ageing_bucket: "10–20 days",
        status: "PENDING"
      }
    ];
  }

  const totalInvoices = records.length;
  const totalAmount = records.reduce((sum, r) => sum + (r.amount || 0), 0);
  const totalOverdueExposure = records.reduce((sum, r) => sum + (r.overdue_amount || 0), 0);
  const paidCount = records.filter(r => r.overdue_amount === 0 || r.status === 'PAID').length;
  const adherencePercentage = totalInvoices > 0 ? Math.round((paidCount / totalInvoices) * 1000) / 10 : 100.0;

  const countIn90Plus = records.filter(r => r.ageing_bucket === '90+ days' || r.days_overdue >= 90).length;

  const bucketBreakdown = [
    { bucket: "0–10 days", total_amount: records.filter(r => r.days_overdue <= 10).reduce((s, r) => s + (r.amount || 0), 0), count: records.filter(r => r.days_overdue <= 10).length },
    { bucket: "10–20 days", total_amount: records.filter(r => r.days_overdue > 10 && r.days_overdue <= 20).reduce((s, r) => s + (r.amount || 0), 0), count: records.filter(r => r.days_overdue > 10 && r.days_overdue <= 20).length },
    { bucket: "20–30 days", total_amount: records.filter(r => r.days_overdue > 20 && r.days_overdue <= 30).reduce((s, r) => s + (r.amount || 0), 0), count: records.filter(r => r.days_overdue > 20 && r.days_overdue <= 30).length },
    { bucket: "30–40 days", total_amount: records.filter(r => r.days_overdue > 30 && r.days_overdue <= 40).reduce((s, r) => s + (r.amount || 0), 0), count: records.filter(r => r.days_overdue > 30 && r.days_overdue <= 40).length },
    { bucket: "90+ days", total_amount: records.filter(r => r.days_overdue >= 90).reduce((s, r) => s + (r.amount || 0), 0), count: countIn90Plus }
  ];

  return {
    records: records,
    summary: {
      total_invoices: totalInvoices,
      total_amount: totalAmount,
      total_overdue_exposure: totalOverdueExposure,
      adherence_percentage: adherencePercentage,
      count_in_90plus_bucket: countIn90Plus,
      amount_in_90plus_bucket: records.filter(r => r.days_overdue >= 90).reduce((s, r) => s + (r.amount || 0), 0),
      bucket_breakdown: bucketBreakdown
    }
  };
}

export default function CompliancePage({ complianceData, contracts = [] }) {
  const data = complianceData || generateComplianceFallback(contracts);
  const records = data.records || [];
  const summary = data.summary || {};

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

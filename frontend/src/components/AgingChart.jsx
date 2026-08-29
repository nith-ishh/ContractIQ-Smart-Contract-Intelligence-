import React from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from 'recharts';
import { AlertCircle, IndianRupee, Layers } from 'lucide-react';

const BUCKET_COLORS = {
  "0–10 days": "#FBBF24",  // Yellow
  "10–20 days": "#F59E0B", // Amber
  "20–30 days": "#FB923C", // Orange
  "30–40 days": "#F97316", // Dark Orange
  "40–50 days": "#EF4444", // Red
  "50–60 days": "#DC2626", // Medium Red
  "60–70 days": "#B91C1C", // Dark Red
  "70–80 days": "#991B1B", // Crimson
  "80–90 days": "#7F1D1D", // Deep Crimson
  "90+ days": "#881337"    // Extreme Deep Red
};

export default function AgingChart({ summary }) {
  if (!summary) return null;

  const data = (summary.bucket_breakdown || []).map(b => ({
    bucket: b.bucket.replace(" days", ""),
    fullBucket: b.bucket,
    amount: b.total_amount,
    count: b.count,
    fill: BUCKET_COLORS[b.bucket] || "#EF4444"
  }));

  const totalOverdue = summary.total_overdue_exposure || 0;
  const count90 = summary.count_in_90plus_bucket || 0;
  const amount90 = summary.amount_in_90plus_bucket || 0;

  return (
    <div className="space-y-4">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="glass-card rounded-xl p-4 border border-rose-500/30 bg-rose-950/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-rose-300 uppercase tracking-wider">Total Overdue Exposure</span>
            <div className="p-2 rounded-lg bg-rose-500/20 text-rose-400">
              <IndianRupee className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-white">₹{totalOverdue.toLocaleString('en-IN')}</span>
            <span className="text-xs font-medium text-rose-400">Unpaid Invoices</span>
          </div>
        </div>

        <div className="glass-card rounded-xl p-4 border border-amber-500/30 bg-amber-950/20">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-amber-300 uppercase tracking-wider">Highest-Risk Bucket (90+ Days)</span>
            <div className="p-2 rounded-lg bg-amber-500/20 text-amber-400">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="mt-2 flex items-baseline space-x-2">
            <span className="text-2xl font-extrabold text-amber-300">{count90} Invoice{count90 !== 1 ? 's' : ''}</span>
            <span className="text-xs font-medium text-amber-400">(₹{amount90.toLocaleString('en-IN')})</span>
          </div>
        </div>
      </div>

      {/* Bar Chart */}
      <div className="glass-panel rounded-xl p-5 border border-slate-800">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Layers className="w-4 h-4 text-cyan-400" />
            <h3 className="text-sm font-semibold text-slate-200">Invoice Aging Bucket Distribution</h3>
          </div>
          <span className="text-xs text-slate-400">Values in ₹ INR</span>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} margin={{ top: 10, right: 10, left: 10, bottom: 20 }}>
              <XAxis 
                dataKey="bucket" 
                stroke="#64748b" 
                fontSize={11} 
                tickLine={false} 
              />
              <YAxis 
                stroke="#64748b" 
                fontSize={11} 
                tickLine={false} 
                tickFormatter={(val) => `₹${val / 1000}k`} 
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px', color: '#fff' }}
                formatter={(value, name, props) => [`₹${Number(value).toLocaleString('en-IN')}`, `Overdue Amount (${props.payload.fullBucket})`]}
              />
              <Bar dataKey="amount" radius={[4, 4, 0, 0]}>
                {data.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

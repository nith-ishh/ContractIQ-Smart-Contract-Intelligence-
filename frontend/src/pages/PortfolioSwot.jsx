import React from 'react';
import { PieChart, Cpu, Info } from 'lucide-react';
import SwotGrid from '../components/SwotGrid';

export default function PortfolioSwot({ swotData, contracts = [], onSelectContract }) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex items-center justify-between">
        <div>
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 text-xs font-semibold mb-2">
            <Cpu className="w-3.5 h-3.5" />
            <span>Machine Learning (scikit-learn KMeans)</span>
          </div>
          <h2 className="text-xl font-bold text-white">Portfolio SWOT & Behavioral Risk Clustering</h2>
          <p className="text-xs text-slate-400 mt-1">
            KMeans ML clustering on 6D contract feature vectors mapped deterministically to Strengths, Weaknesses, Opportunities, and Threats.
          </p>
        </div>
      </div>

      {/* Grid */}
      <SwotGrid swotData={swotData} contracts={contracts} onSelectContract={onSelectContract} />
    </div>
  );
}

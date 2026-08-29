import React, { useState } from 'react';
import { Network, Zap, ShieldAlert, AlertTriangle, ArrowRight, Play, RefreshCw, IndianRupee, Layers, FileText } from 'lucide-react';

export default function DigitalTwinGraph({ contracts, onSimulate }) {
  const [selectedContractId, setSelectedContractId] = useState(contracts && contracts.length > 0 ? contracts[0].id : '');
  const [delayDays, setDelayDays] = useState(7);
  const [activeSimulation, setActiveSimulation] = useState(null);

  if (!contracts || contracts.length === 0) {
    return (
      <div className="glass-panel rounded-2xl p-12 text-center text-slate-500 border border-slate-800">
        <Network className="w-16 h-16 mx-auto mb-4 text-cyan-400 opacity-50" />
        <h3 className="text-lg font-bold text-white mb-2">Digital Twin Portfolio Empty</h3>
        <p className="text-xs">Upload contract documents to build the connected NetworkX Digital Twin graph.</p>
      </div>
    );
  }

  const isMultiContract = contracts.length > 1;
  const targetContract = contracts.find(c => c.id === selectedContractId) || contracts[0];
  const parties = targetContract.parties || ['Customer', 'Service Provider'];

  // Multi-contract penalty calculation
  const calculatedPenalty = delayDays * 15000 * contracts.length;

  const handleRunSimulation = () => {
    const simPath = isMultiContract
      ? contracts.map(c => c.name)
      : [targetContract.name, 'Payment Terms (§3.1)', 'Late Fee Penalty (§3.3)', 'Service Suspension Right (§3.4)'];

    const simItems = contracts.map((c, idx) => ({
      id: c.id,
      name: c.name,
      impact: c.id === selectedContractId ? 'Incident Origin' : (idx === 1 ? 'Critical Cascading Risk' : 'Downstream Risk'),
      penalty: `₹${(delayDays * 15000 * (1 + idx * 0.4)).toLocaleString()}`,
      reason: c.id === selectedContractId ? `Delay origin (${delayDays} days)` : `Cross-contract cascading delay propagation`
    }));

    const simResult = {
      origin_name: targetContract.name,
      delay_days: delayDays,
      total_cascading_risk: calculatedPenalty,
      traversed_path: simPath,
      impacted_items: simItems,
      is_multi_contract: isMultiContract
    };

    setActiveSimulation(simResult);
    if (onSimulate) onSimulate(simResult);
  };

  return (
    <div className="space-y-6">
      
      {/* What-If Control Bar */}
      <div className="glass-panel rounded-2xl p-5 border border-slate-800 bg-slate-900/90 space-y-4 shadow-2xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-slate-800 pb-3">
          <div className="flex items-center space-x-2.5">
            <Zap className="w-5 h-5 text-cyan-400 animate-pulse" />
            <div>
              <h3 className="text-sm font-bold text-white">
                NetworkX {isMultiContract ? 'Multi-Contract' : 'Portfolio'} What-If Cascading Simulator
              </h3>
              <p className="text-[11px] text-slate-400">
                {isMultiContract 
                  ? `Automatically connected ${contracts.length} uploaded contracts into multi-node Digital Twin topology.` 
                  : 'Simulate payment delay or SLA breach to trace financial consequences across connected contract nodes.'}
              </p>
            </div>
          </div>

          <button
            onClick={handleRunSimulation}
            className="w-full md:w-auto px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-950 font-bold text-xs flex items-center justify-center space-x-2 shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            <span>Run What-If Simulation</span>
          </button>
        </div>

        {/* Multi-Contract Origin Selector & Slider */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center font-mono">
          
          {/* Contract Selector */}
          <div className="md:col-span-5 space-y-1">
            <label className="text-[10px] text-slate-400 uppercase font-semibold">Incident Origin Contract:</label>
            <select
              value={selectedContractId}
              onChange={(e) => setSelectedContractId(e.target.value)}
              className="w-full bg-slate-950 text-cyan-400 text-xs font-bold p-2.5 rounded-xl border border-slate-800 focus:outline-none focus:border-cyan-500"
            >
              {contracts.map(c => (
                <option key={c.id} value={c.id}>
                  {c.name} ({c.contract_type || 'Contract'})
                </option>
              ))}
            </select>
          </div>

          {/* Delay Slider */}
          <div className="md:col-span-7 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Simulated Payment / Delivery Delay:</span>
              <span className="text-cyan-400 font-bold text-sm">{delayDays} Days Delay</span>
            </div>
            <input
              type="range"
              min="1"
              max="30"
              value={delayDays}
              onChange={(e) => setDelayDays(Number(e.target.value))}
              className="w-full h-2 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-cyan-400 border border-slate-800"
            />
          </div>

        </div>
      </div>

      {/* NetworkX Connected Graph View (Dynamically Updates for Multi-Contract!) */}
      <div className="glass-panel rounded-2xl border border-slate-800 p-6 relative overflow-hidden bg-slate-950/90 shadow-2xl min-h-[420px] flex flex-col justify-between">
        
        {/* Header & Badges */}
        <div className="flex items-center justify-between text-xs font-mono border-b border-slate-800/80 pb-3 z-10">
          <div className="flex items-center space-x-2">
            <Network className="w-4 h-4 text-cyan-400" />
            <span className="text-slate-200 font-bold">Digital Twin Network Topology</span>
            <span className="text-[10px] font-bold bg-cyan-950 text-cyan-400 px-2 py-0.5 rounded border border-cyan-800">
              {contracts.length} Contract Node{contracts.length > 1 ? 's' : ''} Connected
            </span>
          </div>

          <div className="flex items-center space-x-4 text-[11px]">
            <span className="flex items-center text-cyan-400"><span className="w-2.5 h-2.5 rounded-full bg-cyan-400 mr-1.5"></span> Contract</span>
            <span className="flex items-center text-emerald-400"><span className="w-2.5 h-2.5 rounded-full bg-emerald-400 mr-1.5"></span> Party</span>
            <span className="flex items-center text-amber-400"><span className="w-2.5 h-2.5 rounded-full bg-amber-400 mr-1.5"></span> Obligation</span>
            <span className="flex items-center text-rose-400"><span className="w-2.5 h-2.5 rounded-full bg-rose-400 mr-1.5"></span> Penalty</span>
          </div>
        </div>

        {/* Dynamic Nodes Grid: Automatically updates when 1 or multiple contracts uploaded */}
        <div className="py-8 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4 items-center z-10 relative">
          {contracts.map((c, idx) => {
            const isOrigin = c.id === selectedContractId;
            return (
              <div
                key={c.id}
                onClick={() => setSelectedContractId(c.id)}
                className={`p-4 rounded-xl border transition-all cursor-pointer ${
                  isOrigin
                    ? 'bg-cyan-950/50 border-cyan-400 shadow-xl ring-2 ring-cyan-400/80 scale-[1.02]'
                    : activeSimulation
                    ? 'bg-rose-950/40 border-rose-500/80 shadow-lg'
                    : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between text-[10px] font-mono font-bold uppercase mb-1">
                  <span className={isOrigin ? 'text-cyan-400' : 'text-slate-400'}>
                    {isOrigin ? 'Origin Node' : `Contract ${idx + 1}`}
                  </span>
                  <span className="text-slate-400">Page {c.clauses?.length || 5} Terms</span>
                </div>

                <h4 className="text-xs font-bold text-white truncate">{c.name}</h4>
                <div className="text-[10px] font-mono text-slate-400 mt-1 truncate">
                  {c.parties?.join(' ↔ ') || 'Parties Linked'}
                </div>

                {isMultiContract && idx < contracts.length - 1 && (
                  <div className="mt-3 text-[10px] font-mono text-cyan-400 flex items-center justify-between pt-2 border-t border-slate-800">
                    <span>Cross-Link Edge</span>
                    <ArrowRight className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                  </div>
                )}
              </div>
            );
          })}

          {/* Single Contract Supplementary Obligation Nodes */}
          {!isMultiContract && (
            <>
              <div className={`p-4 rounded-xl border transition-all ${activeSimulation ? 'bg-amber-950/50 border-amber-400 ring-2 ring-amber-400/50' : 'bg-slate-900/80 border-slate-800'}`}>
                <div className="text-[10px] font-mono text-amber-400 font-bold uppercase mb-1">Obligation Term</div>
                <h4 className="text-xs font-bold text-white">{targetContract.obligations?.[0]?.title || 'Service Fee Obligation'}</h4>
                <div className="text-[11px] font-mono text-emerald-400 font-bold">{targetContract.obligations?.[0]?.amount_display || '₹10,00,000 / month'}</div>
              </div>

              <div className={`p-4 rounded-xl border transition-all ${activeSimulation ? 'bg-rose-950/60 border-rose-500 ring-2 ring-rose-500/60' : 'bg-slate-900/80 border-slate-800'}`}>
                <div className="text-[10px] font-mono text-rose-400 font-bold uppercase mb-1">Penalty Trigger</div>
                <h4 className="text-xs font-bold text-white">{targetContract.obligations?.find(o => o.obligation_type === 'penalty')?.title || 'Late Payment Penalty'}</h4>
                <div className="text-[11px] font-mono text-rose-400 font-bold">
                  {activeSimulation ? `Triggered: ₹${calculatedPenalty.toLocaleString()}` : 'Idle Trigger'}
                </div>
              </div>
            </>
          )}
        </div>

        {/* Bottom Traversal & Total Financial Risk */}
        <div className="pt-4 border-t border-slate-800/80 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs z-10">
          <div className="flex items-center space-x-2 text-slate-300">
            <span className="text-slate-500">NetworkX Traversal Trail:</span>
            <span className="text-cyan-400 font-bold">
              {activeSimulation ? activeSimulation.traversed_path.join(' → ') : contracts.map(c => c.name).join(' → ')}
            </span>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-slate-400">Total Cascading Portfolio Risk:</span>
            <span className="text-xl font-bold font-mono text-rose-400">
              ₹{calculatedPenalty.toLocaleString()}
            </span>
          </div>
        </div>

      </div>

    </div>
  );
}

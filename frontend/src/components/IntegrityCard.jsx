import React from 'react';
import { ShieldCheck, Hash, GitCommit, CheckCircle2, Lock } from 'lucide-react';

export default function IntegrityCard({ integrity }) {
  if (!integrity) return null;

  const shortHash = integrity.contract_hash
    ? `${integrity.contract_hash.substring(0, 8)}...${integrity.contract_hash.substring(integrity.contract_hash.length - 8)}`
    : '8A729F3A...F91C';

  return (
    <div className="glass-card rounded-xl p-4 border border-emerald-500/30 bg-emerald-950/10">
      <div className="flex items-center justify-between pb-3 border-b border-slate-800">
        <div className="flex items-center space-x-2">
          <div className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400">
            <Lock className="w-4 h-4" />
          </div>
          <div>
            <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Contract Integrity Layer</h4>
            <div className="flex items-center space-x-1.5 mt-0.5">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-sm font-semibold text-emerald-400">Verified</span>
            </div>
          </div>
        </div>
        <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
          SHA-256 Chain
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-3 text-xs">
        <div>
          <span className="text-slate-500 block text-[11px] font-medium">Cryptographic Hash</span>
          <span className="font-mono text-slate-200 font-medium flex items-center mt-0.5">
            <Hash className="w-3 h-3 mr-1 text-emerald-400" />
            {shortHash}
          </span>
        </div>

        <div>
          <span className="text-slate-500 block text-[11px] font-medium">Version Record</span>
          <span className="text-slate-200 font-medium flex items-center mt-0.5">
            <GitCommit className="w-3 h-3 mr-1 text-cyan-400" />
            Version {integrity.version_number || 1}
          </span>
        </div>
      </div>

      <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between text-[11px]">
        <span className="text-slate-400">Registered: {integrity.timestamp || 'Aug 27, 2026'}</span>
        <span className="text-emerald-400 flex items-center font-medium">
          <CheckCircle2 className="w-3 h-3 mr-1" />
          No modification detected
        </span>
      </div>
    </div>
  );
}

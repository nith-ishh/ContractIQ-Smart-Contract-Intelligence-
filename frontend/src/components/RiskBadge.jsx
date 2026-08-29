import React from 'react';
import { AlertTriangle, ShieldCheck, AlertCircle, ShieldAlert } from 'lucide-react';

export default function RiskBadge({ score, level }) {
  let badgeColor = "bg-emerald-950/80 text-emerald-400 border-emerald-500/40";
  let icon = <ShieldCheck className="w-3.5 h-3.5 mr-1" />;
  let label = level || (score >= 70 ? "Critical" : score >= 45 ? "High" : score >= 20 ? "Medium" : "Low");

  if (score >= 70 || level === "Critical") {
    badgeColor = "bg-rose-950/80 text-rose-400 border-rose-500/50 pulse-danger";
    icon = <ShieldAlert className="w-3.5 h-3.5 mr-1 text-rose-400" />;
  } else if (score >= 45 || level === "High") {
    badgeColor = "bg-red-950/80 text-red-400 border-red-500/40";
    icon = <AlertTriangle className="w-3.5 h-3.5 mr-1 text-red-400" />;
  } else if (score >= 20 || level === "Medium") {
    badgeColor = "bg-amber-950/80 text-amber-400 border-amber-500/40";
    icon = <AlertCircle className="w-3.5 h-3.5 mr-1 text-amber-400" />;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold border shadow-sm ${badgeColor}`}>
      {icon}
      {label} ({score}/100)
    </span>
  );
}

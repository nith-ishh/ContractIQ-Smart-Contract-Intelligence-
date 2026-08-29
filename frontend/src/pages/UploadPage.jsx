import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Hash, Lock, Loader2 } from 'lucide-react';
import { api } from '../api';
import IntegrityCard from '../components/IntegrityCard';

export default function UploadPage({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setError(null);
    setResult(null);

    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await api.uploadContract(formData);
      setResult(res.data);
      if (onUploadSuccess) onUploadSuccess(res.data);
    } catch (err) {
      console.error("Upload error", err);
      setError("Failed to process document offline. Ensure PyMuPDF is installed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800">
        <h2 className="text-xl font-bold text-white">Local Contract & Business Record Parser</h2>
        <p className="text-xs text-slate-400 mt-1">
          Upload PDF or Word contracts. Text is extracted with exact page numbers (PyMuPDF) and SHA-256 hash-chained locally for tamper verification.
        </p>
      </div>

      {/* Upload Zone */}
      <form onSubmit={handleUpload} className="glass-panel rounded-2xl p-8 border border-dashed border-slate-700 text-center hover:border-cyan-500/50 transition-colors">
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-12 h-12 rounded-full bg-cyan-500/10 text-cyan-400 flex items-center justify-center">
            <UploadCloud className="w-6 h-6" />
          </div>

          <div>
            <h3 className="text-sm font-semibold text-slate-200">
              {file ? file.name : "Select or drag contract PDF / DOCX file"}
            </h3>
            <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX, TXT (Offline processing)</p>
          </div>

          <input
            type="file"
            accept=".pdf,.docx,.doc,.txt"
            onChange={handleFileChange}
            className="hidden"
            id="contract-file-input"
          />

          <label
            htmlFor="contract-file-input"
            className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold cursor-pointer transition-colors border border-slate-700"
          >
            Browse Local File
          </label>

          {file && (
            <button
              type="submit"
              disabled={uploading}
              className="mt-2 flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Parsing PyMuPDF & Computing SHA-256...</span>
                </>
              ) : (
                <span>Analyze Contract Offline</span>
              )}
            </button>
          )}
        </div>
      </form>

      {/* Success Output */}
      {result && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-500/40 text-emerald-300 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <div>
                <h4 className="text-xs font-bold">Successfully Parsed & Hashed</h4>
                <p className="text-xs text-emerald-400/80">Extracted {result.clauses?.length} clauses across page boundaries.</p>
              </div>
            </div>
          </div>

          <IntegrityCard integrity={result.integrity} />
        </div>
      )}

      {error && (
        <div className="p-4 rounded-xl bg-rose-950/30 border border-rose-500/40 text-rose-300 flex items-center space-x-2 text-xs font-semibold">
          <AlertCircle className="w-5 h-5 text-rose-400" />
          <span>{error}</span>
        </div>
      )}
    </div>
  );
}

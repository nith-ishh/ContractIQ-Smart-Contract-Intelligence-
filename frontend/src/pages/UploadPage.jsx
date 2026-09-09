import React, { useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle, Hash, Lock, Loader2, Sparkles } from 'lucide-react';
import { api } from '../api';
import { parseContractLocally } from '../utils/localContractParser';
import IntegrityCard from '../components/IntegrityCard';

export default function UploadPage({ onUploadSuccess }) {
  const [file, setFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [statusMsg, setStatusMsg] = useState('');

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setError(null);
      setResult(null);
    }
  };

  const handleUpload = async (e) => {
    e.preventDefault();
    if (!file) return;

    setUploading(true);
    setError(null);
    setResult(null);
    setStatusMsg('Analyzing contract text, clauses & SHA-256 hash...');

    const formData = new FormData();
    formData.append('file', file);

    let parsedData = null;

    try {
      // 1. Attempt Backend API Upload with 3s timeout race
      const uploadPromise = api.uploadContract(formData);
      const timeoutPromise = new Promise((_, reject) => setTimeout(() => reject(new Error("API timeout")), 3000));

      const res = await Promise.race([uploadPromise, timeoutPromise]);
      if (res && res.data && typeof res.data === 'object' && res.data.id && Array.isArray(res.data.clauses)) {
        parsedData = res.data;
      } else {
        throw new Error("Backend response invalid");
      }
    } catch (err) {
      console.warn("Backend API response offline or non-JSON, using instant browser engine:", err);
      try {
        // 2. Instant Client-side Parser
        parsedData = await parseContractLocally(file);
      } catch (localErr) {
        console.error("Local parsing error:", localErr);
        setError(`Failed to process document: ${localErr.message || 'Error reading file'}`);
      }
    } finally {
      if (parsedData && typeof parsedData === 'object' && parsedData.id) {
        setResult(parsedData);
        if (onUploadSuccess) {
          onUploadSuccess(parsedData);
        }
      }
      setUploading(false);
      setStatusMsg('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      
      {/* Title */}
      <div className="glass-panel rounded-2xl p-6 border border-slate-800 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center space-x-2">
            <span>Contract & Business Record Intelligence Parser</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">Online & Offline</span>
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Upload PDF or Word contracts. Page-level clause extraction (PyMuPDF) and SHA-256 cryptographic hash-chaining.
          </p>
        </div>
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
            <p className="text-xs text-slate-400 mt-1">Supports PDF, DOCX, TXT (Online & Local Processing)</p>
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
            Browse Document File
          </label>

          {file && (
            <button
              type="submit"
              disabled={uploading}
              className="mt-2 flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all cursor-pointer"
            >
              {uploading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>{statusMsg || 'Parsing Document & Computing SHA-256...'}</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  <span>Analyze Contract Document</span>
                </>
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
                <h4 className="text-xs font-bold">Successfully Parsed & Integrity Hashed</h4>
                <p className="text-xs text-emerald-400/80">Extracted {result.clauses?.length || 0} clauses & obligations for {result.name}.</p>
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


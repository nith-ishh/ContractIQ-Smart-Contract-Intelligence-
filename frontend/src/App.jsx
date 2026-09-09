import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import UploadPage from './pages/UploadPage';
import ContractDetail from './pages/ContractDetail';
import CompliancePage from './pages/CompliancePage';
import DigitalTwinPage from './pages/DigitalTwinPage';
import PortfolioSwot from './pages/PortfolioSwot';
import ChatPage from './pages/ChatPage';
import { api } from './api';
import { DEFAULT_SEED_CONTRACTS } from './utils/defaultSeedData';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [contracts, setContracts] = useState(DEFAULT_SEED_CONTRACTS);
  const [selectedContractId, setSelectedContractId] = useState(DEFAULT_SEED_CONTRACTS[0]?.id || null);
  const [complianceData, setComplianceData] = useState(null);
  const [graphData, setGraphData] = useState(null);
  const [swotData, setSwotData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isReseeding, setIsReseeding] = useState(false);

  const fetchData = async (showLoading = true) => {
    try {
      if (showLoading) setLoading(true);
      const [cRes, compRes, twinRes, swotRes] = await Promise.allSettled([
        api.getContracts(),
        api.getCompliance(),
        api.getDigitalTwin(),
        api.getSwot(),
      ]);

      const cData = cRes.status === 'fulfilled' && Array.isArray(cRes.value?.data) ? cRes.value.data : null;
      const compData = compRes.status === 'fulfilled' && compRes.value?.data && typeof compRes.value.data === 'object' ? compRes.value.data : null;
      const twinData = twinRes.status === 'fulfilled' && twinRes.value?.data && typeof twinRes.value.data === 'object' ? twinRes.value.data : null;
      const swotDataRes = swotRes.status === 'fulfilled' && swotRes.value?.data && typeof swotRes.value.data === 'object' ? swotRes.value.data : null;

      if (cData !== null && cData.length > 0) {
        setContracts(prev => {
          const merged = [...cData];
          prev.forEach(p => {
            if (!merged.some(m => m.id === p.id)) {
              merged.unshift(p);
            }
          });
          return merged;
        });
      }
      if (compData) setComplianceData(compData);
      if (twinData) setGraphData(twinData);
      if (swotDataRes) setSwotData(swotDataRes);
    } catch (err) {
      console.error("Error fetching data from backend", err);
    } finally {
      if (showLoading) setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleReseed = async () => {
    setIsReseeding(true);
    try {
      await api.reseed();
      setSelectedContractId(null);
      await fetchData();
    } catch (err) {
      console.error("Reseed error", err);
    } finally {
      setIsReseeding(false);
    }
  };

  const handleClear = async () => {
    try {
      await api.clearAll();
      setSelectedContractId(null);
      await fetchData();
      setActiveTab('upload');
    } catch (err) {
      console.error("Clear error", err);
    }
  };

  const selectedContract = contracts.find(c => c.id === selectedContractId) || contracts[0];

  const handleSelectContract = (id) => {
    setSelectedContractId(id);
    setActiveTab('contract-detail');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col selection:bg-cyan-500 selection:text-white">
      {/* Top Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        contracts={contracts}
        onReseed={handleReseed}
        onClear={handleClear}
        isReseeding={isReseeding}
      />

      {/* Main Body View Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading ? (
          <div className="flex flex-col items-center justify-center h-96 space-y-3 text-slate-400">
            <div className="w-10 h-10 border-4 border-cyan-500 border-t-transparent rounded-full animate-spin"></div>
            <p className="text-xs font-mono">Parsing Real-Time Document Streams (PyMuPDF Local Engine)...</p>
          </div>
        ) : (
          <>
            {activeTab === 'dashboard' && (
              <Dashboard
                contracts={contracts}
                complianceSummary={complianceData}
                onSelectContract={handleSelectContract}
                onNavigate={setActiveTab}
                setActiveTab={setActiveTab}
              />
            )}

            {activeTab === 'upload' && (
              <UploadPage
                onUploadSuccess={(newDoc) => {
                  if (newDoc) {
                    setContracts(prev => [newDoc, ...prev.filter(c => c.id !== newDoc.id)]);
                    setSelectedContractId(newDoc.id);
                  }
                  setActiveTab('contract-detail');
                  fetchData(false);
                }}
              />
            )}

            {activeTab === 'contract-detail' && (
              <ContractDetail
                contract={selectedContract}
                onSelectContract={handleSelectContract}
              />
            )}

            {activeTab === 'compliance' && (
              <CompliancePage complianceData={complianceData} contracts={contracts} />
            )}

            {activeTab === 'digital-twin' && (
              <DigitalTwinPage
                graphData={graphData}
                contracts={contracts}
              />
            )}

            {activeTab === 'swot' && (
              <PortfolioSwot
                swotData={swotData}
                contracts={contracts}
                onSelectContract={handleSelectContract}
              />
            )}

            {activeTab === 'chat' && (
              <ChatPage
                contracts={contracts}
                onSelectContract={handleSelectContract}
              />
            )}
          </>
        )}
      </main>

      {/* Executive Footer */}
      <footer className="border-t border-slate-900 bg-slate-950 py-4 text-center text-xs text-slate-500 font-mono">
        <p>ContractIQ — 100% Local Real-Time PyMuPDF Contract Parser & Intelligence Platform</p>
      </footer>
    </div>
  );
}

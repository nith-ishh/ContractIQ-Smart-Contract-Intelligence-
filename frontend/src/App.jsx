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

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [contracts, setContracts] = useState([]);
  const [selectedContractId, setSelectedContractId] = useState(null);
  const [complianceData, setComplianceData] = useState(null);
  const [graphData, setGraphData] = useState(null);
  const [swotData, setSwotData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isReseeding, setIsReseeding] = useState(false);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [cRes, compRes, twinRes, swotRes] = await Promise.all([
        api.getContracts(),
        api.getCompliance(),
        api.getDigitalTwin(),
        api.getSwot(),
      ]);

      setContracts(cRes.data || []);
      setComplianceData(compRes.data || null);
      setGraphData(twinRes.data || null);
      setSwotData(swotRes.data || null);

      if (cRes.data && cRes.data.length > 0 && !selectedContractId) {
        setSelectedContractId(cRes.data[0].id);
      }
    } catch (err) {
      console.error("Error fetching data from local backend", err);
    } finally {
      setLoading(false);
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
                  fetchData();
                  setActiveTab('contract-detail');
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
              <CompliancePage complianceData={complianceData} />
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

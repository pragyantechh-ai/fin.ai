import { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Layout from './components/layout/Layout';
import QueryTerminal from './components/query/QueryTerminal';
import DocumentGrid, { DocumentItem } from './components/documents/DocumentGrid';
import ChartPanel from './components/analytics/ChartPanel';
import MetricsCard from './components/analytics/MetricsCard';
import { FileStack, TrendingUp, DollarSign, BarChart3, Upload, Plus } from 'lucide-react';
import GlowButton from './components/ui/GlowButton';

/* ------------------------------------------------------------------ */
/*  Mock Data                                                         */
/* ------------------------------------------------------------------ */

const mockDocuments: DocumentItem[] = [
  {
    id: '1',
    name: 'Apple 10-K 2023',
    type: 'pdf',
    year: 2023,
    pages: 80,
    size: '4.2 MB',
    status: 'processed',
    uploadedAt: '2024-01-15',
  },
  {
    id: '2',
    name: 'Apple 10-K 2022',
    type: 'pdf',
    year: 2022,
    pages: 78,
    size: '3.9 MB',
    status: 'processed',
    uploadedAt: '2024-01-10',
  },
  {
    id: '3',
    name: 'Revenue Breakdown Q4',
    type: 'xlsx',
    year: 2023,
    pages: 12,
    size: '1.1 MB',
    status: 'processing',
    uploadedAt: '2024-02-01',
  },
  {
    id: '4',
    name: 'Cash Flow Analysis',
    type: 'csv',
    year: 2023,
    pages: 5,
    size: '320 KB',
    status: 'processed',
    uploadedAt: '2024-02-05',
  },
];

const revenueChartData = [
  { year: '2019', revenue: 260174 },
  { year: '2020', revenue: 274515 },
  { year: '2021', revenue: 365817 },
  { year: '2022', revenue: 394328 },
  { year: '2023', revenue: 383285 },
];

const marginChartData = [
  { year: '2019', margin: 37.8 },
  { year: '2020', margin: 38.2 },
  { year: '2021', margin: 41.8 },
  { year: '2022', margin: 43.3 },
  { year: '2023', margin: 44.1 },
];

/* ------------------------------------------------------------------ */
/*  Page Components                                                   */
/* ------------------------------------------------------------------ */

function DashboardPage() {
  return (
    <motion.div
      key="dashboard"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Dashboard</h1>
        <p className="text-zinc-500 text-sm">
          Overview of your financial document analysis
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          label="Total Documents"
          value={4}
          icon={<FileStack className="w-5 h-5 text-cyan-400" />}
          color="cyan"
        />
        <MetricsCard
          label="Net Sales (M)"
          value={383285}
          suffix="USD"
          icon={<DollarSign className="w-5 h-5 text-violet-400" />}
          color="violet"
        />
        <MetricsCard
          label="Gross Margin (M)"
          value={169148}
          suffix="USD"
          icon={<TrendingUp className="w-5 h-5 text-emerald-400" />}
          color="emerald"
        />
        <MetricsCard
          label="Queries Today"
          value={27}
          icon={<BarChart3 className="w-5 h-5 text-amber-400" />}
          color="amber"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartPanel
          title="Revenue Trend"
          data={revenueChartData}
          dataKey="revenue"
          xKey="year"
          color="#00F5FF"
        />
        <ChartPanel
          title="Gross Margin %"
          data={marginChartData}
          dataKey="margin"
          xKey="year"
          color="#8B5CF6"
        />
      </div>
    </motion.div>
  );
}

function QueryPage() {
  return (
    <motion.div
      key="query"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
    >
      <QueryTerminal />
    </motion.div>
  );
}

function DocumentsPage() {
  const [documents, setDocuments] = useState<DocumentItem[]>(mockDocuments);

  const handlePreview = useCallback((id: string) => {
    console.log('Preview document:', id);
  }, []);

  const handleDownload = useCallback((id: string) => {
    console.log('Download document:', id);
  }, []);

  const handleDelete = useCallback(
    (id: string) => {
      setDocuments((prev) => prev.filter((doc) => doc.id !== id));
    },
    []
  );

const handleUpload = useCallback(() => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf,.xlsx,.csv,.docx';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;

      const formData = new FormData();
      formData.append('file', file);

      try {
        const response = await fetch('http://localhost:8000/documents/ingest/', {
          method: 'POST',
          body: formData,
        });
        
        if (!response.ok) {
          throw new Error(`Upload failed: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // Add optimistic document entry
        const newDoc: DocumentItem = {
          id: data.document_id || crypto.randomUUID(),
          name: file.name,
          type: file.name.split('.').pop() || 'pdf',
          year: new Date().getFullYear(),
          pages: 0,
          size: `${(file.size / (1024 * 1024)).toFixed(1)} MB`,
          status: 'processing',
          uploadedAt: new Date().toISOString().split('T')[0],
        };

        setDocuments((prev) => [newDoc, ...prev]);
      } catch (error) {
        console.error('Upload failed:', error);
      }
    };
    input.click();
  }, []);

  return (
    <motion.div
      key="documents"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-6"
    >
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white mb-1">Documents</h1>
          <p className="text-zinc-500 text-sm">
            Manage your uploaded financial reports
          </p>
        </div>

        <GlowButton glowColor="cyan" onClick={handleUpload}>
          <Upload className="w-4 h-4" />
          Upload Document
        </GlowButton>
      </div>

      {/* Grid */}
      <DocumentGrid
        documents={documents}
        onPreview={handlePreview}
        onDownload={handleDownload}
        onDelete={handleDelete}
      />
    </motion.div>
  );
}

function AnalyticsPage() {
  return (
    <motion.div
      key="analytics"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-8"
    >
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Analytics</h1>
        <p className="text-zinc-500 text-sm">
          Financial data insights extracted from your documents
        </p>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <MetricsCard
          label="Total Net Sales"
          value={383285}
          suffix="M"
          icon={<DollarSign className="w-5 h-5 text-cyan-400" />}
          color="cyan"
        />
        <MetricsCard
          label="Gross Margin"
          value={169148}
          suffix="M"
          icon={<TrendingUp className="w-5 h-5 text-violet-400" />}
          color="violet"
        />
        <MetricsCard
          label="R&D Expenses"
          value={29915}
          suffix="M"
          icon={<BarChart3 className="w-5 h-5 text-emerald-400" />}
          color="emerald"
        />
        <MetricsCard
          label="Total Assets"
          value={352583}
          suffix="M"
          icon={<FileStack className="w-5 h-5 text-amber-400" />}
          color="amber"
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartPanel
          title="Net Sales (in millions USD)"
          data={revenueChartData}
          dataKey="revenue"
          xKey="year"
          color="#00F5FF"
        />
        <ChartPanel
          title="Gross Margin % Trend"
          data={marginChartData}
          dataKey="margin"
          xKey="year"
          color="#8B5CF6"
        />
      </div>

      {/* Additional Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ChartPanel
          title="Operating Expenses (in millions USD)"
          data={[
            { year: '2019', opex: 34462 },
            { year: '2020', opex: 38668 },
            { year: '2021', opex: 43887 },
            { year: '2022', opex: 51345 },
            { year: '2023', opex: 54847 },
          ]}
          dataKey="opex"
          xKey="year"
          color="#10B981"
        />
        <ChartPanel
          title="Net Income (in millions USD)"
          data={[
            { year: '2019', income: 55256 },
            { year: '2020', income: 57411 },
            { year: '2021', income: 94680 },
            { year: '2022', income: 99803 },
            { year: '2023', income: 96995 },
          ]}
          dataKey="income"
          xKey="year"
          color="#F59E0B"
        />
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main App                                                          */
/* ------------------------------------------------------------------ */

export default function App() {
  const [activePage, setActivePage] = useState<string>('query');

  const renderPage = () => {
    switch (activePage) {
      case 'dashboard':
        return <DashboardPage />;
      case 'query':
        return <QueryPage />;
      case 'documents':
        return <DocumentsPage />;
      case 'analytics':
        return <AnalyticsPage />;
      default:
        return <QueryPage />;
    }
  };

  return (
    <Layout activeTab={activePage} onTabChange={setActivePage}>
      <AnimatePresence mode="wait">
        {renderPage()}
      </AnimatePresence>
    </Layout>
  );
}